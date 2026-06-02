import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default async function CategoryPage({ params }) {
  const { category } = await params;

  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8 capitalize">
        {category.replace("-", " & ")}
      </h1>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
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