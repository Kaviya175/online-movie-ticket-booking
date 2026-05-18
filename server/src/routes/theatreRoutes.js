import express from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { Theatre } from "../models/Theatre.js";

const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    const theatres = await Theatre.find().sort({ city: 1, name: 1 });
    res.json(theatres);
  } catch (error) {
    next(error);
  }
});

router.post("/", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const theatre = await Theatre.create(req.body);
    res.status(201).json(theatre);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const theatre = await Theatre.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!theatre) return res.status(404).json({ message: "Theatre not found" });
    res.json(theatre);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);
    if (!theatre) return res.status(404).json({ message: "Theatre not found" });
    res.json({ message: "Theatre deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;
