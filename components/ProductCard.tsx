'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.image_url || '/placeholder-product.jpg';
  const finalPrice = product.discount_price || product.price;

  return (
    <Link href={`/products/${product.slug}`} className="card">
      <div className="relative h-64 bg-gray-200">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          unoptimized
        />
        {product.discount_price && (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
            Sale
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center justify-between">
          <div>
            {product.discount_price ? (
              <div>
                <span className="text-xl font-bold text-primary">${product.discount_price}</span>
                <span className="text-sm text-gray-500 line-through ml-2">${product.price}</span>
              </div>
            ) : (
              <span className="text-xl font-bold text-primary">${product.price}</span>
            )}
          </div>
          {product.stock > 0 ? (
            <span className="text-sm text-green-600">In Stock</span>
          ) : (
            <span className="text-sm text-red-600">Out of Stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}

