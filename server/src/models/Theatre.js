import mongoose from "mongoose";

const theatreSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    totalSeats: { type: Number, required: true, default: 60 }
  },
  { timestamps: true }
);

export const Theatre = mongoose.model("Theatre", theatreSchema);
