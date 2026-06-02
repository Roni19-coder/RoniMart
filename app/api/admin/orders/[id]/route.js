import { NextResponse } from "next/server";

import connectDB from "@/lib/connectDB";
import Order from "@/models/Order";

export async function PATCH(
    request,
    { params }
) {
    try {
        await connectDB();

        const { id } = await params;

        const { status } =
            await request.json();

        const order =
            await Order.findByIdAndUpdate(
                id,
                { status },
                { new: true }
            );

        return NextResponse.json({
            success: true,
            order,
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