import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">🥄</span> Spoonful
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>Explore</NavLink>
          {user ? (
            <>
              <Link to="/new" className="btn btn-primary btn-sm">+ Share Recipe</Link>
              <span className="avatar" title={user.name}>{user.name[0].toUpperCase()}</span>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <Link to="/register" className="btn btn-primary btn-sm">Join free</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
