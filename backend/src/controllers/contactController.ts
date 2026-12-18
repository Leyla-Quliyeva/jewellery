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
      return res
        .status(400)
        .json({ message: "Please fill in all fields correctly" });
    }

    const doc = await messagesRef.add({
      ...parsed.data,
      read: false,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ success: true, id: doc.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMessages = async (_req: Request, res: Response) => {
  try {
    const snap = await messagesRef.orderBy("createdAt", "desc").get();
    const messages = snap.docs.map((d) => {
      const data = d.data();
      // köhnə mesajlarda "read" sahəsi yoxdur, onları oxunmamış sayırıq
      return { id: d.id, ...data, read: data.read ?? false };
    });
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const markMessageRead = async (req: Request, res: Response) => {
  try {
    const ref = messagesRef.doc(String(req.params.id));
    const doc = await ref.get();
    if (!doc.exists) {
      return res.status(404).json({ message: "Message not found" });
    }
    await ref.update({ read: true });
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteMessage = async (req: Request, res: Response) => {
  try {
    const ref = messagesRef.doc(String(req.params.id));
    const doc = await ref.get();
    if (!doc.exists) {
      return res.status(404).json({ message: "Message not found" });
    }
    await ref.delete();
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
