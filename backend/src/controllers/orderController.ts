import type { Request, Response } from "express";
import { db } from "../config/firebase.js";
import type { AuthRequest } from "../middleware/authMiddleware.js";

const ordersRef = db.collection("orders");
const productsRef = db.collection("products");

const FREE_SHIPPING_FROM = 200;
const SHIPPING_FEE = 15;

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface OrderDoc {
  id: string;
  createdAt: string;
  [key: string]: unknown;
}

// Yeni sifariş yarat
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, customer, discount } = req.body;
    // 1. Yoxlama
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty." });
    }

    if (
      !customer?.fullName?.trim() ||
      !customer?.phone?.trim() ||
      !customer?.address?.trim()
    ) {
      return res.status(400).json({
        message: "Name, phone number, and address are required.",
      });
    }

    // 2. Məhsulları Firestore-dan oxuyuruq, ad və qiyməti oradan götürürük
    const orderItems: OrderItem[] = [];
    let subtotal = 0;

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!item.productId || !Number.isInteger(quantity) || quantity < 1) {
        return res
          .status(400)
          .json({ message: "The product in your cart is incorrect." });
      }

      const doc = await productsRef.doc(item.productId).get();

      if (!doc.exists) {
        return res.status(400).json({
          message: `Product not found. ${item.productId}`,
        });
      }

      const product = doc.data()!;

      orderItems.push({
        productId: doc.id,
        name: product.name,
        price: product.price,
        quantity,
      });

      subtotal += product.price * quantity;
    }

    // 3. Çatdırılma və total
    const discountPercent = discount === 10 ? 10 : 0;
    const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
    const total = Number(
      (subtotal - (subtotal * discountPercent) / 100 + shipping).toFixed(2),
    );

    // 4. Sifarişi saxlayırıq
    const orderData = {
      userId: req.user!.id,

      items: orderItems,
      subtotal,
      discount: discountPercent,
      shipping,
      total,
      customer: {
        fullName: customer.fullName.trim(),
        phone: customer.phone.trim(),
        city: customer.city?.trim() || "",
        address: customer.address.trim(),
        note: customer.note?.trim() || "",
      },
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    const doc = await ordersRef.add(orderData);

    res.status(201).json({
      id: doc.id,
      ...orderData,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// İstifadəçinin öz sifarişləri
export const getMyOrders = async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await ordersRef.where("userId", "==", req.user!.id).get();

    const orders = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }) as OrderDoc)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
const VALID_STATUSES = ["pending", "shipped", "delivered"];

// Admin: bütün sifarişlər
export const getAllOrders = async (_req: Request, res: Response) => {
  try {
    const snapshot = await ordersRef.get();

    const orders = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }) as OrderDoc)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin: sifarişin statusunu dəyiş
export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const orderRef = ordersRef.doc(id);
    const existing = await orderRef.get();

    if (!existing.exists) {
      return res.status(404).json({ message: "Order not found." });
    }

    await orderRef.update({ status });

    res.status(200).json({ id, status });
  } catch (error) {
      console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
