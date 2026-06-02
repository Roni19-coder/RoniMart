import { NextResponse } from "next/server";

import connectDB from "@/lib/connectDB";
import Order from "@/models/Order";

export async function POST(request) {
  try {
    await connectDB();
    const {
      userId,
      products,
      total,
      address,
    } = await request.json();

    await Order.create({
      userId,
      products,
      total,
      address,
    });

    return NextResponse.json({
      success: true,
      message: "Order placed successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    await connectDB();

    const userId =
      request.nextUrl.searchParams.get(
        "userId"
      );

    const orders = await Order.find({
      userId,
    }).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      orders,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}