// Insert Category Script
// Run with: node scripts/insert-category.js "Category Name" "description"

const db = require('../lib/db').default;
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

async function insertCategory(name, description = null) {
  if (!name) {
    console.error('❌ Category name is required');
    console.log('Usage: node scripts/insert-category.js "Category Name" "description"');
    process.exit(1);
  }

  // Generate slug from name
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  try {
    const [result] = await db.execute(
      `INSERT INTO categories (name, slug, description)
       VALUES (?, ?, ?)`,
      [name, slug, description]
    );

    console.log(`✅ Category inserted: ${name} (ID: ${result.insertId}, Slug: ${slug})`);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      console.error(`❌ Category "${name}" already exists`);
    } else {
      console.error('❌ Error:', error.message);
    }
  } finally {
    await db.end();
    process.exit(0);
  }
}

const categoryName = process.argv[2];
const categoryDescription = process.argv[3] || null;

insertCategory(categoryName, categoryDescription);

