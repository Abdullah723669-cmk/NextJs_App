import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

function generateSessionId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, shippingAddress, paymentMethod, totalAmount } = body;

    if (!items || !shippingAddress || !totalAmount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate session ID for guest users
    const sessionId = generateSessionId();

    // Create order
    const [orderResult] = await db.execute(
      `INSERT INTO orders (session_id, total_amount, shipping_address, payment_method, status)
       VALUES (?, ?, ?, ?, 'pending')`,
      [sessionId, totalAmount, shippingAddress, paymentMethod || 'card']
    );

    const orderId = (orderResult as any).insertId;

    // Create order items
    for (const item of items) {
      // Get product price
      const [productRows] = await db.execute(
        'SELECT price, discount_price FROM products WHERE id = ?',
        [item.product_id]
      );
      const product = (productRows as any[])[0];
      const price = product.discount_price || product.price;

      await db.execute(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.quantity, price]
      );

      // Update product stock
      await db.execute(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    return NextResponse.json({
      success: true,
      orderId,
      message: 'Order placed successfully',
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

