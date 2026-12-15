import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    text: { type: String, required: true, trim: true, maxlength: 500 },
  },
  { timestamps: true }
);

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: "" },
    category: {
      type: String,
      enum: ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Drinks", "Vegan"],
      default: "Dinner",
    },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
    cookTime: { type: Number, default: 30 }, // minutes
    servings: { type: Number, default: 2 },
    ingredients: { type: [String], default: [] },
    steps: { type: [String], default: [] },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    comments: [commentSchema],
  },
  { timestamps: true }
);

recipeSchema.index({ title: "text", description: "text", ingredients: "text" });

export default mongoose.model("Recipe", recipeSchema);
