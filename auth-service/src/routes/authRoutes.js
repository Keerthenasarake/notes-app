import express from "express";
import { register, login } from "../controllers/authController.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    service: "Auth Service",
  });
});

router.post("/register", register);
router.post("/login", login);
export default router;
