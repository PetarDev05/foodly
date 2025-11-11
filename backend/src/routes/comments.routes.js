import express from "express";

// middlewares
import { authenticationMiddleware } from "../middlewares/authentication.middlewares.js";

// controllers
import { addNewComment } from "../controllers/comments.controllers.js";
import { getAllComments } from "../controllers/comments.controllers.js";

const router = express.Router();

router.use(authenticationMiddleware);

router.post("/details/create/:userId", addNewComment);
router.get("/details/all/:recipeId", getAllComments);

export default router;
