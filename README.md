# 🍔 Foodie - Food Delivery Website

A modern, fully functional food delivery website with simulated backend using JavaScript and localStorage.

---

## 📋 Table of Contents
- [Problems Found & Fixed](#problems-found--fixed)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [How to Run](#how-to-run)
- [User Guide](#user-guide)
- [Technical Details](#technical-details)

---

## 🐛 Problems Found & Fixed

### **1. Image Loading Issues**
**Problem:**
- Images in "Our Most Popular" section were not visible
- JSON file name mismatch: `products.json` vs `product.json`
- Property name mismatch: `"images"` vs `"image"`
- Missing proper CSS for image dimensions

**Solution:**
- ✅ Fixed JSON filename to `product.json`
- ✅ Changed property from `"images"` to `"image"`
- ✅ Added proper CSS with width, height, and object-fit
- ✅ Added gradient backgrounds for image containers

---

### **2. Non-Functional Buttons**
**Problem:**
- All buttons were non-functional
- No click handlers
- No navigation functionality
- No user feedback

**Solution:**
- ✅ Added smooth scroll navigation
- ✅ Implemented login modal system
- ✅ Created working cart system
- ✅ Added checkout functionality
- ✅ Implemented subscribe feature
- ✅ Added hover and click animations

---

### **3. No Backend Functionality**
**Problem:**
- No cart system
- No user authentication
- No data persistence
- No validation

**Solution:**
- ✅ Created simulated backend with localStorage
- ✅ Implemented cart system with add/remove/update
- ✅ Built authentication system with dummy users
- ✅ Added data persistence across page refreshes
- ✅ Implemented validation and error handling
- ✅ Created toast notification system

---

### **4. Poor Design & UX**
**Problem:**
- Outdated font (Roboto Condensed)
- No loading animation
- Poor mobile responsiveness
- No hover effects
- Inconsistent spacing
- No smooth scrolling
- Alignment issues

**Solution:**
- ✅ Changed to modern Poppins font
- ✅ Added page loading animation
- ✅ Implemented 3-tier responsive design (1024px, 780px, 480px)
- ✅ Added hover effects on all interactive elements
- ✅ Improved spacing with consistent units
- ✅ Added smooth scroll behavior
- ✅ Fixed all alignment issues
- ✅ Added scroll animations
- ✅ Implemented sticky navbar
- ✅ Added backdrop overlays

---

## ✨ Features

### 🔐 **Authentication System**
- Login with credentials: `admin/1234` or `user/pass`
- Session stored in localStorage
- Logout functionality
- UI updates based on login state

### 🛒 **Shopping Cart**
- Add items to cart
- Increase/decrease quantities
- Remove items
- Real-time total calculation
- Cart badge with item count
- Persistent cart (localStorage)

### 💳 **Checkout System**
- Validates empty cart
- Requires login
- Shows order summary
- Clears cart after checkout

### 📢 **Notifications**
- Success messages (green)
- Error messages (red)
- Info messages (blue)
- Auto-dismiss after 3 seconds

### 🎨 **Modern UI**
- Loading animation
- Smooth scrolling
- Hover effects on cards
- Scroll animations
- Sticky navigation
- Mobile-responsive design
- Gradient backgrounds
- Custom scrollbar

---

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with modern features
  - CSS Grid & Flexbox
  - CSS Variables
  - Animations & Transitions
  - Media Queries
- **JavaScript (ES6+)** - Functionality
  - LocalStorage API
  - Fetch API
  - Intersection Observer
  - Event Listeners
- **Font Awesome 7** - Icons
- **Swiper.js** - Review carousel
- **Google Fonts** - Poppins font

---

## 📁 Project Structure

```
FOOD DELIVERY WEBSITE/
│
├── images/                      # All image assets
│   ├── burger.png
│   ├── pizza.png
│   ├── fried-chicken.png
│   ├── chicken-roll.png
│   ├── sandwich.png
│   ├── lasagna.png
│   ├── spaghetti.png
│   ├── spring-roll.png
│   ├── delivery-boy.png
│   ├── delivery-boy-with-phone.png
│   ├── mobile-app.png
│   ├── easy-to-order.png
│   ├── fast-delivery.png
│   ├── best-quality.png
│   ├── profile1.jpeg
│   ├── profile2.jpeg
│   └── profile3.jpeg
│
├── Index.html                   # Main HTML file
├── style.css                    # Complete CSS styles
├── main.js                      # All JavaScript functionality
├── product.json                 # Product data
├── README.md                    # This file
├── FEATURES.md                  # Feature documentation
└── DESIGN_IMPROVEMENTS.md       # Design changes documentation
```

---

## 🚀 How to Run

### **Method 1: Direct File Opening (Simple)**

1. **Download/Extract** the project folder
2. **Navigate** to the folder
3. **Double-click** `Index.html`
4. Website opens in your default browser

⚠️ **Note:** Some browsers may block localStorage when opening files directly. Use Method 2 for full functionality.

---

### **Method 2: Local Server (Recommended)**

#### **Option A: Using VS Code Live Server**

1. Install **Visual Studio Code**
2. Install **Live Server** extension
3. Open project folder in VS Code
4. Right-click `Index.html`
5. Select **"Open with Live Server"**
6. Website opens at `http://127.0.0.1:5500`

#### **Option B: Using Python**

```bash
# Navigate to project folder
cd "FOOD DELIVERY WEBSITE"

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Open browser: `http://localhost:8000`

#### **Option C: Using Node.js**

```bash
# Install http-server globally
npm install -g http-server

# Navigate to project folder
cd "FOOD DELIVERY WEBSITE"

# Start server
http-server

# Or specify port
http-server -p 8080
```

Open browser: `http://localhost:8080`

---

## 📖 User Guide

### **1. Browsing Products**

1. Scroll to **"Our Menu"** section
2. View 8 delicious food items
3. See prices and images
4. Hover over cards for animation

### **2. Adding to Cart**

1. Click **"Add to Cart"** on any product
2. See success notification
3. Cart badge updates with item count
4. Click cart icon to view cart

### **3. Managing Cart**

1. Click **cart icon** (top right)
2. Cart sidebar opens
3. Use **+/-** buttons to adjust quantity
4. Items auto-remove at quantity 0
5. See real-time total
6. Click **"Close"** to hide cart

### **4. Logging In**

1. Click **"Sign In"** button
2. Modal opens with login form
3. Enter credentials:
   - Username: `admin` | Password: `1234`
   - Username: `user` | Password: `pass`
4. Click **"Login"**
5. See welcome message
6. Button changes to "Welcome, [Name]"

### **5. Checking Out**

1. Add items to cart
2. Click cart icon
3. Click **"Check out"**
4. If not logged in → redirects to login
5. If logged in → order placed
6. Cart clears automatically
7. See order confirmation

### **6. Navigation**

- Click any menu item (Home, Menu, Services, About, Contact)
- Page smoothly scrolls to section
- Mobile: Click hamburger menu
- Click outside to close menu

### **7. Newsletter Subscription**

1. Scroll to **"Subscribe"** section
2. Enter email address
3. Click **"Subscribe"**
4. See success message

---

## 🔧 Technical Details

### **LocalStorage Keys**

```javascript
// User authentication
'foodie_user' → { username, name }

// Shopping cart
'foodie_cart' → [{ id, name, price, image, quantity }]
```

### **Dummy User Database**

```javascript
[
  { username: 'admin', password: '1234', name: 'Admin User' },
  { username: 'user', password: 'pass', name: 'Guest User' }
]
```

### **Product Data Structure**

```json
{
  "id": 1,
  "name": "Double Beef Burger",
  "price": "$200",
  "image": "images/burger.png"
}
```

### **Responsive Breakpoints**

- **Desktop:** 1024px and above
- **Tablet:** 780px - 1024px
- **Mobile:** 480px - 780px
- **Small Mobile:** Below 480px

### **CSS Variables**

```css
--lead: #212121           /* Dark text */
--gold-finger: #F2BD12    /* Primary gold */
--eye-ball: #FFFDF7       /* Light background */
--hint-yellow: #FCF1CC    /* Accent yellow */
--pure-white: #FFF        /* White */
--shadow-sm: 0 2px 8px rgba(0,0,0,0.08)
--shadow-md: 0 4px 16px rgba(0,0,0,0.12)
--shadow-lg: 0 8px 32px rgba(0,0,0,0.16)
```

---

## 🎯 Key Functionalities

### **Cart System**
```javascript
addToCart(product)      // Add item to cart
removeFromCart(id)      // Remove item
updateQuantity(id, +1)  // Increase quantity
updateQuantity(id, -1)  // Decrease quantity
getCartTotal()          // Calculate total price
getCartItemsCount()     // Get total items
```

### **Authentication**
```javascript
login(username, password)  // Login user
logout()                   // Logout user
isLoggedIn()              // Check login status
getCurrentUser()          // Get user data
```

### **Notifications**
```javascript
showMessage(message, 'success')  // Green notification
showMessage(message, 'error')    // Red notification
showMessage(message, 'info')     // Blue notification
```

---

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

**Minimum Requirements:**
- ES6 JavaScript support
- LocalStorage support
- CSS Grid & Flexbox support

---

## 🎨 Design Features

### **Animations**
- Page loading spinner
- Scroll-triggered fade-ins
- Hover lift effects
- Button press animations
- Smooth transitions

### **Responsive Design**
- Mobile-first approach
- Touch-friendly buttons (44px minimum)
- Adaptive layouts
- Optimized images
- Flexible grids

### **Accessibility**
- Semantic HTML
- Alt text on images
- Keyboard navigation
- Focus states
- Color contrast (WCAG AA)

---

## 🔄 Data Persistence

All data persists across:
- ✅ Page refreshes
- ✅ Browser restarts
- ✅ Tab closures

Data clears when:
- ❌ User logs out (auth data)
- ❌ User completes checkout (cart data)
- ❌ Browser data is cleared

---

## 🐛 Troubleshooting

### **Images not loading?**
- Check `images/` folder exists
- Verify image filenames match JSON
- Check browser console for errors

### **Cart not persisting?**
- Use local server (not direct file opening)
- Check browser allows localStorage
- Clear browser cache and retry

### **Buttons not working?**
- Check browser console for errors
- Ensure JavaScript is enabled
- Verify `main.js` is loaded

### **Mobile menu not opening?**
- Check screen width < 780px
- Click hamburger icon (three bars)
- Check browser console for errors

---

## 📝 Notes

- This is a **frontend-only** project
- No real backend or database
- All data stored in browser localStorage
- Perfect for learning and demonstration
- Can be extended with real backend

---

## 🚀 Future Enhancements

- [ ] Real backend integration
- [ ] Payment gateway
- [ ] User registration
- [ ] Order history
- [ ] Product search
- [ ] Filters and sorting
- [ ] Wishlist feature
- [ ] Multiple addresses
- [ ] Order tracking
- [ ] Reviews and ratings

---

## 👨‍💻 Development

### **To modify products:**
Edit `product.json`:
```json
{
  "id": 9,
  "name": "New Item",
  "price": "$15.99",
  "image": "images/new-item.png"
}
```

### **To add new users:**
Edit `main.js` → `USERS_DB` array:
```javascript
{ username: 'newuser', password: 'pass123', name: 'New User' }
```

### **To change colors:**
Edit `style.css` → `:root` variables:
```css
--gold-finger: #YOUR_COLOR;
```

---

## 📄 License

This project is free to use for learning and personal projects.

---

## 🙏 Credits

- **Font Awesome** - Icons
- **Swiper.js** - Carousel
- **Google Fonts** - Poppins font

---

## 📞 Support

If you encounter any issues:
1. Check this README
2. Check browser console for errors
3. Verify all files are present
4. Try using a local server
5. Clear browser cache

---

**Enjoy your Foodie experience! 🍕🍔🍗**
