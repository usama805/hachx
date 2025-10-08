// Submitted.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiBell,
  FiShare2,
  FiExternalLink,
  FiArrowLeft,
  FiHeart,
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

export default function Submitted() {
  const navigate = useNavigate();

  /* ===== Right-rail countdown ===== */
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

  /* ===== Cards data ===== */
  const projects = [
    {
      id: 1,
      logo: "./images/logo.png", 
      title: "Init Club Pro",
      desc:
        "Init Club Pro was born from a simple but radical belief: true innovation shouldn’t ...",
      lastEdited: "6 days ago",
      builder: "John McKenzie",
      tags: ["DeFi", "Infra"],
      likes: 5,
    },
    {
      id: 2,
      logo: "/images/ward.png",
      title: "Ward",
      desc:
        "Ward was born from a simple but radical belief: true innovation shouldn’t ...",
      lastEdited: "6 days ago",
      builder: "John McKenzie",
      tags: ["DeFi", "Infra"],
      likes: 10,
    },
    {
      id: 3,
      logo: "/images/wiral.png",
      title: "Wiral",
      desc:
        "Wiral was born from a simple but radical belief: true innovation shouldn’t ...",
      lastEdited: "6 days ago",
      builder: "John McKenzie",
      tags: ["DeFi", "Infra"],
      likes: 5,
    },
  ];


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
          <div className="hx-search">
            <FiSearch />
            <input
              className="hx-input"
              placeholder="Search for researches and audits on HackX"
              aria-label="Search"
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
          {/* Back row */}
          <div className="backrow">
            <Link to="/exploredashboard" className="back">
              <FiArrowLeft /> <span>Back to Hackathons</span>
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

          <h2 className="page-title">Submitted Projects</h2>

          <div className="grid hk-grid">
            {/* LEFT – cards grid */}
            <section className="hk-col">
              <div className="cards">
                {projects.map((p) => (
                  <article className="p-card" key={p.id}>
                    <div className="pc-head">
                      <img className="pc-logo" src={p.logo} alt={p.title} />
                      <div className="like">
                        <FiHeart />
                        <span>{p.likes}</span>
                      </div>
                    </div>

                    <h3 className="pc-title">{p.title}</h3>
                    <p className="pc-desc">{p.desc}</p>

                    <div className="pc-meta">
                      <div className="meta-col">
                        <div className="m-label">Last edited</div>
                        <div className="m-val">{p.lastEdited}</div>
                      </div>
                      <div className="meta-col">
                        <div className="m-label">Builder</div>
                        <div className="m-val">{p.builder}</div>
                      </div>
                    </div>

                    <div className="pc-tags">
                      {p.tags.map((t, i) => (
                        <span key={i} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* RIGHT – rail */}
            <aside className="hk-aside">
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

                <button
                  className={`cta ${isOver ? "disabled" : ""}`}
                  onClick={() => !isOver && navigate("/registerhackathon")}
                  disabled={isOver}
                >
                  {isOver ? "Closed" : "Register to Hackathon"}
                </button>
              </div>

              <div className="card meta">
                <dl>
                  <div><dt>Registration</dt><dd>{isOver ? "Closed" : "12 days left"}</dd></div>
                  <div><dt>Tech stack</dt><dd>All tech stack</dd></div>
                  <div><dt>Level</dt><dd>All levels</dd></div>
                  <div><dt>Total Prize</dt><dd>50,000.00 USD</dd></div>
                  <div><dt>Location</dt><dd>Online</dd></div>
                </dl>
                <div className="links">
                  <span>Links</span>
                  <div className="icons">
                    <a title="X" className="chip" href="https://x.com" target="_blank" rel="noreferrer"><FaXTwitter /></a>
                    <a title="Telegram" className="chip" href="https://telegram.org" target="_blank" rel="noreferrer"><FaTelegramPlane /></a>
                    <a title="Docs" className="chip" href="#" target="_blank" rel="noreferrer"><FiExternalLink /></a>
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
                    <a href="https://telegram.org" className="q-link" target="_blank" rel="noreferrer">Join Community</a>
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
          --page:#0f141b; --panel:#11171f; --line:#1b2434;
          --text:#e9eef6; --muted:#9aa6b6; --accent:#1d9bf0;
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
        .hx-search{display:flex;align-items:center;gap:10px;background:#0c1118;border:1px solid var(--line);padding:10px 12px;border-radius:12px;flex:1;max-width:760px}
        .hx-input{background:transparent;border:0;outline:0;color:#e6efff;width:100%}
        .rig{display:flex;align-items:center;gap:10px}
        .icon{border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;padding:6px 10px}
        .avatar{width:30px;height:30px;border-radius:999px;display:grid;place-items:center;background:#1d2430;color:#c9d6ea;font-weight:700}

        /* Content */
        .hx-wrap{max-width:1120px;margin:0 auto;padding:20px 16px}
        .backrow{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
        .back{display:inline-flex;align-items:center;gap:8px;color:#c9d3e8;text-decoration:none}
        .btn.ghost{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;padding:6px 10px}

        /* Tabs */
        .tabs{display:flex;gap:8px;justify-content:center;align-items:center;margin:12px 0 16px}
        .tab{background:#121a27;border:1px solid #22314d;color:#d5e4ff;border-radius:10px;padding:7px 12px;height:35px;cursor:pointer;font-weight:600;font-size:16px;line-height:1;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;transition:transform .15s, box-shadow .15s, background .15s, border-color .15s}
        .tab:hover:not(.on){background:#162032;border-color:#2d4b7a;transform:translateY(-1px)}
        .tab.on{background:var(--accent);border-color:#1877c9;box-shadow:0 6px 22px rgba(29,155,240,.28);color:#fff}

        .page-title{font-size:28px;font-weight:800;margin:8px 0 14px}

        /* Grid */
        .hk-grid{display:grid;grid-template-columns: 1fr 320px;gap:16px;align-items:start}
        .hk-col{min-width:0}

        /* Cards grid */
        .cards{display:grid;grid-template-columns:repeat(3, 1fr);gap:18px}
        @media (max-width: 1100px){ .cards{grid-template-columns:1fr 1fr} }
        @media (max-width: 680px){ .cards{grid-template-columns:1fr} }

        .p-card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px;position:relative}
        .pc-head{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px}
        .pc-logo{width:56px;height:56px;border-radius:10px;border:1px solid var(--line);background:#0e1521;object-fit:cover}
        .like{display:inline-flex;align-items:center;gap:6px;background:#0f1624;border:1px solid var(--line);color:#cde0ff;border-radius:12px;padding:6px 8px;font-size:.8rem}
        .like svg{opacity:.9}
        .pc-title{margin:0 0 6px;font-size:1rem}
        .pc-desc{color:#aebcd3;font-size:.9rem;margin:0 0 14px;min-height:44px}

        .pc-meta{display:grid;grid-template-columns:1fr auto;gap:10px;margin-bottom:10px}
        .m-label{color:#90a0b7;font-size:.78rem}
        .m-val{color:#dbe6ff;font-size:.86rem}
        .pc-tags{display:flex;gap:8px;flex-wrap:wrap}
        .tag{display:inline-block;background:#0f1826;border:1px solid #21324a;border-radius:999px;padding:4px 10px;font-size:.75rem;color:#d7e6ff}

        /* Right rail */
        .hk-aside{position:sticky;top:74px;height:fit-content;display:flex;flex-direction:column;gap:14px}
        .card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
        .rail-title{color:#c9d3e8;margin-bottom:10px;font-weight:700}

        /* Countdown */
        .count{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
        .box{background:#0e1521;border:1px solid #1f2a3e;border-radius:10px;padding:10px 6px;text-align:center}
        .num{font-size:22px;font-weight:800;color:#fff}
        .lab{font-size:10px;color:#a7b2c6;margin-top:2px}
        .cta{width:100%;background:var(--accent);color:#041423;border:0;border-radius:10px;padding:10px 12px;font-weight:700;cursor:pointer}
        .cta.disabled{opacity:.6;cursor:not-allowed;filter:grayscale(.2)}

        /* Meta / Links */
        .meta dl{display:grid;grid-template-columns:1fr auto;gap:10px;margin:0}
        .meta dt{color:#a8b3c6}
        .meta dd{margin:0;color:#e9eef6}
        .links{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
        .icons{display:flex;gap:8px}
        .chip{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#0f1624;border:1px solid var(--line);color:#c9d3e8}

        /* Quests */
        .quests .q-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
        .q-title{color:#c9d3e8;font-weight:700}
        .see{background:transparent;border:0;color:#7ea6ff;cursor:pointer}
        .q-item{display:flex;align-items:center;justify-content:space-between}
        .q-line{font-weight:600}
        .q-link{display:inline-block;color:#7ea6ff;text-decoration:none;margin-top:4px}
        .q-dot{width:10px;height:10px;border-radius:50%;background:#4b5563}
        .q-dot.ok{background:#22c55e}

        /* Responsive tweaks */
        @media (max-width: 992px){
          .jr-aside{display:none}
          .hk-grid{grid-template-columns:1fr}
          .hk-aside{position:static}
        }
      `}</style>
    </div>
  );
}
