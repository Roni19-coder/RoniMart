"use client";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
    const { cart, removeFromCart } = useCart();
    const { addToWishlist } = useWishlist();

    const total = cart.reduce(
        (sum, item) => sum + item.price,
        0
    );

    return (
        <>
            <main className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-4xl font-bold mb-8">
                    Shopping Cart
                </h1>

                {cart.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <div className="space-y-4">
                        {cart.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#1A1A1A] p-4 rounded-xl flex flex-col sm:flex-row items-center gap-4"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-24 h-24 object-cover rounded"
                                />

                                <div className="flex flex-col sm:flex-row justify-between w-full px-4 gap-4">
                                    <div>
                                        <h2 className="font-semibold">
                                            {item.title}
                                        </h2>

                                        <p className="text-indigo-500">
                                            ₹{item.price.toLocaleString("en-IN")}
                                        </p>
                                    </div>

                                    <div className="flex gap-3 mt-3 sm:mt-0">
                                        <button
                                            onClick={() =>
                                                addToWishlist(item)
                                            }
                                            className="flex items-center gap-2 hover:bg-pink-700 px-4 py-2 rounded-full"
                                        >
                                            <Heart className="w-4 h-4" />
                                        </button>

                                        <button
                                            onClick={() =>
                                                removeFromCart(
                                                    item.id
                                                )
                                            }
                                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {cart.length > 0 && (
                <div className="mt-8 px-6 py-6 flex flex-col sm:flex-row justify-around items-center gap-4">
                    <div>
                        <p className="text-gray-400">
                            Total
                        </p>

                        <h2 className="text-3xl font-bold text-indigo-500">
                            ₹{total.toLocaleString("en-IN")}
                        </h2>
                    </div>

                    <Link
                        href="/checkout"
                        className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold"
                    >
                        Checkout
                    </Link>
                </div>
            )}
        </>
    );
}