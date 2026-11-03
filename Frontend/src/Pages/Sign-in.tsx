import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEnvelope, FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import Nav from "../Components/Nav";
import api from "../lib/axios";
import { useNavigate } from "react-router-dom";
import transformationImage from "../assets/90 Before & After Pics Of Mothers Going Through The Most Beautiful Transformation.jpg";
import { FcGoogle } from "react-icons/fc";
import Spinner from "../Components/Spinner";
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

  useEffect(() => {
    AOS.init({ duration: 1500, once: true, offset: 24 });
  }, []);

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
      if (
        isAxiosError(error) &&
        error.response?.status === 401 &&
        error.response.data?.message === "Please Create an account"
      ) {
        toast.error(
          "No account found for this email. Please create an account.",
          {
            autoClose: false,
          },
        );
      }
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
      await redirectUser();
    } catch (error) {
      console.error("Error at handle Google login", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Nav />
      <ToastContainer position="top-right" closeButton />
      <main className="min-h-screen bg-slate-100 px-4 pb-8 pt-28 sm:px-6 lg:grid lg:place-items-center lg:px-8 lg:pb-10">
        <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_24px_70px_rgba(37,39,78,0.12)] lg:grid-cols-2">
          <section
            className="mx-auto w-full max-w-[480px] self-center px-5 py-8 sm:px-8 lg:px-10 lg:py-10"
            data-aos="fade-up"
          >
            <header className="mb-6">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-pink-600">
                Welcome back
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Login to your account
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Enter your details to continue your journey.
              </p>
            </header>

            <form
              className="flex w-full flex-col gap-4 rounded-xl border border-white/80 bg-slate-50/80 p-4 shadow-sm backdrop-blur-md sm:p-5"
              onSubmit={handleSubmit}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-700">
                Email address
                <span className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 transition focus-within:border-pink-400 focus-within:ring-4 focus-within:ring-pink-500/10">
                  <FaEnvelope
                    aria-hidden="true"
                    className="shrink-0 text-sm text-slate-400"
                  />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-700">
                Password
                <span className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 transition focus-within:border-pink-400 focus-within:ring-4 focus-within:ring-pink-500/10">
                  <FaLock
                    aria-hidden="true"
                    className="shrink-0 text-sm text-slate-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="grid size-8 shrink-0 place-items-center rounded-md text-slate-500 transition hover:bg-pink-50 hover:text-pink-700 focus-visible:outline-2 focus-visible:outline-pink-500"
                  >
                    {showPassword ? (
                      <FaEyeSlash aria-hidden="true" />
                    ) : (
                      <FaEye aria-hidden="true" />
                    )}
                  </button>
                </span>
              </label>
              <button
                type="submit"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-pink-600 to-rose-500 px-4 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:-translate-y-0.5 hover:from-pink-700 hover:to-rose-600 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                {loading ? (
                  <>
                    <Spinner size={18} />
                    Signing...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

              <div className="flex items-center gap-3 text-center text-[0.68rem] font-medium text-slate-500">
                <span className="h-px flex-1 bg-slate-200" />
                or continue with
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="submit"
                onClick={handleGoogleLogIn}
                className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-pink-300 hover:bg-pink-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <FcGoogle aria-hidden="true" className="text-2xl" />
                Continue with Google
              </button>

              <p
                role="status"
                className="min-h-0 text-center text-xs text-pink-700"
              ></p>
            </form>
            <p className="mt-4 text-center text-sm text-slate-600">
              Dont have an account yet?{" "}
              <a
                className="font-semibold text-pink-700 underline-offset-2 hover:underline"
                href="/register"
              >
                Sing up
              </a>
            </p>
          </section>
          <aside
            className="relative hidden min-h-[520px] overflow-hidden bg-slate-200 lg:block"
            aria-label="PregEnat welcome"
            data-aos="fade-left"
          >
            <img
              src={transformationImage}
              alt="Expecting mother enjoying a peaceful moment"
              className="absolute inset-0 size-full object-cover object-[50%_42%]"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-xl border border-white/30 bg-slate-900/40 p-5 text-white shadow-lg backdrop-blur-md">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.13em] text-white/85">
                A little more care, every day
              </span>
              <p className="mt-2 text-lg font-semibold leading-snug">
                Here for every moment of your motherhood journey.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
export default SignIn;
