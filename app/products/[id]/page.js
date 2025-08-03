'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { products as allProducts } from '@/app/staticData/db';
import Link from 'next/link';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/products/${id}`)
        .then((res) => res.json())
        .then(setProduct);
    }
  }, [id]);

  if (!product) return <div className="p-6 text-center">Loading...</div>;

  const relatedProducts = allProducts.filter((p) => p.id !== product.id);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      {/* Main product section */}
      <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row gap-8">
        {/* Left: Image + Buttons */}
        <div className="flex flex-col items-center md:w-1/2 space-y-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover rounded-lg"
          />
          <div className="flex gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md">
              Add to Cart
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
              Buy Now
            </button>
          </div>
        </div>

        {/* Right: Product details */}
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-lg text-gray-700">
            <strong>Price:</strong> ${product.price}
          </p>
          <p className="text-md text-gray-600">{product.description}</p>

          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>Brand:</strong> {product.brand || 'Unknown'}</p>
            <p><strong>Rating:</strong> {product.rating} ⭐ ({product.reviews} reviews)</p>
            <p><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>
            <p><strong>Product ID:</strong> {product.id}</p>
          </div>
        </div>
      </div>

      {/* Related products */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-40 object-cover rounded mb-3"
              />
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="text-gray-700 mb-2">${p.price}</p>
              <Link
                href={`/products/${p.id}`}
                className="inline-block bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
