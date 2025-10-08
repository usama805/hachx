import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const DEFAULT_BG = "/images/register.png";

export default function Register({ imageUrl = DEFAULT_BG }) {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Button visible state: always enabled. Validation on submit.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) newErrors.email = "Email is required";
    if (!pw.trim()) newErrors.pw = "Password is required";
    if (pw && pw.length < 8)
      newErrors.pw = "Password must be at least 8 characters";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);

 
    nav("/judgeregister", { replace: true, state: { email } });
  };

  return (
    <div className="register-page">
      <div className="split">
        {/* LEFT: CARD */}
        <section className="panel">
          <div className="card">
            {/* top-center X */}
            <div className="closeX" aria-hidden>
              <span />
            </div>

            <h1 className="title" style={{ color: "whiteSmoke" }}>
              You were invited to judge!
            </h1>
            <p className="muted">
              Congrats! ChainSpark Hackathon has invited you to be a judge on
              their hackathon. To proceed please set up your password below.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <div className="field">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email"
                  className={errors.email ? "error-input" : ""}
                />
              </div>
              {errors.email && <div className="error">{errors.email}</div>}

              {/* Password */}
              <div className="field">
                <input
                  type={showPw ? "text" : "password"}
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="Enter Password"
                  className={errors.pw ? "error-input" : ""}
                  minLength={8}
                />
                <button
                  type="button"
                  className="icon"
                  onClick={() => setShowPw((s) => !s)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.pw && <div className="error">{errors.pw}</div>}

              <button className="cta" aria-disabled={loading}>
                {loading ? "Registering…" : "Register as a Judge →"}
              </button>
            </form>

            <div className="footer">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of use</a>
            </div>
          </div>
        </section>

        {/* RIGHT: IMAGE */}
        <aside className="hero">
          <img src={imageUrl} alt="Hackathon office" />
        </aside>
      </div>

      <style>{`
        /* base */
        html, body, #root { height: 100%; }
        :root {
          --bg:#0b0f14;
          --panel:#0f1216;
          --text:#ffffff;
          --muted:#b7c0ce;
          --border:#1b2230;
          --accent:#1da1f2;
          --error:#ff5b6e;
        }
        .register-page {
          height: 100vh;
          width: 100%;
          background: var(--bg);
          color: var(--text);
          font-family: Inter, Segoe UI, Arial, sans-serif;
        }

        /* 50/50 columns + tiny center gap */
        .split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: 100vh;
          column-gap: 1px;
        }

        /* left column full-height */
        .panel {
          background: var(--panel);
          display: flex;
          align-items: center;
          justify-content: center;     /* card centered in its half */
          height: 100%;
          width: 100%;
          margin: 0;
          padding: 0;
        }

        /* card */
        .card {
          position: relative;
          width: 100%;
          max-width: 490px;
          padding: 38px;
        }

        /* centered X */
        .closeX { position: absolute; top: 14px; left: 50%; transform: translateX(-50%); }
        .closeX span {
          display: inline-block; width: 22px; height: 22px; border-radius: 50%;
          border: 1px solid #18324a; position: relative;
        }
        .closeX span::before,
        .closeX span::after {
          content: ""; position: absolute; top: 50%; left: 50%;
          width: 10px; height: 2px; background: var(--accent);
        }
        .closeX span::before { transform: translate(-50%, -50%) rotate(45deg); }
        .closeX span::after  { transform: translate(-50%, -50%) rotate(-45deg); }

        /* text */
        .title { font-size: 20px; font-weight: 700; margin: 36px 0 10px; }
        .muted { font-size: 13px; color: var(--muted); margin-bottom: 18px; line-height: 1.6; }

        /* inputs */
        .field { position: relative; margin: 10px 0; }
        .field input {
          width: 100%;
          padding: 12px 40px 12px 12px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: #0b1016;
          color: var(--text);
        }
        .field input::placeholder { color: #7c879b; }
        .field input:focus { border-color: #223447; outline: none; box-shadow: 0 0 0 3px rgba(29,161,242,.12); }
        .error-input { border-color: var(--error) !important; }

        /* eye icons */
        .icon {
          position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
          background: transparent; border: none; color: #95a4b6; font-size: 16px; cursor: pointer;
        }

        /* errors */
        .error { margin-top: 4px; color: var(--error); font-size: 12.5px; }

        /* CTA (always enabled look) */
        .cta {
          width: 100%; margin-top: 14px; padding: 12px;
          border: none; border-radius: 8px;
         background: linear-gradient(90deg, #1da1f2, #8b5cf6); /* blue → purple */
          font-weight: 700; cursor: pointer; transition: filter .15s ease;
        }
        .cta:hover { filter: brightness(1.05); }
        .cta[aria-disabled="true"] { opacity: .7; cursor: progress; }

        /* footer */
        .footer {
          margin-top: 22px; display: flex; gap: 12px; align-items: center;
          font-size: 12px; color: var(--muted);
        }
        .footer a { color: var(--muted); text-decoration: none; }
        .brand { margin-left: auto; opacity: .75; }

        /* right column image */
        .hero { height: 100%; width: 100%; }
        .hero img { width: 100%; height: 100%; object-fit: cover; display: block; }

        /* mobile */
        @media (max-width: 900px) {
          .split { grid-template-columns: 1fr; column-gap: 0; }
          .hero { order: -1; height: 40vh; }
          .card { max-width: 420px; }
        }
      `}</style>
    </div>
  );
}
