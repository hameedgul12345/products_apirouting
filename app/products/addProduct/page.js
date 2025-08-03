'use client';
import { useState } from 'react';

export default function AddProductPage() {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    price: '',
    brand: '',
    description: '',
    image: '',
    rating: '',
    reviews: '',
    stock: '',
  });
  const [submittedProduct, setSubmittedProduct] = useState(null);

  const handleChange = (e) => {
   const input = e.target;
   const name = input.name;
   const value = input.value;

   setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Build the product object
    const product = {
      id: formData.id,
      name: formData.name,
      price: Number(formData.price),
      brand: formData.brand,
      description: formData.description,
      image: formData.image,
      rating: parseFloat(formData.rating),
      reviews: Number(formData.reviews),
      stock: Number(formData.stock),
    };
    // Save to state (you could also send to your API here)
    setSubmittedProduct(product);

    fetch('/api/products', {
      method: 'POST', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('Product added:', data);
        // Optionally reset form after submission
        setFormData({
          id: '',
          name: '',
          price: '',
          brand: '',
          description: '',
          image: '',
          rating: '',
          reviews: '',
          stock: '',
        });
      })
      .catch((error) => { 
        console.error('Error adding product:', error);
      });
    // Reset form?
    // setFormData({ id:'',name:'',price:'',brand:'',description:'',image:'',rating:'',reviews:'',stock:'' });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Add New Product</h1>

     <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl shadow-md">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Product ID</label>
      <input
        type="text"
        name="id"
        value={formData.id}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
      <input
        type="text"
        name="brand"
        value={formData.brand}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
      <input
        type="number"
        step="0.1"
        name="rating"
        value={formData.rating}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Reviews</label>
      <input
        type="number"
        name="reviews"
        value={formData.reviews}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
      <input
        type="number"
        name="stock"
        value={formData.stock}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
      <input
        type="text"
        name="image"
        value={formData.image}
        onChange={handleChange}
        className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />
    </div>
  </div>

  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
    <textarea
      name="description"
      value={formData.description}
      onChange={handleChange}
      rows="4"
      className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      required
    />
  </div>

  <button
    type="submit"
    className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 w-full"
  >
    Submit Product
  </button>
</form>

    </div>
  );
}
