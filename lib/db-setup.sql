-- Create database
CREATE DATABASE IF NOT EXISTS super_shop;
USE super_shop;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  discount_price DECIMAL(10, 2),
  image_url VARCHAR(255),
  category_id INT NOT NULL,
  stock INT DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  INDEX idx_category (category_id),
  INDEX idx_featured (featured)
);

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  session_id VARCHAR(255),
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_session (session_id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  session_id VARCHAR(255),
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  shipping_address TEXT NOT NULL,
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_session (session_id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_order (order_id)
);

-- Insert sample categories
INSERT INTO categories (name, slug, description) VALUES
('Clothes', 'clothes', 'Fashionable clothing for all occasions'),
('Shoes', 'shoes', 'Comfortable and stylish footwear')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Insert sample products with image URLs
-- Using Unsplash for free, high-quality images
INSERT INTO products (name, slug, description, price, discount_price, category_id, stock, featured, image_url) VALUES
('Classic White T-Shirt', 'classic-white-t-shirt', 'Comfortable cotton t-shirt, perfect for everyday wear', 29.99, 24.99, 1, 50, TRUE, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop'),
('Blue Denim Jeans', 'blue-denim-jeans', 'Classic fit blue denim jeans', 79.99, NULL, 1, 30, TRUE, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop'),
('Black Leather Jacket', 'black-leather-jacket', 'Premium leather jacket with modern design', 199.99, 179.99, 1, 15, FALSE, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=800&fit=crop'),
('Summer Dress', 'summer-dress', 'Light and breezy summer dress', 49.99, 39.99, 1, 25, TRUE, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=800&fit=crop'),
('Running Shoes', 'running-shoes', 'Comfortable running shoes with cushioning', 89.99, 79.99, 2, 40, TRUE, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'),
('Casual Sneakers', 'casual-sneakers', 'Stylish casual sneakers for everyday use', 69.99, NULL, 2, 35, TRUE, 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop'),
('Formal Dress Shoes', 'formal-dress-shoes', 'Elegant formal shoes for business wear', 129.99, 109.99, 2, 20, FALSE, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop'),
('Sport Sandals', 'sport-sandals', 'Comfortable sport sandals for outdoor activities', 39.99, 34.99, 2, 45, FALSE, 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop')
ON DUPLICATE KEY UPDATE name=VALUES(name);

