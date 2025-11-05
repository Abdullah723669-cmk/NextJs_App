import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/products';
import db from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ids = searchParams.get('ids');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');

    if (ids) {
      // Get products by IDs
      const productIds = ids.split(',').map(id => parseInt(id));
      const placeholders = productIds.map(() => '?').join(',');
      const [rows] = await db.execute(
        `SELECT p.*, c.name as category_name, c.slug as category_slug
         FROM products p
         JOIN categories c ON p.category_id = c.id
         WHERE p.id IN (${placeholders})`,
        productIds
      );

      const products = (rows as any[]).map(row => ({
        ...row,
        category: {
          id: row.category_id,
          name: row.category_name,
          slug: row.category_slug,
        }
      }));

      return NextResponse.json(products);
    }

    // Get products with filters
    const products = await getProducts(
      category || undefined,
      featured === 'true' ? true : undefined
    );

    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

