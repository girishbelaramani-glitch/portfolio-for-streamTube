import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Upload from "./pages/Upload";
import Watch from "./pages/Watch";
import { initial } from "./utils";

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="var(--accent)" />
      <path d="M11 8.5v11l9-5.5z" fill="var(--on-accent)" />
    </svg>
  );
}

export default function App() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const [query, setQuery] = useState("");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  const search = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/");
  };

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">
          <Logo />
          StreamTube
        </Link>

        <form className="search" onSubmit={search} role="search">
          <input
            type="search"
            placeholder="Search videos"
            aria-label="Search videos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
        </form>

        <nav className="actions">
          {username ? (
            <>
              <Link to="/upload" className="btn">Upload video</Link>
              <span className="avatar" title={username}>{initial(username)}</span>
              <button className="btn-ghost" onClick={logout}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Sign in</Link>
              <Link to="/register" className="btn">Create account</Link>
            </>
          )}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/watch/:id" element={<Watch />} />
        </Routes>
      </main>
    </>
  );
}