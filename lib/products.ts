import db from './db';
import { Product, Category } from '@/types';

export async function getProducts(categorySlug?: string, featured?: boolean): Promise<Product[]> {
  try {
    let query = `
      SELECT p.*, c.name as category_name, c.slug as category_slug
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (categorySlug) {
      query += ' AND c.slug = ?';
      params.push(categorySlug);
    }

    if (featured) {
      query += ' AND p.featured = ?';
      params.push(true);
    }

    query += ' ORDER BY p.created_at DESC';

    const [rows] = await db.execute(query, params);
    return (rows as any[]).map(row => ({
      ...row,
      category: {
        id: row.category_id,
        name: row.category_name,
        slug: row.category_slug,
      }
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return getProducts(undefined, true);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const [rows] = await db.execute(
      `SELECT p.*, c.name as category_name, c.slug as category_slug
       FROM products p
       JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ?`,
      [slug]
    );

    const products = rows as any[];
    if (products.length === 0) return null;

    const row = products[0];
    return {
      ...row,
      category: {
        id: row.category_id,
        name: row.category_name,
        slug: row.category_slug,
      }
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const [rows] = await db.execute('SELECT * FROM categories ORDER BY name');
    return rows as Category[];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

