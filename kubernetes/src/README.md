# Super Shop - Full Stack E-Commerce Website

A modern, full-stack e-commerce website built with Next.js 14, TypeScript, MySQL, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog**: Browse products by category (Clothes, Shoes)
- 🛒 **Shopping Cart**: Add products to cart with quantity management
- 💳 **Checkout System**: Complete order placement with shipping information
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful, user-friendly interface with Tailwind CSS
- 🔐 **Admin Panel**: Manage products, categories, and inventory
- 🚀 **Server-Side Rendering**: Fast page loads with Next.js App Router

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MySQL
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MySQL server installed and running
- npm or yarn package manager

### Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up MySQL database**:
   - Create a MySQL database
   - Run the SQL script to create tables and insert sample data:
   ```bash
   mysql -u your_username -p your_database < lib/db-setup.sql
   ```
   Or manually execute the SQL commands in `lib/db-setup.sql`

4. **Configure environment variables**:
   - Copy `.env.local.example` to `.env.local`
   - Update the database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=super_shop
   JWT_SECRET=your_jwt_secret_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin panel
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout pages
│   ├── products/          # Product pages
│   └── page.tsx           # Home page
├── components/            # React components
├── lib/                   # Utilities and database setup
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Database Schema

The application uses the following main tables:

- **categories**: Product categories (Clothes, Shoes)
- **products**: Product information
- **users**: User accounts (for future authentication)
- **cart**: Shopping cart items
- **orders**: Order information
- **order_items**: Individual items in each order

## Features in Detail

### Product Management
- Browse all products or filter by category
- View product details with images and descriptions
- Featured products on homepage

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart using localStorage
- Real-time cart count in navbar

### Checkout Process
- Shipping information form
- Payment method selection
- Order confirmation
- Stock management (automatically updates on order)

### Admin Panel
- Add new products
- Edit existing products
- Delete products
- Manage product details (price, stock, featured status)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Future Enhancements

- User authentication and accounts
- Order history for users
- Product reviews and ratings
- Payment gateway integration
- Email notifications
- Advanced search and filtering
- Wishlist functionality
- Product variants (sizes, colors)

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please open an issue on the repository or contact the development team.

