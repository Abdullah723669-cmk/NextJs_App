import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    // Test basic connection
    const [products] = await db.execute('SELECT COUNT(*) as count FROM products');
    const [categories] = await db.execute('SELECT COUNT(*) as count FROM categories');
    
    const productCount = (products as any[])[0].count;
    const categoryCount = (categories as any[])[0].count;

    // Get database info
    const [dbInfo] = await db.execute('SELECT DATABASE() as db_name');
    const dbName = (dbInfo as any[])[0].db_name;

    return NextResponse.json({
      connected: true,
      status: 'success',
      database: dbName,
      tables: {
        products: {
          count: productCount,
          status: 'OK',
        },
        categories: {
          count: categoryCount,
          status: 'OK',
        },
      },
      message: 'Successfully connected to MySQL database',
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        connected: false,
        status: 'error',
        error: error.message,
        code: error.code,
        message: 'Failed to connect to MySQL database',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

