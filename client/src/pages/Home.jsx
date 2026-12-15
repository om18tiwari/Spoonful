import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, CATEGORIES, CATEGORY_EMOJI } from "../api.js";
import RecipeCard from "../components/RecipeCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("new");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .recipes({ q: query, category, sort })
      .then(setRecipes)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [query, category, sort]);

  const onSearch = (e) => {
    e.preventDefault();
    setQuery(q.trim());
  };

  return (
    <>
      <section className="hero">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <span className="float f1">🍅</span>
        <span className="float f2">🧀</span>
        <span className="float f3">🌶️</span>
        <span className="float f4">🥐</span>
        <span className="float f5">🍋</span>
        <div className="hero-inner">
          <span className="pill">🔥 Recipes loved by home cooks</span>
          <h1>
            Cook it. <em>Share it.</em> <br /> Crave it.
          </h1>
          <p>
            Discover mouth-watering recipes from a community of food lovers — or share your own family
            favourites with the world.
          </p>
          <form className="search" onSubmit={onSearch}>
            <span>🔍</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by dish or ingredient, e.g. “paneer”, “chocolate”…"
            />
            <button className="btn btn-primary">Search</button>
          </form>
          {!user && (
            <p className="hero-cta">
              New here? <Link to="/register">Create a free account</Link> and share your first recipe.
            </p>
          )}
        </div>
      </section>

      <section className="container">
        <div className="chips">
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} className={`chip chip-btn ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>
              {CATEGORY_EMOJI[c]} {c}
            </button>
          ))}
        </div>

        <div className="toolbar">
          <h2>
            {query ? `Results for “${query}”` : category === "All" ? "Fresh from the kitchen" : category}
            <small>{!loading && ` · ${recipes.length} recipe${recipes.length === 1 ? "" : "s"}`}</small>
          </h2>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Newest</option>
            <option value="popular">Most loved</option>
            <option value="quick">Quickest</option>
          </select>
        </div>

        {error && <div className="alert">⚠️ {error} — is the API server running?</div>}

        {loading ? (
          <div className="grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card skeleton" />
            ))}
          </div>
        ) : recipes.length === 0 && !error ? (
          <div className="empty">
            <div className="empty-emoji">🍽️</div>
            <h3>No recipes found</h3>
            <p>Try another search, or be the first to share one!</p>
            <Link to={user ? "/new" : "/register"} className="btn btn-primary">Share a recipe</Link>
          </div>
        ) : (
          <div className="grid">
            {recipes.map((r, i) => (
              <RecipeCard key={r._id} recipe={r} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
