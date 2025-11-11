// dependencies
import mongoose from "mongoose";
import fs from "fs";
import path from "path";

// models
import Recipe from "../models/recipes.models.js";
import User from "../models/users.models.js";
import Comment from "../models/comments.models.js";

// config
import cloudinary from "../config/cloudinary.js";

export const getAllRecipes = async (req, res) => {
  try {
    const personalRecipes = await Recipe.find().sort({
      createdAt: -1,
    });
    res.status(200).json({
      recipes: personalRecipes,
      length: personalRecipes.length,
      message: "Recipes fetched successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: error,
    });
  }
};

export const createNewRecipe = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid userId",
      });
    }

    const { name, category, ingredients, preparation } = req.body;
    let imageUrl = null;

    if (req.file) {
      const uploadRes = await cloudinary.uploader.upload(req.file.path, {
        folder: "recipes",
      });

      imageUrl = uploadRes.secure_url;

      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Failed to delete local file:", err);
      });
    }

    const newRecipe = await Recipe.create({
      userId,
      name,
      ingredients: ingredients ? JSON.parse(ingredients) : [],
      preparation,
      image: imageUrl,
      category,
    });
    res.status(200).json({
      newRecipe,
      message: "New recipe created",
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: error.message || "Something went wrong while creating recipe",
    });
  }
};

export const deleteRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      return res.status(400).json({
        message: "Invalid recipeId",
      });
    }

    const deletedRecipe = await Recipe.findByIdAndDelete(recipeId);
    if (!deletedRecipe) {
      res.status(404).json({
        message: "Recipe not found",
      });
    }

    await Comment.deleteMany({ recipeId });

    res.status(200).json({
      deletedRecipe,
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: error,
    });
  }
};

export const likeRecipe = async (req, res) => {
  try {
    const { userId } = req.params;
    const { recipeId } = req.body;
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(recipeId)
    ) {
      return res.status(400).json({
        message: "Invalid Id-s",
      });
    }

    const isInFavorites = await User.findOne({
      _id: userId,
      favorites: recipeId,
    });

    if (isInFavorites) {
      return res.status(200).json({
        message: "Recipe is already in favorite recipes",
      });
    }

    const newFavorites = await User.findByIdAndUpdate(
      userId,
      {
        $push: { favorites: recipeId },
      },
      { new: true }
    );

    const recipe = await Recipe.findById(recipeId);
    recipe.likes += 1;
    await recipe.save();

    res.status(200).json({
      likes: recipe.likes,
      newFavorites: newFavorites.favorites,
      message: "Recipe added to favorite recipes",
    });
  } catch (error) {
    res.status(400).json({
      message: error,
    });
  }
};

export const saveRecipe = async (req, res) => {
  try {
    const { userId } = req.params;
    const { recipeId } = req.body;
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(recipeId)
    ) {
      return res.status(400).json({
        message: "Invalid Id-s",
      });
    }

    const isSaved = await User.findOne({
      _id: userId,
      saved: recipeId,
    });

    if (isSaved) {
      return res.status(200).json({
        message: "Recipe is already in saved recipes",
      });
    }

    const newSaved = await User.findByIdAndUpdate(
      userId,
      {
        $push: { saved: recipeId },
      },
      { new: true }
    );

    res.status(200).json({
      newSaved: newSaved.saved,
      message: "Recipe added to saved recipes",
    });
  } catch (error) {
    res.status(400).json({
      message: error,
    });
  }
};

export const getAllSavedReicpes = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid Id-s",
      });
    }
    const savedRecipes = await User.findById(userId).populate("saved");
    res.status(200).json(savedRecipes.saved);
  } catch (error) {
    res.status(400).json({
      message: error,
    });
  }
};
