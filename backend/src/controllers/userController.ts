import type { Request, Response } from "express";
import { db } from "../config/firebase.js";

const usersRef = db.collection("users");

// Admin: bütün istifadəçilər
export const getUsers = async (_req: Request, res: Response) => {
  try {
    const snapshot = await usersRef.get();

    const users = snapshot.docs
      .map((doc) => {
        // passwordHash heç vaxt göndərilmir
        const { name, email, role, createdAt } = doc.data();
        return { id: doc.id, name, email, role, createdAt };
      })
      .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));

    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
