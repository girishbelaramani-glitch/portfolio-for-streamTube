import { Link } from "react-router-dom";
import { thumbUrl, timeAgo, formatViews, initial } from "../utils";

export default function VideoCard({ video, compact = false }) {
  const thumb = thumbUrl(video.videoUrl);

  return (
    <Link to={`/watch/${video._id}`} className={compact ? "card compact" : "card"}>
      <div className="thumb">
        {thumb ? <img src={thumb} alt="" loading="lazy" /> : <div className="thumb-empty" />}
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