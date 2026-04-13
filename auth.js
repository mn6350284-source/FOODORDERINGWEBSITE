// ============================================
// SUPABASE AUTHENTICATION SYSTEM
// ============================================

// Current user session
let currentUser = null;

// ============ AUTHENTICATION FUNCTIONS ============

/**
 * Sign Up - Create new user account
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} fullName - User full name
 * @returns {object} - Success/error response
 */
async function signUp(email, password, fullName) {
    try {
        // Validate inputs
        if (!email || !password) {
            return { success: false, message: 'Email and password are required' };
        }

        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        if (!isValidEmail(email)) {
            return { success: false, message: 'Please enter a valid email address' };
        }

        showMessage('Creating your account...', 'info');

        // Sign up with Supabase Auth
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: fullName || ''
                }
            }
        });

        if (error) throw error;

        // Check if email confirmation is required
        if (data.user && !data.session) {
            return { 
                success: true, 
                message: 'Account created! Please check your email to confirm.',
                requiresConfirmation: true
            };
        }

        return { 
            success: true, 
            message: 'Account created successfully!',
            user: data.user
        };

    } catch (error) {
        console.error('Signup error:', error);
        
        // Handle specific errors
        if (error.message.includes('already registered')) {
            return { success: false, message: 'This email is already registered' };
        }
        
        return { success: false, message: error.message || 'Signup failed. Please try again.' };
    }
}

/**
 * Sign In - Login existing user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {object} - Success/error response
 */
async function signIn(email, password) {
    try {
        // Validate inputs
        if (!email || !password) {
            return { success: false, message: 'Email and password are required' };
        }

        if (!isValidEmail(email)) {
            return { success: false, message: 'Please enter a valid email address' };
        }

        showMessage('Signing in...', 'info');

        // Sign in with Supabase Auth
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) throw error;

        // Set current user
        currentUser = {
            id: data.user.id,
            email: data.user.email,
            name: data.user.user_metadata?.full_name || data.user.email.split('@')[0]
        };

        return { 
            success: true, 
            message: `Welcome back, ${currentUser.name}!`,
            user: currentUser
        };

    } catch (error) {
        console.error('Signin error:', error);
        
        // Handle specific errors
        if (error.message.includes('Invalid login credentials')) {
            return { success: false, message: 'Invalid email or password' };
        }
        
        if (error.message.includes('Email not confirmed')) {
            return { success: false, message: 'Please confirm your email first' };
        }
        
        return { success: false, message: error.message || 'Login failed. Please try again.' };
    }
}

/**
 * Sign Out - Logout current user
 * @returns {object} - Success/error response
 */
async function signOut() {
    try {
        showMessage('Signing out...', 'info');

        const { error } = await supabase.auth.signOut();
        
        if (error) throw error;

        // Clear current user
        currentUser = null;

        return { success: true, message: 'Logged out successfully' };

    } catch (error) {
        console.error('Signout error:', error);
        return { success: false, message: 'Logout failed. Please try again.' };
    }
}

/**
 * Get Current Session
 * @returns {object} - Current session or null
 */
async function getCurrentSession() {
    try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) throw error;
        
        if (session) {
            currentUser = {
                id: session.user.id,
                email: session.user.email,
                name: session.user.user_metadata?.full_name || session.user.email.split('@')[0]
            };
            return session;
        }
        
        return null;

    } catch (error) {
        console.error('Session error:', error);
        return null;
    }
}

/**
 * Check if user is logged in
 * @returns {boolean}
 */
function isLoggedIn() {
    return currentUser !== null;
}

/**
 * Get current user
 * @returns {object|null}
 */
function getCurrentUser() {
    return currentUser;
}

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Update password
 * @param {string} newPassword
 * @returns {object}
 */
async function updatePassword(newPassword) {
    try {
        if (newPassword.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        const { error } = await supabase.auth.updateUser({
            password: newPassword
        });

        if (error) throw error;

        return { success: true, message: 'Password updated successfully' };

    } catch (error) {
        console.error('Update password error:', error);
        return { success: false, message: 'Failed to update password' };
    }
}

/**
 * Reset password - Send reset email
 * @param {string} email
 * @returns {object}
 */
async function resetPassword(email) {
    try {
        if (!isValidEmail(email)) {
            return { success: false, message: 'Please enter a valid email address' };
        }

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin
        });

        if (error) throw error;

        return { success: true, message: 'Password reset email sent! Check your inbox.' };

    } catch (error) {
        console.error('Reset password error:', error);
        return { success: false, message: 'Failed to send reset email' };
    }
}

// ============ AUTH STATE LISTENER ============

/**
 * Listen for auth state changes
 */
supabase.auth.onAuthStateChange((event, session) => {
    console.log('Auth state changed:', event);
    
    if (event === 'SIGNED_IN') {
        currentUser = {
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.email.split('@')[0]
        };
        updateUIForAuth();
        console.log('✅ User signed in:', currentUser.email);
    }
    
    if (event === 'SIGNED_OUT') {
        currentUser = null;
        updateUIForAuth();
        console.log('ℹ️ User signed out');
    }
    
    if (event === 'USER_UPDATED') {
        if (session) {
            currentUser = {
                id: session.user.id,
                email: session.user.email,
                name: session.user.user_metadata?.full_name || session.user.email.split('@')[0]
            };
            updateUIForAuth();
        }
    }
});

// ============ INITIALIZE AUTH ON PAGE LOAD ============

/**
 * Initialize authentication
 */
async function initAuth() {
    try {
        // Get current session
        const session = await getCurrentSession();
        
        if (session) {
            console.log('✅ User session restored:', currentUser.email);
            updateUIForAuth();
        } else {
            console.log('ℹ️ No active session');
        }
        
    } catch (error) {
        console.error('Auth initialization error:', error);
    }
}

// Export functions for use in main.js
window.authFunctions = {
    signUp,
    signIn,
    signOut,
    getCurrentSession,
    isLoggedIn,
    getCurrentUser,
    updatePassword,
    resetPassword,
    initAuth
};

console.log('✅ Authentication system loaded');
