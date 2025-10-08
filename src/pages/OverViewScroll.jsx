
import React, { useMemo, useState } from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";
import { FiArrowLeft, FiExternalLink, FiSearch } from "react-icons/fi";

function NavItem({ label, to = "#", active }) {
  return (
    <Link to={to} className={`nav-item${active ? " active" : ""}`}>
      <span className="hx-dot" />
      <span className="label">{label}</span>
    </Link>
  );
}

const COPY = {
  prize: "$8,000 USD",
  ribbon:
    "Open Innovators Jam • Web3 Build Phase (Use Cases) (Ongoing)",
  h3: "Why ChainSpark Hackathon?",
  h4: "Saluting the Early Rebels—Redefining Data & Collaboration",
  p:
    "ChainSpark Hackathon was born from a simple but radical belief: true innovation shouldn’t be strangled by black-box algorithms or centralized gatekeepers. In an era of platform monopolies and diluted creator value, ChainSpark is rallying builders to forge a transparent, platform-agnostic, and verifiable future for data governance and the creator economy."
};

export default function OverViewScroll() {
  const nav = useNavigate();
  const [tab, setTab] = useState("overview");
  const t = useMemo(() => COPY, []);

  return (
    <div className="jr-shell">
      {/* ---------- SIDEBAR ---------- */}
      <aside className="jr-aside">
        <div className="jr-brand">
        <img src="./images/x logo.png" alt="logo" />
        </div>

        <nav className="jr-nav">
          <span className="nav-label">General</span>
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications" />
          <NavItem label="Explore Course" to="/courses" />
          <NavItem label="Dashboard" to="/dashboard" />
          <NavItem label="Explore Hackathons" active />
          <NavItem label="Project Archive" to="/archive" />
          <div className="jr-sep" />
          <span className="nav-label">Community</span>
          <NavItem label="Community Events" to="/events" />
          <NavItem label="Discussion & Support" to="/support" />
          <NavItem label="Advocacy Program" to="/advocate" />
          <NavItem label="More" to="/more" />
        </nav>
      </aside>

      {/* ---------- MAIN ---------- */}
      <main className="jr-main">
        {/* Top search */}
        <div className="wrap top-search">
          <div className="hx-search">
            <FiSearch />
            <input className="hx-input" placeholder="Search for researchers and audits on HackX" />
          </div>
          <div className="hx-avatar">c</div>
        </div>

        {/* Tabs + CTAs row */}
        <div className="wrap tabsbar">
          <button className="btn btn-ghost" onClick={() => nav("/onehackathon/:id")}>
            <FiArrowLeft /> back to Hackathons
          </button>

       
<div className="tabs">
  <NavLink to="/overviewscroll" className={({isActive}) => `tab ${isActive ? "on" : ""}`}>
    Overview
  </NavLink>
  <NavLink to="/prizejudge" className={({isActive}) => `tab ${isActive ? "on" : ""}`}>
    Prize & Judge
  </NavLink>
  <NavLink to="/schedulepage" className={({isActive}) => `tab ${isActive ? "on" : ""}`}>
    Schedule
  </NavLink>
  <NavLink to="/submitproject" className={({isActive}) => `tab ${isActive ? "on" : ""}`}>
    Submitted Projects
  </NavLink>
</div>



          <div className="tabs-cta">
            <button className="btn btn-accent">Register to Hackathon</button>
            <a className="share" href="#" onClick={(e)=>e.preventDefault()}>
              <FiExternalLink /> Share Link
            </a>
          </div>
        </div>

        {/* Info ribbon */}
        <div className="wrap info-ribbon">
          <span className="muted">{t.ribbon}</span>
          <span className="prize">{t.prize}</span>
        </div>

        {/* Body grid */}
        <section className="wrap grid">
          <div className="left">
            {[1,2,3].map(i => (
              <article className="article" key={i}>
                <h3 className="h3">{t.h3}</h3>
                <h4 className="h4">{t.h4}</h4>
                <p className="muted">{t.p}</p>
              </article>
            ))}
          </div>

          <aside className="right">
            <div className="box">
              <div className="box-title">Project Quests</div>

              <div className="q-item">
                <div className="q-main">
                  <div className="q-title">Join Telegram Group</div>
                </div>
                <div className="q-cta">
                  <a className="btn btn-ghost-sm" href="#">Join</a>
                  <a className="tiny link" href="#">Record</a>
                </div>
                <span className="status done" aria-hidden />
              </div>

              <div className="q-item">
                <div className="q-main">
                  <div className="q-title">Follow Tech Fairness Hackathon on X</div>
                </div>
                <div className="q-cta">
                  <a className="btn btn-ghost-sm" href="#">Follow</a>
                  <a className="tiny link" href="#">Record</a>
                </div>
                <span className="status" aria-hidden />
              </div>

              <div className="q-item">
                <div className="q-main">
                  <div className="q-title">Join Tech Fairness Hackathon on Discord</div>
                </div>
                <div className="q-cta">
                  <a className="btn btn-ghost-sm" href="#">Join</a>
                  <a className="tiny link" href="#">Record</a>
                </div>
                <span className="status" aria-hidden />
              </div>
            </div>
          </aside>
        </section>

        {/* ---------- STYLES ---------- */}
        <style>{`
          :root{
            --page:#0b0f14; --panel:#0f1216; --line:#1b2434;
            --text:#e9eef6; --muted:#9aa3af; --accent:#1d9bf0;
          }
          html,body,#root{height:100%}
          body{margin:0;background:var(--page);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

          /* SHELL */
          .jr-shell{display:grid;grid-template-columns:240px 1fr;min-height:100vh}
          .jr-aside{background:#0c1117;border-right:1px solid var(--line);padding:12px 10px;display:flex;flex-direction:column}
          .jr-brand{height:48px;display:flex;align-items:center;padding:0 8px}
          .xmark{width:28px;height:28px;display:grid;place-items:center;color:var(--accent);
                 border:1px solid #18324a;border-radius:8px;box-shadow:inset 0 0 0 1px rgba(76,201,240,.25);font-weight:800}
          .jr-nav{margin-top:8px;display:grid;gap:4px}
          .nav-label{color:#93a0b5;font-size:12px;margin:6px 8px 2px}
          .nav-item{display:flex;align-items:center;gap:10px;color:#cfd8e8;text-decoration:none;
                    padding:10px;border-radius:10px;border:1px solid transparent;position:relative}
          .nav-item:hover{background:#0e1625;border-color:#1b2b45}
          .nav-item.active{background:#0e1629;border-color:#21406b;color:#fff;font-weight:700;box-shadow:inset 0 0 0 1px rgba(76,201,240,.18)}
          .nav-item.active::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:var(--accent)}
          .hx-dot{width:8px;height:8px;border-radius:50%;background:#9aa3af;box-shadow:0 0 0 3px rgba(255,255,255,.08)}
          .nav-item.active .hx-dot{background:#d1d5db;box-shadow:0 0 0 4px rgba(255,255,255,.16)}
          .label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
          .jr-sep{height:1px;background:var(--line);margin:8px 4px}

          .jr-main{display:flex;flex-direction:column;min-width:0}

          /* TOP SEARCH */
          .wrap{max-width:1100px;margin:0 auto;padding:0 16px}
          .top-search{display:flex;align-items:center;gap:12px;padding:12px 0}
          .hx-search{display:flex;align-items:center;gap:10px;flex:1;background:#0f141d;border:1px solid var(--line);border-radius:12px;padding:8px 10px}
          .hx-input{width:100%;background:transparent;border:0;outline:0;color:var(--text);font:inherit}
          .hx-input::placeholder{color:#7f8aa0}
          .hx-avatar{width:28px;height:28px;border-radius:999px;background:#1a2233;border:1px solid #24324a;display:grid;place-items:center;text-transform:uppercase;font-weight:700}

          /* TAB BAR + CTAs */
          .tabsbar{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px}
          .btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:#0f1622;color:#dbe2ee;border-radius:10px;cursor:pointer;padding:8px 12px;font-weight:600}
          .btn-ghost{background:#0f1520}
          .btn-accent{background:var(--accent);border-color:transparent;color:#04121f;font-weight:800}
          .share{display:inline-flex;align-items:center;gap:6px;color:#cfe1ff;text-decoration:none;margin-left:10px}

          /* TABS (exact look/size) */
          .tabs{display:flex;gap:8px;justify-content:center;align-items:center;margin:11px 0 12px}
          .tab{
            background:#121a27;border:1px solid #22314d;color:#d5e4ff;
            border-radius:10px;padding:7px 12px;height:35px;min-width:fit-content;
            cursor:pointer;font-weight:600;font-size:16px;line-height:1;text-decoration:none;
            display:inline-flex;align-items:center;justify-content:center;
            transition:transform .15s, box-shadow .15s, background .15s, border-color .15s;
          }
          .tab:hover:not(.on){background:#162032;border-color:#2d4b7a;transform:translateY(-1px)}
          .tab.on{background:var(--accent);border-color:#1877c9;box-shadow:0 6px 22px rgba(29,155,240,.28);color:#fff}

          /* INFO RIBBON */
          .info-ribbon{display:flex;align-items:center;justify-content:space-between;margin-top:6px;background:#0f141d;border:1px solid #182236;border-radius:10px;padding:8px 12px}
          .muted{color:var(--muted)}
          .prize{font-weight:800}

          /* CONTENT GRID */
          .grid{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-top:12px}
          .article{border-bottom:1px solid var(--line);padding:14px 0}
          .article:last-child{border-bottom:0}
          .h3{margin:0 0 8px}
          .h4{margin:0 0 8px;color:#e0e9ff}

          /* RIGHT BOX */
          .right{transform:translateX(-8px)}
          .box{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px;position:sticky;top:12px}
          .box-title{font-weight:700;margin-bottom:10px}
          .q-item{display:flex;align-items:flex-start;justify-content:space-between;border:1px solid #1b2434;background:#0f1522;border-radius:10px;padding:10px;margin-bottom:8px;position:relative}
          .q-title{font-weight:600}
          .btn-ghost-sm{display:inline-flex;align-items:center;gap:6px;border:1px solid #20304a;background:#0f1520;color:#dbe2ee;border-radius:8px;padding:6px 10px;font-size:12px}
          .tiny{font-size:12px}
          .link{color:#9fbaff;text-decoration:none;margin-left:8px}
          .status{position:absolute;right:10px;top:12px;width:10px;height:10px;border-radius:999px;background:#646c7a}
          .status.done{background:#18c964}

          @media (max-width:1000px){
            .jr-shell{grid-template-columns:64px 1fr}
            .label{display:none}
            .grid{grid-template-columns:1fr}
            .right{transform:none}
          }
        `}</style>
      </main>
    </div>
  );
}
