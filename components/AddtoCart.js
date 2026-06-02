"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCart({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-lg"
    >
      Add to Cart
    </button>
  );
}