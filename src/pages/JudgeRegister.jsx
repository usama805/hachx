import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaCheckCircle } from "react-icons/fa";

export default function JudgeRegister() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const hasLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const allGood = hasLen && hasUpper && hasSpecial && password === confirm;

  const hero = "/images/register.png";

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!allGood) {
      setErr("Please meet password rules and ensure Confirm matches exactly.");
      return;
    }
  
    nav("/judgedashboard");
  };

  return (
    <div className="jr-wrap">
      {/* LEFT CARD */}
      <aside className="jr-card">
        <Link to="/" className="jr-close" aria-label="Close"><img src="./images/x logo.png" alt="logo" /></Link>

        <h1 className="jr-title">You were invited to judge!</h1>
        <p className="jr-sub">
          Congrats! ChainSpark Hackathon has invited you to be a judge on their hackathon.
          To proceed please set up your password below
        </p>

        {/* ⬇️ onSubmit add */}
        <form onSubmit={handleSubmit} autoComplete="off">
          {/* Password */}
          <label className="jr-label">Enter Password</label>
          <div className="jr-field">
            <input
              type={show ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => { setErr(""); setPassword(e.target.value); }}
            />
            <button type="button" onClick={() => setShow(!show)} className="jr-eye" aria-label="Toggle password visibility">
              {show ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Confirm */}
          <label className="jr-label">Confirm Password</label>
          <div className="jr-field">
            <input
              type={show2 ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => { setErr(""); setConfirm(e.target.value); }}
            />
            <button type="button" onClick={() => setShow2(!show2)} className="jr-eye" aria-label="Toggle confirm visibility">
              {show2 ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Checklist */}
          <ul className="jr-checklist">
            <Check ok={hasLen} text="At least 8 characters long" />
            <Check ok={hasUpper} text="At least one uppercase letter (A–Z)" />
            <Check ok={hasSpecial} text="At least one special character" />
          </ul>

          {/* Error (optional) */}
          {err && <div style={{ color: "#ff9ca3", fontSize: 12, marginBottom: 8 }}>{err}</div>}

          {/* CTA */}
          <button type="submit" className="jr-cta" disabled={!allGood}>
            Register as a Judge
          </button>

          {/* Footer */}
          <div className="jr-footer">
            <a href="#">Privacy Policy</a> <span>·</span> <a href="#">Terms of use</a>
          </div>
        </form>
      </aside>

      {/* RIGHT IMAGE */}
      <aside className="jr-hero">
        <img src={hero} alt="Hackathon office" />
      </aside>

      <style>{`
        :root {
          --panel:#0f1216;
          --text:#fff;
          --muted:#9aa3af;
          --border:#1b2230;
          --accent:#1da1f2;
          --ok:#86efac;
          --field:#0b1016;
        }

        .jr-wrap {
          display: grid;
          grid-template-columns: minmax(340px,420px) 1fr;
          height: 100vh;
        }

        .jr-card {
          position: relative;
          background: var(--panel);
          padding: 32px;
          border-radius: 14px;
          margin: 10px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .jr-close {
          position: absolute; top: 16px; right: 16px;
          width: 26px; height: 26px;
          display: grid; place-items: center;
          border-radius: 8px;
          border: 1px solid #18324a;
          color: var(--accent);
          text-decoration: none;
          font-size: 18px;
        }

        .jr-title { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
        .jr-sub { font-size: 13px; color: var(--muted); margin-bottom: 16px; line-height: 1.6; }
        .jr-label { font-size: 12px; color: #b8c4d6; margin: 10px 0 6px; }

        .jr-field { position: relative; margin-bottom: 12px; }
        .jr-field input {
          width: 100%; padding: 12px 44px 12px 12px;
          border-radius: 10px; border: 1px solid var(--border);
          background: var(--field); color: var(--text);
        }
        .jr-eye {
          position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
          background: #0f1622; border: 1px solid var(--border);
          width: 34px; height: 34px; border-radius: 8px;
          display: grid; place-items: center; color: #cbd5e1;
          cursor: pointer;
        }

        .jr-checklist { list-style: none; margin: 8px 0 16px; padding: 0; }
        .jr-check { display: flex; gap: 8px; font-size: 12px; color: #94a3b8; margin: 6px 0; }
        .jr-check.ok { color: var(--ok); }

        .jr-cta {
          width: 100%; padding: 12px; border: none; border-radius: 10px;
          font-weight: 700; font-size: 14px; color: #fff; cursor: pointer;
          background: linear-gradient(90deg, #1da1f2, #8b5cf6);
        }
        .jr-cta:disabled { opacity: 0.6; cursor: not-allowed; }

        .jr-footer {
          margin-top: 14px; font-size: 12px; color: var(--muted);
          display: flex; gap: 8px;
        }
        .jr-footer a { color: var(--muted); text-decoration: none; }
        .jr-footer a:hover { text-decoration: underline; }

        .jr-hero img { width: 100%; height: 100%; object-fit: cover; border-radius: 14px; }

        @media(max-width: 900px) {
          .jr-wrap { grid-template-columns: 1fr; }
          .jr-hero { order: -1; height: 40vh; }
        }
      `}</style>
    </div>
  );
}

function Check({ ok, text }) {
  return (
    <li className={`jr-check ${ok ? "ok" : ""}`}>
      <FaCheckCircle /> {text}
    </li>
  );
}
