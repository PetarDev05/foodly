import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    recipeId: { type: mongoose.Schema.Types.ObjectId, required: true },
    text: { type: String, required: true },
    firstLetter: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentSchema);
