"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetch("/api/admin/orders")
            .then((res) => res.json())
            .then((data) => setOrders(data.orders));
    }, []);
    const updateStatus = async (
        id,
        status
    ) => {
        try {
            const response = await fetch(
                `/api/admin/orders/${id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type":
                            "application/json",
                    },
                    body: JSON.stringify({
                        status,
                    }),
                }
            );

            const data =
                await response.json();

            if (!response.ok) {
                return;
            }
            toast.success(
                "Order status updated"
            );


            setOrders((prev) =>
                prev.map((order) =>
                    order._id === id
                        ? {
                            ...order,
                            status,
                        }
                        : order
                )
            );
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-4xl font-bold mb-8">
                Manage Orders
            </h1>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse">

                    <thead>
                        <tr className="bg-[#1A1A1A]">
                            <th className="p-4 text-left">
                                Order ID
                            </th>

                            <th className="p-4 text-left">
                                Total
                            </th>

                            <th className="p-4 text-left">
                                Status
                            </th>

                            <th className="p-4 text-left">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr
                                key={order._id}
                                className="border-b border-gray-800"
                            >
                                <td className="p-4">
                                    {order._id.slice(-6)}
                                </td>

                                <td className="p-4">
                                    ₹{order.total}
                                </td>

                                <td className="p-4">
                                    {order.status}
                                </td>

                                <td className="p-4">
                                    <select
                                        value={order.status}
                                        onChange={(e) =>
                                            updateStatus(
                                                order._id,
                                                e.target.value
                                            )
                                        }
                                        className="
            bg-[#2A2A2A]
            border border-gray-700
            rounded-lg
            px-3 py-2
        "
                                    >
                                        <option value="Pending">
                                            Pending
                                        </option>

                                        <option value="Processing">
                                            Processing
                                        </option>

                                        <option value="Shipped">
                                            Shipped
                                        </option>

                                        <option value="Delivered">
                                            Delivered
                                        </option>

                                        <option value="Cancelled">
                                            Cancelled
                                        </option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </main>
    );
}