import React, { useMemo, useState, useEffect } from "react";
import { Link, useParams, NavLink} from "react-router-dom";
import { FiArrowLeft, FiExternalLink, FiChevronRight } from "react-icons/fi";


function NavItem({ label, to = "#", active }) {
  const className = `nav-item${active ? " active" : ""}`;
  return (
    <Link to={to} className={className}>
      <span className="hx-dot" />
      <span>{label}</span>
    </Link>
  );
}  


const DATA = {
  id: "chainspark",
  title: "ChainSpark Hackathon",
  edition: "DeFi Builders Edition",
  tracksLine1: "Smart Contracts",
  tracksLine2: "& Financial Inclusion",
  prize: "$38,000",
  dateRange: "OCTOBER 12–16, 2024",
  heroArt: "/images/hackathon.png",
  bodyTitle: "Calling All Builders, Dreamers, and Rule-Breakers!",
  bodyPara1:
    "The crypto world is a wild ride—full of chaos, opportunity, and endless what-ifs. But one thing’s for sure: innovation thrives where builders and storytellers collide. That’s why FAIR and C4RV are teaming up to launch the ChainSpark Hackathon, a high-octane sprint to redefine the future of AI, DeFi, and on-chain coordination.",
  bodyPara2:
    "This isn’t your average hackathon. It’s a battleground for fairness, a playground for dreamers, and a launchpad for the next wave of decentralized innovation. Whether you’re an AI wizard or solidity samurai—this one's for you.",
};

/* ---- Parse date-range → submission deadline (end-1 @ 18:00 UTC) ---- */
function parseSubmissionDeadline(range) {
  const m = range.match(/([A-Z]+)\s+(\d+)[–-](\d+),\s*(\d{4})/i);
  if (!m) return null;
  const MONTH = {
    JANUARY: 0, FEBRUARY: 1, MARCH: 2, APRIL: 3, MAY: 4, JUNE: 5,
    JULY: 6, AUGUST: 7, SEPTEMBER: 8, OCTOBER: 9, NOVEMBER: 10, DECEMBER: 11,
  };
  const month = MONTH[m[1].toUpperCase()];
  const start = parseInt(m[2], 10);
  const end = parseInt(m[3], 10);
  const year = parseInt(m[4], 10);
  const dueDay = Math.max(end - 1, start);
  const due = new Date(Date.UTC(year, month, dueDay, 18, 0, 0));
  if (due.getTime() <= Date.now()) {
    const n = new Date(due);
    n.setUTCFullYear(n.getUTCFullYear() + 1);
    return n;
  }
  return due;
}

