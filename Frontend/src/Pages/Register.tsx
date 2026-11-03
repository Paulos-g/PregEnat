import { useEffect, useState, type FormEvent } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaPhone,
  FaUser,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Nav from "../Components/Nav";
import api from "../lib/axios";
import { useNavigate } from "react-router-dom";
import transformationImage from "../assets/90 Before & After Pics Of Mothers Going Through The Most Beautiful Transformation.jpg";
import Spinner from "../Components/Spinner";
function Register() {
  const [showPasswords, setShowPasswords] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [firstname, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1500, once: true, offset: 24 });
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await api.post(
        "/auth/register",
        {
          firstname,
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );
      navigate("/journey");
    } catch (error) {
      console.error("Error at register form", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSingUp = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-slate-100 px-4 pb-8 pt-28 sm:px-6 lg:grid lg:place-items-center lg:px-8 lg:pb-10">
        <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_24px_70px_rgba(37,39,78,0.12)] lg:grid-cols-2">
          <section
            className="mx-auto w-full max-w-[540px] self-center px-5 py-8 sm:px-8 lg:px-10 lg:py-10"
            data-aos="fade-up"
          >
            <header className="mb-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-pink-600">
                Your care journey starts here
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Create your account
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A few details to make your experience yours.
              </p>
            </header>

            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-4 rounded-xl border border-white/80 bg-slate-50/80 p-4 shadow-sm backdrop-blur-md sm:p-5"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-700">
                  Your name
                  <span className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 transition focus-within:border-pink-400 focus-within:ring-4 focus-within:ring-pink-500/10">
                    <FaUser
                      aria-hidden="true"
                      className="shrink-0 text-sm text-slate-400"
                    />
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                      value={firstname}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </span>
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-700">
                  Father's name
                  <span className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 transition focus-within:border-pink-400 focus-within:ring-4 focus-within:ring-pink-500/10">
                    <FaUser
                      aria-hidden="true"
                      className="shrink-0 text-sm text-slate-400"
                    />
                    <input
                      type="text"
                      name="fatherName"
                      autoComplete="off"
                      placeholder="Father's full name"
                      className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </span>
                </label>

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
                      placeholder="you@example.com"
                      required
                      className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </span>
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-700">
                  Phone number
                  <span className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 transition focus-within:border-pink-400 focus-within:ring-4 focus-within:ring-pink-500/10">
                    <FaPhone
                      aria-hidden="true"
                      className="shrink-0 text-sm text-slate-400"
                    />
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+251 9XX XXX XXX"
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
                      type={showPasswords ? "text" : "password"}
                      name="password"
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords((visible) => !visible)}
                      aria-label={
                        showPasswords ? "Hide passwords" : "Show passwords"
                      }
                      className="grid size-8 shrink-0 place-items-center rounded-md text-slate-500 transition hover:bg-pink-50 hover:text-pink-700 focus-visible:outline-2 focus-visible:outline-pink-500"
                    >
                      {showPasswords ? (
                        <FaEyeSlash aria-hidden="true" />
                      ) : (
                        <FaEye aria-hidden="true" />
                      )}
                    </button>
                  </span>
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-700">
                  Confirm password
                  <span className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 transition focus-within:border-pink-400 focus-within:ring-4 focus-within:ring-pink-500/10">
                    <FaLock
                      aria-hidden="true"
                      className="shrink-0 text-sm text-slate-400"
                    />
                    <input
                      type={showPasswords ? "text" : "password"}
                      name="confirmPassword"
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      minLength={8}
                      // required
                      className="w-full min-w-0 border-0 bg-transparent py-2.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-pink-600 to-rose-500 px-4 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:-translate-y-0.5 hover:from-pink-700 hover:to-rose-600 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                {isLoading ? (
                  <>
                    <Spinner size={18} />
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>

              <div className="flex items-center gap-3 text-center text-[0.68rem] font-medium text-slate-500">
                <span className="h-px flex-1 bg-slate-200" />
                or continue with
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSingUp}
                className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-pink-300 hover:bg-pink-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <FcGoogle aria-hidden="true" className="text-2xl" />
                Continue with Google
              </button>

              {formMessage && (
                <p role="status" className="text-center text-xs text-pink-700">
                  {formMessage}
                </p>
              )}
            </form>

            <p className="mt-4 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <a
                className="font-semibold text-pink-700 underline-offset-2 hover:underline"
                href="/login"
              >
                Log in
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

export default Register;
