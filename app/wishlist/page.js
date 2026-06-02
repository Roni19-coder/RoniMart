"use client";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
        Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-gray-800"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h2 className="font-semibold">
                  {item.title}
                </h2>

                <p className="text-indigo-500 font-bold mt-2">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

                <button
                  onClick={() =>
                    removeFromWishlist(item.id)
                  }
                  className="mt-4 w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg"
                >
                  Remove
                </button>
                <button
                  onClick={() =>
                    addToCart(item)
                  }
                  className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}