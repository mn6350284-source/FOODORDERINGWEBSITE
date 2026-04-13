-- ============================================
-- SUPABASE AUTH INTEGRATION - DATABASE UPDATE
-- ============================================
-- Run this in Supabase SQL Editor
-- ============================================

-- 1. DROP OLD USERS TABLE (if exists)
-- We'll use Supabase Auth instead
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. CREATE USER PROFILES TABLE
-- This links to Supabase Auth users
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT,
    full_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. RECREATE PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. RECREATE ORDERS TABLE (linked to auth.users)
CREATE TABLE IF NOT EXISTS orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    total_price DECIMAL(10, 2) NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. RECREATE ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS order_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. INSERT SAMPLE PRODUCTS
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

-- 7. CREATE INDEXES
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- 8. ENABLE ROW LEVEL SECURITY
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- 9. DROP OLD POLICIES
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
DROP POLICY IF EXISTS "Users can create orders" ON orders;
DROP POLICY IF EXISTS "Order items are viewable by order owner" ON order_items;
DROP POLICY IF EXISTS "Users can create order items" ON order_items;

-- 10. CREATE NEW POLICIES

-- User Profiles: Public read, users can update own
CREATE POLICY "Public profiles are viewable by everyone"
ON user_profiles FOR SELECT
USING (true);

CREATE POLICY "Users can update own profile"
ON user_profiles FOR UPDATE
USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
ON user_profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- Products: Anyone can read
CREATE POLICY "Products are viewable by everyone"
ON products FOR SELECT
USING (true);

-- Orders: Users can view and create own orders
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders"
ON orders FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Order Items: Users can view and create items for their orders
CREATE POLICY "Order items are viewable by order owner"
ON order_items FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM orders
        WHERE orders.id = order_items.order_id
        AND orders.user_id = auth.uid()
    )
);

CREATE POLICY "Users can create order items"
ON order_items FOR INSERT
WITH CHECK (
    EXISTS (
        SELECT 1 FROM orders
        WHERE orders.id = order_items.order_id
        AND orders.user_id = auth.uid()
    )
);

-- 11. CREATE FUNCTION TO AUTO-CREATE USER PROFILE
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 12. CREATE TRIGGER FOR AUTO-PROFILE CREATION
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- VERIFICATION
-- ============================================

-- Check tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('user_profiles', 'products', 'orders', 'order_items');

-- Check products
SELECT COUNT(*) as product_count FROM products;

-- ============================================
-- SUCCESS!
-- ============================================
-- If you see "Success. No rows returned", everything is set up!
-- Now enable Email Auth in Supabase Dashboard:
-- 1. Go to Authentication → Providers
-- 2. Enable "Email" provider
-- 3. Disable "Confirm email" for testing (optional)
-- ============================================
