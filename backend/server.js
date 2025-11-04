import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./config/db.js"; // Make sure db connection is correct

// Import routes
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);  
app.use("/api/categories", categoryRoutes);  
app.use("/api/products", productRoutes);  
app.use("/api/search", searchRoutes);  

// Test route
app.get("/", (req, res) => res.send("E-commerce backend is running..."));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
