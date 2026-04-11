/**
 * Resolves a public image path relative to the app's base URL.
 * In dev, BASE_URL is "/". In production with base:"./", it's "./".
 * This ensures images from public/ work regardless of deploy context.
 */
export function getPublicImageUrl(path: string): string {
  // Strip leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL || './';
  return `${base}${cleanPath}`;
}
