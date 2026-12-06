import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Home() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    api.get("/videos").then((res) => setVideos(res.data));
  }, []);

  if (videos.length === 0)
    return <p>There is not an video uploaded </p>;

  return (
    <div className="grid">
      {videos.map((v) => (
        <Link to={`/watch/${v._id}`} key={v._id} className="video-card">
          <video
            src={`http://localhost:5000/api/videos/stream/${v.videoUrl}#t=0.5`}
            preload="metadata"
          />
          <h3>{v.title}</h3>
          <p>{v.uploader?.username} • {v.views} views</p>
        </Link>
      ))}
    </div>
  );
}