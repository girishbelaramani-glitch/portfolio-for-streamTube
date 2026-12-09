import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create the account. Try again in a moment.");
      setLoading(false);
    }
  };

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h1>Create your account</h1>
      <p className="hint">Upload videos and build your channel.</p>
      {error && <p className="error-text">{error}</p>}
      <label className="field">
        Username
        <input name="username" autoComplete="username" onChange={handleChange} required />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="email" onChange={handleChange} required />
      </label>
      <label className="field">
        Password
        <input name="password" type="password" autoComplete="new-password" onChange={handleChange} required />
      </label>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Creating account..." : "Create account"}
        {loading && <span className="spinner" aria-hidden="true" />}
      </button>
      <p className="hint">Already registered? <Link to="/login">Sign in</Link></p>
    </form>
  );
}