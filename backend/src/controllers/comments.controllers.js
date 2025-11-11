import mongoose from "mongoose";
import Recipe from "../models/recipes.models.js";
import User from "../models/users.models.js";
import Comment from "../models/comments.models.js";

export const getAllComments = async (req, res) => {
  try {
    const { recipeId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      return res.status(400).json({
        message: "Invalid Id",
      });
    }
    const comments = await Comment.find({ recipeId }).sort({ createdAt: 1 });
    res.status(200).json(comments);
  } catch (error) {
    res.status(400).json({ message: error });
  }
};

export const addNewComment = async (req, res) => {
  try {
    const { userId } = req.params;
    const { recipeId, text, firstLetter } = req.body;
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(recipeId)
    ) {
      return res.status(400).json({
        message: "Invalid Id-s",
      });
    }

    const newComment = await Comment.create({
      userId,
      recipeId,
      text,
      firstLetter,
    });

    res.status(200).json({
      newComment,
      message: "New comment added",
    });
  } catch (error) {
    res.status(400).json({ message: error });
  }
};
