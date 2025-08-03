"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="p-6">
      <div className="flex flex-row justify-between items-center">
      
        <h1 className="text-3xl font-bold mb-6 text-center">All Products</h1>

       <Link href="/products/addProduct" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm font-medium">
          Add New Product
       </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{p.name}</h2>
              <p className="text-gray-600 text-sm mb-2">${p.price}</p>
              <p className="text-gray-500 text-sm mb-4">{p.description}</p>
              <Link
                href={`/products/${p.id}`}
                className="inline-block bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm font-medium"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
