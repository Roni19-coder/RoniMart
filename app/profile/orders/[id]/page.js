"use client";

import { useEffect, useState } from "react";
import {use} from "react";

export default function OrderDetails({
  params,
}) {
    const {id} = use(params);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order));
  }, [id]);

  if (!order) {
    return (
      <div className="text-center py-20">
        Loading...
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-8">
        Order Details
      </h1>

      <div className="bg-[#1A1A1A] p-6 rounded-xl border border-gray-800">

        <div className="mb-6">
          <h2 className="font-semibold">
            Order ID
          </h2>

          <p className="text-gray-400">
            {order._id}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold">
            Status
          </h2>

          <p className="text-yellow-500">
            {order.status}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold mb-3">
            Products
          </h2>

          {order.products.map(
            (product) => (
              <div
                key={product.id}
                className="flex justify-between mb-2"
              >
                <span>
                  {product.title}
                </span>

                <span>
                  ₹
                  {product.price.toLocaleString(
                    "en-IN"
                  )}
                </span>
              </div>
            )
          )}
        </div>

        <div className="mb-6">
          <h2 className="font-semibold mb-3">
            Shipping Address
          </h2>

          <p>
            {order.address.fullName}
          </p>

          <p>
            {order.address.phone}
          </p>

          <p>
            {order.address.address}
          </p>

          <p>
            {order.address.city},{" "}
            {order.address.state}
          </p>

          <p>
            {order.address.pincode}
          </p>
        </div>

        <div>
          <h2 className="font-semibold">
            Total
          </h2>

          <p className="text-2xl text-indigo-500 font-bold">
            ₹
            {order.total.toLocaleString(
              "en-IN"
            )}
          </p>
        </div>

      </div>

    </main>
  );
}