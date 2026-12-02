import type { Request, Response } from "express";
import { db } from "../config/firebase.js";

const messagesRef = db.collection("messages");

export const createMessage = async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Bütün sahələr məcburidir" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ message: "Email formatı düzgün deyil" });
    }

    const data = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    const doc = await messagesRef.add(data);
    res.status(201).json({ success: true, id: doc.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server xetasi" });
  }
};
