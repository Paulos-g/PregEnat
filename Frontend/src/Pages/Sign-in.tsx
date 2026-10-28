import { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaLock,
} from "react-icons/fa";
import Nav from "../Components/Nav";
import api from "../lib/axios";
import { useNavigate } from "react-router-dom";
import "./AuthPages.css";
import pregnantMom from "../assets/PregnantMom.jpg";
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
      <main className="auth-page">
        <div className="auth-layout">
          <section className="auth-content auth-content--signin">
            <header className="auth-heading">
              <p className="auth-eyebrow">Welcome back</p>
              <h1>Login to your account</h1>
              <p className="auth-subtitle">
                Enter your details to continue your journey.
              </p>
            </header>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="auth-field">
                Email address
                <span className="auth-input-wrap">
                  <FaEnvelope aria-hidden="true" className="auth-input-icon" />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="auth-input"
                  />
                </span>
              </label>

              <label className="auth-field">
                Password
                <span className="auth-input-wrap">
                  <FaLock aria-hidden="true" className="auth-input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="auth-input"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="auth-password-toggle"
                  >
                    {showPassword ? (
                      <FaEyeSlash aria-hidden="true" />
                    ) : (
                      <FaEye aria-hidden="true" />
                    )}
                  </button>
                </span>
              </label>

              <div className="auth-divider">
                <span />
                or continue with
                <span />
              </div>

              <button
                type="submit"
                onClick={handleGoogleLogIn}
                className="auth-secondary-button auth-google-button"
              >
                {" "}
                <FaGoogle
                  aria-hidden="true"
                  className="auth-google-icon"
                />{" "}
                Continue with Google
              </button>
              <button type="submit" className="auth-primary-button">
                {loading ? "Signing in..." : "Log in"}{" "}
              </button>
              <p role="status" className="auth-status"></p>
            </form>
            <p className="auth-switch">
              Dont have an account yet? <a href="/register">Sing up</a>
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
export default SignIn;
