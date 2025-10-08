import React from "react";
import { Link, useNavigate, useParams,useLocation } from "react-router-dom";
import { FiChevronLeft, FiSearch } from "react-icons/fi";
export default function ProjectReviewHackathon() {
  const nav = useNavigate();
  const { id = "intclub" } = useParams();


const { pathname } = useLocation();
const base = id ? `/projectreview/${id}` : `/projectreview`;

const isOverview  = pathname === base || pathname === `${base}/`;
const isHackathon = pathname === "/projectreviewhackathon" || pathname === `${base}/hackathon`;
const isJudging   = pathname === "/projectjudgingreview"  || pathname === `${base}/judging`;



  const submitted = [
    {
      id: "ledgerforge",
      title: "Ledgerforge Hackathon: Chain Security Lab",
      status: "Ended",
      desc: "Ledgerforge Hackathon. Chain Security Lab. Secure, measure, and harden. Proven bounty program for the open chain.",
      chipsTop: ["Online"],
      chipsBottom: ["Advanced", "All tech stack", "All levels accepted"],
      prize: "50,000.00 USD",
      banner: "/images/web7.png",
      date: "January 12–14, 2024",
      org: "LEDGERFORGE",
      pool: "$41,000 PRIZE POOL",
    },
    {
      id: "cryptovate",
      title: "Cryptovate Hack",
      status: "Live",
      desc: "Cryptovate Hack is designed to inspire developers, designers, and innovators to build innovative applications that integrate the MetaMask Card, L2s, and…",
      chipsTop: ["Voting 6 days left"],
      chipsBottom: ["AI", "Web3", "Infra", "All levels accepted"],
      prize: "40,000.00 USD",
      banner: "/images/web8.png",
      date: "DECEMBER 3–5, 2024",
      org: "CRYPTOVATE HACK",
      pool: "$37,500",
    },
  ];

  const goTab = (tab) => nav(`/projectreview/${id}/${tab}`);

  return (
    <div className="jr-shell">
      {/* SIDEBAR */}
      <aside className="jr-aside">
        <div className="jr-brand">
        <img src="./images/x logo.png" alt="logo"/>
        </div>
        <nav className="jr-nav">
          <NavItem label="Judge Dashboard" active to="/judgedashboard" />
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications" />
          <NavItem label="Explore Course" to="/courses" />
          <NavItem label="Explore Hackathons" to="/exploredashboard" />
          <NavItem label="Project Archive" to="/archive" />
          <div className="jr-sep" />
          <NavItem label="Community Events" to="/events" />
          <NavItem label="Learning Camps" to="/camps" />
          <NavItem label="Guidance & Support" to="/support" />
          <NavItem label="Advocate Program" to="/advocate" />
          <NavItem label="More" to="/more" />
        </nav>
      </aside>

      {/* MAIN */}
      <main className="jr-main">
        <header className="jr-topbar">
          <div />
          <div className="tb-right">
            <div className="search">
              <FiSearch />
              <input placeholder="Search" />
            </div>
            <div className="avatar">C</div>
          </div>
        </header>

        <section className="jr-wrap">
          <button className="back" onClick={() => nav("/judgedashboard")}>
            <FiChevronLeft /> Back to ChainSpark Hackathon Projects
          </button>

          {/* Tabs (Hackathon active) */}
         <div className="tabs">
  <button
    type="button"
    className={`tab ${isOverview ? "on" : ""}`}
    onClick={() => nav(base)}
  >
    Project Overview
  </button>

  <button
    type="button"
    className={`tab ${isHackathon ? "on" : ""}`}
    onClick={() => nav(`/projectreviewhackathon`)} // ya `${base}/hackathon` if you have that route
  >
    Hackathon
  </button>

  <button
    type="button"
    className={`tab ${isJudging ? "on" : ""}`}
    onClick={() => nav(`/projectjudgingreview`)}   // ya `${base}/judging`
  >
    Judging
  </button>
</div>


          <h3 className="section">Submitted Hackathon</h3>

          <div className="hk-list">
            {submitted.map((h) => (
              <article className="hk-card" key={h.id}>
                {/* LEFT */}
                <div className="hk-left">
                  <div className="hk-title-row">
                    <h4 className="hk-title">{h.title}</h4>
                    <span
                      className={`badge ${
                        h.status === "Live" ? "live" : "ended"
                      }`}
                    >
                      {h.status}
                    </span>
                  </div>
                  <p className="hk-desc">{h.desc}</p>

                  <div className="chips chips-top">
                    {h.chipsTop.map((c, i) => (
                      <span className="chip" key={i}>
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="hk-meta">
                    <div className="stack">
                      <span className="muted">All tech stack</span>
                      <span className="muted">All levels accepted</span>
                    </div>
                    <div className="stack">
                      <span className="muted">Prize pool</span>
                      <strong className="prize">{h.prize}</strong>
                    </div>
                  </div>

                  <div className="chips chips-bottom">
                    {h.chipsBottom.map((c, i) => (
                      <span className="chip" key={i}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* RIGHT */}
                <div className="hk-right">
                  <div className="banner">
                    {h.banner ? (
                      <img src={h.banner} alt={h.title} />
                    ) : (
                      <div className="banner-ph" />
                    )}
                    {/* <div className="banner-top">{h.org}</div> */}
                    {/* <div className="banner-pool">{h.pool}</div> */}
                    {/* <div className="banner-date">{h.date}</div> */}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* STYLES */}
      <style>{`
        :root{ --bg:#0b0f14; --panel:#0f1216; --line:#1b2230; --text:#e9eef6; --muted:#9aa3af; --accent:#1da1f2; --green:#22c55e; }
        *{box-sizing:border-box}
        html,body,#root{height:100%}
        body{margin:0; background:var(--bg); color:var(--text); font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

        .jr-shell{display:grid; grid-template-columns:240px 1fr; height:100vh}

        /* Sidebar */
        .jr-aside{background:#0c1117; border-right:1px solid var(--line); padding:12px 10px; display:flex; flex-direction:column}
        .jr-brand{height:48px; display:flex; align-items:center; padding:0 8px}
        .xmark{width:28px; height:28px; display:grid; place-items:center; color:var(--accent); border:1px solid #18324a; border-radius:8px; box-shadow:0 0 0 1px rgba(29,161,242,.35) inset; font-weight:800}
        .jr-nav{margin-top:8px; display:grid; gap:4px}
        .nav-item{display:flex; align-items:center; gap:10px; color:#cfd8e8; text-decoration:none; padding:10px 10px; border-radius:10px; border:1px solid transparent; position:relative}
        .nav-item:hover{background:#0e1625; border-color:#1b2b45}
        .nav-item.active{background:#0e1629; border-color:#21406b; color:#fff; font-weight:700; box-shadow:inset 0 0 0 1px rgba(29,161,242,.18)}
        .nav-item.active::before{content:""; position:absolute; left:0; top:8px; bottom:8px; width:3px; border-radius:2px; background:var(--accent)}
        .hx-dot{display:inline-block; width:8px; height:8px; border-radius:50%; background:#9aa3af; margin-right:10px; box-shadow:0 0 0 3px rgba(255,255,255,.08)}
        .nav-item.active .hx-dot{background:#d1d5db; box-shadow:0 0 0 4px rgba(255,255,255,.16)}
        .jr-sep{height:1px; background:var(--line); margin:8px 4px}

        /* Topbar */
        .jr-main{display:flex; flex-direction:column; min-width:0}
        .jr-topbar{height:56px; display:flex; align-items:center; justify-content:space-between; padding:0 16px; border-bottom:1px solid var(--line); background:#0c1117}
        .tb-right{display:flex; align-items:center; gap:10px}
        .search{display:flex; align-items:center; gap:8px; background:#0f1627; border:1px solid #22314d; padding:8px 10px; border-radius:10px}
        .search input{background:transparent; border:0; outline:0; color:#e6efff; width:220px}
        .avatar{width:30px; height:30px; border-radius:999px; display:grid; place-items:center; background:#1a2334; border:1px solid #22334a; color:#d7e3ff; font-weight:700}

        .jr-wrap{max-width:1100px; margin:20px auto; padding:0 16px}
        .back{display:inline-flex; align-items:center; gap:6px; color:#b5c6e6; background:transparent; border:0; padding:0; margin-bottom:8px; cursor:pointer}

        /* Tabs */
        .tabs{display:flex; gap:8px; margin:12px 0 14px}
        .tab{background:#0f1627; border:1px solid #22314d; color:#cfe1ff; border-radius:10px; padding:8px 12px; cursor:pointer; font-weight:600}
        .tab.on{background:var(--accent); border-color:var(--accent); color:#0b1320}

        .section{font-size:16px; margin:8px 0 10px}

        /* Cards */
        .hk-list{display:grid; gap:10px}
        .hk-card{display:grid; grid-template-columns: 1.2fr .8fr; gap:12px; background:#0f1216; border:1px solid #1b2230; border-radius:12px; padding:12px}
        .hk-left{display:flex; flex-direction:column; gap:10px}
        .hk-title-row{display:flex; align-items:center; gap:10px}
        .hk-title{margin:0; font-size:16px; font-weight:800}
        .hk-desc{margin:0; color:#9aa3af}
        .chips{display:flex; gap:8px; flex-wrap:wrap}
        .chip{background:#0f1627; border:1px solid #22314d; color:#d5deed; border-radius:999px; padding:6px 10px; font-size:12px}
        .hk-meta{display:flex; justify-content:space-between; align-items:flex-end}
        .stack{display:flex; flex-direction:column; gap:2px}
        .muted{color:#9fb0cc; font-size:12px}
        .prize{font-size:14px}

        .badge{display:inline-flex; align-items:center; gap:6px; padding:2px 8px; border-radius:999px; font-size:12px; background:#111a2d; border:1px solid #263754; color:#b8c9ea}
        .badge.live{background:rgba(34,197,94,.12); color:var(--green); border-color:rgba(34,197,94,.25)}
        .badge.ended{background:#1a1f2e; color:#b9c0d0; border-color:#2c3348}

        .hk-right{display:flex; align-items:stretch}
        .banner{position:relative; width:100%; border-radius:10px; overflow:hidden; border:1px solid #172237; background:#0b1016}
        .banner img{display:block; width:100%; height:100%; object-fit:cover}
        .banner-top{position:absolute; top:8px; left:10px; font-size:10px; letter-spacing:.15em; color:#8fa6c9}
        .banner-pool{position:absolute; bottom:36px; left:10px; font-weight:800; font-size:18px; color:#e9eef6}
        .banner-date{position:absolute; bottom:10px; left:10px; font-size:12px; color:#cbd5e1}

        @media (max-width: 1000px){ .hk-card{grid-template-columns:1fr} }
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
