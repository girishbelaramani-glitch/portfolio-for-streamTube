import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.user.username);
      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Could not sign in. Try again in a moment.");
      setLoading(false);
    }
  };

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h1>Sign in</h1>
      <p className="hint">Welcome back. Pick up where you left off.</p>
      {error && <p className="error-text">{error}</p>}
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="email" onChange={handleChange} required />
      </label>
      <label className="field">
        Password
        <input name="password" type="password" autoComplete="current-password" onChange={handleChange} required />
      </label>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign in"}
        {loading && <span className="spinner" aria-hidden="true" />}
      </button>
      <p className="hint">New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}