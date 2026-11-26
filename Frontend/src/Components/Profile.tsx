import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import api from "../lib/axios";

type User = {
  _id: string;
  firstname: string;
  email: string;
};

type ProfileProps = {
  variant?: "card" | "nav";
  menuPlacement?: "top";
  user?: User | null;
  onLogout?: () => void;
};

function Profile({
  variant = "card",
  menuPlacement,
  user,
  onLogout,
}: ProfileProps) {
  const usesProvidedUser = user !== undefined;
  const [isLoading, setLoading] = useState(!usesProvidedUser);
  const [fetchedUser, setFetchedUser] = useState<User | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const navigate = useNavigate();
  const activeUser = usesProvidedUser ? user : fetchedUser;

  useEffect(() => {
    if (usesProvidedUser) return;

    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          credentials: "include",
        });

        if (!res.ok) {
          return;
        }

        const data = await res.json();
        setFetchedUser(data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [usesProvidedUser]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await api.post("/auth/logout");
      setFetchedUser(null);
      onLogout?.();
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error);
      setLogoutError("We couldn't log you out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isLoading) {
    if (variant === "nav") {
      return (
        <div
          aria-label="Loading profile"
          className="flex items-center gap-2"
        >
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="h-4 w-20 rounded bg-gray-200" />
        </div>
      );
    }

    return (
      <div className="flex w-full max-w-sm animate-pulse items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm mt-">
        <div className="h-12 w-12 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-gray-200" />
          <div className="h-3 w-1/2 rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!activeUser) return null;

  return (
    <div className={variant === "nav" ? "relative" : "relative w-full max-w-sm"}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => {
          setIsOpen((open) => !open);
          setLogoutError("");
        }}
        className={
          variant === "nav"
            ? "flex items-center gap-2 rounded-full p-1.5 text-left transition hover:bg-pink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            : "flex w-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
        }
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
          {activeUser.firstname.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0">
          {variant === "card" && (
            <span className="block text-sm text-gray-500">Welcome back 👋</span>
          )}
          <span
            className={
              variant === "nav"
                ? "block max-w-36 truncate text-sm font-semibold text-slate-800"
                : "block truncate text-lg font-semibold text-gray-900"
            }
          >
            {activeUser.firstname}
          </span>
        </span>
      </button>
      {isOpen && (
        <div
          role="menu"
          className={
            menuPlacement === "top"
              ? "absolute bottom-full left-0 z-50 mb-2 min-w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
              : variant === "nav"
              ? "relative z-50 mt-2 min-w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg sm:absolute sm:right-0 sm:mt-2"
              : "absolute right-0 z-50 mt-2 min-w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
          }
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => setIsOpen(false)}
            aria-label="Close profile menu"
            className="ml-auto grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <FaTimes aria-hidden="true" />
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={isLoggingOut}
            onClick={handleLogout}
            className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:cursor-wait disabled:opacity-60"
          >
            {isLoggingOut ? "Logging out..." : "Log out"}
          </button>
          {logoutError && (
            <p role="alert" className="px-3 py-2 text-xs text-rose-700">
              {logoutError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Profile;
