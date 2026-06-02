"use client"

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminPage() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetch("/api/admin/stats")
            .then((res) => res.json())
            .then((data) => setStats(data));
    }, []);
    return (
        <main className="max-w-7xl mx-auto px-6 py-10">
            <h1 className="text-4xl font-bold mb-8">
                Admin Dashboard
            </h1>

            <div className="grid md:grid-cols-4 gap-6 mb-6">

                <div className="bg-[#1A1A1A] p-6 rounded-xl">
                    <p className="text-gray-400">
                        Total Orders
                    </p>

                    <h2 className="text-3xl font-bold text-indigo-500">
                        {stats?.totalOrders || 0}
                    </h2>
                </div>

                <div className="bg-[#1A1A1A] p-6 rounded-xl">
                    <p className="text-gray-400">
                        Revenue
                    </p>

                    <h2 className="text-3xl font-bold text-green-500">
                        ₹{stats?.revenue?.toLocaleString("en-IN") || 0}
                    </h2>
                </div>

                <div className="bg-[#1A1A1A] p-6 rounded-xl">
                    <p className="text-gray-400">
                        Users
                    </p>

                    <h2 className="text-3xl font-bold text-yellow-500">
                        {stats?.totalUsers || 0}
                    </h2>
                </div>

                <div className="bg-[#1A1A1A] p-6 rounded-xl">
                    <p className="text-gray-400">
                        Pending Orders
                    </p>

                    <h2 className="text-3xl font-bold text-red-500">
                        {stats?.pendingOrders || 0}
                    </h2>
                </div>

            </div>
            <Link
                href="/admin/orders"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg transition"
            >
                Manage Orders
            </Link>
        </main>
    );
}