const fallbackPoster =
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80";

export default function MoviePoster({ src, alt, className = "" }) {
  return (
    <img
      className={className}
      src={src || fallbackPoster}
      alt={alt}
      onError={(event) => {
        event.currentTarget.src = fallbackPoster;
      }}
    />
  );
}
