# How to Insert Data from App to MySQL

Complete guide on how data flows from your Next.js application to MySQL database.

## 📊 Current Data Flow Architecture

```
Frontend (React) → API Route → Database Connection → MySQL
```

## 🔄 How Data Currently Flows to MySQL

### 1. **Products** (via Admin Panel)

**Frontend** (`app/admin/page.tsx`):
```typescript
const response = await fetch('/api/admin/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Product Name',
    price: 29.99,
    category_id: 1,
    // ... other fields
  }),
});
```

**API Route** (`app/api/admin/products/route.ts`):
```typescript
const [result] = await db.execute(
  `INSERT INTO products (name, slug, description, price, ...)
   VALUES (?, ?, ?, ?, ...)`,
  [name, slug, description, price, ...]
);
```

### 2. **Orders** (via Checkout)

**Frontend** (`app/checkout/page.tsx`):
```typescript
const response = await fetch('/api/orders', {
  method: 'POST',
  body: JSON.stringify({
    items: cart,
    shippingAddress: '...',
    totalAmount: 99.99,
  }),
});
```

**API Route** (`app/api/orders/route.ts`):
```typescript
// Insert order
await db.execute(
  `INSERT INTO orders (session_id, total_amount, ...) VALUES (?, ?, ...)`,
  [sessionId, totalAmount, ...]
);

// Insert order items
await db.execute(
  `INSERT INTO order_items (order_id, product_id, ...) VALUES (?, ?, ...)`,
  [orderId, productId, ...]
);
```

## 🛠️ Ways to Insert Data into MySQL

### Method 1: Via Admin Panel (UI)

1. Go to `/admin`
2. Fill out the product form
3. Click "Add Product"
4. Data is automatically saved to MySQL

### Method 2: Via API Endpoints (Programmatic)

#### Insert Product via API

```javascript
// From frontend or any HTTP client
const response = await fetch('/api/admin/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'New Product',
    description: 'Product description',
    price: 49.99,
    discount_price: 39.99,
    category_id: 1, // 1 = Clothes, 2 = Shoes
    stock: 100,
    featured: true,
    image_url: 'https://example.com/image.jpg',
  }),
});

const data = await response.json();
console.log('Product created:', data.id);
```

#### Insert Order via API

```javascript
const response = await fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    items: [
      { product_id: 1, quantity: 2 },
      { product_id: 2, quantity: 1 },
    ],
    shippingAddress: '123 Main St, City, State 12345',
    paymentMethod: 'card',
    totalAmount: 149.98,
  }),
});
```

### Method 3: Direct Database Script (Node.js)

Create a script to insert data directly:

```javascript
// scripts/insert-data.js
import db from '../lib/db.js';

async function insertProduct() {
  try {
    const [result] = await db.execute(
      `INSERT INTO products (name, slug, description, price, category_id, stock, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        'New Product',
        'new-product',
        'Product description',
        49.99,
        1, // category_id
        100, // stock
        1, // featured (1 = true, 0 = false)
      ]
    );
    
    console.log('Product inserted with ID:', result.insertId);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit();
  }
}

insertProduct();
```

### Method 4: Bulk Import from JSON/CSV

Create a utility script for bulk imports (see example below).

## 📝 Step-by-Step Examples

### Example 1: Add Product via Admin Panel

1. **Start your app**: `npm run dev`
2. **Navigate to**: http://localhost:3000/admin
3. **Click**: "Add Product"
4. **Fill in**:
   - Product Name: "Red Hoodie"
   - Description: "Warm and comfortable hoodie"
   - Price: 59.99
   - Discount Price: 49.99 (optional)
   - Category: Select "Clothes" or "Shoes"
   - Stock: 50
   - Featured: Check if featured
   - Image URL: https://example.com/hoodie.jpg
5. **Click**: "Add Product"
6. **Verify**: Product appears in the products list

### Example 2: Insert Data via API (cURL)

```bash
curl -X POST http://localhost:3000/api/admin/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Blue Jeans",
    "description": "Classic blue jeans",
    "price": 79.99,
    "category_id": 1,
    "stock": 30,
    "featured": true,
    "image_url": "https://images.unsplash.com/photo-1234567890"
  }'
```

### Example 3: Insert Data via JavaScript/Fetch

```javascript
// In your React component or script
async function addProduct() {
  const productData = {
    name: 'Winter Jacket',
    description: 'Warm winter jacket',
    price: 129.99,
    discount_price: 99.99,
    category_id: 1,
    stock: 25,
    featured: true,
    image_url: 'https://example.com/jacket.jpg',
  };

  try {
    const response = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productData),
    });

    if (response.ok) {
      const data = await response.json();
      console.log('Product added:', data.id);
    } else {
      console.error('Failed to add product');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## 🔧 Utility Scripts

I'll create utility scripts for you (see below).

## 📋 Database Tables You Can Insert Into

### 1. **products** table
- Insert via: `/api/admin/products` (POST)
- Fields: name, description, price, discount_price, category_id, stock, featured, image_url

### 2. **orders** table
- Insert via: `/api/orders` (POST)
- Fields: session_id, total_amount, shipping_address, payment_method, status

### 3. **order_items** table
- Insert via: `/api/orders` (POST) - automatically created with order
- Fields: order_id, product_id, quantity, price

### 4. **categories** table
- Currently done via SQL script
- Can be added via API if needed (see example below)

### 5. **users** table
- For future authentication
- Can be added via API if needed

## 🚀 Quick Reference

### Insert Product
```javascript
POST /api/admin/products
Body: { name, description, price, category_id, stock, featured, image_url }
```

### Update Product
```javascript
PUT /api/admin/products/[id]
Body: { name, description, price, category_id, stock, featured, image_url }
```

### Insert Order
```javascript
POST /api/orders
Body: { items, shippingAddress, paymentMethod, totalAmount }
```

## 🔍 Verify Data Was Inserted

### Via MySQL Command Line
```bash
mysql -u root -p super_shop
```

```sql
-- Check products
SELECT * FROM products;

-- Check orders
SELECT * FROM orders;

-- Check order items
SELECT * FROM order_items;
```

### Via Admin Panel
- Go to `/admin`
- View products list
- Check if your new product appears

### Via API
```javascript
const response = await fetch('/api/products');
const products = await response.json();
console.log(products);
```

## 📚 Next Steps

1. **Use the Admin Panel** - Easiest way to add products
2. **Create API Scripts** - For bulk imports (see utilities below)
3. **Use API Endpoints** - For programmatic data insertion
4. **Verify Data** - Check MySQL directly or via API

See the utility scripts below for advanced examples!

