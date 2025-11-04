import express from "express";
import { searchProducts } from "../controllers/searchController.js";

const router = express.Router();

// GET request for searching products
router.get("/", searchProducts);

export default router;
