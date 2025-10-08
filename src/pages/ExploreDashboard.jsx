import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiFilter, FiSearch, FiX } from "react-icons/fi";

/* -------------------- DATA -------------------- */
const upcoming = [
  {
    id: "chainspark",
    title: "ChainSpark Hackathon",
    status: "Live",
    desc:
      "ChainSpark Hackathon was born from a simple but radical belief: true innovation shouldn’t be strangled by hackathon algorithms or committee gatekeepers.",
    meta: ["Registration 12 days left", "405 participants", "All levels accepted", "50,000.00 USD"],
    tech: ["AI", "Web3", "Infra"],
    img: "/images/hackathon.png",
    date: "October 12–14, 2024",
  },
  {
    id: "web3",
    title: "Web3 Innovate Jam",
    status: "Live",
    desc:
      "The Web3 Innovate Jam is designed to inspire developers, designers, and innovators to build innovative applications that integrate the MetaMask Card.",
    meta: ["Voting is day/night", "AI • Web3 • Infra", "All levels accepted", "40,000.00 USD"],
    tech: ["AI", "Web3", "Infra"],
    img: "/images/web4.png",
    date: "May 10–12, 2024",
  },
  {
    id: "coindra",
    title: "Coindra Hackfest",
    status: "Entry",
    desc:
      "Coindra Hackfest aims to enable explorers, designers, and innovators to disrupt DeFi primitives with novel staking models.",
    meta: ["Voting (7 days left)", "DeFi • zk • Agents", "All levels accepted", "25,000.00 USD"],
    tech: ["DeFi", "zk", "Agents"],
    img: "/images/web5.png",
    date: "Sep 05–10, 2024",
  },
  {
    id: "cryptovate",
    title: "CryptoVate Hack",
    status: "Live",
    desc:
      "CryptoVate Hack brings together indie developers, designers, and innovators to build real-world identity rails on open protocols.",
    meta: ["Voting goes live", "Identity • Wallet", "All levels accepted", "10,000.00 USD"],
    tech: ["Identity", "Wallet"],
    img: "/images/web7.png",
    date: "Nov 03–05, 2024",
  },
];

const past = [
  {
    id: "ledgerforge",
    title: "Ledgerforge Hackathon: Chain Security Lab",
    status: "Closed",
    desc:
      "Ledgerforge Hackathon. Chain Security Lab. Secure, measure, and harden. Proven bounty program for the open chain.",
    meta: ["Archived", "All tech stack", "All levels accepted", "30,000.00 USD"],
    tech: ["Security", "Infra"],
    img: "/images/web8.png",
    date: "Jan 13–15, 2024",
  },
  {
    id: "metamask-card",
    title: "MetaMask Card Dev Cook-Off",
    status: "Ended",
    desc:
      "MetaMask Card Dev Cook-Off. Build seamless identity-enabled payments and wallets using card rails.",
    meta: ["Archived", "All tech stack", "All levels accepted", "40,000.00 USD"],
    tech: ["Identity", "Wallet"],
    img: "/images/web9.png",
    date: "Mar 19–21, 2024",
  },
];

