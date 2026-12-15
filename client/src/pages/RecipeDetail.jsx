import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, CATEGORY_EMOJI } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { RecipeImage } from "../components/RecipeCard.jsx";

export default function RecipeDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState({});
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.recipe(id).then(setRecipe).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="empty"><h2>😕 {error}</h2><Link to="/" className="btn btn-primary">Back home</Link></div>;
  if (!recipe) return <div className="container"><div className="skeleton detail-skel" /></div>;

  const isOwner = user && recipe.author?._id === user.id;

  const toggleLike = async () => {
    if (!user) return navigate("/login");
    const r = await api.like(id);
    setRecipe({ ...recipe, liked: r.liked, likeCount: r.likeCount });
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setBusy(true);
    try {
      const comments = await api.comment(id, comment);
      setRecipe({ ...recipe, comments });
      setComment("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!confirm("Delete this recipe permanently?")) return;
    await api.deleteRecipe(id);
    navigate("/");
  };

  const doneCount = Object.values(checked).filter(Boolean).length;

  return (
    <article className="container detail">
      <Link to="/" className="back">← All recipes</Link>

      <div className="detail-hero">
        <div className="detail-img">
          <RecipeImage src={recipe.image} category={recipe.category} alt={recipe.title} />
        </div>
        <div className="detail-info">
          <span className="chip">{CATEGORY_EMOJI[recipe.category]} {recipe.category}</span>
          <h1>{recipe.title}</h1>
          <p className="lead">{recipe.description}</p>
          <div className="stats">
            <div><b>⏱ {recipe.cookTime}</b><span>minutes</span></div>
            <div><b>👥 {recipe.servings}</b><span>servings</span></div>
            <div><b>🔥 {recipe.difficulty}</b><span>level</span></div>
          </div>
          <div className="by-row">
            <span className="by">
              <span className="avatar">{recipe.author?.name?.[0]?.toUpperCase()}</span>
              <span>by <b>{recipe.author?.name}</b></span>
            </span>
            <button className={`like ${recipe.liked ? "liked" : ""}`} onClick={toggleLike}>
              {recipe.liked ? "❤️" : "🤍"} {recipe.likeCount}
            </button>
          </div>
          {isOwner && (
            <div className="owner-actions">
              <Link to={`/edit/${id}`} className="btn btn-ghost btn-sm">✏️ Edit</Link>
              <button className="btn btn-danger btn-sm" onClick={remove}>🗑 Delete</button>
            </div>
          )}
        </div>
      </div>

      <div className="detail-body">
        <aside className="panel">
          <h2>Ingredients <small>{doneCount}/{recipe.ingredients.length}</small></h2>
          <div className="progress"><div style={{ width: `${(doneCount / recipe.ingredients.length) * 100}%` }} /></div>
          <ul className="ingredients">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>
                <label className={checked[i] ? "done" : ""}>
                  <input type="checkbox" checked={!!checked[i]} onChange={() => setChecked({ ...checked, [i]: !checked[i] })} />
                  <span>{ing}</span>
                </label>
              </li>
            ))}
          </ul>
        </aside>

        <section className="panel">
          <h2>Method</h2>
          <ol className="steps">
            {recipe.steps.map((s, i) => (
              <li key={i}>
                <span className="step-num">{i + 1}</span>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="panel comments">
        <h2>Comments <small>({recipe.comments.length})</small></h2>
        {user ? (
          <form onSubmit={addComment} className="comment-form">
            <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Tried it? Tell everyone how it went…" maxLength={500} />
            <button className="btn btn-primary" disabled={busy}>Post</button>
          </form>
        ) : (
          <p className="muted"><Link to="/login">Log in</Link> to leave a comment.</p>
        )}
        <ul>
          {[...recipe.comments].reverse().map((c) => (
            <li key={c._id}>
              <span className="avatar avatar-sm">{c.name[0].toUpperCase()}</span>
              <div>
                <b>{c.name}</b> <small className="muted">{new Date(c.createdAt).toLocaleDateString()}</small>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
