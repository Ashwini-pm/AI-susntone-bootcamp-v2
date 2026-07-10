// YouTube URL to embeddable URL (watch?v= / youtu.be / shorts -> /embed/).
// Plain module (no fs) so client components can import it too.
export function toEmbedUrl(url) {
  if (!url) return null;
  const m =
    url.match(/youtube\.com\/watch\?v=([\w-]+)/) ||
    url.match(/youtu\.be\/([\w-]+)/) ||
    url.match(/youtube\.com\/shorts\/([\w-]+)/);
  if (m) return `https://www.youtube.com/embed/${m[1]}`;
  if (/youtube\.com\/embed\//.test(url)) return url;
  return url; // non-YouTube embeds (Loom/Vimeo/Drive) pass through
}
