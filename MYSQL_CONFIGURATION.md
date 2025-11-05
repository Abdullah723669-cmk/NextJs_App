# MySQL Configuration Guide

## 📋 Overview

This guide shows you exactly how to configure MySQL for your Super Shop e-commerce application.

## 🔧 Current Configuration

Your app uses MySQL with these settings (configured in `lib/db.ts`):

```typescript
{
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'super_shop',
}
```

## ⚙️ Step-by-Step Configuration

### 1. Install MySQL (If Not Installed)

**Windows:**
1. Download MySQL Installer: https://dev.mysql.com/downloads/installer/
2. Run installer → Choose "Developer Default"
3. Set root password (remember it!)
4. Complete installation

**macOS:**
```bash
brew install mysql
brew services start mysql
```

**Linux:**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
```

### 2. Create Environment File

Create `.env.local` in your project root:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=super_shop

# JWT Secret
JWT_SECRET=your_random_secret_here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Important:** Replace `your_mysql_password` with your actual MySQL root password.

### 3. Create Database

Open MySQL command line:
```bash
mysql -u root -p
```

Enter your password, then run:
```sql
CREATE DATABASE super_shop;
EXIT;
```

### 4. Run Setup Script

**Option A - Command Line:**
```bash
mysql -u root -p super_shop < lib/db-setup.sql
```

**Option B - MySQL Command Line:**
```bash
mysql -u root -p
```
```sql
USE super_shop;
SOURCE G:/NextJs_App/lib/db-setup.sql;
EXIT;
```

**Option C - MySQL Workbench:**
1. Open MySQL Workbench
2. Connect to server
3. Open `lib/db-setup.sql`
4. Select `super_shop` database
5. Click Execute

### 5. Install Dependencies

```bash
npm install
```

### 6. Test Connection

```bash
npm run test-db
```

Expected output:
```
✅ Successfully connected to MySQL database!
✅ Products table: 8 products found
✅ Categories table: 2 categories found
```

### 7. Start Application

```bash
npm run dev
```

Visit: http://localhost:3000

## 🔍 Verify Configuration

### Check Database Connection

```bash
npm run test-db
```

### Check Tables

```sql
mysql -u root -p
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

### Check Sample Data

```sql
SELECT COUNT(*) FROM products;
SELECT COUNT(*) FROM categories;
```

Should show 8 products and 2 categories.

## 🐛 Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"

**Solution:**
1. Check `.env.local` has correct password
2. Verify MySQL password:
   ```bash
   mysql -u root -p
   ```
3. If password is wrong, reset it:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
   FLUSH PRIVILEGES;
   ```

### Error: "Unknown database 'super_shop'"

**Solution:**
```sql
CREATE DATABASE super_shop;
```

### Error: "Can't connect to MySQL server"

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

**Solution:** Run the setup script again:
```bash
mysql -u root -p super_shop < lib/db-setup.sql
```

### Error: "ER_NOT_SUPPORTED_AUTH_MODE"

**Solution:**
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

## 🔐 Security Best Practices

### 1. Don't Use Root User (Production)

Create a dedicated user:
```sql
CREATE USER 'shop_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON super_shop.* TO 'shop_user'@'localhost';
FLUSH PRIVILEGES;
```

Then update `.env.local`:
```env
DB_USER=shop_user
DB_PASSWORD=strong_password
```

### 2. Use Strong Passwords

- At least 12 characters
- Mix of letters, numbers, symbols
- Don't use common words

### 3. Keep `.env.local` Secret

- Never commit to Git (already in `.gitignore`)
- Don't share publicly
- Use different passwords for production

## 📊 Database Structure

Your database includes:

1. **categories** - Product categories (Clothes, Shoes)
2. **products** - Product information
3. **users** - User accounts (for future auth)
4. **cart** - Shopping cart items
5. **orders** - Order information
6. **order_items** - Items in each order

## 🔄 Common Tasks

### Reset Database

```bash
mysql -u root -p
DROP DATABASE super_shop;
CREATE DATABASE super_shop;
EXIT;
mysql -u root -p super_shop < lib/db-setup.sql
```

### Backup Database

```bash
mysqldump -u root -p super_shop > backup.sql
```

### Restore Database

```bash
mysql -u root -p super_shop < backup.sql
```

### View All Products

```sql
SELECT id, name, price, stock FROM products;
```

### Update Product Stock

```sql
UPDATE products SET stock = 100 WHERE id = 1;
```

## ✅ Configuration Checklist

- [ ] MySQL installed and running
- [ ] Database `super_shop` created
- [ ] SQL setup script executed
- [ ] `.env.local` file created
- [ ] Environment variables configured
- [ ] Dependencies installed (`npm install`)
- [ ] Database connection test passes
- [ ] Application starts without errors
- [ ] Products display on homepage

## 📚 Additional Resources

- MySQL Documentation: https://dev.mysql.com/doc/
- MySQL Workbench: https://www.mysql.com/products/workbench/
- Next.js Environment Variables: https://nextjs.org/docs/basic-features/environment-variables

## 🆘 Need Help?

If you're stuck:
1. Check error messages carefully
2. Verify MySQL is running
3. Check `.env.local` credentials
4. Ensure database exists
5. Re-run setup script if needed

For detailed setup, see `MYSQL_SETUP.md`

