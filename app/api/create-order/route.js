import { NextResponse } from "next/server";
import razorpay from "@/lib/razorpay";

export async function POST(request) {
  try {
    const { amount } = await request.json();

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}