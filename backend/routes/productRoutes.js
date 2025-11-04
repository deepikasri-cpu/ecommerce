import express from "express";
import { getProducts } from "../controllers/productController.js";

const router = express.Router();

// GET request for fetching products
router.get("/", getProducts);

export default router;
