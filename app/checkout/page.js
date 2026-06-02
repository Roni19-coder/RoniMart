"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { cart, clearCart } = useCart();
    const router = useRouter();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser =
            localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price,
        0
    );

    const shipping = cart.length > 0 ? 99 : 0;
    const total = subtotal + shipping;

    const handleOrder = async () => {
        if (
            !address.fullName ||
            !address.phone ||
            !address.address ||
            !address.city ||
            !address.state ||
            !address.pincode
        ) {
            toast.error("Please fill all address details");
            return;
        }

        const user = JSON.parse(
            localStorage.getItem("user")
        );

        if (!user) {
            toast.error("Please login first");
            return;
        }

        try {
            const response = await fetch(
                "/api/orders",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json",
                    },
                    body: JSON.stringify({
                        userId: user.id,
                        products: cart,
                        total,
                        address,
                    }),
                }
            );

            const data =
                await response.json();

            if (!response.ok) {
                toast.error(
                    data.message ||
                    "Failed to place order"
                );
                return;
            }

            toast.success(
                "Order placed successfully"
            );
            clearCart();

            setAddress({
                fullName: "",
                phone: "",
                address: "",
                city: "",
                state: "",
                pincode: "",
            });
            setTimeout(() => {
                router.push("/profile/orders");
            }, 1500);

        } catch (error) {
            toast.error(
                "Something went wrong"
            );
            console.log(error);
        }
    };

    const handlePayment = async () => {
        if (!user) {
            toast.error("Please login first");
            router.push("/login");
            return;
        }

        if (cart.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        try {
            const res = await fetch(
                "/api/create-order",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json",
                    },
                    body: JSON.stringify({
                        amount: total,
                    }),
                }
            );

            const order = await res.json();

            const options = {
                key: process.env
                    .NEXT_PUBLIC_RAZORPAY_KEY_ID,

                amount: order.amount,

                currency: order.currency,

                name: "RoniMart",

                description: "Order Payment",

                order_id: order.id,

                handler: async function () {
                    await handleOrder();
                },
            };

            const paymentObject =
                new window.Razorpay(options);

            paymentObject.open();

        } catch (error) {
            toast.error(
                "Payment initialization failed"
            );
            console.log(error);
        }
    };

    return (
        <main className="max-w-5xl mx-auto px-6 py-10">
            <h1 className="text-4xl font-bold mb-8">
                Checkout
            </h1>

            {/* Address Form */}
            <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800 mb-6">
                <h2 className="text-2xl font-semibold mb-6">
                    Shipping Address
                </h2>

                <div className="grid gap-4">

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={address.fullName}
                        onChange={(e) =>
                            setAddress({
                                ...address,
                                fullName:
                                    e.target.value,
                            })
                        }
                        className="px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <input
                        type="text"
                        placeholder="Phone Number"
                        value={address.phone}
                        onChange={(e) =>
                            setAddress({
                                ...address,
                                phone:
                                    e.target.value,
                            })
                        }
                        className="px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <textarea
                        rows={4}
                        placeholder="Address"
                        value={address.address}
                        onChange={(e) =>
                            setAddress({
                                ...address,
                                address:
                                    e.target.value,
                            })
                        }
                        className="px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <div className="grid md:grid-cols-3 gap-4">

                        <input
                            type="text"
                            placeholder="City"
                            value={address.city}
                            onChange={(e) =>
                                setAddress({
                                    ...address,
                                    city:
                                        e.target.value,
                                })
                            }
                            className="px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                        />

                        <input
                            type="text"
                            placeholder="State"
                            value={address.state}
                            onChange={(e) =>
                                setAddress({
                                    ...address,
                                    state:
                                        e.target.value,
                                })
                            }
                            className="px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                        />

                        <input
                            type="text"
                            placeholder="Pincode"
                            value={address.pincode}
                            onChange={(e) =>
                                setAddress({
                                    ...address,
                                    pincode:
                                        e.target.value,
                                })
                            }
                            className="px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                        />

                    </div>
                </div>
            </div>

            {cart.length === 0 ? (
                <div className="text-center py-20">
                    <h2 className="text-2xl mb-4">
                        Your cart is empty
                    </h2>

                    <Link
                        href="/products"
                        className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Products */}
                    <div className="md:col-span-2 bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">
                        <h2 className="text-2xl font-semibold mb-6">
                            Order Items
                        </h2>

                        <div className="space-y-4">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-4 border-b border-gray-700 pb-4"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-20 h-20 object-cover rounded"
                                    />

                                    <div className="flex-1">
                                        <h3 className="font-semibold">
                                            {item.title}
                                        </h3>

                                        <p className="text-indigo-500">
                                            ₹
                                            {item.price.toLocaleString(
                                                "en-IN"
                                            )}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800 h-fit">
                        <h2 className="text-2xl font-semibold mb-6">
                            Order Summary
                        </h2>

                        <div className="space-y-4">

                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>
                                    ₹
                                    {subtotal.toLocaleString(
                                        "en-IN"
                                    )}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>
                                    ₹
                                    {shipping.toLocaleString(
                                        "en-IN"
                                    )}
                                </span>
                            </div>

                            <hr className="border-gray-700" />

                            <div className="flex justify-between text-xl font-bold">
                                <span>Total</span>

                                <span className="text-indigo-500">
                                    ₹
                                    {total.toLocaleString(
                                        "en-IN"
                                    )}
                                </span>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={!user}
                                className="w-full mt-4 py-3 rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
                            >
                                {user
                                    ? "Proceed to Pay"
                                    : "Login to Pay"}
                            </button>

                        </div>
                    </div>

                </div>
            )}
        </main>
    );
}