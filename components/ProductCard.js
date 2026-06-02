"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({
    id,
    image,
    title,
    price,
}) {
    const { addToCart } = useCart();
    const { addToWishlist } = useWishlist();
    return (
        <div className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-gray-800 hover:border-indigo-500 transition flex flex-col">
            <Link href={`/products/${id}`}>
                <div className="h-64 overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-lg mb-2">
                    {title}
                </h3>

                <p className="text-indigo-500 text-xl font-bold">
                    ₹{price.toLocaleString("en-IN")}
                </p>

                <div className="mt-auto pt-4">
                    <button onClick={() => addToCart({
                        id,
                        title,
                        price,
                        image,
                    })}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg transition">
                        Add to Cart
                    </button>
                    <button
                        onClick={() =>
                            addToWishlist({
                                id,
                                title,
                                price,
                                image,
                            })
                        }
                        className="w-full mt-2 border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white py-2 rounded-lg transition"
                    >
                        Add to Wishlist
                    </button>
                </div>
            </div>

        </div>
    );
}