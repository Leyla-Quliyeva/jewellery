import type { Request, Response } from "express";
import { z } from "zod";
import { db } from "../config/firebase.js";

const messagesRef = db.collection("messages");

const messageSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().trim().toLowerCase().email().max(100),
  message: z.string().trim().min(5).max(2000),
});

export const createMessage = async (req: Request, res: Response) => {
  try {
    const parsed = messageSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Please fill in all fields correctly" });
    }

    const doc = await messagesRef.add({
      ...parsed.data,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ success: true, id: doc.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};