/* -------------------- PAGE -------------------- */
export default function ExploreHackathonsExact() {
  const nav = useNavigate();

  // Filters
  const [showFilter, setShowFilter] = useState(false);
  const [statusSet, setStatusSet] = useState(new Set(["Live", "Entry"]));
  const [techSet, setTechSet] = useState(new Set());
  const [startNowOnly, setStartNowOnly] = useState(false);

  const allTech = useMemo(() => {
    const s = new Set();
    upcoming.concat(past).forEach(h => h.tech?.forEach(t => s.add(t)));
    return Array.from(s).sort();
  }, []);

  const filteredUpcoming = useMemo(() => {
    let list = [...upcoming];
    if (startNowOnly) list = list.filter(h => h.status === "Live");
    list = list.filter(h => statusSet.has(h.status));
    if (techSet.size > 0) list = list.filter(h => h.tech?.some(t => techSet.has(t)));
    return list;
  }, [startNowOnly, statusSet, techSet]);

  const toggleStatus = (value) =>
    setStatusSet(prev => {
      const n = new Set(prev);
      n.has(value) ? n.delete(value) : n.add(value);
      return n;
    });

  const toggleTech = (value) =>
    setTechSet(prev => {
      const n = new Set(prev);
      n.has(value) ? n.delete(value) : n.add(value);
      return n;
    });

  const statusChipLabel = () => {
    const mapPretty = (s) => (s === "Entry" ? "Upcoming" : s);
    return Array.from(statusSet).map(mapPretty).join(", ") || "All";
  };

  return (
    <div className="jr-shell">
      {/* ---------- SIDEBAR ---------- */}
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

      {/* ---------- MAIN ---------- */}
      <main className="jr-main">
        {/* Topbar */}
        <header className="topbar wrap">
          <div className="search">
            <FiSearch />
            <input placeholder="Search for researches and audits on HackX" />
          </div>

          <button
            className="btn-ghost"
            onClick={() => nav("/dashboard")}
            title="Back to Dashboard"
            style={{ whiteSpace: "nowrap" }}
          >
            ← Back To Dashboard
          </button>
        </header>

       
        <section className="hero">
          <div className="hero__art">
            <img src="/images/frontier.png" alt="Open Source Frontier" className="frontier-img" />
          </div>
        </section>

     
        <section className="wrap">
          <div className="explore-head">
            <div>
              <h3>Explore Hackathons</h3>
              <p className="muted">
                Welcome to your hackathon dashboard! Manage projects, invite teammates, and map your hackathon journey with
                ease — all in one place.
              </p>
            </div>
            <button className="btn-ghost" onClick={() => setShowFilter(v => !v)}>
              <FiFilter /> Filter
            </button>
          </div>

          <div className="chips">
            <button
              className={`chip ${startNowOnly ? "chip-blue" : ""}`}
              onClick={() => setStartNowOnly(v => !v)}
              title="Show Live hackathons only"
            >
              Start Now
            </button>

            <button className="chip">Ecosystem: <strong>All</strong></button>
            <button className="chip">Tech stack: <strong>{techSet.size ? `${Array.from(techSet).join(", ")}` : "All"}</strong></button>
            <button className="chip">Status: <strong>{statusChipLabel()}</strong></button>
          </div>

          {showFilter && (
            <div className="filter-panel">
              <div className="fp-head">
                <div className="fp-title">Filters</div>
                <button className="btn-icon" onClick={() => setShowFilter(false)}><FiX /></button>
              </div>

              <div className="fp-grid">
                <div className="fp-col">
                  <div className="fp-label">Status</div>
                  {["Live", "Entry"].map(s => (
                    <label key={s} className="ck">
                      <input
                        type="checkbox"
                        checked={statusSet.has(s)}
                        onChange={() => toggleStatus(s)}
                      />
                      <span>{s === "Entry" ? "Upcoming" : s}</span>
                    </label>
                  ))}
                </div>

                <div className="fp-col">
                  <div className="fp-label">Tech</div>
                  <div className="fp-tags">
                    {allTech.map(t => (
                      <button
                        key={t}
                        className={`tag ${techSet.has(t) ? "on" : ""}`}
                        onClick={() => toggleTech(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="fp-actions">
                <button
                  className="btn-ghost"
                  onClick={() => { setTechSet(new Set()); setStatusSet(new Set(["Live","Entry"])); setStartNowOnly(false); }}
                >
                  Reset
                </button>
                <button className="btn-hx-accent" onClick={() => setShowFilter(false)}>Apply</button>
              </div>
            </div>
          )}
        </section>

        {/* UPCOMING */}
        <section className="wrap">
          <h4 className="section-title">Upcoming Hackathons Container</h4>
          <div className="vstack">
            {filteredUpcoming.map((h) => (
              <article className="hk-card" key={h.id}>
                {/* LEFT */}
                <div className="hk-info">
                  <div className="row-1">
                    <span className={`badge ${h.status === "Live" ? "live" : ""}`}>{h.status}</span>
                    <Link className="hk-title link" to={`/onehackathon/${h.id}`} style={{ textDecoration: "none", color: "whitesmoke" }}>
                      {h.title}
                    </Link>
                  </div>

                  <p className="desc">{h.desc}</p>
                  <ul className="meta">
                    {h.meta.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>

                  <Link className="view" to={`/onehackathon/${h.id}`}>View Details</Link>
                </div>

                {/* RIGHT */}
                <Link className="hk-art" to={`/onehackathon/${h.id}`}>
                  <img src={h.img} alt={h.title} />
                  <div className="date">{h.date}</div>
                </Link>
              </article>
            ))}
          </div>
        </section>



        <section className="wrap">
          <h4 className="section-title">Past Hackathons</h4>
          <div className="vstack">
            {past.map((h) => (
              <article className="hk-card" key={h.id}>
                <div className="hk-info">
                  <div className="row-1">
                    <span className="badge">{h.status}</span>
                    <span className="hk-title">{h.title}</span>
                  </div>
                  <p className="desc">{h.desc}</p>
                  <ul className="meta">
                    {h.meta.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>

                <div className="hk-art">
                  <img src={h.img} alt={h.title} />
                  <div className="date">{h.date}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* ---------- STYLES ---------- */}
      <style>{`
        :root{
          --page:#0b0b0d; --panel:#0f1216; --line:#1b2434; --text:#e9eef6; --muted:#95a0b0;
          --accent:#4cc9f0; --green:#22c55e;
        }
        *{box-sizing:border-box}
        html,body,#root{height:100%}
        body{margin:0;background:var(--page);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

        /* SHELL */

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

        /* TOPBAR */

        .wrap{max-width:1100px;margin:0 auto;padding:0 20px}
        .topbar{display:flex;align-items:center;justify-content:space-between;padding:16px 0 0}
        .search{display:flex;align-items:center;gap:10px;background:#000;border:1px solid #0a0c10ff;color:#cfe1ff;padding:10px 12px;border-radius:12px;flex:1;max-width:720px}
        .search input{background:transparent;border:0;outline:0;color:#e6efff;width:100%}
        .btn-ghost{display:inline-flex;align-items:center;gap:8px;background:transparent;color:#cfe1ff;border:1px solid #2b3a56;border-radius:10px;padding:8px 12px;cursor:pointer}

        /* HERO — image only */

        .hero{
          max-width:1100px;
          margin:18px auto 10px;
          padding:0 20px;
          background:transparent;
          border:1px solid #15233c;
          border-radius:14px;
          overflow:hidden;
          position:relative;
          display:block; /* single column */
        }
        .hero__art{
          position:relative;
          display:grid;
          place-items:center;
          min-height: clamp(360px, 40vh, 500px); 
          border-radius:12px;
          overflow:hidden;
          padding:12px;
        }
        .frontier-img{
          width:70%;
          height:70%;
          object-fit:contain;          /* NO CROP */
          object-position:center;      /* center the image */
          display:block;
        }

        /* EXPLAIN + FILTERS */
        .muted{color:var(--muted);margin:4px 0 0}
        .explore-head{display:flex;align-items:flex-start;justify-content:space-between;margin:18px 0 8px}
        .chips{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px}
        .chip{background:#0f1627;color:#d5deed;border:1px solid #22314d;border-radius:999px;padding:6px 10px;font-size:13px;cursor:pointer}
        .chip-blue{background:#112648;border-color:#1f3a66}
        .filter-panel{margin-top:10px;background:#0f1219;border:1px solid #2b3a56;border-radius:12px;padding:12px}
        .fp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
        .fp-title{font-weight:700}
        .btn-icon{background:transparent;border:1px solid #2b3a56;border-radius:8px;color:#cfe1ff;cursor:pointer;padding:6px 10px}
        .fp-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .fp-label{font-size:.9rem;color:#cfe1ff;margin-bottom:6px}
        .ck{display:flex;align-items:center;gap:8px;margin:6px 0}
        .ck input{accent-color:#4cc9f0}
        .fp-tags{display:flex;gap:8px;flex-wrap:wrap}
        .tag{padding:6px 10px;border:1px solid #2b3a56;border-radius:999px;background:#0f1627;color:#d5deed;cursor:pointer}
        .tag.on{background:#112648;border-color:#1f3a66}
        .fp-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}

        .section-title{margin:16px 0 10px;font-size:18px}

        /* CARDS */
        .vstack{display:grid;gap:12px}
        .hk-card{display:grid;grid-template-columns: 1fr 360px;gap:14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
        .hk-info{min-width:0}
        .row-1{display:flex;align-items:center;gap:10px;margin-bottom:6px}
        .hk-title{font-weight:600}
        .desc{color:var(--muted);margin:6px 0 10px}
        .meta{display:flex;flex-wrap:wrap;gap:14px;list-style:none;margin:0;padding:0;color:#a9b3c4;font-size:13px}
        .badge{display:inline-block;padding:2px 8px;border-radius:999px;border:1px solid #2a3852;background:#111a2d;color:#c9d7ef;font-size:11px}
        .badge.live{background:rgba(34,197,94,.12);color:var(--green);border-color:rgba(34,197,94,.25)}
        .view{color:#cfe1ff;text-decoration:none}
        .hk-art{display:flex;flex-direction:column;justify-content:center;align-items:flex-end;min-height:170px;text-decoration:none}
        .hk-art img{width:100%;max-width:360px;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin-left:auto;box-shadow:0 4px 18px rgba(0,0,0,.35)}
        .date{margin-top:8px;color:#b0bdd6;font-size:12px;width:100%;text-align:right}

        /* RESPONSIVE */
        @media (max-width: 1200px){ .hero{padding:0 14px} }
        @media (max-width: 820px){
          .topbar{flex-direction:column;gap:10px}
          .search{width:100%}
          .hero__art{min-height: clamp(480px, 70vh, 820px)}
        }
        @media (max-width: 760px){
          .hk-card{grid-template-columns:1fr 280px}
          .hk-art img{max-width:280px}
        }
        @media (max-width: 520px){
          .hk-card{grid-template-columns:1fr 220px}
          .hk-art img{max-width:220px}
        }
      `}</style>
    </div>
  );
}

function NavItem({ label, active, to = "#" }) {
  const Cmp = active ? "div" : Link;
  return (
    <Cmp to={to} className={`nav-item ${active ? "active" : ""}`}>
      <i className="hx-dot" aria-hidden />
      <span>{label}</span>
    </Cmp>
  );
}







