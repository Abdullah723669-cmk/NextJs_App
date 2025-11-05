# How to Confirm MySQL Connection

Complete guide to verify your Next.js app is connected to MySQL database.

## 🚀 Quick Test (Recommended)

### Method 1: Run Test Script

```bash
npm run test-db
```

**Expected Output:**
```
✅ Successfully connected to MySQL database!
   Host: localhost
   Database: super_shop

✅ Products table: 8 products found
✅ Categories table: 2 categories found
   Categories: Clothes, Shoes

📦 Sample products:
   - Classic White T-Shirt: $29.99
   - Blue Denim Jeans: $79.99
   - Running Shoes: $89.99

✅ All tests passed! Database is configured correctly.
```

**If Connection Fails:**
```
❌ Database connection failed!
   Error: Access denied for user 'root'@'localhost'

💡 Check your .env.local file:
   - Verify DB_USER and DB_PASSWORD are correct
```

## 🔍 Method 2: Test via API Endpoint

### Start Your App
```bash
npm run dev
```

### Test Products API
Open in browser or use curl:
```bash
curl http://localhost:3000/api/products
```

**Expected Response:**
```json
[
  {
    "id": 1,
    "name": "Classic White T-Shirt",
    "price": 29.99,
    ...
  },
  ...
]
```

**If Connection Fails:**
- Browser: Page won't load or shows error
- API: Returns 500 error or empty array

### Test Categories API
```bash
curl http://localhost:3000/api/categories
```

**Expected Response:**
```json
[
  {
    "id": 1,
    "name": "Clothes",
    "slug": "clothes"
  },
  {
    "id": 2,
    "name": "Shoes",
    "slug": "shoes"
  }
]
```

## 🌐 Method 3: Test via Web Interface

### 1. Check Homepage
```
http://localhost:3000
```

**If Connected:**
- ✅ Homepage loads
- ✅ Featured products display
- ✅ No errors in browser console

**If Not Connected:**
- ❌ Page loads but shows "No products"
- ❌ Error messages in browser console
- ❌ Network errors in DevTools

### 2. Check Products Page
```
http://localhost:3000/products
```

**If Connected:**
- ✅ Products list displays
- ✅ Products show images and prices
- ✅ Category filters work

**If Not Connected:**
- ❌ Empty products page
- ❌ "No products found" message

### 3. Check Admin Panel
```
http://localhost:3000/admin
```

**If Connected:**
- ✅ Admin panel loads
- ✅ Products table shows existing products
- ✅ Can add/edit products

**If Not Connected:**
- ❌ Admin panel shows "Loading..." forever
- ❌ Error messages displayed

## 💻 Method 4: Direct MySQL Verification

### Test MySQL Connection
```bash
mysql -u root -p
```

Enter your password. If you can connect, MySQL is running.

### Check Database Exists
```sql
SHOW DATABASES;
```

Should show `super_shop` in the list.

### Check Tables Exist
```sql
USE super_shop;
SHOW TABLES;
```

Should show:
- categories
- products
- users
- cart
- orders
- order_items

### Check Data Exists
```sql
SELECT COUNT(*) FROM products;
SELECT COUNT(*) FROM categories;
```

Should show counts (8 products, 2 categories if setup script ran).

## 🔧 Method 5: Create Connection Test Endpoint

I'll create a dedicated API endpoint to test connection (see below).

## ✅ Complete Verification Checklist

- [ ] MySQL server is running
- [ ] Database `super_shop` exists
- [ ] Tables exist (products, categories, etc.)
- [ ] Sample data exists (8 products, 2 categories)
- [ ] `.env.local` file has correct credentials
- [ ] Test script (`npm run test-db`) passes
- [ ] API endpoints return data
- [ ] Homepage displays products
- [ ] Admin panel shows products
- [ ] No errors in browser console

## 🐛 Troubleshooting

### Error: "Access denied for user"

**Problem:** Wrong username or password

**Solution:**
1. Check `.env.local` file
2. Verify MySQL credentials:
   ```bash
   mysql -u root -p
   ```
3. Update `.env.local` with correct password

### Error: "Unknown database"

**Problem:** Database doesn't exist

**Solution:**
```sql
CREATE DATABASE super_shop;
```

Then run setup script:
```bash
mysql -u root -p super_shop < lib/db-setup.sql
```

### Error: "Can't connect to MySQL server"

**Problem:** MySQL server is not running

**Solution:**

**Windows:**
```bash
net start MySQL80
```

**macOS:**
```bash
brew services start mysql
```

**Linux:**
```bash
sudo systemctl start mysql
```

### Error: "Table doesn't exist"

**Problem:** Setup script wasn't run

**Solution:**
```bash
mysql -u root -p super_shop < lib/db-setup.sql
```

### Error: "Connection refused"

**Problem:** MySQL not accepting connections

**Solution:**
1. Check MySQL is running
2. Verify port 3306 is open
3. Check firewall settings

## 📊 Connection Status Indicators

### ✅ Connected Successfully
- Test script passes
- API returns data
- Products display on pages
- Admin panel loads products
- No errors in console

### ❌ Not Connected
- Test script fails
- API returns 500 errors
- Pages show "No products"
- Admin panel stuck on "Loading..."
- Errors in browser console

## 🎯 Quick Verification Steps

1. **Run test script:**
   ```bash
   npm run test-db
   ```

2. **Check API:**
   ```bash
   curl http://localhost:3000/api/products
   ```

3. **Visit homepage:**
   ```
   http://localhost:3000
   ```

4. **Check admin panel:**
   ```
   http://localhost:3000/admin
   ```

If all 4 pass, you're connected! ✅

## 📝 Next Steps

Once connection is confirmed:
- ✅ Add products via admin panel
- ✅ Test shopping cart
- ✅ Test checkout process
- ✅ Verify orders are saved

