import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
      <p className="text-gray-600 mb-8">
        The product you are looking for does not exist or has been removed.
      </p>
      <Link href="/products" className="btn-primary">
        Browse All Products
      </Link>
    </div>
  );
}

