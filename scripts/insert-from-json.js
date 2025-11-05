// Insert Products from JSON File
// Run with: node scripts/insert-from-json.js

const db = require('../lib/db').default;
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load environment variables
dotenv.config({ path: '.env.local' });

// Read products from JSON file
function loadProductsFromFile(filePath) {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading file:', error.message);
    return null;
  }
}

// Sample JSON file structure (create products.json in scripts folder)
const sampleProducts = [
  {
    "name": "Leather Jacket",
    "description": "Premium leather jacket",
    "price": 199.99,
    "discount_price": 179.99,
    "category_id": 1,
    "stock": 15,
    "featured": true,
    "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=800&fit=crop"
  },
  {
    "name": "Running Shoes",
    "description": "Comfortable running shoes",
    "price": 89.99,
    "discount_price": 79.99,
    "category_id": 2,
    "stock": 50,
    "featured": true,
    "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop"
  }
];

async function insertFromJSON(jsonFilePath = null) {
  console.log('Starting product insertion from JSON...\n');

  let products;

  if (jsonFilePath) {
    // Load from file
    products = loadProductsFromFile(jsonFilePath);
    if (!products) {
      console.error('Failed to load products from file');
      process.exit(1);
    }
  } else {
    // Use sample data
    products = sampleProducts;
    console.log('Using sample products (provide JSON file path to use custom data)\n');
  }

  try {
    let successCount = 0;
    let errorCount = 0;

    for (const product of products) {
      try {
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
            product.description || null,
            product.price,
            product.discount_price || null,
            product.category_id,
            product.stock || 0,
            product.featured ? 1 : 0,
            product.image_url || null,
          ]
        );

        console.log(`✅ Inserted: ${product.name} (ID: ${result.insertId})`);
        successCount++;
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  Skipped: ${product.name} (already exists)`);
        } else {
          console.error(`❌ Error inserting ${product.name}:`, error.message);
          errorCount++;
        }
      }
    }

    console.log(`\n✅ Successfully inserted: ${successCount} products`);
    if (errorCount > 0) {
      console.log(`❌ Errors: ${errorCount} products`);
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await db.end();
    process.exit(0);
  }
}

// Usage: node scripts/insert-from-json.js [path/to/products.json]
const jsonFilePath = process.argv[2];
insertFromJSON(jsonFilePath);

