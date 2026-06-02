import { products } from "@/data/products";
import Link from "next/link";
import AddToCart from "@/components/AddtoCart";

export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center py-20">
        Product Not Found
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-2 gap-10">

        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full rounded-xl"
          />
        </div>

        {/* Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-3xl font-bold text-indigo-500 mb-6">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="text-gray-400 mb-8">
            {product.description}
          </p>
          <div className="flex flex-col gap-4 w-1/2">
            <AddToCart product={product} />

            <button className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-lg">
              <Link href="/products">
                Back to Products
              </Link>
            </button>

            <button className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-lg">
              <Link href="/">
                Back to Home
              </Link>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}