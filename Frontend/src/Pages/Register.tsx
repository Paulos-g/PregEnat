import { useState, type FormEvent } from "react";
import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaLock,
  FaPhone,
  FaUser,
} from "react-icons/fa";
import Nav from "../Components/Nav";
import api from "../lib/axios.js";
import { useNavigate } from "react-router-dom";

function Register() {
  const [showPasswords, setShowPasswords] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [firstname, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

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
      <main className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_18%_28%,rgb(207_239_255/70%),transparent_42%),radial-gradient(circle_at_82%_22%,rgb(255_225_240/55%),transparent_40%),linear-gradient(150deg,rgb(243_248_255),rgb(255_247_251)_55%,rgb(255_255_255))] px-5 pb-16 pt-28 sm:px-6">
        <header className="mb-7 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1f7095]">
            Your care journey starts here
          </p>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1a3a5c] sm:text-4xl">
            Create your account
          </h1>
          <p className="mt-3 text-sm text-[#6b8fa8]">
            A few details to make your experience yours.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-2xl flex-col gap-5 rounded-[28px] border border-white/80 bg-white/85 px-6 py-7 shadow-[0_24px_70px_rgb(31_112_149/16%),0_1px_0_rgb(255_255_255/90%)_inset] backdrop-blur-xl sm:px-9 sm:py-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#456b83]">
              Your name
              <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
                <FaUser
                  aria-hidden="true"
                  className="shrink-0 text-sm text-[#78a0b8]"
                />
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                  value={firstname}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </span>
            </label>

            <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#456b83]">
              Father's name
              <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
                <FaUser
                  aria-hidden="true"
                  className="shrink-0 text-sm text-[#78a0b8]"
                />
                <input
                  type="text"
                  name="fatherName"
                  autoComplete="off"
                  placeholder="Father's full name"
                  className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                />
              </span>
            </label>

            <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#456b83]">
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
                  placeholder="you@example.com"
                  required
                  className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </span>
            </label>

            <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#456b83]">
              Phone number
              <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
                <FaPhone
                  aria-hidden="true"
                  className="shrink-0 text-sm text-[#78a0b8]"
                />
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+251 9XX XXX XXX"
                  className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                />
              </span>
            </label>

            <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#456b83]">
              Password
              <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
                <FaLock
                  aria-hidden="true"
                  className="shrink-0 text-sm text-[#78a0b8]"
                />
                <input
                  type={showPasswords ? "text" : "password"}
                  name="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  minLength={8}
                  required
                  className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords((visible) => !visible)}
                  aria-label={
                    showPasswords ? "Hide passwords" : "Show passwords"
                  }
                  className="grid size-9 shrink-0 place-items-center rounded-xl text-[#78a0b8] transition-colors hover:bg-[#edf6fb] hover:text-[#1f7095] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7095]"
                >
                  {showPasswords ? (
                    <FaEyeSlash aria-hidden="true" />
                  ) : (
                    <FaEye aria-hidden="true" />
                  )}
                </button>
              </span>
            </label>

            <label className="flex flex-col gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#456b83]">
              Confirm password
              <span className="flex items-center gap-3 rounded-2xl border border-[#d7e8f1] bg-[#fbfdff] px-4 shadow-[0_2px_10px_rgb(31_112_149/5%)] transition duration-200 focus-within:border-[#1f7095] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1f7095]/10">
                <FaLock
                  aria-hidden="true"
                  className="shrink-0 text-sm text-[#78a0b8]"
                />
                <input
                  type={showPasswords ? "text" : "password"}
                  name="confirmPassword"
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  minLength={8}
                  // required
                  className="min-w-0 flex-1 bg-transparent py-4 text-[15px] font-medium normal-case tracking-[0.01em] text-[#1a3a5c] outline-none placeholder:font-normal placeholder:text-[#9bb8cc]"
                />
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="mt-1 min-h-14 w-full rounded-2xl bg-[#1f7095] px-5 text-sm font-bold text-white shadow-[0_10px_24px_rgb(31_112_149/24%)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#185e7a] hover:shadow-[0_14px_30px_rgb(31_112_149/30%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7095] active:translate-y-0"
          >
            Create account
          </button>

          <div className="flex items-center gap-4 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9bb3c2]">
            <span className="h-px flex-1 bg-[#e4eef4]" />
            or continue with
            <span className="h-px flex-1 bg-[#e4eef4]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSingUp}
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[#d7e5ed] bg-white px-5 text-sm font-semibold text-[#29485e] shadow-[0_4px_14px_rgb(31_112_149/7%)] transition duration-200 hover:-translate-y-0.5 hover:border-[#b9d2e0] hover:bg-[#fbfdff] hover:shadow-[0_10px_24px_rgb(31_112_149/12%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7095] active:translate-y-0"
          >
            <FaGoogle aria-hidden="true" className="text-base text-[#4285f4]" />
            Continue with Google
          </button>

          {formMessage && (
            <p role="status" className="text-center text-xs text-[#8c5777]">
              {formMessage}
            </p>
          )}
        </form>

        <p className="mt-6 text-sm text-[#6b8fa8]">
          Already have an account?{" "}
          <a
            href="/login"
            className="font-semibold text-[#1f7095] underline-offset-2 transition-colors hover:text-[#185e7a] hover:underline"
          >
            Log in
          </a>
        </p>
      </main>
    </>
  );
}

export default Register;
