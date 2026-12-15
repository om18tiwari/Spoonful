import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isLogin = mode === "login";
  const { save } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = isLogin ? await api.login(form) : await api.register(form);
      save(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth-art">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <h2>{isLogin ? "Welcome back, chef!" : "Join the table."}</h2>
        <p>Save favourites, share your signature dishes and cook along with thousands of food lovers.</p>
        <div className="art-emojis">🍜 🥘 🍣 🥗 🍰</div>
      </div>
      <form className="auth-form" onSubmit={submit}>
        <h1>{isLogin ? "Log in" : "Create account"}</h1>
        {error && <div className="alert">{error}</div>}
        {!isLogin && <label>Name<input required value={form.name} onChange={set("name")} placeholder="Your name" /></label>}
        <label>Email<input required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" /></label>
        <label>Password<input required type="password" minLength={6} value={form.password} onChange={set("password")} placeholder="At least 6 characters" /></label>
        <button className="btn btn-primary btn-lg" disabled={loading}>{loading ? "Please wait…" : isLogin ? "Log in" : "Sign up"}</button>
        <p className="muted center">
          {isLogin ? <>New here? <Link to="/register">Create an account</Link></> : <>Already have an account? <Link to="/login">Log in</Link></>}
        </p>
        {isLogin && <p className="muted center demo">Demo: chef@demo.com / password123 (after running <code>npm run seed</code>)</p>}
      </form>
    </div>
  );
}
