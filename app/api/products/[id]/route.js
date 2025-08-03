// app/api/products/[id]/route.js
import { products } from "@/app/staticData/db";
export async function GET(request, { params }) {
  const { id } = await params;
  const product = products.find(p => p.id === id);

  if (!product) {
    return new Response(JSON.stringify({ message: 'Product not found' }), { status: 404 });
  }

  return Response.json(product);
}
