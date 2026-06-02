import { NextResponse } from "next/server";

import connectDB from "@/lib/connectDB";
import Order from "@/models/Order";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const totalOrders =
      await Order.countDocuments();

    const totalUsers =
      await User.countDocuments();

    const pendingOrders =
      await Order.countDocuments({
        status: "Pending",
      });

    const orders =
      await Order.find();

    const revenue = orders.reduce(
      (sum, order) =>
        sum + order.total,
      0
    );

    return NextResponse.json({
      totalOrders,
      totalUsers,
      pendingOrders,
      revenue,
    });

  } catch (error) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}