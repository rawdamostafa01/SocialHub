import { useState } from "react";
import {
  faBars,
  faHouse,
  faMagnifyingGlass,
  faRightFromBracket,
  faShareNodes,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, NavLink, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import useNotificationCount from "../../hooks/useNotificationCount";

const links = [
  { to: "/", label: "Home", icon: faHouse },
  { to: "/profile", label: "Profile", icon: faUser },
];

const linkClass = ({ isActive }) =>
  `${isActive ? "text-blue-500" : ""} hover:text-blue-500 transition-colors duration-300 space-x-1`;

// Red number on top of the bell.
function Badge({ count }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
      {count > 9 ? "9+" : count}
    </span>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { unreadCount } = useNotificationCount();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const bellLabel =
    unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications";

  return (
    <header className="sticky top-0 z-50 bg-white py-4 shadow">
      <div className="container mx-auto flex max-w-4xl items-center justify-around lg:justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="space-x-2 pe-3">
            <FontAwesomeIcon className="text-blue-500" icon={faShareNodes} />
            <span className="text-xl font-bold text-black">SocialHub</span>
          </Link>
          <nav className="hidden items-center gap-3 md:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                <FontAwesomeIcon icon={link.icon} />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <FontAwesomeIcon
              className="absolute left-2 top-1.5 text-gray-400"
              icon={faMagnifyingGlass}
            />
            <input
              type="text"
              placeholder="Search posts, people..."
              aria-label="Search"
              className="rounded-4xl border-2 border-transparent bg-gray-200 p-1 ps-7.5 focus:border-blue-500 focus:outline-0"
            />
          </div>

          <NavLink
            to="/notifications"
            aria-label={bellLabel}
            className={({ isActive }) =>
              `relative text-lg hover:text-blue-500 ${isActive ? "text-blue-500" : ""}`
            }
          >
            <FontAwesomeIcon icon={faBell} />
            <Badge count={unreadCount} />
          </NavLink>

          <Link to="/profile" aria-label="My profile" className="hidden md:block">
            <img
              className="size-8 rounded-full object-cover"
              src={user?.photo || "/avatar-placeholder.svg"}
              alt={user?.name || "Me"}
            />
          </Link>

          <button
            onClick={handleLogout}
            className="hidden cursor-pointer rounded-2xl bg-blue-500 px-3 py-1 text-lime-50 transition-colors duration-300 hover:bg-blue-600 md:block"
          >
            <FontAwesomeIcon icon={faRightFromBracket} />
            <span className="px-1">Logout</span>
          </button>

          <button
            className="block cursor-pointer text-2xl md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mx-auto mt-3 flex max-w-4xl flex-col gap-3 border-t border-gray-100 px-6 pt-3 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              <FontAwesomeIcon icon={link.icon} />
              <span>{link.label}</span>
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="cursor-pointer text-left hover:text-blue-500"
          >
            <FontAwesomeIcon icon={faRightFromBracket} />
            <span className="px-1">Logout</span>
          </button>
        </nav>
      )}
    </header>
  );
}
