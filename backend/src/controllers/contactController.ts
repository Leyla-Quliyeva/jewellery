import type { Request, Response } from "express";
import { db } from "../config/firebase.js";

const messagesRef = db.collection("messages");

export const createMessage = async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Bütün sahələr məcburidir" });
    }

    const data = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    const doc = await messagesRef.add(data);
    res.status(201).json({ id: doc.id, ...data });
  } catch {
    res.status(500).json({ message: "Server xetasi" });
  }
};
