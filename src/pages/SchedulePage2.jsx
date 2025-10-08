// SchedulePage2.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiSearch, FiBell, FiShare2, FiExternalLink } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";

/* Sidebar NavItem (same style as your previous page) */
function NavItem({ label, active, to = "#" }) {
  const Cmp = active ? "div" : Link;
  return (
    <Cmp to={to} className={`nav-item ${active ? "active" : ""}`}>
      <i className="hx-dot" aria-hidden />
      <span>{label}</span>
    </Cmp>
  );
}

export default function SchedulePage2() {
  /* ---------- Right-rail countdown ---------- */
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

  /* ---------- Left schedule items ---------- */
  const slots = [
    { id: 1, top: "Jun 17, 2025 19:00 -", bot: "Jul 19, 2025 19:00" },
    { id: 2, top: "Jun 26, 2025 15:00", bot: "" }, // active in screenshot
    { id: 3, top: "Jun. 28, 2025; 15:00", bot: "" },
    { id: 4, top: "Jun. 30, 2025; 15:00", bot: "" },
    { id: 5, top: "Jul 19, 2025 19:00 -", bot: "Jul 30, 2025 19:00" },
    { id: 6, top: "Aug 3, 2025 19:00", bot: "" },
  ];
  const [activeId, setActiveId] = useState(2);

  /* ---------- Center card speaker meta ---------- */
  const speaker = {
    name: "Wizzy",
    tag: "@WizzyOnChain",
    avatar: "/images/wizzy.png", // place in /public/images/
    personName: "Tom White Adressen",
    personPos: "Founder & CEO at A16Z",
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
          <NavItem label="Quest" />
          <NavItem label="My Certifications" />
          <NavItem label="Explore Course" />

          <span className="nav-label mt">Projects</span>
          <NavItem label="Dashboard" to="/dashboard" />
          <NavItem label="Explore Hackatons" to="/exploredashboard" active />
          <NavItem label="Project Archive" />

          <div className="jr-sep" />

          <span className="nav-label mt">Community</span>
          <NavItem label="Community Events" />
          <NavItem label="Learning Camps" />
          <NavItem label="Discussion & Support" />
          <NavItem label="Advocacy Program" />
          <NavItem label="More" />
        </nav>
      </aside>

      {/* ===== MAIN ===== */}
      <main className="hx-main">
        {/* Topbar */}
        <header className="hx-topbar">
          <div className="hx-search">
            <FiSearch />
            <input
              className="hx-input"
              placeholder="Search for researches and audits on HackX"
              aria-label="Search"
            />
          </div>
          <div className="rig">
            <button className="icon" aria-label="Share">
              <FiShare2 />
            </button>
            <button className="icon" aria-label="Notifications">
              <FiBell />
            </button>
            <div className="avatar">C</div>
          </div>
        </header>

        <div className="hx-wrap">
          {/* Back + Share row */}
          <div className="backrow">
            <Link to="/schedulepage" className="back">
              ← <span>Back to Hackathons</span>
            </Link>
            <button className="btn ghost">
              <FiShare2 /> Share Link
            </button>
          </div>

          {/* Tabs */}
          <div className="tabs">
            <NavLink to="/overviewscroll" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Overview
            </NavLink>
            <NavLink to="/prizejudge" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Prize & Judge
            </NavLink>
            <NavLink to="/schedulepage2" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Schedule
            </NavLink>
            <NavLink to="/submitproject" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Submitted Projects
            </NavLink>
          </div>

          <h2 className="page-title">ChainSpark Hackathon</h2>

          {/* === 3-column layout === */}
          <div className="grid-3">
            {/* LEFT: schedule list */}
            <div className="sched">
              {slots.map((s) => (
                <button
                  key={s.id}
                  className={`sched-item ${activeId === s.id ? "active" : ""}`}
                  onClick={() => setActiveId(s.id)}
                >
                  <div className="top">{s.top}</div>
                  {s.bot ? <div className="bot">{s.bot}</div> : null}
                </button>
              ))}
            </div>

            {/* CENTER: detail card */}
            <article className="detail-card">
              <h3 className="detail-title">
                Online Course 1: How to Build a Web3 Project from 0 to 1
              </h3>
              <p className="detail-lead">
                Learn how to plan, design, and launch your own Web3 project from scratch,
                covering everything from smart contracts and tokenomics to community
                building and go-to-market strategy.
              </p>

              <div className="hr" />

              <div className="meta-row">
                <div className="meta-col">
                  <div className="meta-label">Speaker</div>
                  <div className="speaker">
                    <img src={speaker.avatar} alt={speaker.name} />
                    <div>
                      <div className="s-name">{speaker.name}</div>
                      <div className="s-tag">{speaker.tag}</div>
                    </div>
                  </div>
                </div>

                <div className="meta-col">
                  <div className="meta-label">Date & Time</div>
                  <div className="meta-text">Jun 26, 2025 20:00 (EST)</div>
                </div>
              </div>

              <div className="kv">
                <div className="kv-row">
                  <span className="k">Name:</span>
                  <span className="v">{speaker.personName}</span>
                </div>
                <div className="kv-row">
                  <span className="k">Position:</span>
                  <span className="v">{speaker.personPos}</span>
                </div>
              </div>
            </article>

            {/* RIGHT: rail */}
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

                <button className={`cta ${isOver ? "disabled" : ""}`} disabled={isOver}>
                  {isOver ? "Closed" : "Register to Hackathon"}
                </button>

                <dl className="meta">
                  <div><dt>Registration</dt><dd>{isOver ? "Closed" : "12 days left"}</dd></div>
                  <div><dt>Tech stack</dt><dd>All tech stack</dd></div>
                  <div><dt>Level</dt><dd>All levels</dd></div>
                  <div><dt>Total Prize</dt><dd>50,000.00 USD</dd></div>
                  <div><dt>Location</dt><dd>Online</dd></div>
                </dl>

                <div className="links">
                  <span>Links</span>
                  <div className="icons">
                    <button title="X" className="chip"><FaXTwitter /></button>
                    <button title="Telegram" className="chip"><FaTelegramPlane /></button>
                    <button title="Docs" className="chip"><FiExternalLink /></button>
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
                    <a href="#" className="q-link">Join Community</a>
                  </div>
                  <div className="q-dot ok" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* ===== STYLES ===== */}
      <style>{`
        :root{
          --page:#0f141b; --panel:#11171f; --line:#1b2434; --text:#e9eef6; --muted:#9aa6b6; --accent:#1d9bf0;
        }
        *{box-sizing:border-box}
        html, body, #root { min-height:100% }
        body{ margin:0; background:var(--page); color:var(--text); font-family:Inter, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial }

        .onehack{
          min-height:100vh;
          display:grid;
          grid-template-columns:240px 1fr;
          background:var(--page);
          color:var(--text);
        }

        /* Sidebar (same as previous page) */
        .jr-aside{background:#0c1117;border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column}
        .jr-brand{height:52px;display:flex;align-items:center;padding:0 8px}
        .logo{width:28px;height:28px;display:grid;place-items:center;color:var(--accent);border:1px solid #18324a;border-radius:8px;box-shadow:0 0 0 1px rgba(76,201,240,.28) inset;font-weight:800}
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
        .hx-search{display:flex;align-items:center;gap:10px;background:#0f1622;border:1px solid var(--line);padding:7px 10px;border-radius:12px;flex:1;max-width:760px}
        .hx-input{background:transparent;border:0;outline:0;color:#dfe8ff;width:100%}
        .rig{display:flex;align-items:center;gap:10px}
        .icon{border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;padding:6px 10px}
        .avatar{width:28px;height:28px;border-radius:999px;display:grid;place-items:center;background:#132235;border:1px solid var(--line);color:#c9d6ea;font-weight:700}

        /* Content */
        .hx-wrap{max-width:1180px;margin:0 auto;padding:20px 16px}
        .backrow{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
        .back{display:inline-flex;align-items:center;gap:8px;color:#c9d3e8;text-decoration:none}
        .btn.ghost{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;padding:6px 10px}

        /* Tabs */
        .tabs{display:flex;gap:8px;justify-content:center;align-items:center;margin:12px 0 16px}
        .tab{background:#121a27;border:1px solid #22314d;color:#d5e4ff;border-radius:10px;padding:7px 12px;height:35px;cursor:pointer;font-weight:600;font-size:16px;line-height:1;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;transition:transform .15s, box-shadow .15s, background .15s, border-color .15s}
        .tab:hover:not(.on){background:#162032;border-color:#2d4b7a;transform:translateY(-1px)}
        .tab.on{background:var(--accent);border-color:#1877c9;box-shadow:0 6px 22px rgba(29,155,240,.28);color:#fff}

        .page-title{font-size:28px;font-weight:800;margin:8px 0 14px}

        /* 3-col grid (like screenshot) */
        .grid-3{display:grid;grid-template-columns:360px 1fr 320px;gap:16px;align-items:start}
        @media (max-width:1100px){.grid-3{grid-template-columns:1fr}}

        /* Left schedule list */
        .sched{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden}
        .sched-item{width:100%;background:transparent;border:0;text-align:left;color:#cfe1ff;border-bottom:1px solid var(--line);padding:14px 12px;cursor:pointer;display:block}
        .sched-item:last-child{border-bottom:none}
        .sched-item .top{font-weight:600}
        .sched-item .bot{opacity:.85;margin-top:2px}
        .sched-item:hover:not(.active){background:#0f1624}
        .sched-item.active{background:var(--accent);color:#041423}
        .sched-item.active .top,.sched-item.active .bot{color:#041423}

        /* Center detail card */
        .detail-card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px}
        .detail-title{font-size:1.05rem;margin:0 0 6px}
        .detail-lead{color:#bcd0ea;font-size:.9rem;margin:0 0 14px}
        .hr{height:1px;background:var(--line);margin:14px 0}
        .meta-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:10px}
        .meta-label{color:#9fb1c8;font-size:.8rem;margin-bottom:6px}
        .speaker{display:flex;align-items:center;gap:10px}
        .speaker img{width:36px;height:36px;border-radius:50%;border:1px solid var(--line);object-fit:cover}
        .s-name{font-weight:700}
        .s-tag{color:#98a8c2;font-size:.85rem}
        .meta-text{color:#dfe8ff}
        .kv{border-top:1px dashed #1b2534;padding-top:10px;display:grid;gap:8px}
        .kv-row{display:flex;gap:10px}
        .k{color:#c7d2e5;width:82px}
        .v{color:#e8eef6;font-weight:600}

        /* Right rail */
        .rail{position:sticky;top:74px;display:flex;flex-direction:column;gap:14px;height:fit-content}
        .card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
        .rail-title{color:#c9d3e8;margin-bottom:10px;font-weight:700}

        /* Countdown */
        .count{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
        .box{background:#0e1521;border:1px solid #1f2a3e;border-radius:10px;padding:10px 6px;text-align:center}
        .num{font-size:22px;font-weight:800;color:#fff}
        .lab{font-size:10px;color:#a7b2c6;margin-top:2px}

        .cta{width:100%;background:var(--accent);color:#041423;border:0;border-radius:10px;padding:10px 12px;font-weight:700;cursor:pointer;margin-bottom:10px}
        .cta.disabled{opacity:.6;cursor:not-allowed;filter:grayscale(.2)}

        .meta{display:grid;grid-template-columns:1fr auto;gap:10px;margin:0 0 10px}
        .meta dt{color:#a8b3c6}
        .meta dd{margin:0;color:#e9eef6}

        .links{display:flex;align-items:center;justify-content:space-between;margin-top:8px}
        .icons{display:flex;gap:8px}
        .chip{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#0f1624;border:1px solid var(--line);color:#c9d3e8}

        .quests .q-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
        .q-title{color:#c9d3e8;font-weight:700}
        .see{background:transparent;border:0;color:#7ea6ff;cursor:pointer}
        .q-item{display:flex;align-items:center;justify-content:space-between;padding:6px 0}
        .q-line{font-weight:600}
        .q-link{display:inline-block;color:#7ea6ff;text-decoration:none;margin-top:4px}
        .q-dot{width:10px;height:10px;border-radius:50%;background:#4b5563}
        .q-dot.ok{background:#22c55e}

        /* Responsive */
        @media (max-width:1100px){
          .onehack{grid-template-columns:0 1fr}
          .grid-3{grid-template-columns:1fr}
          .rail{position:static}
          .meta-row{grid-template-columns:1fr}
        }
      `}</style>
    </div>
  );
}
