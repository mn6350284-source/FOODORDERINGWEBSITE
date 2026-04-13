# Foodie Website - Simulated Backend Features

## 🔐 Authentication System (localStorage)

### Login Credentials:
- **Admin**: username: `admin` / password: `1234`
- **User**: username: `user` / password: `pass`

### Features:
- ✅ Login validation with dummy database
- ✅ User session stored in localStorage (key: `foodie_user`)
- ✅ Logout functionality
- ✅ UI updates based on login state
- ✅ Sign In button changes to "Welcome, [Name]" when logged in
- ✅ Success/Error messages for login attempts

---

## 🛒 Shopping Cart System (localStorage)

### Features:
- ✅ Add items to cart
- ✅ Remove items from cart
- ✅ Increase/decrease quantity with +/- buttons
- ✅ Cart badge shows total item count
- ✅ Cart persists across page refreshes (localStorage key: `foodie_cart`)
- ✅ Real-time cart total calculation
- ✅ Cart sidebar with all items

### Cart Functionality:
1. Click "Add to Cart" on any product
2. Cart badge updates automatically
3. Click cart icon to view cart
4. Adjust quantities with +/- buttons
5. Items automatically removed when quantity reaches 0

---

## 💳 Checkout System

### Features:
- ✅ Validates if cart is empty
- ✅ Requires user to be logged in
- ✅ Shows total amount and item count
- ✅ Clears cart after successful checkout
- ✅ Redirects to login if not authenticated

---

## 📢 Toast Notification System

### Message Types:
- ✅ **Success** (Green) - Item added, login success, order placed
- ✅ **Error** (Red) - Invalid credentials, empty cart, validation errors
- ✅ **Info** (Blue) - Logout, item removed

### Features:
- Slides in from right side
- Auto-dismisses after 3 seconds
- Icon-based visual feedback
- Non-intrusive design

---

## 🎯 All Working Buttons

### Navigation:
- ✅ Home, Menu, Services, About, Contact - Smooth scroll
- ✅ Mobile hamburger menu toggle
- ✅ Mobile menu closes after navigation

### Action Buttons:
- ✅ **Order Now** - Scrolls to menu section
- ✅ **Sign In** - Opens login modal (or logs out if logged in)
- ✅ **Add to Cart** - Adds product to cart with animation
- ✅ **Subscribe** - Validates email and shows success message
- ✅ **Checkout** - Validates login and processes order
- ✅ **Get the App** - Scrolls to menu section

### Cart Controls:
- ✅ Cart icon - Opens cart sidebar
- ✅ Close button - Closes cart sidebar
- ✅ +/- buttons - Adjust item quantities

---

## 💾 localStorage Data Structure

### User Data:
```json
{
  "username": "admin",
  "name": "Admin User"
}
```

### Cart Data:
```json
[
  {
    "id": 1,
    "name": "Double Beef Burger",
    "price": "$200",
    "image": "images/burger.png",
    "quantity": 2
  }
]
```

---

## 🎨 Animations & Effects

- ✅ Button hover effects (lift & color change)
- ✅ Button click animations (scale down)
- ✅ Social icon hover effects
- ✅ Modal fade-in and slide-down
- ✅ Toast notification slide-in
- ✅ Cart icon scale animation
- ✅ Arrow button hover effects

---

## 🔄 Data Persistence

All data persists across:
- Page refreshes
- Browser restarts
- Tab closures

Data is stored in browser's localStorage and will remain until:
- User clears browser data
- User logs out (for auth data)
- User completes checkout (for cart data)

---

## 🚀 How to Test

1. **Login System:**
   - Click "Sign In"
   - Enter: admin / 1234
   - See welcome message

2. **Cart System:**
   - Add items to cart
   - Refresh page - cart persists
   - Adjust quantities
   - Try checkout without login

3. **Full Flow:**
   - Browse products
   - Add items to cart
   - Click cart icon
   - Try checkout (will ask to login)
   - Login with credentials
   - Checkout successfully
   - Cart clears automatically

---

## 📝 Notes

- No real backend required
- All data stored locally in browser
- Perfect for frontend demonstration
- Easy to extend with more features
- Clean, maintainable code structure
