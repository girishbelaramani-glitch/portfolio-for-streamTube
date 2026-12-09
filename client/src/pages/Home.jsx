import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api";
import VideoCard from "../components/VideoCard";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [params] = useSearchParams();
  const rawQuery = (params.get("q") || "").trim();
  const q = rawQuery.toLowerCase();

  useEffect(() => {
    api
      .get("/videos")
      .then((res) => setVideos(res.data))
      .catch(() => setError("Could not load videos. The server may be waking up, so try again in a minute."))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton">
            <div className="sk-thumb" />
            <div className="sk-line" />
            <div className="sk-line short" />
          </div>
        ))}
      </div>
    );

  if (error) return <p className="notice">{error}</p>;

  if (videos.length === 0)
    return (
      <div className="empty">
        <h2>No videos yet</h2>
        <p>Be the first to upload one.</p>
        <Link to="/upload" className="btn">Upload video</Link>
      </div>
    );

  const shown = q ? videos.filter((v) => v.title.toLowerCase().includes(q)) : videos;

  if (shown.length === 0)
    return (
      <div className="empty">
        <h2>No results for &ldquo;{rawQuery}&rdquo;</h2>
        <p>Try a different title.</p>
      </div>
    );

  return (
    <>
      {q && (
        <p className="results-note">
          {shown.length} {shown.length === 1 ? "result" : "results"} for &ldquo;{rawQuery}&rdquo;
        </p>
      )}
      <div className="grid">
        {shown.map((v,i) => (
          <VideoCard key={v._id} video={v}  index={i} />
        ))}
      </div>
    </>
  );
}