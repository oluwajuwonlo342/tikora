import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Sparkles, Snowflake, X } from "lucide-react";
import api from "../services/api";
import { isFestiveSeason } from "../components/SeasonPreloader";

function Register() {
  const navigate = useNavigate();
  const festive = isFestiveSeason();

  const [showSeasonToast, setShowSeasonToast] = useState(
    () => festive && !sessionStorage.getItem("tikora_season_toast_closed")
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);

  // States for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const ambientFlakes = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 6.5) % 88)}%`,
        size: 10 + (i % 3) * 4,
        duration: 9 + (i % 5) * 2.2,
        delay: -(i * 0.9),
      })),
    []
  );

  const handleCloseToast = () => {
    sessionStorage.setItem("tikora_season_toast_closed", "true");
    setShowSeasonToast(false);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Enforce Password Policy: Min 8 chars, 1 number, 1 special character
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*.,_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    if (!passwordRegex.test(form.password)) {
      alert(
        "Password must be at least 8 characters long, containing at least one number and one special character."
      );
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);

        localStorage.setItem("user", JSON.stringify(response.data.user));

        navigate("/dashboard");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {festive && (
        <style>{`
          .tk-auth-festive {
            position: relative;
            overflow: hidden;
          }

          .tk-auth-flake {
            position: absolute;
            top: -20px;
            color: #ff5a36;
            opacity: 0.2;
            pointer-events: none;
            user-select: none;
            animation: tkAuthSnow linear infinite;
          }

          @keyframes tkAuthSnow {
            0% {
              transform: translateY(-10px) translateX(0px) rotate(0deg);
            }
            50% {
              transform: translateY(45vh) translateX(14px) rotate(180deg);
            }
            100% {
              transform: translateY(100vh) translateX(-10px) rotate(360deg);
            }
          }

          @keyframes tkToastSlideUp {
            0% {
              opacity: 0;
              transform: translateY(24px) scale(0.96);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .tk-season-toast {
            position: fixed;
            bottom: 22px;
            right: 22px;
            z-index: 900;
            display: flex;
            align-items: center;
            gap: 14px;
            max-width: min(390px, calc(100vw - 44px));
            padding: 14px 16px;
            border-radius: 18px;
            background: linear-gradient(135deg, #1b110f 0%, #140d0c 100%);
            border: 1.5px solid rgba(255, 90, 54, 0.55);
            box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35), 0 0 28px rgba(255, 90, 54, 0.2);
            color: #f9fafb;
            animation: tkToastSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }

          .tk-season-toast-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: rgba(255, 90, 54, 0.16);
            border: 1px solid rgba(255, 90, 54, 0.45);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            color: #ff5a36;
          }

          .tk-season-toast-close {
            background: transparent;
            border: none;
            color: #fca5a5;
            cursor: pointer;
            padding: 4px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            flex-shrink: 0;
            transition: color 0.2s ease, background 0.2s ease;
          }

          .tk-season-toast-close:hover {
            color: #ffffff;
            background: rgba(255, 90, 54, 0.25);
          }
        `}</style>
      )}

      <main className={`auth-page ${festive ? "tk-auth-festive" : ""}`}>
        {festive &&
          ambientFlakes.map((flake) => (
            <span
              key={flake.id}
              className="tk-auth-flake"
              aria-hidden="true"
              style={{
                left: flake.left,
                fontSize: `${flake.size}px`,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
              }}
            >
              ❄
            </span>
          ))}

        <div className="auth-card" style={{ position: "relative", zIndex: 2 }}>
          <div className="auth-header">
            {festive ? (
              <span
                className="page-label"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Sparkles size={13} /> SEASON’S GREETINGS • JOIN THE PLATFORM
              </span>
            ) : (
              <span className="page-label">JOIN THE PLATFORM</span>
            )}

            <h1>Create account</h1>

            <p>Buy tickets or start creating your own events.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full name</label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone number</label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="08012345678"
              />
            </div>

            <div className="form-group">
              <label>I want to</label>

              <select name="role" value={form.role} onChange={handleChange}>
                <option value="user">Buy tickets</option>

                <option value="organizer">Organize events</option>
              </select>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 8 chars, 1 number, 1 special char"
                  required
                  style={{ width: "100%", paddingRight: "40px", boxSizing: "border-box" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "#666",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  required
                  style={{ width: "100%", paddingRight: "40px", boxSizing: "border-box" }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "#666",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                  }}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={loading}
              style={{ marginTop: "10px" }}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>

        {/* BOTTOM-RIGHT SEASON'S GREETINGS TOAST CARD (Auto-vanishes after festive period) */}
        {festive && showSeasonToast && (
          <aside className="tk-season-toast" role="status" aria-live="polite">
            <div className="tk-season-toast-icon" aria-hidden="true">
              <Snowflake size={22} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <strong
                style={{
                  display: "block",
                  color: "#ff5a36",
                  fontSize: "15px",
                  fontWeight: 800,
                  marginBottom: "3px",
                }}
              >
                Season’s Greetings!
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  lineHeight: 1.45,
                  color: "#f3f4f6",
                }}
              >
                Warm festive wishes from Tikora — thank you for an incredible year.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCloseToast}
              className="tk-season-toast-close"
              aria-label="Close season's greetings message"
            >
              <X size={17} />
            </button>
          </aside>
        )}
      </main>
    </>
  );
}

export default Register;
