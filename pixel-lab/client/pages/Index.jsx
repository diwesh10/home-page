import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const logoCdn =
  "https://cdn.builder.io/api/v1/image/assets%2F0ebee06984b94c8ea69a104518c276bb%2F3ab286c51c2c4025823b40d742b73c2e?format=webp&width=200";
const robotImgs = [
  "https://cdn.builder.io/api/v1/image/assets%2F0ebee06984b94c8ea69a104518c276bb%2Fad38ccbf399d4352a7928641d0f7d0d1?format=webp&width=240",
  "https://cdn.builder.io/api/v1/image/assets%2F0ebee06984b94c8ea69a104518c276bb%2F00143d5887cc45a4ad6f0aa8c7c5f925?format=webp&width=240",
  "https://cdn.builder.io/api/v1/image/assets%2F0ebee06984b94c8ea69a104518c276bb%2Fdff080da94b3482f9c641d9f19c27b9a?format=webp&width=240",
];

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2 select-none">
      <img
        src="/assets/logo.svg"
        alt="logo"
        className="h-6 w-auto"
        onError={(e) => {
          e.currentTarget.src = logoCdn;
        }}
      />
      <span className="sr-only">eko</span>
    </a>
  );
}

function ProgressBar({ value }) {
  const clamped = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
      <div
        className="h-full bg-primary rounded-full"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

const topicCards = [
  { title: "Quadratic Equation", progress: 0, img: robotImgs[0] },
  { title: "Rational numbers", progress: 0, img: robotImgs[1] },
  { title: "Linear Equations", progress: 0, img: robotImgs[2] },
];

const allQuestions = [
  {
    text: "Find the vertex of y = x^2 + 4x + 1",
    topic: "Quadratic Equations",
    difficulty: "Hard",
  },
  { text: "Simplify 3/4 + 2/5", topic: "Rational Numbers", difficulty: "Easy" },
  { text: "Solve 2x + 5 = 17", topic: "Linear Equations", difficulty: "Easy" },
  { text: "Factorize x^2 - 9", topic: "Algebra", difficulty: "Medium" },
  {
    text: "Which is the constant term in the equation",
    topic: "Quadratic Equations",
    difficulty: "Medium",
  },
  {
    text: "Find slope from two points",
    topic: "Coordinate Geometry",
    difficulty: "Medium",
  },
  {
    text: "Evaluate (2/3) ÷ (4/5)",
    topic: "Rational Numbers",
    difficulty: "Hard",
  },
  {
    text: "Roots of x^2 - 5x + 6 = 0",
    topic: "Quadratic Equations",
    difficulty: "Easy",
  },
  { text: "Graph y = 3x - 2", topic: "Linear Equations", difficulty: "Medium" },
  {
    text: "Find LCM of 12 and 18",
    topic: "Number Systems",
    difficulty: "Easy",
  },
];

export default function Index() {
  const [query, setQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [now, setNow] = useState(new Date());
  const [filterPos, setFilterPos] = useState({ left: 0, top: 0 });

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") setIsFilterOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const clickAway = (e) => {
      if (
        !e.target.closest?.("#profile-menu") &&
        !e.target.closest?.("#profile-btn")
      ) {
        setIsProfileOpen(false);
      }
    };
    window.addEventListener("click", clickAway);
    return () => window.removeEventListener("click", clickAway);
  }, []);

  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return allQuestions.filter((q) => {
      const matchesText =
        query.trim() === "" ||
        q.text.toLowerCase().includes(query.toLowerCase());
      const matchesDiff =
        !selectedDifficulty || q.difficulty === selectedDifficulty;
      return matchesText && matchesDiff;
    });
  }, [query, selectedDifficulty]);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex items-center gap-6 relative">
            <a className="text-sm text-slate-600 hover:text-slate-900" href="#">
              My learnings
            </a>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-slate-500">0 Kai</span>
              <button
                id="profile-btn"
                onClick={() => setIsProfileOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100"
              >
                <img
                  src={robotImgs[0]}
                  alt="profile"
                  className="h-9 w-9 rounded-full object-cover"
                />
              </button>
            </div>

            {isProfileOpen && (
              <div
                id="profile-menu"
                className="absolute right-0 top-full mt-3 w-72 rounded-xl border border-gray-200 bg-white shadow-xl p-5 z-[120]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={robotImgs[1]}
                    alt="avatar"
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">Melinda Marcus</div>
                    <div className="flex items-center gap-2 text-slate-600 text-sm">
                      <span>🔥</span>
                      <span>Theme: Fire</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  <button className="w-full h-10 rounded-lg bg-slate-100 hover:bg-slate-200 font-medium">
                    Progress
                  </button>
                  <button className="w-full h-10 rounded-lg bg-slate-100 hover:bg-slate-200 font-medium">
                    Edit profile
                  </button>
                  <button className="w-full h-10 rounded-lg bg-slate-100 hover:bg-slate-200 font-medium">
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 lg:gap-10">
        <section>
          <h1 className="text-2xl font-semibold mb-4 lg:mb-6">Study Plan</h1>

          <div className="flex items-center gap-4 overflow-x-auto pb-2 -mx-1 px-1">
            {topicCards.map((t, i) => (
              <button
                onClick={() =>
                  navigate(
                    `/topic/${t.title.toLowerCase().replace(/\s+/g, "-")}`,
                  )
                }
                key={i}
                className="text-left min-w-[260px] max-w-[260px] rounded-xl bg-white shadow-sm border border-gray-200 p-4 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={t.img}
                    alt="topic"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div className="font-medium">{t.title}</div>
                </div>
                <div className="mt-3">
                  <ProgressBar value={0} />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 md:mt-8 flex items-center justify-between gap-3">
            <div className="relative flex-1">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your question here..."
                className="w-full h-12 pl-12 pr-28 rounded-xl bg-white border border-gray-200 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>

              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <div className="relative z-50">
                  <button
                    onClick={() => setIsFilterOpen((v) => !v)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm text-slate-700"
                    aria-haspopup="true"
                    aria-expanded={isFilterOpen}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M3 5h18M6 12h12M10 19h4" />
                    </svg>
                    <span>Filter</span>
                  </button>

                  {isFilterOpen && (
                    <div className="absolute left-0 bottom-full mb-2 w-72 rounded-2xl border border-gray-200 bg-white shadow-2xl z-[1000]">
                      <div className="p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">Filter</h3>
                          <button
                            className="p-1 rounded hover:bg-slate-100"
                            onClick={() => setIsFilterOpen(false)}
                            aria-label="Close filter"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M6 6l12 12M6 18L18 6" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-4 space-y-2">
                          <div className="text-sm text-slate-500">
                            Question Difficulty
                          </div>
                          <div className="flex items-center gap-2">
                            {["Hard", "Medium", "Easy"].map((level) => {
                              const active = selectedDifficulty === level;
                              return (
                                <button
                                  key={level}
                                  onClick={() =>
                                    setSelectedDifficulty((prev) =>
                                      prev === level ? null : level,
                                    )
                                  }
                                  className={`px-3 py-1.5 rounded-full text-sm border ${active ? "bg-primary text-white border-primary" : "bg-slate-100 text-slate-700 border-transparent hover:bg-slate-200"}`}
                                >
                                  {level}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <button
                          onClick={() => setIsFilterOpen(false)}
                          className="mt-4 w-full h-11 rounded-[14px] bg-primary text-white font-medium hover:bg-primary/90"
                        >
                          Apply Filter
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 divide-y divide-gray-200 rounded-xl overflow-hidden border border-gray-200 bg-white">
            {filtered.map((q, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 md:px-6 py-4 hover:bg-slate-50"
              >
                <div className="flex-1 text-sm md:text-base">{q.text}</div>
                <div className="hidden sm:block text-slate-500 text-sm">
                  {q.topic}
                </div>
                <div>
                  <span className="inline-flex items-center rounded-full bg-slate-100 text-slate-700 text-xs md:text-sm px-3 py-1">
                    {q.difficulty}
                  </span>
                </div>
                <button className="ml-2 p-2 text-slate-400 hover:text-slate-600">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </section>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4 z-0">
            <div className="rounded-xl bg-white border border-gray-200 shadow-sm p-4">
              <div className="flex items-center justify-between text-sm">
                {(() => {
                  const end = new Date(now);
                  end.setHours(23, 59, 59, 999);
                  const ms = end - now;
                  const h = String(
                    Math.max(0, Math.floor(ms / 3600000)),
                  ).padStart(2, "0");
                  const m = String(
                    Math.max(0, Math.floor((ms % 3600000) / 60000)),
                  ).padStart(2, "0");
                  const s = String(
                    Math.max(0, Math.floor((ms % 60000) / 1000)),
                  ).padStart(2, "0");
                  return (
                    <div className="font-semibold">
                      Day {now.getDate()}{" "}
                      <span className="text-slate-400 font-normal">
                        {h}:{m}:{s} left
                      </span>
                    </div>
                  );
                })()}
                <div className="text-slate-500">Week 1</div>
              </div>

              <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs text-slate-500">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => (
                  <div
                    key={`${d}-${idx}`}
                    className="py-1 font-medium text-slate-400"
                  >
                    {d}
                  </div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <div
                    key={day}
                    className={`w-8 h-8 mx-auto flex items-center justify-center rounded-full border ${day === now.getDate() ? "bg-emerald-500 text-white border-emerald-500 font-semibold" : "bg-transparent border-transparent text-slate-600 hover:bg-slate-100"}`}
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-amber-50/60 text-amber-900 border border-amber-100 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span>
                    Weekly Premium <span className="align-middle">◔</span>
                  </span>
                  <span className="text-amber-600">3 days left</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {["W1", "W2", "W3", "W4", "W5"].map((w) => (
                    <span
                      key={w}
                      className={`px-3 py-1 rounded-full border text-xs ${w === "W4" ? "bg-amber-400 text-amber-900 border-amber-400" : "bg-white/70 border-amber-200"}`}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-100 text-emerald-600">
                    ✔
                  </span>
                  <span>0</span>
                  <a href="#" className="text-emerald-600 hover:underline">
                    Redeem
                  </a>
                </div>
                <a href="#" className="text-slate-500 hover:text-slate-700">
                  Rules
                </a>
              </div>
            </div>

            <button className="relative z-0 w-full h-14 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold shadow">
              Solve today's challenge
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
