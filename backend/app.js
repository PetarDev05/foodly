// Dependencies
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Routers
import RecipesRouter from "./src/routes/recipes.routes.js";
import UsersRouter from "./src/routes/users.routes.js";
import CommentsRouter from "./src/routes/comments.routes.js"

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
    origin: "http://localhost:5173",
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
app.use("/api/users", UsersRouter);
app.use("/api/comments", CommentsRouter);
