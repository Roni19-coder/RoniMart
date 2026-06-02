"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const [user, setUser] = useState(null);

    const { cart } = useCart();
    const { wishlist } = useWishlist();

    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            router.push("/login");
            return;
        }

        setUser(JSON.parse(storedUser));
    }, [router]);

    if (!user) {
        return (
            <div className="text-center py-20">
                Loading...
            </div>
        );
    }

    return (
        <main className="max-w-4xl mx-auto px-6 py-12">

            <h1 className="text-4xl font-bold mb-8">
                My Profile
            </h1>

            <div className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-8">

                <div className="space-y-4">

                    <div>
                        <p className="text-gray-400">Name</p>
                        <h2 className="text-xl font-semibold">
                            {user.name}
                        </h2>
                    </div>

                    <div>
                        <p className="text-gray-400">Email</p>
                        <h2 className="text-xl font-semibold">
                            {user.email}
                        </h2>
                    </div>

                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-10">
                    <Link href='/cart' className="bg-[#2A2A2A] p-6 rounded-xl">
                        <p className="text-gray-400 mb-2">
                            Cart Items
                        </p>

                        <h2 className="text-3xl font-bold text-indigo-500">
                            {cart.length}
                        </h2>
                    </Link>

                    <Link href='/wishlist' className="bg-[#2A2A2A] p-6 rounded-xl">
                        <p className="text-gray-400 mb-2">
                            Wishlist Items
                        </p>

                        <h2 className="text-3xl font-bold text-pink-500">
                            {wishlist.length}
                        </h2>
                    </Link>

                </div>

            </div>

        </main>
    );
}