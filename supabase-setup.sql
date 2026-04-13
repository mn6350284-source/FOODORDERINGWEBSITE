-- ============================================
-- FOODIE WEBSITE - SUPABASE DATABASE SETUP
-- ============================================
-- Copy this entire file and paste into Supabase SQL Editor
-- Then click "Run" to create all tables and insert sample data
-- ============================================

-- 1. CREATE USERS TABLE
-- Stores user account information
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    full_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CREATE PRODUCTS TABLE
-- Stores food items available for order
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. CREATE ORDERS TABLE
-- Stores customer orders
CREATE TABLE IF NOT EXISTS orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    total_price DECIMAL(10, 2) NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. CREATE ORDER ITEMS TABLE
-- Stores individual items in each order
CREATE TABLE IF NOT EXISTS order_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. INSERT SAMPLE PRODUCTS
-- Your existing 8 food items
INSERT INTO products (name, price, image_url, description, category) VALUES
('Double Beef Burger', 200.00, 'images/burger.png', 'Delicious double beef burger with cheese and special sauce', 'Burgers'),
('Veggie Pizza', 10.99, 'images/pizza.png', 'Fresh vegetable pizza with mozzarella cheese', 'Pizza'),
('Fried Chicken', 13.45, 'images/fried-chicken.png', 'Crispy fried chicken pieces with special seasoning', 'Chicken'),
('Chicken Roll', 7.50, 'images/chicken-roll.png', 'Spicy chicken roll wrap with fresh vegetables', 'Wraps'),
('Sub Sandwich', 6.99, 'images/sandwich.png', 'Classic submarine sandwich with fresh ingredients', 'Sandwiches'),
('Chicken Lasagna', 16.45, 'images/lasagna.png', 'Layered chicken lasagna with rich cheese sauce', 'Pasta'),
('Italian Spaghetti', 7.65, 'images/spaghetti.png', 'Traditional Italian spaghetti with tomato sauce', 'Pasta'),
('Spring Roll', 9.31, 'images/spring-roll.png', 'Crispy vegetable spring rolls with sweet chili sauce', 'Appetizers')
ON CONFLICT DO NOTHING;

-- 6. INSERT SAMPLE USERS (for testing)
-- Password: admin123
INSERT INTO users (email, password, full_name) VALUES
('admin@foodie.com', 'admin123', 'Admin User'),
('demo@foodie.com', 'demo123', 'Demo User')
ON CONFLICT (email) DO NOTHING;

-- 7. CREATE INDEXES FOR BETTER PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

-- 8. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- 9. DROP EXISTING POLICIES (if any)
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Users can view own data" ON users;
DROP POLICY IF EXISTS "Anyone can create user" ON users;
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
DROP POLICY IF EXISTS "Anyone can create orders" ON orders;
DROP POLICY IF EXISTS "Anyone can view order items" ON order_items;
DROP POLICY IF EXISTS "Anyone can create order items" ON order_items;

-- 10. CREATE POLICIES FOR PUBLIC ACCESS

-- Products: Anyone can read (for browsing)
CREATE POLICY "Products are viewable by everyone"
ON products FOR SELECT
USING (true);

-- Users: Users can read their own data
CREATE POLICY "Users can view own data"
ON users FOR SELECT
USING (auth.uid() = id);

-- Users: Anyone can insert (for registration)
CREATE POLICY "Anyone can create user"
ON users FOR INSERT
WITH CHECK (true);

-- Orders: Users can view their own orders
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
USING (auth.uid() = user_id);

-- Orders: Anyone can insert orders (for guest checkout)
CREATE POLICY "Anyone can create orders"
ON orders FOR INSERT
WITH CHECK (true);

-- Order Items: Anyone can view order items
CREATE POLICY "Anyone can view order items"
ON order_items FOR SELECT
USING (true);

-- Order Items: Anyone can insert order items
CREATE POLICY "Anyone can create order items"
ON order_items FOR INSERT
WITH CHECK (true);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- Run these after the above script to verify everything worked

-- Check if tables were created
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('users', 'products', 'orders', 'order_items');

-- Check if products were inserted
SELECT COUNT(*) as product_count FROM products;

-- Check if sample users were inserted
SELECT COUNT(*) as user_count FROM users;

-- View all products
SELECT id, name, price, category FROM products ORDER BY name;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================
-- If you see "Success. No rows returned" after running this script,
-- everything is set up correctly!
-- 
-- Next steps:
-- 1. Go to Table Editor to view your tables
-- 2. Open your website and test the connection
-- 3. Check browser console for "✅ Supabase connection successful"
-- ============================================
