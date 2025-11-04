import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

// POST request for signing up a user
router.post("/signup", registerUser);

// POST request for signing in a user
router.post("/signin", loginUser);

export default router;
