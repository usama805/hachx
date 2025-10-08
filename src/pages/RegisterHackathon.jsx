// Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiX, FiCheckCircle } from "react-icons/fi";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "Jack Dorcey",
    github: "https://github.com/jackjackbits/bitchat/tree/main?tab=",
    twitter: "https://x.com/0xlungu",
    telegram: "",
    wechat: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // required fields (validate on submit)
  const errors = {
    name: form.name.trim() ? "" : "Full name is required.",
    github: form.github.trim() ? "" : "Github link is required.",
  };
  const hasErrors = Object.values(errors).some(Boolean);
  const showErr = (key) => submitted && errors[key];

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasErrors) return; // show red borders/messages after submit

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOk(true); // success banner
      // nav("/overviewscroll"); // enable if you want auto-redirect
    }, 800);
  };

  return (
    <div className="reg-shell">
      {/* Top header */}
      <header className="reg-top">
        <button className="quit" onClick={() => nav(-1)}>
          <FiX /> <span>Quit registration</span>
        </button>

        {/* Logo + Athena X in one line, same height */}
      <div className="brand--clean">
  <img src="./images/x logo.png" alt="logo" className="brand__img" />
  <span className="brand__name">Athena X</span>
</div>

      </header>

      <div className="progress" />

      {/* Success banner */}
      {ok && (
        <div className="toast ok">
          <FiCheckCircle />
          <span>Registration finished successfully.</span>
          <button className="toast-btn" onClick={() => nav("/overviewscroll")}>
            Go to Hackathon
          </button>
        </div>
      )}

      {/* Form */}
      <main className="wrap">
        <h1 className="title">Register to hackathon!</h1>
        <p className="sub">
          We need some of your info to join the hackathon.
          <br /> We’ll save it and add it automatically next time
        </p>

        <form className="form" onSubmit={onSubmit} noValidate>
          <label className="lab">Full Name</label>
          <input
            className={`inp ${showErr("name") ? "err" : ""}`}
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Your full name"
          />
          {showErr("name") && <div className="msg">{errors.name}</div>}

          <label className="lab">Github Link</label>
          <input
            className={`inp ${showErr("github") ? "err" : ""}`}
            name="github"
            value={form.github}
            onChange={onChange}
            placeholder="https://github.com/username/repo"
          />
          {showErr("github") && <div className="msg">{errors.github}</div>}

          <div className="row">
            <div className="col">
              <label className="lab">
                Twitter Link <span className="muted">(Optional)</span>
              </label>
              <input
                className="inp"
                name="twitter"
                value={form.twitter}
                onChange={onChange}
                placeholder="https://x.com/yourhandle"
              />
            </div>
          </div>

          <label className="lab">Telegram Handle</label>
          <input
            className="inp"
            name="telegram"
            value={form.telegram}
            onChange={onChange}
            placeholder="Your Telegram Handle"
          />

          <label className="lab">WeChat Handle</label>
          <input
            className="inp"
            name="wechat"
            value={form.wechat}
            onChange={onChange}
            placeholder="Your WeChat Handle"
          />

          <button className="cta" disabled={loading}>
            {loading ? "Saving..." : "Finish Registration"}
          </button>
        </form>
      </main>

      {/* Styles */}
      <style>{`
        :root{
          --page:#111318; --panel:#191c21; --line:#2a2f38;
          --text:#e9eef6; --muted:#98a3b3; --accent:#1d9bf0;
          --ok:#22c55e; --danger:#ef4444; --danger-ghost: rgba(239,68,68,.2);
        }
        *{box-sizing:border-box}
        html, body, #root { height:100%; }
        body{
          margin:0;
          background:var(--page);
          color:var(--text);
          font-family:Inter, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial;
          overflow-x:hidden;            /* prevent horizontal scroll */
          scroll-behavior:smooth;
        }

        .reg-shell{min-height:100dvh; display:flex; flex-direction:column}

        .reg-top{
          height:58px; display:flex; align-items:center; justify-content:center;
          position:relative; background:#16191f; border-bottom:1px solid var(--line)
        }
        .quit{
          position:absolute; left:14px; top:50%; transform:translateY(-50%);
          display:inline-flex; align-items:center; gap:8px;
          background:transparent; border:0; color:#cdd7e6; cursor:pointer;
        }
/* BRAND (safe) */
.brand--clean{
  position: relative;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  gap: 8px;
}

/* Kill ANY pseudo-element that may draw an 'X' */
.brand--clean::before,
.brand--clean::after,
.brand--clean *::before,
.brand--clean *::after{
  content: none !important;
  display: none !important;
}

/* Agar kahin .logo pe purani styling lagi ho to brand ke andar neutralize */
.brand--clean .logo{
  all: unset !important;
  display: contents !important;
}

/* Image ko clean rakho (koi background/border/shadow na lage) */
.brand__img{
  width: 28px;
  height: 28px;
  display: block;
  object-fit: contain;
  background: none !important;
  border: 0 !important;
  box-shadow: none !important;
}

/* Text */
.brand__name{
  height: 28px;
  display: flex;
  align-items: center;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: .2px;
}



        .progress{
          height:4px; background:var(--accent); width:62%; margin:0 auto;
          box-shadow:0 0 0 1px rgba(255,255,255,.04) inset
        }

        .wrap{
          max-width:600px; margin:32px auto 32px; padding:0 16px; text-align:center; /* less vertical margin to reduce scroll */
        }
        .title{font-size:24px; margin:0 0 8px}
        .sub{color:var(--muted); margin:0 0 22px; font-size:13.5px; line-height:1.4}

        .form{display:flex; flex-direction:column; gap:12px; text-align:left; margin:0 auto; max-width:560px}
        .lab{font-size:12px; color:#c8d2e6; margin-top:4px}
        .muted{color:#8fa0b8; font-weight:500}
        .row{display:flex; gap:12px}
        .col{flex:1}

        .inp{
          width:100%; background:#0f1318; border:1px solid var(--line);
          color:var(--text); outline:0; padding:12px 12px; border-radius:10px;
          font-size:14px; transition:border-color .15s, box-shadow .15s;
        }
        .inp::placeholder{color:#6f7c90}
        .inp:focus{border-color:#2b82c9; box-shadow:0 0 0 3px rgba(29,155,240,.18)}
        .inp.err{border-color:var(--danger)!important; box-shadow:0 0 0 3px var(--danger-ghost)!important}
        .msg{color:#fca5a5; font-size:12px; margin-top:-6px; margin-bottom:6px}

        .cta{
          margin-top:8px; width:100%; background:var(--accent); color:#061521;
          border:0; border-radius:10px; padding:12px 14px; font-weight:800;
          cursor:pointer; font-size:14px;
        }
        .cta[disabled]{opacity:.6; cursor:not-allowed}

        .toast{
          position:fixed; left:50%; transform:translateX(-50%);
          top:78px; display:flex; align-items:center; gap:10px;
          background:#0f171f; border:1px solid #224a2f; color:#dff7e7;
          padding:10px 12px; border-radius:10px; z-index:10; box-shadow:0 10px 30px rgba(0,0,0,.35)
        }
        .toast.ok{border-color:rgba(34,197,94,.35)}
        .toast svg{color:var(--ok); flex:0 0 auto}
        .toast-btn{
          margin-left:8px; background:#0f1a12; border:1px solid rgba(34,197,94,.35);
          color:#b9ffd2; border-radius:8px; padding:6px 8px; cursor:pointer
        }

        @media (max-width:640px){
          .wrap{margin:24px auto}   
          .progress{width:90%}
        }
      `}</style>
    </div>
  );
}
