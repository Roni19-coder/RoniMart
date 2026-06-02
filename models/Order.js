import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: String,

    products: [
      {
        id: Number,
        title: String,
        price: Number,
        image: String,
      },
    ],

    address: {
      fullName: String,
      phone: String,
      address: String,
      city: String,
      state: String,
      pincode: String,
    },

    total: Number,

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Order ||
  mongoose.model("Order", orderSchema);