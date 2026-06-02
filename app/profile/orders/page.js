"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const user = JSON.parse(
            localStorage.getItem("user")
        );

        if (!user) return;

        fetch(
            `/api/orders?userId=${user.id}`
        )
            .then((res) => res.json())
            .then((data) =>
                setOrders(data.orders || [])
            );
    }, []);

    return (
        <main className="max-w-6xl mx-auto px-6 py-10">
            <h1 className="text-4xl font-bold mb-8">
                My Orders
            </h1>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <Link
                            href={`/profile/orders/${order._id}`}
                            key={order._id}
                            className="block bg-[#1A1A1A] p-6 rounded-xl border border-gray-800 hover:border-indigo-500 transition"
                        >
                            <div className="flex justify-between">
                                <div>
                                    <h2 className="font-semibold">
                                        Order #{order._id.slice(-6)}
                                    </h2>

                                    <p className="text-gray-400">
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString()}
                                    </p>
                                </div>

                                <div>
                                    <span className="text-yellow-500">
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h3 className="font-semibold mb-2">
                                    Products
                                </h3>

                                {order.products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="text-gray-400"
                                    >
                                        <span>{product.title}</span>
                                    </div>
                                ))}
                                <p className="mt-4 text-indigo-500 font-bold">
                                    ₹{order.total.toLocaleString("en-IN")}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </main>
    );
}