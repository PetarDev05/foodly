import express from "express";
// Controllers
import { getPersonalRecipes } from "../controllers/recipes.controllers.js";
import { createNewRecipe } from "../controllers/recipes.controllers.js";
import { deleteRecipe } from "../controllers/recipes.controllers.js";

const router = express.Router();

router.get("/personal/all", getPersonalRecipes); // dodaj /:userId
router.post("/form/new", createNewRecipe); // dodaj /:userId
router.delete("/personal/delete/:recipeId", deleteRecipe);

export default router;
