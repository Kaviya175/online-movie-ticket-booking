import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    show: { type: mongoose.Schema.Types.ObjectId, ref: "Show", required: true },
    seats: [{ type: String, required: true }],
    totalAmount: { type: Number, required: true },
    ticketNumber: { type: String, unique: true, sparse: true },
    paymentMethod: { type: String, enum: ["UPI", "Card", "Net Banking", "Wallet"], default: "UPI" },
    paymentStatus: { type: String, enum: ["paid", "refunded"], default: "paid" },
    paymentReference: { type: String },
    refundReference: { type: String },
    refundedAt: { type: Date },
    status: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" }
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);
