import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { thumbUrl, timeAgo, formatViews, initial } from "../utils";

export default function VideoCard({ video, compact = false, index = 0 }) {
  const thumb = thumbUrl(video.videoUrl);
  const [previewing, setPreviewing] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef(null);
  const canHover =
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  const start = () => {
    if (!canHover || !thumb) return;
    timer.current = setTimeout(() => setPreviewing(true), 350);
  };

  const stop = () => {
    clearTimeout(timer.current);
    setPreviewing(false);
    setReady(false);
  };

  return (
    <Link
      to={`/watch/${video._id}`}
      className={compact ? "card compact" : "card"}
      style={{ "--i": index }}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      <div className="thumb">
        {thumb ? <img src={thumb} alt="" loading="lazy" /> : <div className="thumb-empty" />}
        {previewing && (
          <video
            className={ready ? "preview ready" : "preview"}
            src={video.videoUrl}
            muted
            loop
            autoPlay
            playsInline
            onPlaying={() => setReady(true)}
          />
        )}
      </div>
      <div className="card-body">
        {!compact && <span className="avatar">{initial(video.uploader?.username)}</span>}
        <div className="card-text">
          <h3>{video.title}</h3>
          <p>{video.uploader?.username}</p>
          <p>
            {formatViews(video.views)}, {timeAgo(video.createdAt)}
          </p>
        </div>
      </div>
    </Link>
  );
}