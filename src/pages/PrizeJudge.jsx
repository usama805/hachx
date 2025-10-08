// PrizeJudge.jsx
import React, { useEffect, useMemo, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiSearch, FiBell, FiShare2, FiExternalLink } from "react-icons/fi";

export default function PrizeJudge() {
  // ===== Countdown (right rail)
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

  // ===== Content data (two tracks)
  const commonBullets = [
    "Algorithm transparency and interpretability",
    "Data sovereignty and privacy protection",
    "Sustainable income in the AI era",
    "Creator-first infrastructure and anti-platform design",
    "Identity, reputation and governance frameworks",
    "Decentralized storytelling and public discourse tools",
    "Human-centered AI & Web3 interactions",
  ];
  const criteria = [
    [
      "Originality",
      "Is the idea novel and imaginative? Does it offer a new take on an old problem?",
      20,
    ],
    [
      "Relevance to Tech Fairness",
      "Does the project address core fairness challenges (algorithm transparency, data sovereignty, sustainable income, etc.)?",
      25,
    ],
    [
      "Functionality & Implementation",
      "How well is the project executed? Is there a working demo or prototype?",
      20,
    ],
    [
      "Impact & Usefulness",
      "Can this project be applied to real communities or users? Is it scalable or integrable?",
      20,
    ],
    [
      "Design & Clarity",
      "Is the presentation intuitive? Is the design and documentation clear enough to be understood and used?",
      15,
    ],
  ];
  const judges = [
    { name: "Wizzy", tag: "@WizzyOnChain", img: "/images/wizzy.png" },
    { name: "Doodle", tag: "@Doodlegenics", img: "/images/doodle.png" },
    { name: "lynk", tag: "@lynk0x", img: "/images/lynk.png" },
  ];

  const tracks = [
    {
      no: "1.",
      prize: "18,000 USD",
      title: "Tech Fairness Exploration Awards (9 winners)",
      intro:
        'This track is open to all topics as long as your work addresses “tech fairness.” We welcome both builders and storytellers—whether you’re coding a protocol, designing a governance interface, or building a meme engine.',
      bullets: commonBullets,
      foot:
        "Judging criteria include originality, usability, impact, and alignment with the theme of fairness. Each selected team will receive 2,000 USD worth of FAIR3 tokens.",
      criteria,
      judges,
    },
    {
      no: "2.",
      prize: "6,000 USD",
      title: "FAIR3 Public Infrastructure Awards (3 winners)",
      intro:
        'This track is open to all topics as long as your work addresses “tech fairness.” We welcome both builders and storytellers—whether you’re coding a protocol, designing a governance interface, or building a meme engine.',
      bullets: commonBullets,
      foot:
        "Judging criteria include originality, usability, impact, and alignment with the theme of fairness. Each selected team will receive 2,000 USD worth of FAIR3 tokens.",
      criteria,
      judges,
    },
  ];

  return (
    <div className="hx-shell">
      {/* ------------ SIDEBAR ------------ */}
      <aside className="hx-sidebar">
        <div className="jr-brand">
          <img src="./images/x logo.png" alt="logo" />
        </div>
        <nav className="nav flex-column mt-3">
          <span className="nav-label">General</span>
          <a className="nav-link" href="#"><i className="hx-dot" /> Quest</a>
          <a className="nav-link" href="#"><i className="hx-dot" /> My Certifications</a>
          <a className="nav-link" href="#"><i className="hx-dot" /> Explore Courses</a>

          <span className="nav-label mt-3">Projects</span>
          <Link className="nav-link" to="/dashboard"><i className="hx-dot" /> Dashboard</Link>
          <Link className="nav-link active" to="/exploredashboard"><i className="hx-dot" /> Explore Hackathons</Link>
          <a className="nav-link" href="#"><i className="hx-dot" /> Project Archive</a>

          <span className="nav-label mt-3">Community</span>
          <a className="nav-link" href="#"><i className="hx-dot" /> Learning Events</a>
          <a className="nav-link" href="#"><i className="hx-dot" /> Discussion & Support</a>
          <a className="nav-link" href="#"><i className="hx-dot" /> Advocacy Program</a>
          <a className="nav-link" href="#"><i className="hx-dot" /> More</a>
        </nav>
      </aside>

      {/* ------------ MAIN ------------ */}
      <main className="hx-main">
        {/* Topbar */}
        <header className="hx-topbar">
          <Link to="/exploredashboard" className="btn btn-xs btn-outline">
            Back to Hackathons
          </Link>
          <div className="hx-search">
            <FiSearch />
            <input
              className="hx-input"
              placeholder="Search for researches and audits on HackX"
            />
          </div>
          <div className="d-flex align-center gap-10">
            <button className="btn btn-icon"><FiShare2 /></button>
            <button className="btn btn-icon"><FiBell /></button>
            <div className="hx-avatar">C</div>
          </div>
        </header>

        <div className="hx-wrap">
          {/* Tabs */}
          <div className="tabs">
            <NavLink to="/overviewscroll" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Overview
            </NavLink>
            <NavLink to="/prizejudge" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Prize & Judge
            </NavLink>
            <NavLink to="/schedulepage" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Schedule
            </NavLink>
            <NavLink to="/submitproject" className={({ isActive }) => `tab ${isActive ? "on" : ""}`}>
              Submitted Projects
            </NavLink>
          </div>

          <h2 className="hk-title">ChainSpark Hackathon</h2>

          <div className="grid hk-grid">
            {/* LEFT – content */}
            <div className="hk-col">
              {tracks.map((t) => (
                <article className="track-card" key={t.no}>
                  <div className="tc-head">
                    <div className="tc-no">{t.no}</div>
                    <h3 className="tc-title">{t.title}</h3>
                  </div>

                  <div className="money-box">
                    <div className="money">{t.prize}</div>
                    <div className="tiny text-secondary">{t.title}</div>
                  </div>

                  <p className="tiny lead">{t.intro}</p>

                  <div className="tiny text-secondary">Suggested directions (not limited to):</div>
                  <ul className="tc-bullets">
                    {t.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                  <p className="tiny text-secondary">{t.foot}</p>

                  <div className="tc-sep" />
                  <h4 className="tc-sub">Evaluation Criteria</h4>
                  <table className="table table-dark table-borderless align-middle cs-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th className="text-end">Max Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.criteria.map((row, i) => (
                        <tr key={i}>
                          <td className="fw-semibold">{row[0]}</td>
                          <td className="text-secondary">{row[1]}</td>
                          <td className="text-end">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <h4 className="tc-sub mt-12">Voting</h4>
                  <div className="people judges-row">
                    {t.judges.map((j, i) => (
                      <div className="judge" key={i}>
                        <img src={j.img} alt={j.name} />
                        <div>
                          <div className="p-name">{j.name}</div>
                          <div className="p-tag">{j.tag}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <ul className="kv-list mt-10">
                    <li><span className="k">Judging Mode</span><span className="v">Judges Only</span></li>
                    <li><span className="k">Voting Mode</span><span className="v">Project Scoring</span></li>
                    <li><span className="k">Max Votes per Judge</span><span className="v">100</span></li>
                  </ul>
                </article>
              ))}
            </div>

            {/* RIGHT – rail */}
            <aside className="hk-aside">
              {/* Countdown card */}
              <div className="rs-card">
                <div className="rs-header d-flex justify-content-between">
                  <span>{isOver ? "Registration closed" : "Left to register"}</span>
                </div>
                <div className="rs-body">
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
                    <div className="links-col">
                      <a className="ext" href="#"><FiExternalLink /> Join Telegram Group</a>
                      <a className="ext" href="#"><FiExternalLink /> Follow Tech Fairness Hackathon on X</a>
                      <a className="ext" href="#"><FiExternalLink /> Join Tech Fairness Hackathon on Discord</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Quests card (separate) */}
              <div className="rs-card">
                <div className="rs-header d-flex justify-content-between">
                  <span>Project Quests</span>
                  <a className="ext" href="#" style={{ padding: 0 }}>See All</a>
                </div>
                <div className="rs-body">
                  <a className="ext" href="#"><FiExternalLink /> Join Telegram Group</a>
                  <a className="ext" href="#"><FiExternalLink /> Follow Tech Fairness Hackathon on X</a>
                  <a className="ext" href="#"><FiExternalLink /> Join Tech Fairness Hackathon on Discord</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* ------------ STYLES ------------ */}
      <style>{`
        :root{
          --hx-page:#0f141b; --hx-panel:#0f1216; --hx-text:#e9eef6; --hx-muted:#95a0b0;
          --hx-line:#1b2434; --hx-accent:#1d9bf0; --hx-green:#22c55e;
        }
        html, body, #root { min-height:100%; }
        body{ margin:0; overflow-x:hidden; background:var(--hx-page); color:var(--hx-text); font-family:Inter, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial }

        .hx-shell{ display:grid; grid-template-columns:240px 1fr; min-height:100dvh }

        /* SIDEBAR */
        .hx-sidebar{ background:var(--hx-panel); border-right:1px solid var(--hx-line); padding:12px 10px; overflow-x:hidden }
        .jr-brand{ height:48px; display:flex; align-items:center; padding:0 8px }
        .xmark{ width:28px; height:28px; display:grid; place-items:center; color:var(--hx-accent); border:1px solid #18324a; border-radius:8px; box-shadow:inset 0 0 0 1px rgba(29,155,240,.28); font-weight:800 }
        .nav-label{ color:var(--hx-muted); font-size:.75rem; text-transform:uppercase; letter-spacing:.08em; margin:10px 0 6px; display:block }
        .hx-sidebar .nav-link{ display:flex; align-items:center; gap:10px; color:#cfd8e8; text-decoration:none!important; padding:10px 10px; border-radius:10px; border:1px solid transparent; position:relative }
        .hx-sidebar .nav-link:hover{ background:#0e1625; border-color:#1b2b45 }
        .hx-sidebar .nav-link.active{ background:#0e1629; border-color:#21406b; color:#fff; font-weight:700; box-shadow:inset 0 0 0 1px rgba(29,155,240,.18) }
        .hx-dot{ width:8px; height:8px; border-radius:50%; background:#9aa3af; box-shadow:0 0 0 3px rgba(255,255,255,.08); display:inline-block }

        /* MAIN */
        .hx-main{ overflow-x:hidden }
        .hx-wrap{ max-width:1180px; margin:0 auto; padding:20px 16px }

        /* TOPBAR */
        .hx-topbar{ display:flex; align-items:center; gap:12px; justify-content:space-between; padding:12px 16px; border-bottom:1px solid var(--hx-line); background:rgba(15,18,22,.92); backdrop-filter:saturate(180%) blur(10px); position:sticky; top:0; z-index:5 }
        .hx-search{ display:flex; align-items:center; gap:10px; flex:1; max-width:760px; background:#0f1622; border:1px solid var(--hx-line); border-radius:12px; padding:7px 10px }
        .hx-input{ width:100%; background:transparent; border:0; outline:0; color:var(--hx-text); font:inherit }
        .hx-input::placeholder{ color:#7f8aa0 }
        .hx-avatar{ width:28px; height:28px; display:grid; place-items:center; background:#132235; border:1px solid var(--hx-line); border-radius:50% }

        /* BUTTONS */
        .btn{ border:1px solid var(--hx-line); background:#0f1622; color:#dbe2ee; border-radius:10px; cursor:pointer }
        .btn-xs{ padding:6px 10px; font-size:12px }
        .btn-outline{ background:transparent }
        .btn-icon{ padding:6px 10px }

        /* TABS (BLUE ACTIVE) */
        .tabs { display:flex; gap:8px; justify-content:center; align-items:center; margin:11px 0 12px; }
        .tabs .tab {
          background:#121a27; border:1px solid #22314d; color:#d5e4ff;
          border-radius:10px; padding:7px 12px; height:35px; min-width:fit-content;
          cursor:pointer; font-weight:600; font-size:16px; line-height:1; text-decoration:none;
          display:inline-flex; align-items:center; justify-content:center;
          transition:transform .15s, box-shadow .15s, background .15s, border-color .15s;
        }
        .tabs .tab:hover:not(.on){ background:#162032; border-color:#2d4b7a; transform:translateY(-1px) }
        .tab.on{ background:#1d9bf0; border-color:#1877c9; box-shadow:0 6px 22px rgba(29,155,240,.28); color:#fff }

        .hk-title{ margin:6px 0 12px; font-size:1.55rem; font-weight:800 }

        /* GRID */
        .hk-grid{ display:grid; grid-template-columns: 1fr 320px; gap:16px }
        .hk-col{ min-width:0 }

        /* TRACK / CONTENT CARDS */
        .track-card{ background:var(--hx-panel); border:1px solid var(--hx-line); border-radius:12px; padding:14px; box-shadow:inset 0 0 0 1px rgba(255,255,255,.02); margin-bottom:16px }
        .tc-head{ display:flex; align-items:center; gap:10px; margin-bottom:8px }
        .tc-no{ font-weight:700; opacity:.9 }
        .tc-title{ margin:0; font-size:1.05rem }
        .money-box{ display:flex; flex-direction:column; gap:6px; margin:8px 0 8px }
        .money{ display:inline-block; font-size:1.4rem; font-weight:800; padding:12px 14px; background:#0f1826; border:1px solid #21324a; border-radius:12px; width:fit-content }
        .tc-bullets{ margin:6px 0 8px 18px } .tc-bullets li{ margin:4px 0 }
        .tc-sep{ height:1px; background:var(--hx-line); margin:12px 0 }
        .tc-sub{ margin:0 0 8px; font-size:.95rem }
        .kv-list{ list-style:none; padding:0; margin:0 }
        .kv-list li{ display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px dashed #1b2534 }
        .kv-list .k{ color:#c7d2e5 } .kv-list .v{ color:#e8eef6; font-weight:600 }

        .people{ list-style:none; padding:0; margin:0 }
        .judges-row{ display:flex; gap:12px; flex-wrap:wrap }
        .judge{ display:flex; align-items:center; gap:10px; background:#0f1622; border:1px solid var(--hx-line); padding:8px 10px; border-radius:10px }
        .judge img{ width:36px; height:36px; border-radius:50%; border:1px solid var(--hx-line); object-fit:cover }
        .p-name{ font-weight:700 } .p-tag{ color:#98a8c2; font-size:.85rem }

        /* RIGHT SIDEBAR */
        .hk-aside{ position:sticky; top:74px; height:fit-content; display:flex; flex-direction:column; gap:14px }
        .rs-card{ background:var(--hx-panel); border:1px solid var(--hx-line); border-radius:12px; box-shadow:inset 0 0 0 1px rgba(255,255,255,.02) }
        .rs-header{ padding:10px 12px; border-bottom:1px solid var(--hx-line); font-weight:700 }
        .rs-body{ padding:12px }
        .ext{ display:flex; align-items:center; gap:8px; padding:8px 0; color:#cfe2ff; text-decoration:none }
        .ext:hover{ text-decoration:underline }

        /* Countdown (white digits) */
        .count{ display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:12px }
        .box{ background:#0e1521; border:1px solid #1f2a3e; border-radius:10px; padding:10px 6px; text-align:center }
        .num{ font-size:22px; font-weight:800; color:#fff }
        .lab{ font-size:10px; color:#a7b2c6; margin-top:2px }
        .cta{ width:100%; background:var(--hx-accent); color:#041423; border:0; border-radius:10px; padding:10px 12px; font-weight:700; cursor:pointer; margin-bottom:10px }
        .cta.disabled{ opacity:.6; cursor:not-allowed; filter:grayscale(.2) }

        /* Meta block inside countdown card */
        .meta{ display:grid; grid-template-columns:1fr auto; gap:10px; margin:12px 0 0 }
        .meta dt{ color:#a8b3c6 } .meta dd{ margin:0; color:#e9eef6 }
        .links{ margin-top:12px; display:grid; gap:8px }
        .links-col{ display:grid; gap:6px }

        .tiny{ font-size:.78rem } .text-secondary{ color:var(--hx-muted) }
        .d-flex{ display:flex } .align-center{ align-items:center } .gap-10{ gap:10px }
        .justify-content-between{ justify-content:space-between }

        /* RESPONSIVE */
        @media (max-width: 992px){
          .hx-sidebar{ display:none }
          .hk-grid{ grid-template-columns: 1fr }
          .hk-aside{ position:static }
        }
      `}</style>
    </div>
  );
}
