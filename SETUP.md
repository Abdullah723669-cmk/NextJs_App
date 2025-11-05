# Setup Instructions

## Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup

#### Option A: Using MySQL Command Line
```bash
mysql -u your_username -p
```
Then run the SQL commands from `lib/db-setup.sql`:
```sql
CREATE DATABASE IF NOT EXISTS super_shop;
USE super_shop;
-- Then copy and paste the rest of the SQL commands from lib/db-setup.sql
```

#### Option B: Using a MySQL Client (phpMyAdmin, MySQL Workbench, etc.)
1. Create a new database named `super_shop`
2. Import or execute the SQL commands from `lib/db-setup.sql`

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=super_shop
JWT_SECRET=your_random_secret_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Important**: Replace the placeholder values with your actual MySQL credentials.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Data

The database setup script includes sample data:
- 2 categories: Clothes and Shoes
- 8 sample products across both categories

## Admin Panel

Access the admin panel at: `/admin`

You can:
- Add new products
- Edit existing products
- Delete products
- Manage product details (price, stock, featured status)

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check your `.env.local` credentials
- Ensure the database `super_shop` exists
- Verify the user has proper permissions

### Port Already in Use
If port 3000 is already in use, you can specify a different port:
```bash
PORT=3001 npm run dev
```

### Image Loading Issues
- Product images are loaded from URLs stored in the database
- For local testing, you can use placeholder image services like:
  - `https://via.placeholder.com/400`
  - `https://picsum.photos/400/400`

## Next Steps

1. Customize the design by editing Tailwind CSS classes
2. Add product images by updating the `image_url` field in the database
3. Configure payment gateway integration (currently uses mock payment)
4. Add user authentication for order history
5. Deploy to production (Vercel, AWS, etc.)

