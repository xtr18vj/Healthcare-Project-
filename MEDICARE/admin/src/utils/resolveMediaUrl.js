const BACKEND_ORIGIN =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export function resolveMediaUrl(url) {
  if (!url) return "";

  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("blob:") ||
    url.startsWith("data:")
  ) {
    return url;
  }

  if (url.startsWith("/")) {
    return `${BACKEND_ORIGIN}${url}`;
  }

  return `${BACKEND_ORIGIN}/${url.replace(/^\/+/, "")}`;
}