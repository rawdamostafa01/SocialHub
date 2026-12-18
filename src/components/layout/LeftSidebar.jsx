import {
  faBell,
  faBookmark,
  faCalendarDays,
  faHouse,
  faNewspaper,
  faUser,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";
import useNotificationCount from "../../hooks/useNotificationCount";

// Pages that really exist in the app.
const mainLinks = [
  { to: "/", label: "Home", icon: faHouse },
  { to: "/profile", label: "Profile", icon: faUser },
  { to: "/notifications", label: "Notifications", icon: faBell, badge: true },
];

// Decorative items (no pages yet).
const exploreItems = [
  { label: "Feed", icon: faNewspaper, color: "bg-blue-100 text-blue-500" },
  { label: "Saved Posts", icon: faBookmark, color: "bg-purple-100 text-purple-500" },
  { label: "Events", icon: faCalendarDays, color: "bg-pink-100 text-pink-500" },
  { label: "Watch", icon: faVideo, color: "bg-red-100 text-red-500" },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
    isActive
      ? "bg-linear-to-r from-blue-500 to-cyan-400 text-white shadow"
      : "text-gray-600 hover:bg-gray-100"
  }`;

export default function LeftSidebar() {
  const { user } = useAuth();
  const { unreadCount } = useNotificationCount();

  return (
    <div className="space-y-4">
      {/* Profile card */}
      <div className="overflow-hidden rounded-2xl bg-white shadow">
        <div className="h-16 bg-linear-to-r from-blue-600 to-cyan-400" />
        <div className="-mt-9 px-4 pb-5 text-center">
          <img
            src={user?.photo || "/avatar-placeholder.svg"}
            alt={user?.name || "Me"}
            className="mx-auto size-18 rounded-full border-4 border-white object-cover"
          />
          <h3 className="mt-2 truncate font-semibold text-gray-800">
            {user?.name}
          </h3>
          <p className="truncate text-xs text-gray-400">{user?.email}</p>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="space-y-1 rounded-2xl bg-white p-3 shadow">
        {mainLinks.map((link) => (
          <NavLink key={link.to} to={link.to} end className={linkClass}>
            <FontAwesomeIcon icon={link.icon} className="w-4" />
            <span className="flex-1">{link.label}</span>
            {link.badge && unreadCount > 0 && (
              <span className="rounded-full bg-blue-100 px-2 text-xs font-bold text-blue-600">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Explore */}
      <div className="rounded-2xl bg-white p-3 shadow">
        <p className="px-4 pb-2 text-[11px] font-semibold tracking-widest text-gray-400">
          EXPLORE
        </p>
        <ul className="space-y-1">
          {exploreItems.map((item) => (
            <li
              key={item.label}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              <span
                className={`flex size-8 items-center justify-center rounded-lg ${item.color}`}
              >
                <FontAwesomeIcon icon={item.icon} />
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
