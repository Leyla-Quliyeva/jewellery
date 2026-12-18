import express from "express";
import { rateLimit } from "express-rate-limit";import {
  createMessage,
  getMessages,
  markMessageRead,
  deleteMessage,
} from "../controllers/contactController.js";
import { authMiddleware, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 saat
  max: 5, // hər IP üçün 5 mesaj
  message: { message: "Too many messages, please try again later" },
});

router.post("/", contactLimiter, createMessage);

router.get("/", authMiddleware, adminOnly, getMessages);
router.patch("/:id/read", authMiddleware, adminOnly, markMessageRead);
router.delete("/:id", authMiddleware, adminOnly, deleteMessage);

export default router;
