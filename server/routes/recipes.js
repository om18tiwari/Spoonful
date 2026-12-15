import { Router } from "express";
import Recipe from "../models/Recipe.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";

const router = Router();

const clean = (list) =>
  (Array.isArray(list) ? list : String(list || "").split("\n"))
    .map((s) => String(s).trim())
    .filter(Boolean);

// List + search + filter + sort
router.get("/", async (req, res, next) => {
  try {
    const { q, category, sort = "new", author } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (author) filter.author = author;
    if (q) {
      const rx = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ title: rx }, { description: rx }, { ingredients: rx }];
    }

    let recipes = await Recipe.find(filter).populate("author", "name").lean();

    recipes = recipes.map((r) => ({ ...r, likeCount: r.likes.length, commentCount: r.comments.length }));
    if (sort === "popular") recipes.sort((a, b) => b.likeCount - a.likeCount);
    else if (sort === "quick") recipes.sort((a, b) => a.cookTime - b.cookTime);
    else recipes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(recipes);
  } catch (e) {
    next(e);
  }
});

router.get("/:id", optionalAuth, async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate("author", "name").lean();
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json({
      ...recipe,
      likeCount: recipe.likes.length,
      liked: req.user ? recipe.likes.some((l) => String(l) === req.user.id) : false,
    });
  } catch (e) {
    next(e);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { title, description, image, category, difficulty, cookTime, servings, ingredients, steps } = req.body;
    if (!title || !description) return res.status(400).json({ message: "Title and description are required" });
    const ing = clean(ingredients);
    const stp = clean(steps);
    if (!ing.length || !stp.length)
      return res.status(400).json({ message: "Add at least one ingredient and one step" });

    const recipe = await Recipe.create({
      title,
      description,
      image,
      category,
      difficulty,
      cookTime: Number(cookTime) || 30,
      servings: Number(servings) || 2,
      ingredients: ing,
      steps: stp,
      author: req.user.id,
    });
    res.status(201).json(recipe);
  } catch (e) {
    next(e);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    if (String(recipe.author) !== req.user.id) return res.status(403).json({ message: "Not your recipe" });

    const fields = ["title", "description", "image", "category", "difficulty"];
    fields.forEach((f) => req.body[f] !== undefined && (recipe[f] = req.body[f]));
    if (req.body.cookTime !== undefined) recipe.cookTime = Number(req.body.cookTime) || recipe.cookTime;
    if (req.body.servings !== undefined) recipe.servings = Number(req.body.servings) || recipe.servings;
    if (req.body.ingredients !== undefined) recipe.ingredients = clean(req.body.ingredients);
    if (req.body.steps !== undefined) recipe.steps = clean(req.body.steps);
    await recipe.save();
    res.json(recipe);
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    if (String(recipe.author) !== req.user.id) return res.status(403).json({ message: "Not your recipe" });
    await recipe.deleteOne();
    res.json({ message: "Deleted" });
  } catch (e) {
    next(e);
  }
});

router.post("/:id/like", requireAuth, async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    const i = recipe.likes.findIndex((l) => String(l) === req.user.id);
    if (i >= 0) recipe.likes.splice(i, 1);
    else recipe.likes.push(req.user.id);
    await recipe.save();
    res.json({ liked: i < 0, likeCount: recipe.likes.length });
  } catch (e) {
    next(e);
  }
});

router.post("/:id/comments", requireAuth, async (req, res, next) => {
  try {
    const text = (req.body.text || "").trim();
    if (!text) return res.status(400).json({ message: "Comment cannot be empty" });
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    recipe.comments.push({ user: req.user.id, name: req.user.name, text });
    await recipe.save();
    res.status(201).json(recipe.comments);
  } catch (e) {
    next(e);
  }
});

export default router;
