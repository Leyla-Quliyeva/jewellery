import type { Request, Response } from "express";
import { db } from "../config/firebase.js";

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

// Yeni sifariş yarat
export const createOrder = async (req: Request, res: Response) => {
  try {
    const { items, customer, discount } = req.body;
    // 1. Yoxlama
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Sebet bosdur" });
    }

    if (
      !customer?.fullName?.trim() ||
      !customer?.phone?.trim() ||
      !customer?.address?.trim()
    ) {
      return res.status(400).json({
        message: "Ad, telefon ve unvan mutleqdir",
      });
    }

    // 2. Məhsulları Firestore-dan oxuyuruq, ad və qiyməti oradan götürürük
    const orderItems: OrderItem[] = [];
    let subtotal = 0;

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!item.productId || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "Sebetdeki mehsul yanlisdir" });
      }

      const doc = await productsRef.doc(item.productId).get();

      if (!doc.exists) {
        return res.status(400).json({
          message: `Mehsul tapilmadi: ${item.productId}`,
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
    res.status(500).json({ message: "Server xetasi" });
  }
};
