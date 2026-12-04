import express from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { authMiddleware, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, getMyOrders);

// Yalnız admin
router.get("/", authMiddleware, adminOnly, getAllOrders);
router.patch("/:id/status", authMiddleware, adminOnly, updateOrderStatus);

export default router;