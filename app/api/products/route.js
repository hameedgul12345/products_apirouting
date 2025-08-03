import { products } from "@/app/staticData/db";
export async function GET() {
  return Response.json(products);
}

export async function POST(request) {
  const newProduct = await request.json();
  
  // Validate required fields
  if (!newProduct.id || !newProduct.name || !newProduct.price) {
    return new Response(JSON.stringify({ message: 'Missing required fields' }), { status: 400 });
  }



  // Check if product with the same ID already exists
  const existingProduct = products.find(p => p.id === newProduct.id);
  if (existingProduct) {
    return new Response(JSON.stringify({ message: 'Product with this ID already exists' }), { status: 409 });
  }

  // // Validate and sanitize input
  // newProduct.name = newProduct.name.trim();
  // newProduct.description = newProduct.description.trim();
  // newProduct.price = parseFloat(newProduct.price);
  // if (isNaN(newProduct.price) || newProduct.price < 0) {
  //   return new Response(JSON.stringify({ message: 'Invalid price' }), { status: 400 });
  // } 
  // newProduct.rating = parseFloat(newProduct.rating) || 0;
  // newProduct.reviews = parseInt(newProduct.reviews) || 0;
  // newProduct.stock = parseInt(newProduct.stock) || 0; 
  // newProduct.image = newProduct.image.trim();
  // newProduct.brand = newProduct.brand ? newProduct.brand.trim() : 'Unknown';
  // newProduct.id = newProduct.id.trim();
  // // Ensure ID is a string
  // if (typeof newProduct.id !== 'string') {
  //   return new Response(JSON.stringify({ message: 'Invalid ID format' }), { status: 400 });
  // }
  // // Ensure all fields are present
  // if (!newProduct.name || !newProduct.price || !newProduct.id) {
  //   return new Response(JSON.stringify({ message: 'Missing required fields' }), { status: 400 });
  // } 
  // // Ensure stock is a non-negative integer
  // if (newProduct.stock < 0 || !Number.isInteger(newProduct.stock)) {
  //   return new Response(JSON.stringify({ message: 'Stock must be a non-negative integer' }), { status: 400 });
  // }

  // // Ensure rating is a number between 0 and 5
  // if (newProduct.rating < 0 || newProduct.rating > 5 || isNaN(newProduct.rating)) {
  //   return new Response(JSON.stringify({ message: 'Rating must be a number between 0 and 5' }), { status: 400 });
  // }





  // Add the new product to the database (in-memory for this example)
  products.push(newProduct);
  
  return Response.json(newProduct, { status: 201 });
}