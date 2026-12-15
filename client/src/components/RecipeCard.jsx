import { Link } from "react-router-dom";
import { CATEGORY_EMOJI } from "../api.js";

export function RecipeImage({ src, category, alt }) {
  const fallback = (
    <div className="img-fallback" aria-label={alt}>
      <span>{CATEGORY_EMOJI[category] || "🍽️"}</span>
    </div>
  );
  if (!src) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.replaceWith(
          Object.assign(document.createElement("div"), {
            className: "img-fallback",
            innerHTML: `<span>${CATEGORY_EMOJI[category] || "🍽️"}</span>`,
          })
        );
      }}
    />
  );
}

export default function RecipeCard({ recipe, index = 0 }) {
  return (
    <Link
      to={`/recipe/${recipe._id}`}
      className="card"
      style={{ animationDelay: `${Math.min(index, 12) * 60}ms` }}
    >
      <div className="card-img">
        <RecipeImage src={recipe.image} category={recipe.category} alt={recipe.title} />
        <span className="chip chip-float">
          {CATEGORY_EMOJI[recipe.category]} {recipe.category}
        </span>
        <span className="likes-badge">❤ {recipe.likeCount}</span>
      </div>
      <div className="card-body">
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        <div className="meta">
          <span>⏱ {recipe.cookTime} min</span>
          <span>👥 {recipe.servings}</span>
          <span className={`diff diff-${recipe.difficulty}`}>{recipe.difficulty}</span>
        </div>
        <div className="card-foot">
          <span className="by">
            <span className="avatar avatar-sm">{recipe.author?.name?.[0]?.toUpperCase() || "?"}</span>
            {recipe.author?.name || "Unknown"}
          </span>
          <span className="muted">💬 {recipe.commentCount}</span>
        </div>
      </div>
    </Link>
  );
}
