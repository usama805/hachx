// SchedulePage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiBell,
  FiShare2,
  FiSearch,
  FiExternalLink,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";

/* Sidebar item (active disables Link) */
function NavItem({ label, active, to = "#" }) {
  const Cmp = active ? "div" : Link;
  return (
    <Cmp to={to} className={`nav-item ${active ? "active" : ""}`}>
      <i className="hx-dot" aria-hidden />
      <span>{label}</span>
    </Cmp>
  );
}

export default function SchedulePage() {
  const navigate = useNavigate();

  /* ===== Countdown ===== */
  const REG_CLOSE = "2025-12-01T19:00:00+05:00"; // Asia/Karachi
  const closeAt = useMemo(() => new Date(REG_CLOSE), []);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const remainingMs = Math.max(0, closeAt.getTime() - now.getTime());
  const isOver = remainingMs === 0;
  const left = useMemo(() => {
    const total = Math.floor(remainingMs / 1000);
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return { d, h, m, s };
  }, [remainingMs]);

  /* ===== Slots ===== */
  const slots = [
    { id: 1, label: "Jun 17, 2025 19:00 -\nJul 19, 2025 19:00", active: true },
    { id: 2, label: "Jun 26, 2025 15:00" },
    { id: 3, label: "Jun. 28, 2025; 15:00" },
    { id: 4, label: "Jun. 30, 2025; 15:00" },
    { id: 5, label: "Jul 19, 2025 19:00 -\nJul 30, 2025 19:00" },
    { id: 6, label: "Aug 3, 2025 19:00" },
  ];

  /* ===== Handlers ===== */
  const handleRegister = () => {
    if (isOver) return;
    navigate("/register"); // 👈 yahan aap apna register page path rakh sakte ho
  };

  return (
    <div className="hx-shell onehack">
      {/* ===== SIDEBAR ===== */}
      <aside className="jr-aside">
        <div className="jr-brand">
        <img src="./images/x logo.png" alt="logo" />
        </div>
        <nav className="jr-nav">
          <span className="nav-label">General</span>
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications" />
          <NavItem label="Explore Course" to="/courses" />

          <span className="nav-label mt">Projects</span>
          <NavItem label="Dashboard" to="/dashboard" />
          <NavItem label="Explore Hackatons" to="/exploredashboard" active />
          <NavItem label="Project Archive" to="/archive" />

          <div className="jr-sep" />

          <span className="nav-label mt">Community</span>
          <NavItem label="Community Events" to="/events" />
          <NavItem label="Learning Camps" to="/camps" />
          <NavItem label="Discussion & Support" to="/support" />
          <NavItem label="Advocacy Program" to="/advocate" />
          <NavItem label="More" to="/more" />
        </nav>
      </aside>

      {/* ===== MAIN ===== */}
      <main className="hx-main">
        {/* Topbar */}
        <header className="hx-topbar">
          <div className="search">
            <FiSearch />
            <input
              placeholder="Search for researches and audits on HackX"
              aria-label="search"
            />
          </div>
          <div className="rig">
            <button className="icon" aria-label="notifications">
              <FiBell />
            </button>
            <div className="avatar">C</div>
          </div>
        </header>

        <div className="hx-wrap">
          <div className="backrow">
            <Link to="/exploredashboard" className="back">
              <FiArrowLeft /> <span>Back to Hackathons</span>
            </Link>
            <div style={{ display: "flex", gap: 8 }}>
              {/* 👇 NEW: button to open Schedule v2 */}
              <Link to="/schedulepage2" className="btn ghost">
                Open Schedule v2
              </Link>
              <button className="btn ghost">
                <FiShare2 /> Share Link
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs">
            <NavLink to="/overviewscroll" className={() => `tab`}>
              Overview
            </NavLink>
            <NavLink to="/prizejudge" className={() => `tab`}>
              Prize & Judge
            </NavLink>
            <NavLink to="/schedulepage" className={() => `tab on`}>
              Schedule
            </NavLink>
            <NavLink to="/submitproject" className={() => `tab`}>
              Submitted Projects
            </NavLink>
          </div>

          <h2 className="page-title">ChainSpark Hackathon</h2>

          <div className="grid">
            {/* Stage panel (compact + sticky) */}
            <section className="stage">
              <div className="when">
                {slots.map((s) => (
                  <div
                    key={s.id}
                    className={`when-item ${s.active ? "active" : ""}`}
                  >
                    <div className="when-text">
                      {s.label.split("\n").map((ln, i) => (
                        <span key={i}>{ln}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="canvas">
                <span className={`pill ${isOver ? "pill-end" : ""}`}>
                  {isOver ? "Ended" : "Live"}
                </span>
                <div className="canvas-title">Registration</div>
              </div>
            </section>

            {/* Right rail */}
            <aside className="rail">
              <div className="card">
                <div className="rail-title">
                  {isOver ? "Registration closed" : "Left to register"}
                </div>

                <div className="count">
                  <div className="box">
                    <div className="num">{String(left.d).padStart(2, "0")}</div>
                    <div className="lab">D</div>
                  </div>
                  <div className="box">
                    <div className="num">{String(left.h).padStart(2, "0")}</div>
                    <div className="lab">H</div>
                  </div>
                  <div className="box">
                    <div className="num">{String(left.m).padStart(2, "0")}</div>
                    <div className="lab">M</div>
                  </div>
                  <div className="box">
                    <div className="num">{String(left.s).padStart(2, "0")}</div>
                    <div className="lab">S</div>
                  </div>
                </div>

                {/* 👇 Register button now navigates */}
                <button
                  className={`cta ${isOver ? "disabled" : ""}`}
                  onClick={handleRegister}
                  disabled={isOver}
                >
                  {isOver ? "Closed" : "Register to Hackathon"}
                </button>
              </div>

              <div className="card meta">
                <dl>
                  <div>
                    <dt>Registration</dt>
                    <dd>{isOver ? "Closed" : "12 days left"}</dd>
                  </div>
                  <div>
                    <dt>Tech stack</dt>
                    <dd>All tech stack</dd>
                  </div>
                  <div>
                    <dt>Level</dt>
                    <dd>All levels</dd>
                  </div>
                  <div>
                    <dt>Total Prize</dt>
                    <dd>50,000.00 USD</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>Online</dd>
                  </div>
                </dl>
                <div className="links">
                  <span>Links</span>
                  <div className="icons">
                    {/* anchors so they actually open */}
                    <a title="X" className="chip" href="https://x.com" target="_blank" rel="noreferrer">
                      <FaXTwitter />
                    </a>
                    <a title="Telegram" className="chip" href="https://telegram.org/" target="_blank" rel="noreferrer">
                      <FaTelegramPlane />
                    </a>
                    <a title="Docs" className="chip" href="https://jumpshare.com/viewer/doc" target="_blank" rel="noreferrer">
                      <FiExternalLink />
                    </a>
                  </div>
                </div>
              </div>

              <div className="card quests">
                <div className="q-head">
                  <div className="q-title">Project Quests</div>
                  <button className="see">See All</button>
                </div>
                <div className="q-item">
                  <div>
                    <div className="q-line">Join Telegram Group</div>
                    <a href="https://telegram.org/" className="q-link" target="_blank" rel="noreferrer">
                      Join Community
                    </a>
                  </div>
                  <div className="q-dot ok" />
                </div>
                <div className="q-item">
                  <div>
                    <div className="q-line">Read Docs</div>
                    <a href="https://jumpshare.com/viewer/doc" className="q-link" target="_blank" rel="noreferrer">
                      Open Docs
                    </a>
                  </div>
                  <div className="q-dot" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* ===== Styles ===== */}
      <style>{`
        :root{
          --page:#0f141b;
          --panel:#11171f;
          --line:#1b2434;
          --text:#e9eef6;
          --muted:#9aa6b6;
          --accent:#1d9bf0;
        }
        *{box-sizing:border-box}
        body{margin:0}
        .onehack{
          min-height:100vh;
          display:grid;
          grid-template-columns:240px 1fr;
          background:var(--page);
          color:var(--text);
          font-family:Inter, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial;
        }

        /* Sidebar */
        .jr-aside{background:#0c1117;border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column}
        .jr-brand{height:52px;display:flex;align-items:center;padding:0 8px}
        .xmark{width:28px;height:28px;display:grid;place-items:center;color:var(--accent);border:1px solid #18324a;border-radius:8px;box-shadow:0 0 0 1px rgba(76,201,240,.28) inset;font-weight:800}
        .jr-nav{margin-top:6px;display:grid;gap:4px}
        .nav-label{display:block;color:var(--muted);font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;margin:10px 8px 6px}
        .nav-label.mt{margin-top:14px}
        .nav-item{display:flex;align-items:center;gap:10px;color:#cfd8e8;text-decoration:none;padding:10px 10px;border-radius:10px;border:1px solid transparent;position:relative}
        .nav-item:hover{background:#0e1625;border-color:#1b2b45}
        .nav-item.active{background:#0e1629;border-color:#21406b;color:#fff;font-weight:700;box-shadow:inset 0 0 0 1px rgba(76,201,240,.18)}
        .nav-item.active::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:var(--accent)}
        .hx-dot{width:8px;height:8px;border-radius:50%;background:#9aa3af;box-shadow:0 0 0 3px rgba(255,255,255,.08)}
        .nav-item.active .hx-dot{background:#d1d5db;box-shadow:0 0 0 4px rgba(255,255,255,.16)}
        .jr-sep{height:1px;background:var(--line);margin:8px 4px}

        /* Topbar */
        .hx-main{min-width:0}
        .hx-topbar{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--line);background:rgba(15,18,22,.92);backdrop-filter:saturate(180%) blur(10px);position:sticky;top:0;z-index:5}
        .search{display:flex;align-items:center;gap:10px;background:#0c1118;border:1px solid var(--line);padding:10px 12px;border-radius:12px;flex:1;max-width:760px}
        .search input{background:transparent;border:0;outline:0;color:#e6efff;width:100%}
        .rig{display:flex;align-items:center;gap:10px}
        .icon{border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;padding:6px 10px}
        .avatar{width:30px;height:30px;border-radius:999px;display:grid;place-items:center;background:#1d2430;color:#c9d6ea;font-weight:700}

        /* Content */
        .hx-wrap{max-width:1120px;margin:0 auto;padding:10px 12px;}
        .backrow{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
        .back{display:inline-flex;align-items:center;gap:8px;color:#c9d3e8;text-decoration:none}
        .btn.ghost{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;padding:6px 10px}

        /* Tabs */
        .tabs{display:flex;gap:8px;justify-content:center;align-items:center;margin:8px 0 10px}
        .tab{background:#121a27;border:1px solid #22314d;color:#d5e4ff;border-radius:10px;padding:7px 12px;height:35px;cursor:pointer;font-weight:600;font-size:16px;line-height:1;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;transition:transform .15s, box-shadow .15s, background .15s, border-color .15s}
        .tab:hover:not(.on){background:#162032;border-color:#2d4b7a;transform:translateY(-1px)}
        .tab.on{background:var(--accent);border-color:#1877c9;box-shadow:0 6px 22px rgba(29,155,240,.28);color:#fff}

        .page-title{font-size:24px;font-weight:700;margin:6px 0 10px}

        /* Grid */
        .grid{display:grid;grid-template-columns:1fr 280px;gap:12px;align-items:start}

        /* Stage */
        .stage{
          background:var(--panel);
          border:1px solid var(--line);
          border-radius:12px;
          display:grid;
          grid-template-columns:210px 1fr;
          min-height:160px;
          padding:6px;
          position:sticky;
          top:78px;
          z-index:1;
        }
        .when{border-right:1px solid var(--line)}
        .when-item{border-bottom:1px solid var(--line);padding:6px}
        .when-item:last-child{border-bottom:none}
        .when-text{display:flex;flex-direction:column;gap:1px;color:#cfe1ff;font-size:18px}
        .when-item.active{background:var(--accent)}
        .when-item.active .when-text{color:#041423;font-weight:600}

        .canvas{display:grid;place-items:center;padding:6px}
        .pill{display:inline-block;color:#22c55e;background:rgba(34,197,94,.12);border:1px solid rgba(34,197,94,.25);padding:1px 6px;border-radius:999px;font-size:17px;margin-bottom:4px}
        .pill-end{color:#ef4444;background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.28)}
        .canvas-title{font-weight:700;font-size:19px;color:#dfe8ff}

        /* Right rail */
        .rail{display:flex;flex-direction:column;gap:12px;font-size:15px;line-height:1.5}
        .card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
        .rail-title{color:#c9d3e8;margin-bottom:10px;font-size:18px;font-weight:700}

        /* Countdown */
        .count{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
        .box{background:#0e1521;border:1px solid #1f2a3e;border-radius:10px;padding:8px 6px;text-align:center}
        .num{font-size:20px;font-weight:800;color:#fff}
        .lab{font-size:11px;color:#a7b2c6;margin-top:2px}
        .cta{width:100%;background:var(--accent);color:#041423;border:0;border-radius:10px;padding:10px 12px;font-weight:700;cursor:pointer}
        .cta.disabled{opacity:.6;cursor:not-allowed;filter:grayscale(.2)}

        /* Meta / Links */
        .meta dl{display:grid;grid-template-columns:1fr auto;gap:12px;margin:0}
        .meta dt{color:#a8b3c6;font-size:14px}
        .meta dd{margin:0;color:#e9eef6;font-size:15px}
        .links{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
        .icons{display:flex;gap:8px}
        .chip{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#0f1624;border:1px solid var(--line);color:#c9d3e8}

        /* Quests */
        .quests .q-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
        .quests .q-title{color:#c9d3e8;font-size:16px;font-weight:700}
        .quests .see{background:transparent;border:0;color:#7ea6ff;cursor:pointer}
        .q-item{display:flex;align-items:center;justify-content:space-between;padding:6px 0}
        .q-line{font-weight:600}
        .q-link{display:inline-block;color:#7ea6ff;text-decoration:none;margin-top:4px}
        .q-dot{width:10px;height:10px;border-radius:50%;background:#4b5563}
        .q-dot.ok{background:#22c55e}

        /* Responsive */
        @media (max-width: 1100px){
          .grid{grid-template-columns:1fr}
          .stage{position:static; top:auto;}
        }
        @media (max-width: 960px){
          .onehack{grid-template-columns:0 1fr}
        }
      `}</style>
    </div>
  );
}
