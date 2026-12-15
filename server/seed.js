import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Recipe from "./models/Recipe.js";

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;

const recipes = [
  {
    title: "Rainbow Buddha Bowl",
    description: "A vibrant bowl of roasted chickpeas, quinoa, avocado and a creamy tahini drizzle.",
    image: img("photo-1546069901-ba9599a7e63c"),
    category: "Vegan",
    difficulty: "Easy",
    cookTime: 25,
    servings: 2,
    ingredients: ["1 cup quinoa", "1 can chickpeas", "1 avocado", "1 cup shredded purple cabbage", "1 carrot, grated", "2 tbsp tahini", "1 lemon, juiced"],
    steps: ["Cook quinoa according to the packet.", "Roast chickpeas at 200°C for 20 minutes with paprika.", "Whisk tahini with lemon juice and a splash of water.", "Assemble everything in a bowl and drizzle with sauce."],
  },
  {
    title: "Wood-Fired Style Margherita Pizza",
    description: "Crisp-edged pizza with bubbling mozzarella, fresh basil and sweet tomato sauce.",
    image: img("photo-1565299624946-b28f40a0ae38"),
    category: "Dinner",
    difficulty: "Medium",
    cookTime: 45,
    servings: 3,
    ingredients: ["500g pizza dough", "200g crushed tomatoes", "250g fresh mozzarella", "Fresh basil leaves", "2 tbsp olive oil", "Salt"],
    steps: ["Preheat oven to its hottest setting with a tray inside.", "Stretch dough thin and spread tomatoes.", "Top with torn mozzarella and a drizzle of oil.", "Bake 8–10 minutes until puffed and charred. Finish with basil."],
  },
  {
    title: "Fluffy Blueberry Pancakes",
    description: "Weekend-worthy stacks of pillowy pancakes bursting with blueberries and maple syrup.",
    image: img("photo-1567620905732-2d1ec7ab7445"),
    category: "Breakfast",
    difficulty: "Easy",
    cookTime: 20,
    servings: 4,
    ingredients: ["1½ cups flour", "1 tbsp sugar", "2 tsp baking powder", "1 cup milk", "1 egg", "3 tbsp melted butter", "1 cup blueberries", "Maple syrup"],
    steps: ["Mix dry ingredients in a bowl.", "Whisk milk, egg and butter, then fold into dry mix. Do not overmix.", "Fold in blueberries.", "Cook ladlefuls on a buttered pan until bubbles form, flip, and cook through."],
  },
  {
    title: "Chocolate Glazed Doughnuts",
    description: "Soft baked doughnuts dipped in glossy chocolate and finished with sprinkles.",
    image: img("photo-1551024601-bec78aea704b"),
    category: "Dessert",
    difficulty: "Medium",
    cookTime: 40,
    servings: 6,
    ingredients: ["2 cups flour", "½ cup sugar", "1 tsp baking powder", "¾ cup milk", "1 egg", "100g dark chocolate", "50ml cream", "Sprinkles"],
    steps: ["Mix batter and pipe into a doughnut tray.", "Bake at 180°C for 12 minutes and cool.", "Melt chocolate with cream to make the glaze.", "Dip tops, add sprinkles and let set."],
  },
  {
    title: "Smoky Grilled Veggie Skewers",
    description: "Colourful skewers marinated in garlic, lemon and smoked paprika. Perfect for a barbecue.",
    image: img("photo-1555939594-58d7cb561ad1"),
    category: "Snack",
    difficulty: "Easy",
    cookTime: 30,
    servings: 4,
    ingredients: ["2 bell peppers", "1 zucchini", "1 red onion", "200g mushrooms", "3 tbsp olive oil", "2 cloves garlic", "1 tsp smoked paprika", "Lemon juice"],
    steps: ["Chop vegetables into large chunks.", "Toss in oil, garlic, paprika and lemon juice for 15 minutes.", "Thread onto skewers.", "Grill 10 minutes, turning often, until lightly charred."],
  },
  {
    title: "Creamy Tomato Basil Pasta",
    description: "Silky tomato cream sauce clinging to al dente pasta. Ready in under 30 minutes.",
    image: img("photo-1476224203421-9ac39bcb3327"),
    category: "Lunch",
    difficulty: "Easy",
    cookTime: 25,
    servings: 3,
    ingredients: ["250g penne", "1 can tomatoes", "½ cup cream", "3 cloves garlic", "Handful basil", "Parmesan", "Salt and pepper"],
    steps: ["Boil pasta until al dente.", "Sauté garlic, add tomatoes and simmer 10 minutes.", "Stir in cream and basil.", "Toss with pasta and finish with parmesan."],
  },
];

await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/recipe-share");
await Recipe.deleteMany({});
await User.deleteMany({ email: "chef@demo.com" });

const chef = await User.create({
  name: "Chef Demo",
  email: "chef@demo.com",
  password: await bcrypt.hash("password123", 10),
});

await Recipe.insertMany(recipes.map((r) => ({ ...r, author: chef._id })));
console.log("Seeded 6 recipes. Login: chef@demo.com / password123");
await mongoose.disconnect();
