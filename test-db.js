// Test MySQL Database Connection
// Run with: node test-db.js

const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  console.log('Testing MySQL database connection...\n');
  
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'super_shop',
    });

    console.log('✅ Successfully connected to MySQL database!');
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`   Database: ${process.env.DB_NAME || 'super_shop'}\n`);
    
    // Test queries
    console.log('Testing database tables...\n');
    
    // Check products
    const [products] = await connection.execute('SELECT COUNT(*) as count FROM products');
    console.log(`✅ Products table: ${products[0].count} products found`);
    
    // Check categories
    const [categories] = await connection.execute('SELECT COUNT(*) as count FROM categories');
    console.log(`✅ Categories table: ${categories[0].count} categories found`);
    
    // List categories
    const [catList] = await connection.execute('SELECT name FROM categories');
    console.log(`   Categories: ${catList.map(c => c.name).join(', ')}`);
    
    // Sample products
    const [sampleProducts] = await connection.execute('SELECT name, price FROM products LIMIT 3');
    console.log('\n📦 Sample products:');
    sampleProducts.forEach(p => {
      console.log(`   - ${p.name}: $${p.price}`);
    });
    
    await connection.end();
    console.log('\n✅ All tests passed! Database is configured correctly.');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database connection failed!');
    console.error(`   Error: ${error.message}\n`);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('💡 Check your .env.local file:');
      console.log('   - Verify DB_USER and DB_PASSWORD are correct');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('💡 Database does not exist. Run the SQL setup script:');
      console.log('   mysql -u root -p super_shop < lib/db-setup.sql');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('💡 MySQL server is not running. Start it first.');
    } else if (error.code === 'ETIMEDOUT') {
      console.log('💡 Cannot connect to MySQL server. Check DB_HOST in .env.local');
    }
    
    console.log('\n📖 See MYSQL_SETUP.md for detailed setup instructions.\n');
    process.exit(1);
  }
}

testConnection();

