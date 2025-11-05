import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Super Shop</h1>
          <p className="text-xl mb-8">Discover amazing fashion at unbeatable prices</p>
          <Link href="/products" className="btn-primary text-lg px-8 py-3 inline-block">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {products.length === 0 && (
          <p className="text-center text-gray-500">No featured products available</p>
        )}
      </section>

      {/* Categories */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link href="/products?category=clothes" className="card text-center p-8">
              <div className="text-6xl mb-4">👕</div>
              <h3 className="text-2xl font-bold mb-2">Clothes</h3>
              <p className="text-gray-600">Browse our collection of fashionable clothing</p>
            </Link>
            <Link href="/products?category=shoes" className="card text-center p-8">
              <div className="text-6xl mb-4">👟</div>
              <h3 className="text-2xl font-bold mb-2">Shoes</h3>
              <p className="text-gray-600">Find the perfect pair of shoes for any occasion</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

