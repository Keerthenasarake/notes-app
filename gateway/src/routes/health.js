import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,

    service: "Gateway",

    message: "Gateway is running",
  });
});

export default router;
