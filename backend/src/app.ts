import helmet from "helmet";
import cors from "cors";
import express from "express";
import logger from "./middleware/logger.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin: ["http://localhost:5173", "https://jewellery-ruby-two.vercel.app"],
  }),
);
app.use(express.json());
app.use(logger);

app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use(errorMiddleware);

export default app;
