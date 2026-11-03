import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaBars,
  FaHome,
  FaRegClock,
  FaRegFile,
  FaRegHeart,
  FaRegQuestionCircle,
  FaRegUser,
  FaTimes,
} from "react-icons/fa";
import PregEnat from "../assets/PregEnatLogo.png";
import { useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
type User = {
  _id: string;
  firstname: string;
  email: string;
};

const navItems = [
  { label: "Home", icon: FaHome, path: "/" },
  { label: "Pregnancy", icon: FaRegHeart, path: "/pregnancy" },
  { label: "Nutrition", icon: FaRegClock, path: "/nutrition" },
  { label: "Baby Care", icon: FaRegUser, path: "/baby-care" },
  { label: "Resource", icon: FaRegFile, path: "/resource" },
  { label: "About", icon: FaRegQuestionCircle, path: "/about" },
];

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null); // i used the angles to tell that im accepting object

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          credentials: "include",
        });

        if (!res.ok) {
          setUser(null);
          return;
        }

        const data = await res.json();
        setUser(data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
      }
    };

    fetchUser();
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 py-0.5">
      <nav
        className=" sticky top-0 z-50 relative mx-auto flex min-h-22.5 w-[calc(100%-2px)] max-w-[1848px] items-center border border-white/45 bg-[#fff7fc]/[.58] px-6 py-2 shadow-[0_8px_28px_rgb(148_70_111_/_12%)] backdrop-blur-[5px] min-[1051px]:px-[8vw]"
        aria-label="Main navigation"
      >
        <Link
          className="flex min-w-[210px] items-center gap-2.5 text-[#d21e67] min-[1051px]:min-w-[245px]"
          to="/"
          aria-label="PregEnat home"
        >
          <span
            className="grid size-11 place-items-center text-[2rem] text-[#f7a5c8] min-[1051px]:size-[58px] min-[1051px]:text-[2.5rem]"
            aria-hidden="true"
          >
            <div className="">
              <img src={PregEnat} alt="PregEnat logo" />
            </div>
          </span>
          <span>
            <strong className="block font-serif text-[1.35rem] leading-none min-[1051px]:text-[1.7rem]">
              <span className="text-pink-400">Preg</span>
              <span className="text-blue-400">Enat</span>
            </strong>
            <small className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.08em] text-[#f05a9b] min-[1051px]:text-[0.72rem]">
              Your journey begins
            </small>
          </span>
        </Link>

        <button
          className={`ml-auto hidden border-0 bg-transparent p-2 text-2xl text-[#d21e67] transition-transform duration-200 max-[760px]:block ${isMenuOpen ? "rotate-90 scale-[.88]" : ""}`}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-menu"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div
          className={`absolute left-3 right-3 top-[calc(100%+8px)] grid origin-top gap-[18px] overflow-hidden rounded-[18px] border border-white/55 bg-[#fff7fc]/[.78] px-[18px] shadow-[0_16px_30px_rgb(148_70_111_/_16%)] backdrop-blur-xl transition-[opacity,transform,visibility,padding] duration-200 min-[761px]:static min-[761px]:flex min-[761px]:flex-1 min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-6 min-[761px]:overflow-visible min-[761px]:rounded-none min-[761px]:border-0 min-[761px]:bg-transparent min-[761px]:p-0 min-[761px]:shadow-none min-[761px]:backdrop-blur-0 ${isMenuOpen ? "visible translate-y-0 scale-100 py-[18px] opacity-100" : "invisible -translate-y-2.5 scale-[.96] py-0 opacity-0 min-[761px]:visible min-[761px]:translate-y-0 min-[761px]:scale-100 min-[761px]:opacity-100"}`}
          id="primary-menu"
        >
          <div className="flex flex-col items-stretch gap-0.5 min-[761px]:flex-1 min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-center min-[761px]:gap-[clamp(18px,2.4vw,42px)] min-[1051px]:gap-[clamp(18px,2.4vw,42px)]">
            {navItems.map(({ label, icon: Icon, path }) => (
              <NavLink
                to={path}
                key={label}
                end={path === "/"}
                onClick={() => setIsMenuOpen(false)}
              >
                {({ isActive }) => (
                  <span
                    className={`inline-flex items-center gap-2.5 px-2 py-2.5 transition duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 min-[761px]:py-2 min-[761px]:[&>span]:hidden min-[1051px]:gap-[9px] min-[1051px]:[&>span]:inline ${
                      isActive
                        ? "text-pink-700! font-bold underline underline-offset-4 decoration-2 decoration-pink-600"
                        : "text-pink-400! hover:text-pink-600"
                    }`}
                  >
                    <Icon
                      className={isActive ? "text-pink-700" : "text-pink-400"}
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </span>
                )}
              </NavLink>
            ))}
          </div>
          <ThemeToggle />
          {user === null ? (
            <div className="grid grid-cols-2 gap-2.5 min-[761px]:flex min-[761px]:gap-3.5">
              <a
                className="group relative overflow-hidden rounded-full border border-white/40 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 px-3.5 py-2.5 text-center font-bold whitespace-nowrap text-white shadow-[0_6px_20px_rgba(59,130,246,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(59,130,246,0.45)] focus-visible:-translate-y-0.5 min-[761px]:px-[26px]"
                href="login"
              >
                <span className="absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                <span className="relative z-10">Sign In</span>
              </a>
            </div>
          ) : (
            <div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
                {user.firstname.charAt(0).toUpperCase()}
              </div>
              <p>{user.firstname}</p>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Nav;
