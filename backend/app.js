// Dependencies
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Routers
import RecipesRouter from "./src/routes/recipes.routes.js";

export const app = express();

// Basic configuration
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// CORS configuration
app.use(
  cors({
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "ALL", "OPTIONS"],
    credentials: true,
    origin: "*",
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middlewares
app.use(cookieParser());
app.use((req, res, next) => {
  console.log(`Request method: ${req.method}\nRequest path: ${req.path}`);
  next();
});

// Routing
app.use("/api/recipes", RecipesRouter);
