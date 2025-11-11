// dependecies
import express from "express";

// Controllers
import { getAllRecipes } from "../controllers/recipes.controllers.js";
import { createNewRecipe } from "../controllers/recipes.controllers.js";
import { deleteRecipe } from "../controllers/recipes.controllers.js";
import { likeRecipe } from "../controllers/recipes.controllers.js";
import { saveRecipe } from "../controllers/recipes.controllers.js";
import { getAllSavedReicpes } from "../controllers/recipes.controllers.js";

// middlewares
import { authenticationMiddleware } from "../middlewares/authentication.middlewares.js";
import { upload } from "../middlewares/upload.middlewares.js";

const router = express.Router();

router.use(authenticationMiddleware);

router.get("/personal/all", getAllRecipes);
router.post("/form/new/:userId", upload.single("file"), createNewRecipe);
router.delete("/personal/delete/:recipeId", deleteRecipe);
router.patch("/main/like/:userId", likeRecipe);
router.patch("/main/save/:userId", saveRecipe);
router.get("/saved/all/:userId", getAllSavedReicpes);

export default router;
