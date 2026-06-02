import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default async function ProductsPage({
  searchParams,
}) {
  const params = await searchParams;

  const query = params?.search || "";

  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-4">
        All Products
      </h1>

      {query && (
        <p className="mb-8 text-gray-400">
          Search Results for:
          <span className="text-indigo-500 ml-2">
            {query}
          </span>
        </p>
      )}

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-xl">
          No products found.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>
      )}
    </main>
  );
}