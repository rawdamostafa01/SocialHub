// "5 minutes ago", "2 hours ago", ...
export default function timeAgo(dateString) {
  if (!dateString) return "";
  const seconds = Math.floor((Date.now() - new Date(dateString)) / 1000);
  if (Number.isNaN(seconds)) return "";
  if (seconds < 60) return "just now";

  const units = [
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [name, size] of units) {
    if (seconds >= size) {
      const value = Math.floor(seconds / size);
      return `${value} ${name}${value > 1 ? "s" : ""} ago`;
    }
  }
  return "";
}
