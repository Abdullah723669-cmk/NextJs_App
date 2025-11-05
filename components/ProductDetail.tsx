'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/types';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  const imageUrl = product.image_url || '/placeholder-product.jpg';
  const finalPrice = product.discount_price || product.price;

  const addToCart = () => {
    if (product.stock === 0) {
      setMessage('This product is out of stock');
      return;
    }

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item.product_id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        product_id: product.id,
        quantity: quantity,
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Dispatch event to update cart count
    window.dispatchEvent(new Event('cartUpdated'));
    
    setMessage('Product added to cart!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          
          {product.category && (
            <p className="text-gray-600 mb-4">
              Category: <span className="font-semibold">{product.category.name}</span>
            </p>
          )}

          <div className="mb-6">
            {product.discount_price ? (
              <div>
                <span className="text-4xl font-bold text-primary">${product.discount_price}</span>
                <span className="text-xl text-gray-500 line-through ml-4">${product.price}</span>
                <span className="ml-4 bg-red-500 text-white px-3 py-1 rounded text-sm font-semibold">
                  Sale
                </span>
              </div>
            ) : (
              <span className="text-4xl font-bold text-primary">${product.price}</span>
            )}
          </div>

          {product.description && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-gray-700">{product.description}</p>
            </div>
          )}

          <div className="mb-6">
            <p className="mb-2">
              Stock: {product.stock > 0 ? (
                <span className="text-green-600 font-semibold">In Stock ({product.stock} available)</span>
              ) : (
                <span className="text-red-600 font-semibold">Out of Stock</span>
              )}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block mb-2 font-semibold">Quantity:</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={addToCart}
            disabled={product.stock === 0}
            className={`btn-primary text-lg px-8 py-3 w-full mb-4 ${
              product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>

          {message && (
            <div className={`p-3 rounded ${
              message.includes('added') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

