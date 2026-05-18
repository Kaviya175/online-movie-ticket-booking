import mongoose from "mongoose";

const showSchema = new mongoose.Schema(
  {
    movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
    theatre: { type: mongoose.Schema.Types.ObjectId, ref: "Theatre", required: true },
    startsAt: { type: Date, required: true },
    price: { type: Number, required: true, min: 0 },
    bookedSeats: [{ type: String }]
  },
  { timestamps: true }
);

export const Show = mongoose.model("Show", showSchema);
