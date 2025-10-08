import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, NavLink } from "react-router-dom";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { BsTelegram, BsDiscord } from "react-icons/bs";

const HK = {
  id: "chainspark",
  title: "ChainSpark Hackathon",
  subtitle: "DeFi Builders Edition",
  prize: "$38,000",
  prizePoolBig: "50,000 USD",
  dateRange: "OCTOBER 12–16, 2024",
  location: "Online",
  heroArt: "/images/hackathon.png",
  aboutTitle: "Calling All Builders, Dreamers, and Rule-Breakers!",
  about:
    "The crypto world is a wild ride—full of chaos, opportunity, and endless what-ifs. But one thing’s for sure: innovation thrives where builders and storytellers collide. That’s why FAIR3 and CARV are teaming up to launch the Tech Fairness Hackathon, a high-octane sprint to redefine the future of AI, Data, and Web3. This isn’t just another hackathon. It’s a battlefield for fairness, a playground for disruptors, and a launchpad for the next wave of decentralized innovation. Whether you’re an AI wizard",
  tracks: [
    ["Tech Fairness Foundation Awards (3 winners)", "18,000 USD"],
    ["Public Beta (Production-ready Award) (3 winners)", "6,000 USD"],
    ["Network Integration Awards (2 winners)", "4,000 USD"],
    ["Launch Speed Special Award (1 winner)", "2,000 USD"],
    ["AI Agent Innovations on Web3 (Track) (2 winners)", "4,000 USD"],
    [
      "Research Breakthroughs (On-Chain Data & Protocols) (2 winners)",
      "4,000 USD",
    ],
    [
      "Modular Identity & Reputation (on-chain DID / ERC-7231 themed) (2 winners)",
      "4,000 USD",
    ],
    ["Open Innovation • Web3 x Real-World Use Cases (2 winners)", "8,000 USD"],
  ],
  quickStats: [
    ["Registration", "12 days left"],
    ["Tech stack", "All tech stacks"],
    ["Level", "All levels"],
    ["Prize pool", "50,000.00 USD"],
    ["Location", "Online"],
  ],
};

/* ------------ Helpers ------------ */
function NavItem({ label, active, to = "#" }) {
  const Cmp = active ? "div" : Link;
  return (
    <Cmp to={to} className={`nav-item ${active ? "active" : ""}`}>
      <i className="hx-dot" aria-hidden />
      <span>{label}</span>
    </Cmp>
  );
}

const pad2 = (n) => String(n).padStart(2, "0");

