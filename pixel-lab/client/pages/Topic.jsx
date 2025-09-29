import { useParams, Link } from "react-router-dom";

const images = {
  "quadratic-equation":
    "https://cdn.builder.io/api/v1/image/assets%2F0ebee06984b94c8ea69a104518c276bb%2F5b4250f47cc74590a76af4dfbdb67043?format=webp&width=1200",
  "rational-numbers": "/assets/rational-placeholder.jpg",
  "linear-equations": "/assets/linear-placeholder.jpg",
};

export default function Topic() {
  const { slug } = useParams();
  const src = images[slug] || images["quadratic-equation"];
  const title = (slug || "topic")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <header className="h-14 flex items-center justify-between px-4">
        <Link to="/" className="text-sm text-white/70 hover:text-white">
          ← Back
        </Link>
        <div className="font-semibold">{title}</div>
        <div />
      </header>
      <div className="flex-1 flex items-center justify-center p-4">
        {src.startsWith("/assets/") ? (
          <div className="text-center space-y-4">
            <div className="text-white/80">Add your illustration at {src}</div>
            <div className="text-white/60 text-sm">
              Drop a file in /public/assets to replace this placeholder.
            </div>
          </div>
        ) : (
          <img
            src={src}
            alt={title}
            className="max-w-full max-h-[85vh] rounded-xl shadow-2xl"
          />
        )}
      </div>
    </div>
  );
}
