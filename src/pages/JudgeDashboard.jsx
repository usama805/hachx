import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMoreHorizontal } from "react-icons/fi";

export default function JudgeDashboard() {
  const nav = useNavigate();

  const hk = {
    title: "ChainSpark Hackathon",
    live: true,
    desc:
      "ChainSpark Hackathon was born from a simple but radical belief: true innovation shouldn’t be strangled by black-box algorithms or centralized gatekeepers.",
    participants: 405,
    submissions: 128,
    prize: "$38,000",
    criteria: "All tech stack",
    brand: "ChainSpark",
    edition: "DeFi Builders Edition",
    dates: "OCTOBER 12–16, 2024",
    art: "/images/hackathon.png",
  };

  return (
    <div className="jd-shell">
      {/* SIDEBAR */}
      <aside className="jd-aside">
        <div className="jd-brand">
          <img src="./images/x logo.png" alt="logo" />
        </div>

        <nav className="jd-nav">
          <NavItem label="Judge Dashboard" active to="/dashboard" />
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications" />
          <NavItem label="Explore Course" to="/courses" />
          <NavItem label="Explore Hackathons" to="/exploredashboard" />
          <NavItem label="Project Archive" to="/archive" />
          <div className="jd-sep" />
          <NavItem label="Community Events" to="/events" />
          <NavItem label="Learning Camps" to="/camps" />
          <NavItem label="Guidance & Support" to="/support" />
          <NavItem label="Advocate Program" to="/advocate" />
          <NavItem label="More" to="/more" />
        </nav>
      </aside>

      {/* MAIN */}
      <main className="jd-main">
        <header className="jd-topbar">
          <div />
          <div className="avatar">C</div>
        </header>

        <section className="jd-wrap">
          <h2 className="section-title">Hackathons to judge</h2>

          <article className="hk-card">
            {/* LEFT */}
            <div className="hk-left">
              <div className="hk-head">
                <span className="hk-title">{hk.title}</span>
                {hk.live && <span className="badge live">Live</span>}
              </div>

              <p className="hk-desc">{hk.desc}</p>

              <div className="hk-metrics">
                <Metric label="Participants" value={hk.participants} />
                <Metric label="Projects Submitted" value={hk.submissions} />
                <Metric label="Prize" value={hk.prize} />
                <Metric label="Criteria" value={hk.criteria} />
              </div>

              <div className="hk-actions">
                <button className="btn-cta" onClick={() => nav("/judgedashboardproject")}>
                  Go to judging →
                </button>
                <button className="btn-more" aria-label="More options">
                  <FiMoreHorizontal />
                </button>
              </div>
            </div>

            {/* RIGHT */}
            <div className="hk-right">
              <div className="mini">
             
                {hk.art && <img src={hk.art} alt="" />}
              </div>
            </div>
          </article>
        </section>
      </main>

      {/* STYLES */}
      <style>{`
        :root{
          --bg:#0b0f14; --panel:#0f1216; --line:#1b2230;
          --text:#e9eef6; --muted:#9aa3af; --accent:#1da1f2; --green:#22c55e;
        }
        *{box-sizing:border-box}
        html,body,#root{height:100%}
        body{margin:0; background:var(--bg); color:var(--text); font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

        .jd-shell{display:grid; grid-template-columns: 240px 1fr; height:100vh}

        /* SIDEBAR */
        .jd-aside{background:#0c1117; border-right:1px solid var(--line); padding:12px 10px; display:flex; flex-direction:column}
        .jd-brand{height:48px; display:flex; align-items:center; padding:0 8px}
        .xmark{
          width:28px; height:28px; display:grid; place-items:center;
          color:var(--accent); border:1px solid #18324a; border-radius:8px;
          box-shadow:0 0 0 1px rgba(29,161,242,.35) inset; font-weight:800;
        }

        .jd-nav{margin-top:8px; display:grid; gap:4px}
        .nav-item{
          display:flex; align-items:center; gap:10px;
          color:#cfd8e8; text-decoration:none; padding:10px 10px; border-radius:10px;
          border:1px solid transparent; position:relative;
        }
        .nav-item:hover{background:#0e1625; border-color:#1b2b45}
        .nav-item.active{
          background:#0e1629; border-color:#21406b; color:#fff; font-weight:700;
          box-shadow: inset 0 0 0 1px rgba(29,161,242,.18);
        }
        .nav-item.active::before{
          content:""; position:absolute; left:0; top:8px; bottom:8px; width:3px; border-radius:2px; background:var(--accent);
        }
/* DOT icon – neutral grey, not blue */
.hx-dot{
  display:inline-block;
  width:8px;
  height:8px;
  border-radius:50%;
  background: var(--muted);              /* was var(--accent) */
  box-shadow: 0 0 0 3px rgba(255,255,255,.10);
  margin-right:10px;
  flex:none;
}

/* Active: thoda zyada visible, still grey */
.nav-item.active .hx-dot{
  background: #d1d5db;                   /* light grey */
  box-shadow: 0 0 0 4px rgba(255,255,255,.18);
}

        .jd-sep{height:1px; background:var(--line); margin:8px 4px}

        /* MAIN */
        .jd-main{display:flex; flex-direction:column; min-width:0}
        .jd-topbar{
          height:56px; display:flex; align-items:center; justify-content:space-between;
          padding:0 16px; border-bottom:1px solid var(--line); background:#0c1117;
        }
        .avatar{
          width:30px; height:30px; border-radius:999px; display:grid; place-items:center;
          background:#1a2334; border:1px solid #22334a; color:#d7e3ff; font-weight:700;
        }

        .jd-wrap{max-width:1100px; margin:20px auto; padding:0 16px}
        .section-title{font-size:18px; margin:8px 0 14px}

        /* CARD */
        .hk-card{
          display:grid; grid-template-columns: 1.25fr .75fr; gap:12px;
          background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:12px;
          align-items: stretch; /* ensure equal height columns */
        }
        .hk-left{display:flex; flex-direction:column; gap:10px}
        .hk-head{display:flex; align-items:center; gap:10px}
        .hk-title{font-weight:800}
        .badge{
          display:inline-flex; align-items:center; gap:6px;
          padding:2px 8px; border-radius:999px; font-size:12px;
          background:#111a2d; border:1px solid #263754; color:#b8c9ea;
        }
        .badge.live{background:rgba(34,197,94,.12); color:var(--green); border-color:rgba(34,197,94,.25)}
        .hk-desc{color:var(--muted); margin:0}

        .hk-metrics{display:grid; grid-template-columns: repeat(4,1fr); gap:10px}
        .metric{
          background:#0f1627; border:1px solid #22314d; border-radius:10px; padding:10px;
          display:flex; flex-direction:column; gap:4px;
        }
        .metric span{color:#9fb0cc; font-size:12px}
        .metric strong{font-size:16px}

        .hk-actions{display:flex; align-items:center; gap:8px}
        .btn-cta{
          background:#1da1f2; color:#fff; border:none; border-radius:10px; padding:10px 14px;
          font-weight:800; cursor:pointer;
        }
        .btn-more{
          width:36px; height:36px; border-radius:10px; background:#0f1627; color:#cfe1ff;
          border:1px solid #22314d; display:grid; place-items:center; cursor:pointer;
        }

        /* RIGHT mini card – image fills the card */
        .hk-right{
          display:flex; align-items:stretch; justify-content:center;
        }
        .mini{
          width:100%; height:100%;
          border:1px solid #15233c; border-radius:10px; overflow:hidden;
          padding:0; background:#0b1016;
        }
        .mini img{
          display:block; width:100%; height:100%;
          object-fit:cover; object-position:center;
        }

        @media (max-width: 1100px){
          .hk-card{grid-template-columns:1fr}
        }
      `}</style>
    </div>
  );
}

/* helpers */
function NavItem({ label, active, to = "#" }) {
  const Cmp = active ? "div" : Link;
  return (
    <Cmp to={to} className={`nav-item ${active ? "active" : ""}`}>
      <i className="hx-dot" aria-hidden />
      <span>{label}</span>
    </Cmp>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
