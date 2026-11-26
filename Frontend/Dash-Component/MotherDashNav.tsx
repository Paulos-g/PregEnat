import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaAppleAlt,
  FaBell,
  FaBook,
  FaCalendarAlt,
  FaBars,
  FaHeartbeat,
  FaHome,
  FaTimes,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";
import PregEnat from "../src/assets/PregEnatLogo.png";
import Profile from "../src/Components/Profile";

const navItems = [
  { label: "Overview", icon: FaHome, path: "/mother" },
  { label: "My Pregnancy", icon: FaHeartbeat, path: "/pregnancy" },
  { label: "Nutrition & Supplements", icon: FaAppleAlt, path: "/mother-nutrition" },
  { label: "Appointments", icon: FaCalendarAlt, path: "/mother#appointments" },
  { label: "Resources", icon: FaBook, path: "/resource" },
];

function MotherDashNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[260px] flex-col border-r border-pink-100/70 bg-white/90 px-5 py-6 backdrop-blur-xl lg:flex">
        <NavLink
          to="/mother"
          className="mb-10 flex items-center gap-3 px-2"
          aria-label="PregEnat mother dashboard"
        >
          <img className="size-11 object-contain" src={PregEnat} alt="" />
          <span>
            <strong className="block font-serif text-xl leading-none">
              <span className="text-pink-400">Preg</span>
              <span className="text-sky-400">Enat</span>
            </strong>
            <small className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.16em] text-pink-500">
              Mother Dashboard
            </small>
          </span>
        </NavLink>

        <nav className="flex flex-1 flex-col gap-2" aria-label="Mother dashboard">
          {navItems.map(({ label, icon: Icon, path }) => (
            <NavLink
              key={label}
              to={path}
              end={path === "/mother"}
              className={({ isActive }) => {
                const currentPath = `${location.pathname}${location.hash}`;
                const active = path.includes("#")
                  ? currentPath === path
                  : isActive &&
                    !navItems.some(
                      (item) =>
                        item.path.startsWith(`${path}#`) &&
                        item.path === currentPath,
                    );

                return `flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm font-bold transition-all duration-500 ease-out ${
                  active
                    ? "bg-gradient-to-r from-pink-100 to-rose-50 text-[#c4477d] shadow-sm"
                    : "text-slate-500 hover:translate-x-1 hover:bg-pink-50/70 hover:text-[#c4477d]"
                }`;
              }}
            >
              <Icon className="text-base" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 border-t border-pink-100 pt-5">
          <Profile variant="nav" menuPlacement="top" />
        </div>
      </aside>

      <header className="sticky top-0 z-50 border-b border-pink-100/70 bg-white/90 backdrop-blur-xl lg:hidden">
        <nav
          className="flex h-[70px] items-center px-4"
          aria-label="Mother dashboard mobile navigation"
        >
          <NavLink to="/mother" className="flex items-center gap-2">
            <img className="size-9 object-contain" src={PregEnat} alt="" />
            <strong className="font-serif text-lg">
              <span className="text-pink-400">Preg</span>
              <span className="text-sky-400">Enat</span>
            </strong>
          </NavLink>
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-slate-500 transition hover:bg-pink-50 hover:text-pink-500"
              aria-label="Notifications"
            >
              <FaBell aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-full text-slate-600"
              aria-expanded={isMenuOpen}
              aria-controls="mother-mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <nav
            id="mother-mobile-menu"
            className="grid grid-cols-2 gap-2 border-t border-pink-100/70 px-4 py-4"
          >
            {navItems.map(({ label, icon: Icon, path }) => (
              <NavLink
                key={label}
                to={path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => {
                  const currentPath = `${location.pathname}${location.hash}`;
                  const active = path.includes("#")
                    ? currentPath === path
                    : isActive &&
                      !navItems.some(
                        (item) =>
                          item.path.startsWith(`${path}#`) &&
                          item.path === currentPath,
                      );

                  return `flex min-h-12 items-center gap-2 rounded-xl px-3 text-xs font-bold transition-all duration-300 ${
                    active
                      ? "bg-pink-100 text-pink-700"
                      : "bg-slate-50 text-slate-600"
                  }`;
                }}
              >
                <Icon aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export default MotherDashNav;
