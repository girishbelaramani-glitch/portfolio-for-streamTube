import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!localStorage.getItem("token")) {
    return <p>before uploading please login or signin.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Video file choose karo");

    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", description);
    fd.append("video", file);

    try {
      setLoading(true);
      await api.post("/videos", fd);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Upload video</h2>
      {error && <p className="error">{error}</p>}
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files[0])} />
      <button type="submit" disabled={loading}>{loading ? "Uploading..." : "Upload"}</button>
    </form>
  );
}