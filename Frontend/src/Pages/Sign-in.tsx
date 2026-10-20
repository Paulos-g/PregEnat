import { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaLock,
} from "react-icons/fa";
import Nav from "../Components/Nav";
import api from "../lib/axios.js";
import { useNavigate } from "react-router-dom";
type User = {
  _id: string;
  firstname: string;
  email: string;
  journey: string;
};

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null); // i used the angles to tell that im accepting object

  const navigate = useNavigate();

  const redirectUser = async () => {
    try {
      const response = await api.get("/auth/me");
      const currentUser: User = response.data.user;
      setUser(currentUser);
      if (!currentUser.journey) {
        navigate("/journey", { replace: true });
      } else if (currentUser.journey === "child") {
        navigate("/baby-dashboard", { replace: true });
      } else if (currentUser.journey === "mother") {
        navigate("/mother", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      setUser(null);
      console.error("Unable to retrieve authenticated user:", error);
    }
  };

  useEffect(() => {
    redirectUser();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post(
        "/auth/Login",
        {
          email,
          password,
        },
        { withCredentials: true }, // Requests to include coockie created by JWT
      );
      await redirectUser();
    } catch (error) {
      console.error("Error at sign in form", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(
        "/auth/Login/google",
        {
          email,
        },
        { withCredentials: true }, // Requests to include coockie created by JWT
      );
    } catch (error) {
      console.error("Error at handle Google login", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Nav />
      <div className="min-h-screen bg-[radial-gradient(circle_at_18%_28%,rgb(207_239_255/70%),transparent_42%),radial-gradient(circle_at_82%_22%,rgb(255_225_240/55%),transparent_40%),linear-gradient(150deg,rgb(243_248_255),rgb(255_247_251)_55%,rgb(255_255_255))] flex flex-col items-center justify-center px-6 pt-28 pb-20">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1f7095]">
            Welcome back
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1a3a5c] tracking-tight">
            Login to your account
          </h2>
          <p className="mt-3 text-sm text-[#6b8fa8]">
            Enter your details to continue.
          </p>
        </div>

        <form
          className="flex w-full max-w-md flex-col gap-5 rounded-[28px] border border-white/80 bg-white/85 px-7 py-8 shadow-[0_24px_70px_rgb(31_112_149/16%),0_1px_0_rgb(255_255_255/90%)_inset] backdrop-blur-xl sm:px-9 sm:py-10"
          onSubmit={handleSubmit}
        >
          <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#456b83]">
            Email address
            <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
              <FaEnvelope
                aria-hidden="true"
                className="shrink-0 text-sm text-[#78a0b8]"
              />
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
              />
            </span>
          </label>

          <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#456b83]">
            Password
            <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
              <FaLock
                aria-hidden="true"
                className="shrink-0 text-sm text-[#78a0b8]"
              />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="grid size-9 shrink-0 place-items-center rounded-xl text-[#78a0b8] transition-colors hover:bg-[#edf6fb] hover:text-[#1f7095] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7095]"
              >
                {showPassword ? (
                  <FaEyeSlash aria-hidden="true" />
                ) : (
                  <FaEye aria-hidden="true" />
                )}
              </button>
            </span>
          </label>

          <div className="flex items-center gap-4 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9bb3c2]">
            <span className="h-px flex-1 bg-[#e4eef4]" />
            or continue with
            <span className="h-px flex-1 bg-[#e4eef4]" />
          </div>

          <button
            type="submit"
            onClick={handleGoogleLogIn}
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[#d7e5ed] bg-blue-200 px-5 text-sm font-semibold text-[#29485e] shadow-[0_4px_14px_rgb(31_112_149/7%)] transition duration-200 hover:-translate-y-0.5 hover:border-[#b9d2e0] hover:bg-[#fbfdff] hover:shadow-[0_10px_24px_rgb(31_112_149/12%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7095] active:translate-y-0"
          >
            {" "}
            <FaGoogle aria-hidden="true" className="text-lg text-[#4285f4]" />
          </button>
          <button
            type="submit"
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[#d7e5ed] bg-blue px-5 text-sm font-semibold text-[#29485e] shadow-[0_4px_14px_rgb(31_112_149/7%)] transition duration-200 hover:-translate-y-0.5 hover:border-[#b9d2e0] hover:bg-[#fbfdff] hover:shadow-[0_10px_24px_rgb(31_112_149/12%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7095] active:translate-y-0"
          >
            {loading ? "Signing in..." : "Log in"}{" "}
          </button>
          <p
            role="status"
            className="-mt-2 text-center text-xs text-[#8c5777]"
          ></p>
        </form>
        <span className="mt-6 text-sm text-[#6b8fa8]">
          Dont have an account yet?{" "}
          <a
            href="/register"
            className="font-semibold text-[#1f7095] hover:text-[#185e7a] underline-offset-2 hover:underline transition-colors duration-200"
          >
            Sing up
          </a>
        </span>
      </div>
    </>
  );
}
export default SignIn;