/* ------------ Page ------------ */
export default function HackathonDetailExact() {
  const { id = "chainspark" } = useParams();
  const nav = useNavigate();

  // Tabs
  const [tab, setTab] = useState("overview");

  const submissionDeadline = useMemo(() => {
    const m = HK.dateRange.match(/([A-Z]+)\s+(\d+)[–-](\d+),\s*(\d{4})/i);
    if (!m) return new Date(Date.now() + 7 * 24 * 3600 * 1000);
    const map = {
      JANUARY: 0,
      FEBRUARY: 1,
      MARCH: 2,
      APRIL: 3,
      MAY: 4,
      JUNE: 5,
      JULY: 6,
      AUGUST: 7,
      SEPTEMBER: 8,
      OCTOBER: 9,
      NOVEMBER: 10,
      DECEMBER: 11,
    };
    const month = map[m[1].toUpperCase()];
    const start = parseInt(m[2], 10);
    const end = parseInt(m[3], 10);
    const year = parseInt(m[4], 10);
    const dueDay = Math.max(end - 1, start);
    const d = new Date(Date.UTC(year, month, dueDay, 18, 0, 0));
    if (d.getTime() <= Date.now()) {
      const next = new Date(d);
      next.setUTCFullYear(next.getUTCFullYear() + 1);
      return next;
    }
    return d;
  }, []);

  const [timeLeft, setTimeLeft] = useState({
    d: "00",
    h: "00",
    m: "00",
    s: "00",
  });
  useEffect(() => {
    const tick = () => {
      const diff = submissionDeadline.getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ d: "00", h: "00", m: "00", s: "00" });
      const total = Math.floor(diff / 1000);
      const days = Math.floor(total / 86400);
      const hours = Math.floor((total % 86400) / 3600);
      const minutes = Math.floor((total % 3600) / 60);
      const seconds = total % 60;
      setTimeLeft({
        d: String(days),
        h: pad2(hours),
        m: pad2(minutes),
        s: pad2(seconds),
      });
    };
    tick();
    const int = setInterval(tick, 1000);
    return () => clearInterval(int);
  }, [submissionDeadline]);

  const handleRegister = () => alert("Registering to Hackathon 🚀");

  return (
    <div className="jr-shell">
      {/* SIDEBAR */}
      <aside className="jr-aside">
        <div className="jr-brand">
       <img src="./images/x logo.png" alt="logo" />
        </div>
        <nav className="jr-nav">
          <NavItem label="Quest" to="/quest" />
          <NavItem label="My Certifications" to="/certifications" />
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

      {/* MAIN */}
      <main className="jr-main">
        {/* Topbar */}
        <header className="jr-topbar">
          <div className="search">
            <FiSearch />
            <input placeholder="Search for researches and audits on HackX" />
          </div>
          <div className="tb-right">
            <button
              className="link ghost"
              onClick={() => alert("Share link copied!")}
            >
              <FiExternalLink /> Share Link
            </button>
            <div className="avatar">C</div>
          </div>
        </header>

        {/* Content wrap */}
        <section className="wrap">
          {/* Back + Tabs Row */}
          <div className="row-back">
            <button className="back" onClick={() => nav("/exploredashboard")}>
              <FiChevronLeft /> Back to Hackathons
            </button>
          </div>

        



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



          {/* Title */}
          <h2 className="page-title">{HK.title}</h2>

          {/* Hero Banner */}
          <div className="hero-card">
            {/* <div className="hero-left">
              <div className="h-top">ChainSpark</div>
              <h1 className="h-title">HACKATHON</h1>
              <div className="h-sub">{HK.subtitle}</div>
              <div className="lines">
                <div>Smart Contracts</div>
                <div>& Financial Inclusion</div>
              </div>
              <div className="prize-row">
                <span>PRIZE:</span><strong>{HK.prize}</strong>
              </div>
              <div className="h-date">{HK.dateRange}</div>
            </div> */}
            <div className="hero-right">
              {HK.heroArt && <img src={HK.heroArt} alt="Hackathon" />}
            </div>
          </div>

          {/* Two-column layout */}
          <div className="grid-2">
            {/* LEFT column */}
            <div className="left-col">
              {/* About */}
              <div className="panel">
                <div className="about-title">ChainSpark Hackathon</div>
                <h4 className="h4">{HK.aboutTitle}</h4>
                <p className="muted">{HK.about}</p>
              </div>

              {/* Prize Breakdown */}
              <div className="panel split">
                <div className="left-slab">
                  <div className="pool">{HK.prizePoolBig}</div>
                  <div className="sm">Awards & Prizes</div>
                  <button className="btn-blue">Read Breakdown</button>
                </div>
                <div className="right-list">
                  {HK.tracks.map(([n, a]) => (
                    <div className="row" key={n}>
                      <div className="t">{n}</div>
                      <div className="amt">{a}</div>
                    </div>
                  ))}
                </div>
              </div>
              <br />

              <Link to="/hackathonfull" className="btn-cta-blue">
                HackathonFull
              </Link>
              <br />
              <br />

              {/* Why panels (duplicate to resemble screenshot stack) */}
              {Array.from({ length: 3 }).map((_, i) => (
                <div className="panel" key={i}>
                  <h4 className="h4">Why ChainSpark Hackathon?</h4>
                  <h5 className="mini">
                    Saluting the Early Rebels—Redefining Data & Collaboration
                  </h5>

                  <p className="muted">
                    Chainspark Hackathon was born from a simple but radical
                    belief: true innovation shouldn’t be strangled by black-box
                    algorithms or centralized gatekeepers. In an era of platform
                    monopolies and diluted creator value, Chainspark is rallying
                    builders to forge a transparent, platform-agnostic, and
                    verifiable future for data governance and the creator
                    economy.
                  </p>
                </div>
              ))}
            </div>

            {/* RIGHT column */}
            <aside className="right-col">
              {/* Countdown + Register */}
              <div className="box">
                <div className="box-head">Left to register</div>
                <div className="cd-grid">
                  <div className="cd-stack">
                    <div className="cd-box">{timeLeft.d}</div>
                    <div className="cd-sub">Days</div>
                  </div>
                  <div className="cd-stack">
                    <div className="cd-box">{timeLeft.h}</div>
                    <div className="cd-sub">Hours</div>
                  </div>
                  <div className="cd-stack">
                    <div className="cd-box">{timeLeft.m}</div>
                    <div className="cd-sub">Minutes</div>
                  </div>
                  <div className="cd-stack">
                    <div className="cd-box">{timeLeft.s}</div>
                    <div className="cd-sub">Seconds</div>
                  </div>
                </div>
                <button className="btn-cta w-100" onClick={handleRegister}>
                  Register to Hackathon <FiChevronRight />
                </button>
              </div>

              {/* Quick stats */}
              <div className="box">
                <div className="kv">
                  {HK.quickStats.map(([k, v]) => (
                    <div className="kv-row" key={k}>
                      <span>{k}</span>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="box">
                <div className="box-head">Links</div>
                <div className="links">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Website
                  </a>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Docs
                  </a>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Rules
                  </a>
                </div>
              </div>

              {/* Project Quests */}
              <div className="box">
                <div className="box-head">Project Quests</div>
                <div className="pq">
                  <a
                    href="#"
                    className="pq-item"
                    onClick={(e) => e.preventDefault()}
                  >
                    <BsTelegram size={18} /> <span>Join Telegram Group</span>
                  </a>
                  <a
                    href="#"
                    className="pq-item"
                    onClick={(e) => e.preventDefault()}
                  >
                    <FaXTwitter size={18} />{" "}
                    <span>Follow Tech Fairness Hackathon on X</span>
                  </a>
                  <a
                    href="#"
                    className="pq-item"
                    onClick={(e) => e.preventDefault()}
                  >
                    <BsDiscord size={18} />{" "}
                    <span>Join Tech Fairness Hackathon on Discord</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* STYLES */}
      <style>{`
        :root{
          --bg:#0b0f14; --panel:#0f1216; --line:#1b2434; --text:#e9eef6; --muted:#9aa3af;
          --accent:#4cc9f0; --green:#22c55e; --chip:#0f1627; --chipb:#22314d;
        }
        *{box-sizing:border-box}
        html,body,#root{height:100%}
        body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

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
        .jr-topbar{height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;border-bottom:1px solid var(--line);background:#0c1117}
        .search{display:flex;align-items:center;gap:8px;background:#0f1523;border:1px solid #1f2a40;color:#cfe1ff;padding:8px 10px;border-radius:10px;flex:1;max-width:720px}
        .search input{background:transparent;border:0;outline:0;color:#e6efff;width:100%}
        .tb-right{display:flex;align-items:center;gap:10px}
        .link.ghost{display:inline-flex;align-items:center;gap:6px;background:transparent;border:1px solid #2b3a56;color:#cfe1ff;border-radius:8px;padding:6px 10px;cursor:pointer}
        .avatar{width:28px;height:28px;border-radius:999px;display:grid;place-items:center;background:#1a2334;border:1px solid #22334a;color:#d7e3ff;font-weight:700}

        .wrap{max-width:1100px;margin:18px auto 18px;padding:0 16px}

        .row-back{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}

        .back{display:inline-flex;align-items:center;gap:6px;color:#cfe1ff;background:transparent;border:1px solid #2b3a56;padding:6px 10px;border-radius:8px;cursor:pointer}



//  button for nex page 



.btn-blue{
  display:inline-flex;
  align-items:center;
  gap:8px;
  background:#1d9bf0;                /* primary blue */
  color:#fff;                         /* white text */
  text-decoration:none;
  border:1px solid #1877c9;           /* darker blue border */
  padding:10px 14px;
  border-radius:10px;

  font-weight:700;
  cursor:pointer;
  box-shadow:0 6px 18px rgba(29,155,240,.25);
  transition:transform .15s ease, box-shadow .15s ease, filter .15s ease;
}
.btn-blue:hover{
  transform:translateY(-1px);
  box-shadow:0 10px 26px rgba(29,155,240,.35);
  filter:saturate(1.05);
}
.btn-blue:active{
  transform:translateY(0);
  box-shadow:0 4px 12px rgba(29,155,240,.25);
}
.btn-blue:focus-visible{
  outline:2px solid #8bd3ff;
  outline-offset:2px;
  box-shadow:0 0 0 4px rgba(139,211,255,.25);
}



// link button style read more 



.btn-cta-blue{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  padding:10px 16px;
  border-radius:10px;
  background:#1d9bf0;           /* blue */
  color:#fff;
  font-weight:700;
  background:color: dodgerblue;
  text-decoration:none;          /* no underline */
  border:1px solid #1877c9;
  cursor:pointer;
  box-shadow:0 6px 18px rgba(53, 174, 255, 1);
  transition:transform .15s, box-shadow .15s, filter .15s;
}

/* keep underline off in all states */
.btn-cta-blue:hover,
.btn-cta-blue:active,
.btn-cta-blue:focus,
.btn-cta-blue:visited{
  text-decoration:none;

}

.btn-cta-blue:hover{
  transform:translateY(-1px);
  box-shadow:0 10px 26px rgba(29,155,240,.35);
  filter:saturate(1.05);
}
.btn-cta-blue:active{
  transform:translateY(0);
  box-shadow:0 4px 12px rgba(31, 170, 245, 1);
}
.btn-cta-blue:focus-visible{
  outline:2px solid #8bd3ff;
  outline-offset:2px;
}






.tabs{
  display:flex;
  gap:8px;
  margin:12px 0 14px;
}

/* default (inactive) */
.tab{
  background:#121a27;              /* dark background */
  border:1px solid #22314d;
  color:#d5e4ff;
  border-radius:10px;
  padding:8px 12px;
  cursor:pointer;
  font-weight:600;
  text-decoration:none;
  display:inline-flex;
  align-items:center;
  justify-content:center;
}

/* hover on inactive tabs */
.tab:hover:not(.on){
  background:#162032;
  border-color:#2d4b7a;
  color:#ffffff;
}

/* ✅ active tab color same as OverviewScroll */
.tab.on{
  background:#1d9bf0;              /* dodgerblue style */
  border-color:#1877c9;
  box-shadow:0 6px 22px rgba(29,155,240,.35);
  color:#ffffff;
}

/* safety for NavLink auto-active */
a.tab[aria-current="page"]{
  background:#1d9bf0;
  border-color:#1877c9;
  box-shadow:0 6px 22px rgba(29,155,240,.35);
  color:#ffffff;
}



        /* Tabs */

        // .tabs{display:flex;gap:8px;margin:12px 0 14px text-decoration:none}
        // .tab{background:#87CEFA;border:1px solid #22314d;color: #ffffff;;border-radius:10px;padding:8px 12px;cursor:pointer;text-decoration:none;font-weight:600}
        // .tab.on{background:#87CEFA;border-color:#1f3a66;box-shadow:0 6px 22px rgba(76,201,240,.18);color:#fffff}

// .tab:hover {
//   background:#4682B4;              
//   border-color:#1f3a66;
//   color:#ffffff;
// }


        .page-title{margin:0 0 10px;font-size:18px}

        /* Hero */
        // .hero-card{display:grid;grid-template-columns:1.2fr .8fr;gap:12px;background:linear-gradient(120deg,#0b1220,#0e1a34);border:1px solid #15233c;border-radius:12px;overflow:hidden;align-items:stretch;min-height:220px}
        .hero-card::before{content:"";position:absolute}
        .hero-left{padding:16px 22px 16px 16px}
        .h-top{color:#cfe1ff;font-weight:700;letter-spacing:.04em;margin-bottom:2px}
        .h-title{margin:0;font-size:28px;letter-spacing:.3px}
        .h-sub{color:#cfe1ff;margin-top:2px}
        .lines{color:#a7b9d8;margin-top:10px;font-size:13px}
        .prize-row{margin-top:8px;display:flex;align-items:center;gap:8px}
        .prize-row span{color:#8fa6c9;letter-spacing:.08em}
        .prize-row strong{font-size:22px}
        .h-date{margin-top:8px;color:#d9e6ff;font-weight:600}
        .hero-right{display:flex;align-items:center;justify-content:center;background:linear-gradient(120deg,#0c1630,#13284a)}
        .hero-right img{width:auto;max-height:70%;height:70%;display:block;object-fit:cover}

        /* Grid */
        .grid-2{display:grid;grid-template-columns:1.35fr .65fr;gap:12px;margin-top:12px}
        .panel{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
        .about-title{font-size:12px;color:#9fb0cc;margin-bottom:6px}
        .h4{margin:4px 0 4px}
        .mini{margin:0 0 6px;color:#cfe1ff}
        .muted{color:var(--muted)}

        .panel.split{display:grid;grid-template-columns:.55fr 1fr;gap:10px}
        .left-slab{background:#0e1629;border:1px solid #1a2743;border-radius:10px;padding:12px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
        .pool{font-weight:900;font-size:22px}
        .sm{color:#9fb0cc;margin:4px 0 10px}
        .btn-blue{background:#1b3f6a;color:#e7f1ff;border:1px solid #274e80;border-radius:10px;padding:8px 10px;cursor:pointer}

        .right-list{display:grid;gap:8px}
        .row{display:flex;align-items:center;justify-content:space-between;background:#0f1627;border:1px solid #22314d;border-radius:10px;padding:8px 10px}
        .row .t{color:#cfe1ff}
        .row .amt{font-weight:700}

        /* Right column */
        .right-col{display:flex;flex-direction:column;gap:12px}
        .box{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
        .box-head{font-weight:700;margin-bottom:6px}
        .cd-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0 10px}
        .cd-stack{display:flex;flex-direction:column;align-items:center;gap:6px}
        .cd-box{min-width:64px;text-align:center;background:#0d1527;border:1px solid #1a2743;border-radius:10px;padding:10px 8px;font-weight:800;font-variant-numeric:tabular-nums;font-size:18px}
        .cd-sub{font-size:11px;color:#9fb0cc;letter-spacing:.02em}
        .btn-cta{display:inline-flex;align-items:center;gap:6px;background:var(--accent);border:0;color:#04121f;padding:10px 14px;border-radius:10px;font-weight:700;cursor:pointer;transition:transform .15s ease, box-shadow .15s ease, filter .15s ease}
        .btn-cta:hover{transform:translateY(-1px);box-shadow:0 6px 22px rgba(76,201,240,.25);filter:saturate(1.05)}
        .w-100{width:100%}

        .kv{display:grid;gap:8px}
        .kv-row{display:flex;align-items:center;justify-content:space-between;background:#0f1627;border:1px solid #22314d;border-radius:10px;padding:8px 10px}
        .kv-row span{color:#9fb0cc;font-size:12px}

        .links{display:grid;gap:6px}
        .links a{color:#cfe1ff;text-decoration:none}

        .pq{display:grid;gap:8px}
        .pq-item{display:flex;align-items:center;gap:8px;background:#0f1627;border:1px solid #22314d;border-radius:10px;padding:8px 10px;text-decoration:none;color:#d5deed;cursor:pointer}

        @media (max-width: 1024px){
          .grid-2{grid-template-columns:1fr}
          .hero-card{grid-template-columns:1fr}
        }
      `}</style>
    </div>
  );
}
