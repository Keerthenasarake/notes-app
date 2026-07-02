import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(
  "/api/auth",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
    pathRewrite: (path) => "/api/auth" + path,
  }),
);

app.use(
  "/notes",
  createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
    pathRewrite: (path) => "/notes" + path,
  }),
);

// AI Service
app.use(
  "/api/ai",
  createProxyMiddleware({
    target: "http://localhost:5003",
    changeOrigin: true,
  }),
);

export default app;
