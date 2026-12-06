import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

export default function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    api.get(`/videos/${id}`).then((res) => setVideo(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Ye video delete karni hai?")) return;
    try {
      await api.delete(`/videos/${id}`);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (!video) return <p>Loading...</p>;

  const isOwner = localStorage.getItem("username") === video.uploader?.username;

  return (
    <div>
      <video
        controls
        autoPlay
        className="player"
        src={`http://localhost:5000/api/videos/stream/${encodeURIComponent(video.videoUrl)}`}
      />
      <h2>{video.title}</h2>
      <p>{video.uploader?.username} • {video.views} views</p>
      <p>{video.description}</p>
      {isOwner && <button onClick={handleDelete}>Delete video</button>}
    </div>
  );
}        