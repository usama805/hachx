
import React, { useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import { FiChevronLeft, FiSearch } from "react-icons/fi";


const CRITERIA = [
  {
    key: "originality",
    name: "Originality",
    desc:
      "Is the idea novel and imaginative? Does it offer a new take on an old problem?",
    max: 20,
  },
  {
    key: "relevance",
    name: "Relevance to Tech Fairness",
    desc:
      "Does the project address core fairness challenges (algorithm transparency, data sovereignty, sustainable income, etc.)?",
    max: 25,
  },
  {
    key: "functionality",
    name: "Functionality & Implementation",
    desc:
      "How well is the project executed? Is there a working demo or prototype?",
    max: 20,
  },
  {
    key: "impact",
    name: "Impact & Usefulness",
    desc:
      "Can this project be applied to real communities or users? Is it scalable or integrable?",
    max: 20,
  },
  {
    key: "design",
    name: "Design & Clarity",
    desc:
      "Is the presentation intuitive? Is the design and documentation clear enough to be understood and used?",
    max: 15,
  },
];

export default function ProjectJudgingReview() {
  const nav = useNavigate();
  const { id = "intclub" } = useParams();

  // just to render dark inputs; not required to persist
  const [scores, setScores] = useState(
    Object.fromEntries(CRITERIA.map(c => [c.key, ""]))
  );
  const setScore = (k, v, max) => {
    const n = v === "" ? "" : Math.max(0, Math.min(Number(v), max));
    setScores(s => ({ ...s, [k]: n }));
  };

  return (
    <div className="jr-shell">
      {/* SIDEBAR */}
      <aside className="jr-aside">
        <div className="jr-brand"> <img src="./images/x logo.png" alt="logo" />  </div>
        <nav className="jr-nav">
          <NavItem label="Judge Dashboard" active to="/judge-dashboard" />
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications" />
          <NavItem label="Explore Course" to="/courses" />
          <NavItem label="Explore Hackatons" to="/exploredashboard" />
          <NavItem label="Project Archive" to="/archive" />
          <div className="jr-sep" />
          <NavItem label="Community Events" to="/events" />
          <NavItem label="Learning Camps" to="/camps" />
          <NavItem label="Discussion & Support" to="/support" />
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
          <button type="button" className="back" onClick={() => nav("/judgedashboard")}>
            <FiChevronLeft /> Back to ChainSpark Hackathon Projects
          </button>

          {/* Tabs */}
          <div className="tabs">
            <NavLink
              to={`/projectreview/${id}`}
              className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
            >
              Project Overview
            </NavLink>
            <NavLink
              to={`/projectreviewhackathon`}
              className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
            >
              Hackathon
            </NavLink>
            <NavLink
              to={`/projectjudgingreview`}
              className={({ isActive }) => `tab ${isActive ? "on" : ""}`}
            >
              Judging
            </NavLink>
          </div>

          {/* Cohort */}
          <label className="label">Select A Prize Cohort</label>
          <div className="select">
            <select defaultValue="Tech Fairness Exploration Awards">
              <option>Tech Fairness Exploration Awards</option>
              <option>General Innovation Awards</option>
              <option>Community Impact Awards</option>
            </select>
          </div>

          {/* Table */}
          <h3 className="section">Evaluation Criteria</h3>

          <div className="table">
            <div className="thead">
              <div>Name</div>
              <div>Description</div>
              <div className="num"  >Max Score</div>
              <div className="num">Your Score</div>
            </div>

            {CRITERIA.map(c => (
              <div className="trow" key={c.key}>
                <div className="name">{c.name}</div>
                <div className="desc">{c.desc}</div>
                <div className="num">{c.max}</div>
                <div className="num">
                  <input
                    className="score-input"
                    type="number"
                    min={0}
                    max={c.max}
                    value={scores[c.key]}
                    onChange={(e) => setScore(c.key, e.target.value, c.max)}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* STYLES */}
      <style>{`
      
        :root{ --bg:#0b0f14; --panel:#0f1216; --line:#1b2230; --text:#e9eef6; --muted:#9aa3af; --accent:#1da1f2; }
        *{box-sizing:border-box}
        html,body,#root{height:100%}
        body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}
        .jr-shell{display:grid;grid-template-columns:240px 1fr;height:100vh}

        /* Sidebar */
        .jr-aside{background:#0c1117;border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column}
        .jr-brand{height:48px;display:flex;align-items:center;padding:0 8px}
        .xmark{width:28px;height:28px;display:grid;place-items:center;color:var(--accent);border:1px solid #18324a;border-radius:8px;box-shadow:0 0 0 1px rgba(29,161,242,.35) inset;font-weight:800}
        .jr-nav{margin-top:8px;display:grid;gap:4px}
        .nav-item{display:flex;align-items:center;gap:10px;color:#cfd8e8;text-decoration:none;padding:10px 10px;border-radius:10px;border:1px solid transparent;position:relative}
        .nav-item:hover{background:#0e1625;border-color:#1b2b45}
        .nav-item.active{background:#0e1629;border-color:#21406b;color:#fff;font-weight:700;box-shadow:inset 0 0 0 1px rgba(29,161,242,.18)}
        .nav-item.active::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:var(--accent)}
        .hx-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#9aa3af;margin-right:10px;box-shadow:0 0 0 3px rgba(255,255,255,.08)}
        .nav-item.active .hx-dot{background:#d1d5db;box-shadow:0 0 0 4px rgba(255,255,255,.16)}
        .jr-sep{height:1px;background:var(--line);margin:8px 4px}

        /* Topbar */
        .jr-main{display:flex;flex-direction:column;min-width:0}
        .jr-topbar{height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;border-bottom:1px solid var(--line);background:#0c1117}
        .tb-right{display:flex;align-items:center;gap:10px}
        .search{display:flex;align-items:center;gap:8px;background:#0f1627;border:1px solid #22314d;padding:8px 10px;border-radius:10px}
        .search input{background:transparent;border:0;outline:0;color:#e6efff;width:220px}
        .avatar{width:30px;height:30px;border-radius:999px;display:grid;place-items:center;background:#1a2334;border:1px solid #22334a;color:#d7e3ff;font-weight:700}

        .jr-wrap{max-width:1100px;margin:20px auto;padding:0 16px}
        .back{display:inline-flex;align-items:center;gap:6px;color:#b5c6e6;background:transparent;border:0;padding:0;margin-bottom:12px;cursor:pointer}

        /* Tabs */
        .tabs{display:flex;gap:8px;margin:12px 0 16px}
        .tab{display:inline-flex;align-items:center;justify-content:center;background:#0f1627;border:1px solid #22314d;color:#cfe1ff;border-radius:10px;padding:8px 12px;cursor:pointer;font-weight:600;text-decoration:none}
        .tab.on{background:var(--accent);border-color:var(--accent);color:#0b1320}

        .label{display:block;font-size:12px;color:#9fb0cc;margin-bottom:8px}
        .select select{background:#0f1627;color:#e6efff;border:1px solid #22314d;border-radius:10px;padding:12px;min-width:320px;outline:0}

        .section{font-size:16px;margin:22px 0 10px}

        /* Table look */
        .table{background:#0f1216;border:1px solid #1b2230;border-radius:12px;overflow:hidden}
        .thead,.trow{display:grid;grid-template-columns: .9fr 1.6fr 120px 150px;gap:12px;align-items:center;padding:14px;border-bottom:1px solid #141a26}
        .thead{background:#000;color:#fff;font-size:12px}
        .name{font-weight:700}
        .desc{color:#0f1627;line-height:1.5}
        .num{justify-self:end}

        .score-input{
          width:88px; height:34px;
            background:#000; ; color:#fff;
          border:1px solid #22314d; border-radius:10px;
          padding:6px 10px; outline:0;
        }

        @media (max-width: 1000px){
          .thead,.trow{grid-template-columns: 1fr 1fr 100px 120px}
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
