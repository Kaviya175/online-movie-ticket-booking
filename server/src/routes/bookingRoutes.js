import express from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { Booking } from "../models/Booking.js";
import { Show } from "../models/Show.js";

const router = express.Router();

function createTicketNumber() {
  return `CB${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 900 + 100)}`;
}

function createPaymentReference(paymentMethod) {
  const prefix = paymentMethod.replace(/\s/g, "").toUpperCase();
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
}

function createRefundReference() {
  return `REF-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
}

router.get("/mine", requireAuth, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: "show",
        populate: [{ path: "movie" }, { path: "theatre" }]
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
});

router.get("/", requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate({
        path: "show",
        populate: [{ path: "movie" }, { path: "theatre" }]
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { showId, seats, paymentMethod } = req.body;

    if (!showId || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({ message: "Show and seats are required" });
    }

    if (!["UPI", "Card", "Net Banking", "Wallet"].includes(paymentMethod)) {
      return res.status(400).json({ message: "Valid payment method is required" });
    }

    const show = await Show.findOneAndUpdate(
      { _id: showId, bookedSeats: { $nin: seats } },
      { $addToSet: { bookedSeats: { $each: seats } } },
      { new: true }
    );

    if (!show) {
      return res.status(409).json({ message: "One or more selected seats are no longer available" });
    }

    const createdBooking = await Booking.create({
      user: req.user._id,
      show: show._id,
      seats,
      totalAmount: seats.length * show.price,
      ticketNumber: createTicketNumber(),
      paymentMethod,
      paymentStatus: "paid",
      paymentReference: createPaymentReference(paymentMethod)
    });

    const booking = await Booking.findById(createdBooking._id).populate({
      path: "show",
      populate: [{ path: "movie" }, { path: "theatre" }]
    });

    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/cancel", requireAuth, async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed to cancel this booking" });
    }

    if (booking.status === "cancelled") {
      return res.status(409).json({ message: "Ticket is already cancelled and refunded" });
    }

    if (!booking.ticketNumber) {
      booking.ticketNumber = createTicketNumber();
    }

    if (!booking.paymentMethod) {
      booking.paymentMethod = "UPI";
    }

    if (!booking.paymentReference) {
      booking.paymentReference = createPaymentReference(booking.paymentMethod);
    }

    booking.status = "cancelled";
    booking.paymentStatus = "refunded";
    booking.refundReference = createRefundReference();
    booking.refundedAt = new Date();
    await booking.save();

    await Show.findByIdAndUpdate(booking.show, {
      $pull: { bookedSeats: { $in: booking.seats } }
    });

    const cancelledBooking = await Booking.findById(booking._id).populate({
      path: "show",
      populate: [{ path: "movie" }, { path: "theatre" }]
    });

    res.json(cancelledBooking);
  } catch (error) {
    next(error);
  }
});

export default router;
