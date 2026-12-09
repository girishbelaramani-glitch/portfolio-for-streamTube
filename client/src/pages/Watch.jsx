import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import VideoCard from "../components/VideoCard";
import { timeAgo, formatViews, initial } from "../utils";
import { toast } from "../toast";

export default function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [others, setOthers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setVideo(null);
    setError("");
    api
      .get(`/videos/${id}`)
      .then((res) => setVideo(res.data))
      .catch(() => setError("This video could not be loaded."));
    api
      .get("/videos")
      .then((res) => setOthers(res.data.filter((v) => v._id !== id)))
      .catch(() => {});
    window.scrollTo(0, 0);
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this video? This cannot be undone.")) return;
    try {
      await api.delete(`/videos/${id}`);
      toast("Video deleted");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (error) return <p className="notice">{error}</p>;
  if (!video) return <p className="notice">Loading video...</p>;

  const isOwner = localStorage.getItem("username") === video.uploader?.username;

  return (
    <div className="watch">
      <section>
        <video
          className="player"
          controls
          playsInline
          preload="metadata"
          src={video.videoUrl}
          onError={() => setError("Your browser could not play this video. Try uploading an H.264 MP4.")}
        />
        <h1 className="watch-title">{video.title}</h1>

        <div className="watch-meta">
          <span className="avatar">{initial(video.uploader?.username)}</span>
          <div>
            <strong>{video.uploader?.username}</strong>
            <p>{formatViews(video.views)}, {timeAgo(video.createdAt)}</p>
          </div>
          {isOwner && (
            <button className="btn-danger" onClick={handleDelete}>Delete video</button>
          )}
        </div>

        {video.description && <div className="desc">{video.description}</div>}
      </section>

      {others.length > 0 && (
        <aside className="upnext">
          <h2>Up next</h2>
          {others.slice(0, 8).map((v) => (
            <VideoCard key={v._id} video={v} compact />
          ))}
        </aside>
      )}
    </div>
  );
}