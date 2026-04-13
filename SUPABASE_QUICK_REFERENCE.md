# 🚀 SUPABASE QUICK REFERENCE

## 📋 5-MINUTE SETUP

### Step 1: Run SQL (2 minutes)
1. Go to https://supabase.com/dashboard
2. Select project: `wwathrzglxwpevzcqqnx`
3. Click **SQL Editor** → **New Query**
4. Copy entire content from `supabase-setup.sql`
5. Click **Run**
6. Wait for "Success" message

### Step 2: Verify Tables (1 minute)
1. Click **Table Editor**
2. Check these tables exist:
   - ✅ users (2 rows)
   - ✅ products (8 rows)
   - ✅ orders (0 rows)
   - ✅ order_items (0 rows)

### Step 3: Test Website (2 minutes)
1. Open `Index.html` with Live Server
2. Press F12 (open console)
3. Look for:
   ```
   ✅ Supabase initialized successfully
   ✅ Supabase connection successful
   Loading products...
   Products loaded successfully!
   ```
4. Scroll to "Our Menu" - see 8 products

---

## 🔑 LOGIN CREDENTIALS

### Demo Accounts (Already Created):
```
Email: admin@foodie.com
Password: admin123

Email: demo@foodie.com
Password: demo123
```

### Create New User:
1. Click "Sign In" → "Register"
2. Fill form and submit
3. Check Supabase → users table

---

## 📊 DATABASE STRUCTURE

```
users
├── id (UUID)
├── email (unique)
├── password
├── full_name
└── created_at

products
├── id (UUID)
├── name
├── price
├── image_url
├── description
├── category
└── created_at

orders
├── id (UUID)
├── user_id → users(id)
├── total_price
├── status
└── created_at

order_items
├── id (UUID)
├── order_id → orders(id)
├── product_id → products(id)
├── quantity
├── price
└── created_at
```

---

## 🔄 HOW DATA FLOWS

### Loading Products:
```
Website → Supabase → products table → Display
```

### User Login:
```
Form → Supabase → users table → Check → Login
```

### Placing Order:
```
Cart → Supabase → orders table → Save
                → order_items table → Save items
```

---

## 🧪 TESTING CHECKLIST

### ✅ Products:
- [ ] 8 products visible
- [ ] Images load
- [ ] Prices correct

### ✅ Registration:
- [ ] Can create account
- [ ] Email must be unique
- [ ] User appears in database

### ✅ Login:
- [ ] Can login with demo account
- [ ] Button changes to "Welcome, [Name]"
- [ ] Can logout

### ✅ Cart:
- [ ] Can add items
- [ ] Badge updates
- [ ] Can change quantity
- [ ] Total calculates correctly

### ✅ Checkout:
- [ ] Must be logged in
- [ ] Order saves to database
- [ ] Cart clears after order
- [ ] Success message shows

---

## 🐛 COMMON ISSUES

### "Products not loading"
**Fix:** Run SQL script again

### "Login not working"
**Fix:** Check if demo users exist in database

### "Order failed"
**Fix:** Make sure you're logged in first

### "Supabase not connecting"
**Fix:** Check internet connection and credentials

---

## 📝 USEFUL SQL QUERIES

### View All Products:
```sql
SELECT * FROM products;
```

### View All Users:
```sql
SELECT id, email, full_name FROM users;
```

### View Recent Orders:
```sql
SELECT 
    o.id,
    u.email,
    o.total_price,
    o.created_at
FROM orders o
JOIN users u ON o.user_id = u.id
ORDER BY o.created_at DESC
LIMIT 10;
```

### View Order Details:
```sql
SELECT 
    p.name,
    oi.quantity,
    oi.price,
    (oi.quantity * oi.price) as total
FROM order_items oi
JOIN products p ON oi.product_id = p.id
WHERE oi.order_id = 'YOUR_ORDER_ID';
```

### Add New Product:
```sql
INSERT INTO products (name, price, image_url, description, category)
VALUES ('New Item', 19.99, 'images/new.png', 'Description', 'Category');
```

### Delete All Orders (Testing):
```sql
DELETE FROM order_items;
DELETE FROM orders;
```

---

## 🔐 YOUR CREDENTIALS

```javascript
Project ID: wwathrzglxwpevzcqqnx
URL: https://wwathrzglxwpevzcqqnx.supabase.co
Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Location:** `supabase-config.js`

---

## 📁 FILES CHANGED

### New Files:
- ✅ `supabase-config.js` - Connection setup
- ✅ `supabase-setup.sql` - Database script
- ✅ `SUPABASE_SETUP.md` - Complete guide
- ✅ `SUPABASE_QUICK_REFERENCE.md` - This file

### Modified Files:
- ✅ `Index.html` - Added Supabase CDN
- ✅ `main.js` - Complete rewrite with Supabase

### Unchanged Files:
- ⚪ `style.css` - No changes
- ⚪ `images/` - No changes
- ⚪ `product.json` - Not used anymore

---

## 🎯 WHAT YOU CAN DO NOW

### Before (localStorage):
- ❌ Data lost on refresh
- ❌ Fake users
- ❌ No order history

### After (Supabase):
- ✅ Real database
- ✅ Real users
- ✅ Order history saved
- ✅ Can scale to thousands
- ✅ Can add admin panel
- ✅ Can add analytics

---

## 🚀 NEXT FEATURES TO ADD

### 1. Order History Page:
```javascript
const { data } = await supabase
    .from('orders')
    .select('*, order_items(*, products(*))')
    .eq('user_id', currentUser.id);
```

### 2. Product Search:
```javascript
const { data } = await supabase
    .from('products')
    .select('*')
    .ilike('name', `%${search}%`);
```

### 3. Admin Dashboard:
```javascript
// Add products
await supabase.from('products').insert({...});

// View all orders
const { data } = await supabase
    .from('orders')
    .select('*, users(email)');
```

### 4. Real-time Notifications:
```javascript
supabase
    .channel('orders')
    .on('INSERT', payload => {
        alert('New order received!');
    })
    .subscribe();
```

---

## 📞 HELP

### Console Errors?
- Press F12 → Console tab
- Look for red errors
- Check error message

### Database Issues?
- Go to Supabase Dashboard
- Check Logs → API Logs
- Look for failed requests

### Still Stuck?
1. Re-run SQL script
2. Clear browser cache
3. Check all files present
4. Verify internet connection

---

## ✅ SUCCESS INDICATORS

You'll know it's working when:

✅ Console shows "Supabase connection successful"
✅ 8 products load on page
✅ Can register new account
✅ Can login with demo account
✅ Can add items to cart
✅ Can place order
✅ Order appears in Supabase dashboard

---

## 🎉 CONGRATULATIONS!

Your website now has:
- ✅ Real backend database
- ✅ User authentication
- ✅ Order management
- ✅ Data persistence
- ✅ Scalable infrastructure

**You've successfully integrated Supabase! 🚀**

---

**Quick Links:**
- Dashboard: https://supabase.com/dashboard
- Docs: https://supabase.com/docs
- SQL Editor: Dashboard → SQL Editor
- Table Editor: Dashboard → Table Editor
