// Cloudinary video URL se ek frame (thumbnail) banata hai
export const thumbUrl = (url) => {
  if (!url || !url.includes("/video/upload/")) return "";
  return url
    .replace("/video/upload/", "/video/upload/so_1,w_640,h_360,c_fill,q_auto/")
    .replace(/\.[a-z0-9]+$/i, ".jpg");
};

export function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [name, size] of units) {
    const n = Math.floor(seconds / size);
    if (n >= 1) return `${n} ${name}${n > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

export const formatViews = (n = 0) => `${n} ${n === 1 ? "view" : "views"}`;

export const formatBytes = (b) =>
  b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.ceil(b / 1024)} KB`;

export const initial = (name) => (name || "?").charAt(0).toUpperCase();