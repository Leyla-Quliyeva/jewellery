import express from "express";
import rateLimit from "express-rate-limit";
import { createMessage } from "../controllers/contactController.js";

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 saat
  max: 5, // hər IP üçün 5 mesaj
  message: { message: "Too many messages, please try again later" },
});

router.post("/", contactLimiter, createMessage);

export default router;