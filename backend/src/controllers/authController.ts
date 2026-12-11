import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { db } from "../config/firebase.js";

const usersRef = db.collection("users");

const DUMMY_HASH = bcrypt.hashSync("dummy-password", 10);

const registerSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(6).max(72),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(72),
});

const createToken = (id: string, role: string) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing");
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
    algorithm: "HS256",
  });
};

export const register = async (req: Request, res: Response) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input" });
    }
    const { name, email, password } = parsed.data;

    const existing = await usersRef.where("email", "==", email).limit(1).get();
    if (!existing.empty) {
      return res
        .status(409)
        .json({ message: "This email is already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      name,
      email,
      passwordHash,
      role: "user",
      createdAt: Date.now(),
    };

    const doc = await usersRef.add(newUser);

    res.status(201).json({
      token: createToken(doc.id, newUser.role),
      user: { id: doc.id, name, email, role: newUser.role },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input" });
    }
    const { email, password } = parsed.data;

    const snapshot = await usersRef.where("email", "==", email).limit(1).get();

    const doc = snapshot.empty ? null : snapshot.docs[0];
    const user = doc ? doc.data() : null;

    const isMatch = await bcrypt.compare(
      password,
      user?.passwordHash ?? DUMMY_HASH,
    );

    if (!doc || !user || !isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      token: createToken(doc.id, user.role),
      user: { id: doc.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};