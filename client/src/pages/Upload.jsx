import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { formatBytes } from "../utils";
import { toast } from "../toast";
const MAX_MB = 100;

export default function Upload() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!localStorage.getItem("token"))
    return (
      <div className="empty">
        <h2>Sign in to upload</h2>
        <p>You need an account to publish videos.</p>
        <Link to="/login" className="btn">Sign in</Link>
      </div>
    );

  const pick = (f) => {
    if (!f) return;
    if (!f.type.startsWith("video/")) return setError("Choose a video file. MP4 works best.");
    if (f.size > MAX_MB * 1024 * 1024) return setError(`This video is larger than ${MAX_MB} MB. Choose a smaller file.`);
    setError("");
    setFile(f);
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Choose a video to upload.");

    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", description);
    fd.append("video", file);

    try {
      setLoading(true);
      setError("");
      await api.post("/videos", fd, {
        onUploadProgress: (ev) => {
          if (ev.total) setProgress(Math.round((ev.loaded * 100) / ev.total));
        },
      });
      toast("Video published");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed. Check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <form className="upload" onSubmit={handleSubmit}>
      <h1>Upload video</h1>

      <label
        className={`${dragging ? "drop active" : "drop"}${file ? " has-file" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); pick(e.dataTransfer.files[0]); }}
      >
       <input type="file" accept="video/*" className="sr-only" onChange={(e) => pick(e.target.files[0])} />
  {file ? (
    <>
      <span className="check" aria-hidden="true">✓</span>
      <strong>{file.name}</strong>
      <span>{formatBytes(file.size)}. Click to choose a different file.</span>
    </>
  ) : (
    <>
      <strong>Drag a video here, or click to browse</strong>
      <span>MP4 up to {MAX_MB} MB</span>
    </>
  )}
</label>

      <label className="field">
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={100} />
      </label>

      <label className="field">
        Description
        <textarea rows="4" value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>

      {loading && (
        <div>
          <div className="bar"><span style={{ width: `${progress}%` }} /></div>
          <p className="hint">
            {progress < 100 ? `Uploading ${progress}%` : "Processing your video, almost done"}
          </p>
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      <button className="btn" type="submit" disabled={loading}>
          {loading && <span className="spinner" aria-hidden="true" />}
        {loading ? "Publishing..." : "Publish video"}
      </button>
    </form>
  );
}