// Bulk Insert Products Script
// Run with: node scripts/insert-products.js

const db = require('../lib/db').default;
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: '.env.local' });

// Sample products to insert
const productsToInsert = [
  {
    name: 'Red Hoodie',
    description: 'Comfortable red hoodie perfect for casual wear',
    price: 59.99,
    discount_price: 49.99,
    category_id: 1, // Clothes
    stock: 40,
    featured: true,
    image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop',
  },
  {
    name: 'Black Boots',
    description: 'Stylish black boots for all occasions',
    price: 119.99,
    discount_price: 99.99,
    category_id: 2, // Shoes
    stock: 25,
    featured: true,
    image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop',
  },
  {
    name: 'Green Sweater',
    description: 'Warm green sweater for winter',
    price: 49.99,
    discount_price: null,
    category_id: 1, // Clothes
    stock: 35,
    featured: false,
    image_url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop',
  },
];

async function insertProducts() {
  console.log('Starting bulk product insertion...\n');

  try {
    for (const product of productsToInsert) {
      // Generate slug from name
      const slug = product.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const [result] = await db.execute(
        `INSERT INTO products (name, slug, description, price, discount_price, category_id, stock, featured, image_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.name,
          slug,
          product.description,
          product.price,
          product.discount_price,
          product.category_id,
          product.stock,
          product.featured ? 1 : 0,
          product.image_url,
        ]
      );

      console.log(`✅ Inserted: ${product.name} (ID: ${result.insertId})`);
    }

    console.log(`\n✅ Successfully inserted ${productsToInsert.length} products!`);
  } catch (error) {
    console.error('❌ Error inserting products:', error.message);
    if (error.code === 'ER_DUP_ENTRY') {
      console.error('   Product with this slug already exists');
    }
  } finally {
    // Close all connections in the pool
    await db.end();
    process.exit(0);
  }
}

insertProducts();

