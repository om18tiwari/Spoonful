import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api, CATEGORIES } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const empty = {
  title: "",
  description: "",
  image: "",
  category: "Dinner",
  difficulty: "Easy",
  cookTime: 30,
  servings: 2,
  ingredients: "",
  steps: "",
};

export default function RecipeForm() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.recipe(id).then((r) =>
      setForm({ ...r, ingredients: r.ingredients.join("\n"), steps: r.steps.join("\n") })
    ).catch((e) => setError(e.message));
  }, [id]);

  if (!user)
    return (
      <div className="empty">
        <h2>Please log in to share a recipe 🔐</h2>
        <Link to="/login" className="btn btn-primary">Log in</Link>
      </div>
    );

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const saved = id ? await api.updateRecipe(id, form) : await api.createRecipe(form);
      navigate(`/recipe/${saved._id}`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="container narrow">
      <form className="panel form" onSubmit={submit}>
        <h1>{id ? "Edit your recipe" : "Share a new recipe"} 👩‍🍳</h1>
        {error && <div className="alert">{error}</div>}

        <label>Title<input required value={form.title} onChange={set("title")} placeholder="e.g. Grandma’s Butter Chicken" /></label>
        <label>Short description<textarea required rows={2} value={form.description} onChange={set("description")} placeholder="What makes this dish special?" /></label>
        <label>Image URL <small>(optional)</small><input value={form.image} onChange={set("image")} placeholder="https://…" /></label>

        {form.image && <img className="preview" src={form.image} alt="preview" onError={(e) => (e.currentTarget.style.display = "none")} onLoad={(e) => (e.currentTarget.style.display = "block")} />}

        <div className="row">
          <label>Category
            <select value={form.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label>Difficulty
            <select value={form.difficulty} onChange={set("difficulty")}><option>Easy</option><option>Medium</option><option>Hard</option></select>
          </label>
          <label>Cook time (min)<input type="number" min="1" value={form.cookTime} onChange={set("cookTime")} /></label>
          <label>Servings<input type="number" min="1" value={form.servings} onChange={set("servings")} /></label>
        </div>

        <label>Ingredients <small>(one per line)</small>
          <textarea required rows={6} value={form.ingredients} onChange={set("ingredients")} placeholder={"2 cups flour\n1 tsp salt\n…"} />
        </label>
        <label>Steps <small>(one per line)</small>
          <textarea required rows={6} value={form.steps} onChange={set("steps")} placeholder={"Mix the dry ingredients.\nAdd water slowly…"} />
        </label>

        <button className="btn btn-primary btn-lg" disabled={saving}>{saving ? "Saving…" : id ? "Save changes" : "Publish recipe 🚀"}</button>
      </form>
    </div>
  );
}
