import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    // userId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "User",
    //   required: true,
    // },
    name: { type: String, required: true },
    ingredients: [{ type: String, required: true }],
    preparation: { type: String, required: true },
    image: { type: String, required: true },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
    likes: [{ type: Number, default: 0 }],
    category: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Recipe", recipeSchema);
