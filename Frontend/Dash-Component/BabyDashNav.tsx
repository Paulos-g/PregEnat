import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
    FaHome,
    FaChartLine,
    FaAppleAlt,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import PregEnat from "../src/assets/PregEnatLogo.png";
import ThemeToggle from "../src/Components/ThemeToggle";
import Profile from "../src/Components/Profile";

const dashNavItems = [
    { label: "Dashboard", icon: FaHome, path: "/baby-dashboard" },
    { label: "Growth", icon: FaChartLine, path: "/baby-dashboard#growth" },
    { label: "Nutrition", icon: FaAppleAlt, path: "/baby-nutrition" },
];

function BabyDashNav() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <header className="sticky top-0 z-50 w-full">
            <nav
                className="relative mx-auto flex min-h-[70px] w-full items-center border-b border-pink-100/60 bg-white/70 px-4 py-2 shadow-[0_4px_24px_rgb(238_67_137_/_10%)] backdrop-blur-[8px] sm:px-8"
                aria-label="Baby dashboard navigation"
            >
                {/* Logo */}
                <div className="flex min-w-[180px] items-center gap-2.5 text-[#d21e67]">
                    <span className="grid size-10 place-items-center">
                        <img src={PregEnat} alt="PregEnat logo" className="h-10 w-10 object-contain" />
                    </span>
                    <span>
                        <strong className="block font-serif text-[1.2rem] leading-none">
                            <span className="text-pink-400">Preg</span>
                            <span className="text-blue-400">Enat</span>
                        </strong>
                        <small className="mt-0.5 block text-[0.58rem] font-bold uppercase tracking-[0.08em] text-[#f05a9b]">
                            Baby Dashboard
                        </small>
                    </span>
                </div>

                {/* Mobile hamburger */}
                <button
                    className={`ml-auto border-0 bg-transparent p-2 text-2xl text-[#d21e67] transition-transform duration-200 sm:hidden ${isMenuOpen ? "rotate-90 scale-[.88]" : ""
                        }`}
                    type="button"
                    aria-expanded={isMenuOpen}
                    aria-controls="baby-dash-menu"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    onClick={() => setIsMenuOpen((o) => !o)}
                >
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Nav items */}
                <div
                    id="baby-dash-menu"
                    className={`
            absolute left-3 right-3 top-[calc(100%+6px)] grid origin-top overflow-hidden rounded-[18px]
            border border-white/55 bg-white/90 px-4 shadow-[0_12px_30px_rgb(238_67_137_/_14%)]
            backdrop-blur-xl transition-[opacity,transform,visibility,padding] duration-200
            sm:static sm:ml-auto sm:flex sm:items-center sm:gap-1 sm:overflow-visible sm:rounded-none
            sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-0
            ${isMenuOpen
                            ? "visible translate-y-0 scale-100 py-3 opacity-100"
                            : "invisible -translate-y-2 scale-[.96] py-0 opacity-0 sm:visible sm:translate-y-0 sm:scale-100 sm:opacity-100"
                        }
          `}
                >
                    {dashNavItems.map(({ label, icon: Icon, path }) => (
                        <NavLink
                            key={label}
                            to={path}
                            end={path === "/baby-dashboard"}
                            onClick={(event) => {
                                setIsMenuOpen(false);
                                if (
                                    label === "Growth" &&
                                    location.pathname === "/baby-dashboard"
                                ) {
                                    event.preventDefault();
                                    document
                                        .getElementById("growth")
                                        ?.scrollIntoView({ behavior: "smooth" });
                                }
                            }}
                        >
                            {({ isActive }) => (
                                <span
                                    className={`
                    flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold
                    whitespace-nowrap transition-all duration-200 my-0.5 sm:my-0
                    ${isActive && label !== "Growth"
                                            ? "bg-gradient-to-r from-[#ee4389] to-[#d63578] text-white shadow-[0_4px_14px_rgb(238_67_137_/_35%)]"
                                            : "text-[#8c5777] hover:bg-pink-50 hover:text-[#ce2974]"
                                        }
                  `}
                                >
                                    <Icon
                                        className={`text-base ${isActive && label !== "Growth" ? "text-white" : "text-pink-400"}`}
                                        aria-hidden="true"
                                    />
                                    {label}
                                </span>
                            )}
                        </NavLink>
                    ))}
                    <ThemeToggle />
                    <Profile variant="nav" />
                </div>
            </nav>

            {/* Soft gradient accent line below nav */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-pink-300/60 to-transparent" />
        </header>
    );
}

export default BabyDashNav;
