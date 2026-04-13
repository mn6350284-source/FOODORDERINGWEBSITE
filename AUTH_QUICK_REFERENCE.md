# 🔐 AUTHENTICATION QUICK REFERENCE

## ⚡ 5-MINUTE SETUP

### Step 1: Enable Email Auth (1 min)
```
1. Supabase Dashboard → Authentication → Providers
2. Enable "Email" provider
3. Authentication → Settings
4. Disable "Enable email confirmations"
5. Save
```

### Step 2: Run SQL (2 min)
```
1. SQL Editor → New Query
2. Copy from: supabase-auth-setup.sql
3. Paste and Run
4. Wait for "Success"
```

### Step 3: Test (2 min)
```
1. Open website
2. Click "Sign In" → "Sign Up"
3. Create account
4. Login
5. See "Welcome, [Name]"
```

---

## 🎯 HOW TO USE

### Sign Up:
```
1. Click "Sign In"
2. Click "Sign Up" link
3. Enter name, email, password
4. Click "Sign Up"
```

### Sign In:
```
1. Click "Sign In"
2. Enter email and password
3. Click "Login"
```

### Sign Out:
```
1. Click "Welcome, [Name]" button
```

---

## 🔑 KEY FUNCTIONS

### In auth.js:
```javascript
// Sign up new user
await signUp(email, password, fullName);

// Sign in existing user
await signIn(email, password);

// Sign out current user
await signOut();

// Check if logged in
isLoggedIn(); // returns true/false

// Get current user
getCurrentUser(); // returns user object

// Reset password
await resetPassword(email);
```

---

## ✅ VALIDATION RULES

- **Email:** Must be valid format (user@domain.com)
- **Password:** Minimum 6 characters
- **Name:** Required for signup

---

## 🐛 COMMON ERRORS

### "Email confirmation required"
**Fix:** Disable email confirmation in Supabase settings

### "Invalid login credentials"
**Fix:** Check email/password spelling

### "Email already registered"
**Fix:** Use different email or login instead

### "Password must be at least 6 characters"
**Fix:** Use longer password

---

## 📊 WHERE DATA IS STORED

### Supabase Auth (Managed):
- `auth.users` - User accounts
- Passwords hashed (secure)
- Sessions managed automatically

### Your Tables:
- `user_profiles` - User info (name, etc.)
- `orders` - User orders
- `order_items` - Order details

---

## 🔍 CHECK YOUR DATA

### View Users:
```
Supabase Dashboard → Authentication → Users
```

### View Profiles:
```
Supabase Dashboard → Table Editor → user_profiles
```

### View Orders:
```
Supabase Dashboard → Table Editor → orders
```

---

## 🎨 UI CHANGES

### Before Login:
- Button shows: "Sign In"

### After Login:
- Button shows: "Welcome, [Name]"
- Click to logout

### On Checkout:
- If not logged in → Shows login modal
- If logged in → Places order

---

## 🔒 SECURITY

### What's Secure:
- ✅ Passwords hashed (bcrypt)
- ✅ Session tokens (JWT)
- ✅ Row Level Security (RLS)
- ✅ Input validation

### For Production:
- Enable email confirmation
- Add rate limiting
- Add CAPTCHA
- Use environment variables

---

## 🧪 TEST ACCOUNTS

Create your own:
```
1. Click "Sign In" → "Sign Up"
2. Enter your details
3. Use for testing
```

---

## 📝 CODE EXAMPLES

### Check if user is logged in:
```javascript
if (isLoggedIn()) {
    console.log('User is logged in');
    const user = getCurrentUser();
    console.log('Email:', user.email);
} else {
    console.log('User is not logged in');
}
```

### Handle login:
```javascript
const result = await signIn(email, password);
if (result.success) {
    showMessage(result.message, 'success');
    updateUIForAuth();
} else {
    showMessage(result.message, 'error');
}
```

### Handle signup:
```javascript
const result = await signUp(email, password, fullName);
if (result.success) {
    showMessage('Account created!', 'success');
} else {
    showMessage(result.message, 'error');
}
```

---

## 🎯 SUCCESS INDICATORS

You'll know it's working when:

✅ Console shows "Authentication system loaded"
✅ Can create new account
✅ Can login with credentials
✅ Button changes to "Welcome, [Name]"
✅ Session persists on refresh
✅ Can logout
✅ Checkout requires login
✅ Orders save to database

---

## 📞 QUICK HELP

### Console Errors?
- Press F12 → Console
- Look for red errors
- Check error message

### Can't Login?
- Check email spelling
- Check password
- Try creating new account

### Session Not Persisting?
- Use local server (not file://)
- Check browser allows cookies
- Clear cache and retry

---

## 🚀 FILES TO CHECK

### Main Files:
- `auth.js` - Authentication functions
- `main.js` - Uses auth functions
- `supabase-config.js` - Connection setup

### Documentation:
- `SUPABASE_AUTH_GUIDE.md` - Complete guide
- `supabase-auth-setup.sql` - Database script

---

## 🎉 DONE!

Your authentication system is ready!

**Features:**
- ✅ Sign Up
- ✅ Sign In
- ✅ Sign Out
- ✅ Session Management
- ✅ Password Security
- ✅ Error Handling

**Next Steps:**
1. Test all features
2. Create test accounts
3. Try placing orders
4. Check Supabase dashboard

---

**Happy Coding! 🚀**
