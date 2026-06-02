import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="text-center">

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to{" "}
            <span className="text-indigo-500">
              RoniMart
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Discover premium products at unbeatable prices.
            Shop smarter, faster, and easier with RoniMart.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/products"
              className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              Shop Now
            </Link>

            <Link
              href="/categories"
              className="border border-gray-700 hover:border-indigo-500 px-6 py-3 rounded-lg font-semibold transition"
            >
              Explore Categories
            </Link>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-3">
              Fast Delivery
            </h3>

            <p className="text-gray-400">
              Get your products delivered quickly and safely.
            </p>
          </div>

          <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-3">
              Secure Payments
            </h3>

            <p className="text-gray-400">
              100% secure checkout with trusted payment gateways.
            </p>
          </div>

          <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-3">
              Quality Products
            </h3>

            <p className="text-gray-400">
              Carefully selected products from trusted sellers.
            </p>
          </div>

        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

      </section>
    </main>
  );
}