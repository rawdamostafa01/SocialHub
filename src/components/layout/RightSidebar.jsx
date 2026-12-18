import { useState } from "react";
import {
  faCheck,
  faFire,
  faMagnifyingGlass,
  faUserPlus,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Static demo data (no API for these yet).
const initialSuggestions = [
  { id: 1, name: "Sarah Wilson", mutual: 12 },
  { id: 2, name: "Mike Johnson", mutual: 8 },
  { id: 3, name: "Emily Chen", mutual: 5 },
];

const trending = [
  { tag: "ReactJS", posts: "12.5K", growth: "+15%" },
  { tag: "TailwindCSS", posts: "8.2K", growth: "+22%" },
  { tag: "WebDev", posts: "15.1K", growth: "+8%" },
  { tag: "JavaScript", posts: "20.3K", growth: "+5%" },
  { tag: "NextJS", posts: "6.8K", growth: "+32%" },
];

export default function RightSidebar() {
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [added, setAdded] = useState([]);

  function dismiss(id) {
    setSuggestions((list) => list.filter((s) => s.id !== id));
  }

  function toggleAdd(id) {
    setAdded((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="relative">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search posts, people, tags..."
            aria-label="Search"
            className="w-full rounded-xl border-2 border-transparent bg-gray-100 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-0"
          />
        </div>
      </div>

      {/* Suggestions */}
      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-blue-100 text-blue-500">
            <FontAwesomeIcon icon={faUserPlus} />
          </span>
          <h3 className="font-semibold text-gray-800">Suggestions</h3>
        </div>

        {suggestions.length === 0 && (
          <p className="py-2 text-center text-sm text-gray-400">
            No more suggestions
          </p>
        )}

        <ul className="space-y-3">
          {suggestions.map((s) => (
            <li key={s.id} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                {s.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-800">
                  {s.name}
                </p>
                <p className="text-xs text-gray-400">
                  {s.mutual} mutual friends
                </p>
              </div>
              <button
                onClick={() => toggleAdd(s.id)}
                aria-label={`Add ${s.name}`}
                className={`flex size-8 cursor-pointer items-center justify-center rounded-lg text-white ${
                  added.includes(s.id) ? "bg-green-500" : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                <FontAwesomeIcon icon={faCheck} />
              </button>
              <button
                onClick={() => dismiss(s.id)}
                aria-label={`Dismiss ${s.name}`}
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Trending */}
      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-orange-100 text-orange-500">
            <FontAwesomeIcon icon={faFire} />
          </span>
          <h3 className="font-semibold text-gray-800">Trending Now</h3>
        </div>
        <ul className="space-y-4">
          {trending.map((t, i) => (
            <li key={t.tag} className="flex items-center gap-3">
              <span className="w-4 text-xs text-gray-400">{i + 1}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">
                  <span className="text-blue-500">#</span> {t.tag}
                </p>
                <p className="text-xs text-gray-400">{t.posts} posts</p>
              </div>
              <span className="rounded-full bg-green-50 px-2 text-xs font-semibold text-green-500">
                {t.growth}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