export default function OneHackathonFull() {
  const { id } = useParams();
  const hk = useMemo(() => DATA, []); // single page content
  const [tab, setTab] = useState("overview");

  // Countdown state
  const deadline = useMemo(
    () =>
      parseSubmissionDeadline(hk.dateRange) ??
      new Date(Date.now() + 7 * 24 * 3600 * 1000),
    [hk.dateRange]
  );
  const [t, setT] = useState({ d: "00", h: "00", m: "00", s: "00" });

  useEffect(() => {
    const tick = () => {
      const diff = deadline.getTime() - Date.now();
      if (diff <= 0) return setT({ d: "00", h: "00", m: "00", s: "00" });
      const total = Math.floor(diff / 1000);
      const d = Math.floor(total / 86400);
      const h = Math.floor((total % 86400) / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      const pad2 = (n) => String(n).padStart(2, "0");
      setT({ d: String(d), h: pad2(h), m: pad2(m), s: pad2(s) });
    };
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, [deadline]);

  const handleRegister = () => alert("Register flow coming soon 🚀");

  return (
    <div className="jr-shell">

  {/* SideBar */}
      <aside className="jr-aside">
        <div className="jr-brand">
          <img src="./images/x logo.png" alt="logo" />
        </div>
        <nav className="jr-nav">
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications"/>
          <NavItem label="Explore Course" to="/courses" />
          <NavItem label="Dashboard" to="/dashboard" />
          <NavItem label="Explore Hackathons" active />
          <NavItem label="Project Archive" to="/archive" />
          <div className="jr-sep" />
          <NavItem label="Community Events" to="/events" />
          <NavItem label="Discussion & Support" to="/support" />
          <NavItem label="Advocacy Program" to="/advocate" />
          <NavItem label="More" to="/more" />
        </nav>
      </aside>

      {/* ---------- MAIN (Hackathon Full page content) ---------- */}
      <main className="jr-main">
        {/* Top bar */}
        <header className="wrap topbar">
          <Link to="/onehackathon/chainspark" className="back-link">
            <FiArrowLeft /> Back to Hackathons
          </Link>
          <a className="share" href="#" onClick={(e) => e.preventDefault()}>
            Share Link <FiExternalLink />
          </a>
        </header>

        {/* Tabs */}
        {/* <div className="wrap tabs-row">
          <div className="tabs">
            <button className={`tab ${tab === "overview" ? "on" : ""}`} onClick={() => setTab("overview")}>Overview</button>
            <button className={`tab ${tab === "prize" ? "on" : ""}`} onClick={() => setTab("prize")}>Prize & Judge</button>
            <button className={`tab ${tab === "schedule" ? "on" : ""}`} onClick={() => setTab("schedule")}>Schedule</button>
            <button className={`tab ${tab === "submitted" ? "on" : ""}`} onClick={() => setTab("submitted")}>Submitted Projects</button>
          </div>
        </div> */}




{/* <div className="wrap tabs-row">
  <div className="tabs">
    <NavLink
      to="/overviewscroll"
      className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
      end
    >
      Overview
    </NavLink>

    <NavLink
      to="/prizejudge"
      className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
    >
      Prize & Judge
    </NavLink>

    <NavLink
      to="/schedulepage"
      className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
    >
      Schedule
    </NavLink>

    <NavLink
      to="/submittedpage"
      className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
    >
      Submitted Projects
    </NavLink>
  </div>
</div> */}




<div className="wrap tabs-row">
  <div className="tabs">
      <NavLink
      to="/overviewscroll"
      end
      onClick={() => setTab("overview")}
      className={({ isActive }) => `tab ${(isActive || tab === "overview") ? "on" : ""}`}
    >
      Overview
    </NavLink>

    <NavLink
      to="/prizejudge"
      onClick={() => setTab("prize")}
      className={({ isActive }) => `tab ${(isActive || tab === "prize") ? "on" : ""}`}
    >
      Prize & Judge
    </NavLink>

    <NavLink
      to="/schedulepage"
      onClick={() => setTab("schedule")}
      className={({ isActive }) => `tab ${(isActive || tab === "schedule") ? "on" : ""}`}
    >
      Schedule
    </NavLink>

    <NavLink
      to="/submittedpage"
      onClick={() => setTab("submitted")}
      className={({ isActive }) => `tab ${(isActive || tab === "submitted") ? "on" : ""}`}
    >
      Submitted Projects
    </NavLink>
  </div>
</div>





        {/* Main Grid */}
        <section className="wrap grid">
          <div className="left">
            <h2 className="page-title">{hk.title}</h2>

            {/* Banner */}
            <div className="banner">
              <div className="b-left">{/* space for branding if needed */}</div>
              <div className="b-right">{hk.heroArt && <img src={hk.heroArt} alt="" />}</div>
            </div>

            {/* Panels */}
            {tab === "overview" && (
              <div className="panel">
                <h3>{hk.title}</h3>
                <h4 className="eyebrow">{hk.bodyTitle}</h4>
                <p className="muted">{hk.bodyPara1}</p>
                <p className="muted">{hk.bodyPara2}</p>
              </div>
            )}
            {tab === "prize" && (
              <div className="panel">
                <h3>Prizes & Judges</h3>
                <ul className="list">
                  <li>Grand Prize — <strong>$15,000</strong></li>
                  <li>Second Prize — <strong>$8,000</strong></li>
                  <li>Third Prize — <strong>$5,000</strong></li>
                  <li>Track Prizes — <strong>$10,000</strong></li>
                </ul>
                <h4 className="mt-16">Judging Criteria</h4>
                <ul className="list">
                  <li>Impact & Originality</li>
                  <li>Technical Quality & Security</li>
                  <li>Usability & On-chain UX</li>
                </ul>
              </div>
            )}
            {tab === "schedule" && (
              <div className="panel">
                <h3>Schedule</h3>
                <ul className="list">
                  <li>Day 1 — Kickoff + Team Formation</li>
                  <li>Day 2 — Build • Mentoring</li>
                  <li>Day 3 — Build • Mid-check</li>
                  <li>Day 4 — Submissions due 6pm UTC</li>
                  <li>Day 5 — Demos & Results</li>
                </ul>
              </div>
            )}
            {tab === "submitted" && (
              <div className="panel">
                <h3>Submitted Projects</h3>
                <p className="muted">Projects will appear here once submissions start.</p>
              </div>
            )}
          </div>

          {/* Right Sidebar (registration/countdown) */}
          <aside className="right">
            <div className="box">
              <div className="box-title">Left to register</div>
              <div className="cd-grid">
                <div className="cd-item"><div className="cd-num">{t.d}</div><div className="cd-lbl">Days</div></div>
                <div className="cd-item"><div className="cd-num">{t.h}</div><div className="cd-lbl">Hours</div></div>
                <div className="cd-item"><div className="cd-num">{t.m}</div><div className="cd-lbl">Minutes</div></div>
                <div className="cd-item"><div className="cd-num">{t.s}</div><div className="cd-lbl">Seconds</div></div>
              </div>
              <button className="btn" onClick={handleRegister}>
                Register to Hackathon <FiChevronRight />
              </button>
            </div>
          </aside>
        </section>

        {/* STYLES */}
        <style>{`
          :root{
            --page:#0d0f14; --panel:#11141a; --line:#1b2434;
            --text:#e9eef6; --muted:#9aa3af; --accent:#2f6df6;
          }

          /* Page-level scroll (sidebar page ke saath hi move kare) */
          html, body, #root { height:100%; margin:0; overflow-y:auto; overflow-x:hidden; }
          body{background:var(--page);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

          /* ---------- SHELL (ExploreDashboard) ---------- */
          .jr-shell{display:grid;grid-template-columns:240px 1fr;min-height:100vh}
          .jr-aside{background:#0c1117;border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column}
          .jr-brand{height:48px;display:flex;align-items:center;padding:0 8px}
          .xmark{width:28px;height:28px;display:grid;place-items:center;color:var(--accent);border:1px solid #18324a;border-radius:8px;box-shadow:0 0 0 1px rgba(76,201,240,.28) inset;font-weight:800}
          .jr-nav{margin-top:8px;display:grid;gap:4px}
          .nav-item{display:flex;align-items:center;gap:10px;color:#cfd8e8;text-decoration:none;padding:10px 10px;border-radius:10px;border:1px solid transparent;position:relative}
          .nav-item:hover{background:#0e1625;border-color:#1b2b45}
          .nav-item.active{background:#0e1629;border-color:#21406b;color:#fff;font-weight:700;box-shadow:inset 0 0 0 1px rgba(76,201,240,.18)}
          .nav-item.active::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:var(--accent)}
          .hx-dot{width:8px;height:8px;border-radius:50%;background:#9aa3af;box-shadow:0 0 0 3px rgba(255,255,255,.08)}
          .nav-item.active .hx-dot{background:#d1d5db;box-shadow:0 0 0 4px rgba(255,255,255,.16)}
          .jr-sep{height:1px;background:var(--line);margin:8px 4px}
          .jr-main{display:flex;flex-direction:column;min-width:0}

          /* ---------- Hackathon page styles (unchanged) ---------- */
          .wrap{max-width:1100px;margin:0 auto;padding:0 16px}
          .topbar{display:flex;justify-content:space-between;align-items:center;padding:12px 0}
          .back-link{display:inline-flex;gap:8px;align-items:center;color:#cfe1ff;text-decoration:none}
          .back-link:hover{color:#fff}
          .share{display:inline-flex;gap:6px;align-items:center;color:#cfe1ff;text-decoration:none}


.tabs-row{ margin-top:4px; }
.tabs{ display:flex; gap:8px; }


.tab{
  background:#121a27;
  border:1px solid #22314d;
  color:#d5e4ff;
  border-radius:10px;
  padding:8px 12px;
  cursor:pointer;
  font-weight:600;
  font-size:15px;
  text-decoration:none;
  display:inline-flex;
  align-items:center;
  justify-content:center;
   transition: background .15s, box-shadow .15s, border-color .15s;
}

/* hover inactive */
.tab:hover:not(.on){
  background:#162032;
  border-color:#2d4b7a;
  /* remove jump on click */
  /* transform:translateY(-1px);  <- optional: comment out */
  color:#ffffff;
}

/* active (selected) */
.tab.on,
a.tab[aria-current="page"]{
  background:#1d9bf0;
  border-color:#1877c9;
  box-shadow:0 6px 22px rgba(29,155,240,.28);
  color:#ffffff;
}

/* keep active look even while hovering/clicking */
.tab.on:hover,
a.tab[aria-current="page"]:hover{
  background:#1d9bf0;
  border-color:#1877c9;
  box-shadow:0 6px 22px rgba(29,155,240,.28);
}

/* avoid click compress/jump */
.tab:active{ transform:none; }

/* optional: focus ring nice, not jarring */
.tab:focus-visible{ outline:2px solid #1d9bf0; outline-offset:2px; }


// .tab:hover:not(.on){
//   background:#162032;
//   border-color:#2d4b7a;
//   transform:translateY(-1px);
//   color:#ffffff;
// }


// .tab.on,
// a.tab[aria-current="page"]{
//   background:#1d9bf0;       
//   border-color:#1877c9;
//   box-shadow:0 6px 22px rgba(29,155,240,.28);
//   color:#ffffff;
// }



          // .tabs-row{margin-top:4px}
          // .tabs{display:flex;gap:8px}
          // .tab{background:#121a27;border:1px solid #22314d;color:#dae6ff;border-radius:10px;padding:8px 12px;cursor:pointer;font-weight:600}
          // .tab:hover{border-color:#2d4b7a;transform:translateY(-1px)}
          // .tab.on{background:#112648;border-color:#1f3a66;box-shadow:0 6px 22px rgba(47,109,246,.18);color:#e9f6ff}
j
          .grid{display:grid;grid-template-columns:1.25fr .75fr;gap:14px;margin-top:10px}
          .page-title{margin:8px 0 10px}

          .banner{
            display:grid;grid-template-columns:1.1fr .9fr;gap:16px;
            background:linear-gradient(120deg,#0b1426,#0e1a34);
            border:1px solid #15233c;border-radius:12px;overflow:hidden;min-height:230px;
          }
          .b-left{padding:18px 22px}
          .brand{color:#cfe1ff;font-weight:800;letter-spacing:.04em;margin-bottom:4px}
          .big{margin:0;font-size:32px;letter-spacing:.3px}
          .edition{color:#ffc965;font-weight:700;margin-top:2px}
          .tracks{color:#cfe1ff;margin:12px 0 10px;line-height:1.3}
          .kv-row{display:flex;gap:12px;flex-wrap:wrap}
          .kv{background:#0d1527;border:1px solid #1a2743;border-radius:10px;padding:10px 12px;min-width:180px}
          .kv span{display:block;color:#7f92b5;font-size:12px;margin-bottom:2px}
          .kv strong{font-weight:800}
          .b-right{display:flex;align-items:center;justify-content:center;background:linear-gradient(120deg,#0c1630,#13284a)}
          .b-right img{width:auto;max-height:230px;height:250px;display:block;object-fit:contain}

          .panel{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px;margin:12px 0}
          .eyebrow{color:#cfe1ff;margin:8px 0 6px}
          .muted{color:var(--muted)}
          .list{padding-left:18px}
          .mt-16{margin-top:16px}

          .right{transform:translateX(-8px)}
          .box{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px;position:sticky;top:12px}
          .box-title{font-weight:700;margin-bottom:8px}
          .cd-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
          .cd-item{display:flex;flex-direction:column;align-items:center;gap:6px}
          .cd-num{min-width:60px;text-align:center;background:#0d1527;border:1px solid #1a2743;border-radius:10px;padding:10px 8px;font-weight:800;font-variant-numeric:tabular-nums}
          .cd-lbl{font-size:11px;color:#9fb0cc}
          .btn{display:inline-flex;align-items:center;gap:6px;background:var(--accent);border:0;color:#fff;padding:10px 14px;border-radius:10px;font-weight:700;cursor:pointer;width:100%;justify-content:center}
          .btn:hover{transform:translateY(-1px);box-shadow:0 6px 22px rgba(47,109,246,.25)}


          @media (max-width: 1000px){
            .grid{grid-template-columns:1fr}
            .right{transform:none}
            .banner{grid-template-columns:1fr}
          }
        `}</style>
      </main>
    </div>
  );
}



