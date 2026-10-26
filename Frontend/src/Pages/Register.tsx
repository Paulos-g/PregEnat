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
import api from "../lib/axios";
import { useNavigate } from "react-router-dom";
import "./AuthPages.css";
import pregnantMom from "../assets/PregnantMom.jpg";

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
      <main className="auth-page">
        <div className="auth-layout">
          <section className="auth-content auth-content--register">
            <header className="auth-heading">
              <p className="auth-eyebrow">Your care journey starts here</p>
              <h1>Create your account</h1>
              <p className="auth-subtitle">
                A few details to make your experience yours.
              </p>
            </header>

            <form
              onSubmit={handleSubmit}
              className="auth-form auth-form--register"
            >
              <div className="auth-fields-grid">
                <label className="auth-field">
                  Your name
                  <span className="auth-input-wrap">
                    <FaUser
                      aria-hidden="true"
                      className="auth-input-icon"
                    />
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      className="auth-input"
                      value={firstname}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </span>
                </label>

                <label className="auth-field">
                  Father's name
                  <span className="auth-input-wrap">
                    <FaUser
                      aria-hidden="true"
                      className="auth-input-icon"
                    />
                    <input
                      type="text"
                      name="fatherName"
                      autoComplete="off"
                      placeholder="Father's full name"
                      className="auth-input"
                    />
                  </span>
                </label>

                <label className="auth-field">
                  Email address
                  <span className="auth-input-wrap">
                    <FaEnvelope
                      aria-hidden="true"
                      className="auth-input-icon"
                    />
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      className="auth-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </span>
                </label>

                <label className="auth-field">
                  Phone number
                  <span className="auth-input-wrap">
                    <FaPhone
                      aria-hidden="true"
                      className="auth-input-icon"
                    />
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+251 9XX XXX XXX"
                      className="auth-input"
                    />
                  </span>
                </label>

                <label className="auth-field">
                  Password
                  <span className="auth-input-wrap">
                    <FaLock
                      aria-hidden="true"
                      className="auth-input-icon"
                    />
                    <input
                      type={showPasswords ? "text" : "password"}
                      name="password"
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      className="auth-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords((visible) => !visible)}
                      aria-label={
                        showPasswords ? "Hide passwords" : "Show passwords"
                      }
                      className="auth-password-toggle"
                    >
                      {showPasswords ? (
                        <FaEyeSlash aria-hidden="true" />
                      ) : (
                        <FaEye aria-hidden="true" />
                      )}
                    </button>
                  </span>
                </label>

                <label className="auth-field">
                  Confirm password
                  <span className="auth-input-wrap">
                    <FaLock
                      aria-hidden="true"
                      className="auth-input-icon"
                    />
                    <input
                      type={showPasswords ? "text" : "password"}
                      name="confirmPassword"
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      minLength={8}
                      // required
                      className="auth-input"
                    />
                  </span>
                </label>
              </div>

              <button type="submit" className="auth-primary-button">
                Create account
              </button>

              <div className="auth-divider">
                <span />
                or continue with
                <span />
              </div>

              <button
                type="button"
                onClick={handleGoogleSingUp}
                className="auth-secondary-button"
              >
                <FaGoogle aria-hidden="true" className="auth-google-icon" />
                Continue with Google
              </button>

              {formMessage && (
                <p role="status" className="text-center text-xs text-[#8c5777]">
                  {formMessage}
                </p>
              )}
            </form>

            <p className="auth-switch">
              Already have an account?{" "}
              <a href="/login">Log in</a>
            </p>
          </section>
          <aside className="auth-visual" aria-label="PregEnat welcome">
            <img
              src={pregnantMom}
              alt="Expecting mother enjoying a peaceful moment"
            />
            <div className="auth-visual-caption">
              <span className="auth-caption-kicker">
                A little more care, every day
              </span>
              <p>Here for every moment of your motherhood journey.</p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

export default Register;
