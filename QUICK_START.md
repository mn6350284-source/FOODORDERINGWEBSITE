# 🚀 QUICK START GUIDE

## Fastest Way to Run the Project

### ⚡ Method 1: Direct Opening (30 seconds)

1. **Open** the project folder
2. **Double-click** `Index.html`
3. **Done!** Website opens in browser

⚠️ **Note:** Cart may not persist with this method. Use Method 2 for full features.

---

### ⚡ Method 2: VS Code Live Server (2 minutes)

1. **Install** [Visual Studio Code](https://code.visualstudio.com/)
2. **Install** "Live Server" extension in VS Code
3. **Open** project folder in VS Code
4. **Right-click** `Index.html` → "Open with Live Server"
5. **Done!** Opens at `http://127.0.0.1:5500`

---

### ⚡ Method 3: Python Server (1 minute)

```bash
# Open terminal in project folder
cd "FOOD DELIVERY WEBSITE"

# Run this command
python -m http.server 8000

# Open browser to: http://localhost:8000
```

---

## 🎯 Quick Test Checklist

### ✅ Test 1: View Products (10 seconds)
1. Scroll to "Our Menu" section
2. See 8 food items with images
3. ✅ **Pass:** All images visible

### ✅ Test 2: Add to Cart (15 seconds)
1. Click "Add to Cart" on any item
2. See green success message
3. Cart badge shows "1"
4. ✅ **Pass:** Item added

### ✅ Test 3: Login (20 seconds)
1. Click "Sign In" button
2. Enter: `admin` / `1234`
3. Click "Login"
4. See "Welcome back, Admin User!"
5. ✅ **Pass:** Logged in

### ✅ Test 4: Checkout (30 seconds)
1. Add items to cart
2. Click cart icon (top right)
3. Click "Check out"
4. See order confirmation
5. Cart clears
6. ✅ **Pass:** Order placed

---

## 🔑 Login Credentials

```
Username: admin
Password: 1234

OR

Username: user
Password: pass
```

---

## 📱 Mobile Testing

1. **Open** browser DevTools (F12)
2. **Click** device toolbar icon
3. **Select** mobile device
4. **Test** hamburger menu

---

## 🐛 Quick Fixes

### Problem: Images not showing
**Fix:** Check `images/` folder exists in same directory

### Problem: Cart not saving
**Fix:** Use local server (Method 2 or 3)

### Problem: Buttons not working
**Fix:** Check browser console (F12) for errors

### Problem: Mobile menu not opening
**Fix:** Resize browser to < 780px width

---

## 📂 Required Files

Make sure these files exist:

```
✅ Index.html
✅ style.css
✅ main.js
✅ product.json
✅ images/ (folder with all images)
```

---

## 🎨 What You Should See

### Desktop View:
- Sticky navigation bar
- Hero section with delivery boy
- 3 service cards
- 8 product cards in grid
- Review carousel
- App download section
- Newsletter subscription
- Footer with links

### Mobile View:
- Hamburger menu
- Single column layout
- Touch-friendly buttons
- Full-width cart

---

## ⏱️ Expected Load Time

- **First Load:** 1-2 seconds
- **Subsequent Loads:** < 1 second
- **Loading Animation:** 0.5 seconds

---

## 🎯 Core Features to Test

1. ✅ **Navigation** - Click menu items
2. ✅ **Add to Cart** - Add products
3. ✅ **Cart Management** - +/- quantities
4. ✅ **Login** - Sign in with credentials
5. ✅ **Checkout** - Complete order
6. ✅ **Subscribe** - Enter email
7. ✅ **Mobile Menu** - Test on small screen
8. ✅ **Hover Effects** - Hover over cards

---

## 📊 Performance Expectations

- **Page Load:** < 2 seconds
- **Smooth Scrolling:** 60 FPS
- **Animations:** Smooth transitions
- **Responsive:** Works on all screen sizes

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Loading spinner appears then disappears
✅ All images load properly
✅ Cart badge shows "0"
✅ Hover effects work on cards
✅ Navigation scrolls smoothly
✅ Login modal opens
✅ Toast notifications appear

---

## 🆘 Need Help?

1. **Check** browser console (F12)
2. **Read** full README.md
3. **Verify** all files present
4. **Try** different browser
5. **Clear** browser cache

---

## 🎓 Learning Path

### Beginner:
1. Browse products
2. Add to cart
3. View cart
4. Try navigation

### Intermediate:
1. Login/logout
2. Complete checkout
3. Test mobile view
4. Subscribe to newsletter

### Advanced:
1. Check localStorage (DevTools → Application)
2. Inspect network requests
3. Modify product.json
4. Customize colors in CSS

---

**Ready? Open `Index.html` and start exploring! 🚀**
