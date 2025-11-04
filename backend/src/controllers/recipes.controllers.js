import mongoose from "mongoose";
import Recipe from "../models/recipes.models.js";

// Get personal recipes
export const getPersonalRecipes = async (req, res) => {
  try {
    // const { userId } = req.params;
    // if (!mongoose.Types.ObjectId.isValid(userId)) {
    //   res.status(400).json({
    //     message: "Invalid userId",
    //   });
    // }
    const personalRecipes = await Recipe.find().sort({
      createdAt: -1,
    }); // dodaj find({userId})
    res.status(200).json({
      recipes: personalRecipes,
      length: personalRecipes.length,
      message: "Recipes fetched successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Error fetching all recipes",
    });
  }
};

// Create new recipe
export const createNewRecipe = async (req, res) => {
  // Dodaj deo za slike kasnije
  try {
    // const { userId } = req.params;
    // if (!mongoose.Types.ObjectId.isValid(userId)) {
    //   res.status(400).json({
    //     message: "Invalid userId",
    //   });
    // }
    const { name, category, ingredients, image, preparation } = req.body;
    const newRecipe = await Recipe.create({
      // userId,
      name,
      ingredients,
      preparation,
      image,
      category,
    });
    res.status(200).json({
      newRecipe,
      message: "New recipe created",
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: "Error creating new recipe",
    });
  }
};

export const deleteRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      res.status(400).json({
        message: "Invalid recipeId",
      });
    }
    const deletedRecipe = await Recipe.findByIdAndDelete(recipeId);
    if (!deletedRecipe) {
      res.status(404).json({
        message: "Recipe not found",
      });
    }
    res.status(200).json({
      deletedRecipe,
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Error deleting recipe",
    });
  }
};
