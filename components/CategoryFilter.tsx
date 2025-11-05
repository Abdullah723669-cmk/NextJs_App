'use client';

import Link from 'next/link';
import { Category } from '@/types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory?: string;
}

export default function CategoryFilter({ categories, selectedCategory }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <Link
        href="/products"
        className={`px-4 py-2 rounded-lg transition-colors ${
          !selectedCategory
            ? 'bg-primary text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        All
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/products?category=${category.slug}`}
          className={`px-4 py-2 rounded-lg transition-colors ${
            selectedCategory === category.slug
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}

