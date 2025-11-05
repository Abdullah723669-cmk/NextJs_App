# MySQL Integration and Configuration Guide

Complete guide to set up and configure MySQL with your Super Shop e-commerce application.

## Prerequisites

- MySQL Server installed on your system
- Node.js and npm installed
- Basic knowledge of SQL

## Step 1: Install MySQL

### Windows

1. **Download MySQL Installer**:
   - Visit: https://dev.mysql.com/downloads/installer/
   - Download "MySQL Installer for Windows"

2. **Install MySQL**:
   - Run the installer
   - Choose "Developer Default" or "Server only"
   - Complete the installation wizard
   - **Remember your root password!** (you'll need it later)

3. **Verify Installation**:
   ```bash
   mysql --version
   ```

### macOS

```bash
# Using Homebrew
brew install mysql
brew services start mysql

# Or download from: https://dev.mysql.com/downloads/mysql/
```

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

## Step 2: Create MySQL Database

### Option A: Using MySQL Command Line

1. **Open MySQL Command Line**:
   ```bash
   mysql -u root -p
   ```
   Enter your MySQL root password when prompted.

2. **Create the Database**:
   ```sql
   CREATE DATABASE super_shop;
   ```

3. **Verify Database Created**:
   ```sql
   SHOW DATABASES;
   ```
   You should see `super_shop` in the list.

4. **Exit MySQL**:
   ```sql
   EXIT;
   ```

### Option B: Using MySQL Workbench (GUI)

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Right-click in the left panel → "Create Schema"
4. Name it `super_shop`
5. Click "Apply"

## Step 3: Run Database Setup Script

### Option A: Using Command Line

1. **Navigate to your project directory**:
   ```bash
   cd G:\NextJs_App
   ```

2. **Run the SQL script**:
   ```bash
   mysql -u root -p super_shop < lib/db-setup.sql
   ```
   Enter your MySQL root password when prompted.

### Option B: Using MySQL Command Line

1. **Open MySQL**:
   ```bash
   mysql -u root -p
   ```

2. **Select the database**:
   ```sql
   USE super_shop;
   ```

3. **Run the script**:
   ```sql
   SOURCE G:/NextJs_App/lib/db-setup.sql;
   ```
   (Adjust the path as needed)

### Option C: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your server
3. Open the SQL script file: `lib/db-setup.sql`
4. Select the `super_shop` database
5. Click "Execute" (lightning bolt icon)

### Option D: Copy and Paste

1. Open `lib/db-setup.sql` in a text editor
2. Copy all the SQL commands
3. Open MySQL command line or Workbench
4. Select the `super_shop` database
5. Paste and execute the SQL commands

## Step 4: Configure Environment Variables

1. **Create `.env.local` file** in the project root:
   ```bash
   # Windows
   type nul > .env.local
   
   # macOS/Linux
   touch .env.local
   ```

2. **Add your MySQL credentials**:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   DB_NAME=super_shop

   # JWT Secret (for future authentication)
   JWT_SECRET=your_random_secret_key_here_make_it_long_and_random

   # Next.js App URL
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Replace the placeholder values**:
   - `your_mysql_password_here`: Your actual MySQL root password
   - `your_random_secret_key_here`: Generate a random string (can use online generator)

## Step 5: Test Database Connection

### Create a Test Script

Create `test-db.js` in the project root:

```javascript
const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'super_shop',
    });

    console.log('✅ Successfully connected to MySQL database!');
    
    // Test query
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM products');
    console.log(`✅ Found ${rows[0].count} products in database`);
    
    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();
```

### Run the Test

```bash
node test-db.js
```

If successful, you'll see:
```
✅ Successfully connected to MySQL database!
✅ Found 8 products in database
```

## Step 6: Install Dependencies

Make sure you have all required packages:

```bash
npm install
```

This installs:
- `mysql2` - MySQL client for Node.js
- `next` - Next.js framework
- Other dependencies

## Step 7: Start the Application

```bash
npm run dev
```

Visit: http://localhost:3000

## Step 8: Verify Everything Works

1. **Check the homepage**: Should display featured products
2. **Browse products**: Go to `/products`
3. **View product details**: Click on any product
4. **Test admin panel**: Go to `/admin` (should show products)

## Troubleshooting

### Error: "Access denied for user"

**Problem**: Wrong username or password

**Solution**:
1. Check your `.env.local` file
2. Verify MySQL credentials:
   ```bash
   mysql -u root -p
   ```
3. Try resetting MySQL root password if needed

### Error: "Unknown database 'super_shop'"

**Problem**: Database doesn't exist

**Solution**:
```sql
CREATE DATABASE super_shop;
```

### Error: "Can't connect to MySQL server"

**Problem**: MySQL server is not running

**Solution**:

**Windows**:
```bash
# Check if MySQL is running
sc query MySQL80

# Start MySQL service
net start MySQL80
```

**macOS**:
```bash
brew services start mysql
```

**Linux**:
```bash
sudo systemctl start mysql
sudo systemctl status mysql
```

### Error: "Connection refused"

**Problem**: MySQL is not accepting connections on the default port

**Solution**:
1. Check MySQL is running
2. Verify port (default is 3306)
3. Check firewall settings

### Error: "Table doesn't exist"

**Problem**: Database setup script wasn't run

**Solution**: Run the `lib/db-setup.sql` script again

### Error: "ER_NOT_SUPPORTED_AUTH_MODE"

**Problem**: MySQL authentication plugin issue

**Solution**:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

## Alternative: Using XAMPP/WAMP/MAMP

If you prefer an all-in-one solution:

### XAMPP (Windows/Mac/Linux)

1. Download from: https://www.apachefriends.org/
2. Install XAMPP
3. Start MySQL from XAMPP Control Panel
4. Access phpMyAdmin at: http://localhost/phpmyadmin
5. Create database `super_shop`
6. Import `lib/db-setup.sql` via phpMyAdmin

### MAMP (Mac)

1. Download from: https://www.mamp.info/
2. Install and start MAMP
3. Access phpMyAdmin
4. Create database and import SQL

## Security Best Practices

1. **Don't commit `.env.local`**: Already in `.gitignore`
2. **Use strong passwords**: For both MySQL and JWT secret
3. **Create dedicated user**: Instead of using root:
   ```sql
   CREATE USER 'shop_user'@'localhost' IDENTIFIED BY 'strong_password';
   GRANT ALL PRIVILEGES ON super_shop.* TO 'shop_user'@'localhost';
   FLUSH PRIVILEGES;
   ```
   Then use `shop_user` in your `.env.local`

4. **Limit database permissions**: Only grant necessary permissions

## Verification Checklist

- [ ] MySQL server is installed and running
- [ ] Database `super_shop` is created
- [ ] SQL setup script executed successfully
- [ ] `.env.local` file created with correct credentials
- [ ] Database connection test passes
- [ ] Application starts without errors
- [ ] Products display on homepage
- [ ] Admin panel shows products

## Next Steps

Once MySQL is configured:

1. ✅ Start adding real product images
2. ✅ Customize product data
3. ✅ Add more categories
4. ✅ Test the shopping cart
5. ✅ Test order placement

## Quick Reference Commands

```bash
# Start MySQL service (Windows)
net start MySQL80

# Start MySQL service (macOS/Linux)
sudo systemctl start mysql

# Connect to MySQL
mysql -u root -p

# Run SQL script
mysql -u root -p super_shop < lib/db-setup.sql

# Check MySQL version
mysql --version

# Check if MySQL is running (Linux)
sudo systemctl status mysql
```

## Need Help?

If you encounter issues:
1. Check the error message carefully
2. Verify MySQL is running
3. Check your `.env.local` credentials
4. Ensure database exists
5. Verify SQL script ran successfully

