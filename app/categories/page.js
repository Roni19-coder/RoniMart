import Link from "next/link";

const categories = [
  "electronics",
  "fashion",
  "footwear",
  "sports",
  "home-kitchen",
  "toys",
  "books",
];

export default function CategoriesPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
        Categories
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/categories/${category}`}
          >
            <div className="bg-[#1A1A1A] p-8 rounded-xl border border-gray-800 hover:border-indigo-500 transition cursor-pointer">
              <h2 className="text-2xl font-semibold capitalize">
                {category.replace("-", " & ")}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}