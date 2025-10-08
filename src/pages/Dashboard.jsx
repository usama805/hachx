

import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiSearch, FiBell, FiPlus, FiMoreHorizontal, FiFolder } from "react-icons/fi";

/* ---------- DATA ---------- */
const registered = [
  {
    id: "chainspark",
    title: "ChainSpark Hackathon",
    status: "Live",
    desc:
      "ChainSpark Hackathon was born from a simple but radical belief: true innovation shouldn’t be strangled…",
    meta: ["Registration 12 days left", "405 participants", "All levels accepted", "50,000.00 USD"],
    img: "/images/hackathon.png",
  },
];

const openVoting = [
  {
    id: "web3-innovate",
    title: "Web3 Innovate Jam",
    status: "Live",
    desc:
      "The Web3 Innovate Jam is designed to inspire developers, designers, and innovators to build innovative applications that integrate the MetaMask C...",
    voting: "Voting is day/night",
    techStack: "AI • Web3 • Infra",
    level: "All levels accepted",
    prize: "40,000.00 USD",
    img: "/images/web4.png",
    partner: "Web3 Innovate Jam",
    date: "May 10–12, 2024",
  },
  {
    id: "coindra",
    title: "Coindra Hackfest",
    status: "Entry",
    desc:
      "Coindra Hackfest aims to enable explorers, designers, and innovators to disrupt DeFi primitives with novel staking models.",
    voting: "Voting (4 days left)",
    techStack: "DeFi • zk • Agents",
    level: "All levels accepted",
    prize: "25,000.00 USD",
    img: "/images/web5.png",
    partner: "Coindra",
    date: "Sep 05–10, 2024",
  },
  {
    id: "moca",
    title: "Moca Network Identity",
    status: "Live",
    desc:
      "The MetaMask card hackathon  is designed to inspire developers, designers and innovaators to build innovative applications that integrate the MetaMask...",
    voting: "Voting (8 days left)",
    techStack: "Identity • Wallet",
    level: "All levels accepted",
    prize: "40,000.00 USD",
    img: "/images/web6.png",
    partner: "Moca Network",
    date: "Oct 19–21, 2024",
  },
];


/* ---------- PAGE ---------- */
export default function Dashboard() {
  return (
    <div className="hx-shell">
      {/* Sidebar */}
      <aside className="hx-sidebar">
    <div className="jr-brand"><img src="./images/x logo.png" alt="logo" /></div>
  <nav className="nav flex-column mt-3">
    <span className="nav-label">General</span>
    <a className="nav-link" href="/quest"><i className="hx-dot" /> Quest</a>
    <a className="nav-link" href="/certifications"><i className="hx-dot" /> My Certifications</a>
    <a className="nav-link" href="/courses"><i className="hx-dot" /> Explore Courses</a>

    <span className="nav-label mt-3">Projects</span>
    <a className="nav-link active" href="/dashboard"><i className="hx-dot" /> Dashboard</a>
    <a className="nav-link" href="/exploredashboard"><i className="hx-dot" /> Explore Hackathons</a>
    <a className="nav-link" href="/archive"><i className="hx-dot" /> Project Archive</a>

    <span className="nav-label mt-3">Community</span>
    <a className="nav-link" href="/events"><i className="hx-dot" /> Learning Events</a>
    <a className="nav-link" href="/discussion"><i className="hx-dot" /> Discussion & Support</a>
    <a className="nav-link" href="/advocacy"><i className="hx-dot" /> Advocacy Program</a>
    <a className="nav-link" href="/more"><i className="hx-dot" /> More</a>
  </nav>
</aside>




      {/* Main */}
      <main className="hx-main">
        {/* Topbar */}
        <header className="hx-topbar">
          <button className="btn btn-xs btn-outline">Menu</button>
          <div className="hx-search">
            <FiSearch />
            <input className="hx-input" placeholder="Search for researchers and works on HackX" />
          </div>
          <div className="d-flex align-center gap-10">
            <button className="btn btn-icon"><FiBell /></button>
            <div className="hx-avatar">C</div>
          </div>
        </header>

        <div className="hx-wrap">

      

          <section className="hx-section">
            <div className="hx-sec-head">
              <h6 className="hx-h6">Active Projects</h6>
              <button className="btn btn-xs"><FiMoreHorizontal /></button>
            </div>

            <div className="ap-grid">
            

              <div className="hx-card ap-eq ap-center">
                <div className="hx-folder lg"><FiFolder /></div>
                <div className="fw-semibold mt-10">Create New Project</div>
                <button className="btn btn-hx-accent mt-12">
                  <FiPlus style={{ marginRight: 6 }} /> New Project
                </button>
              </div>

          
              <div className="hx-card ap-eq">
                <div className="d-flex justify-between">
                  <div>
                    <div className="logo-box">
                      <img src="/images/logo.png" alt="logo" />
                    </div>
                    <h6 className="mt-8 mb-6">Init Club Pro</h6>
                    <p className="text-secondary clamp-2">
                      Batch runs from a simple but radical belief: true innovation shouldn’t…
                    </p>
                  </div>
                  
               
                </div>
                <div className="text-secondary tiny mt-10">Last edited</div>
                <div className="tiny">6 days ago</div>
              </div>
            </div>
          </section>

          
          <section className="hx-section">
            <h6 className="hx-h6">Registered Hackathons</h6>
<br />
            <div className="vstack gap-14">
              {registered.map((h) => (
                <div className="hx-card reg-card" key={h.id}>
                  <div className="reg-info">
                    <div className="d-flex align-center gap-8 mb-8">
                      <span className="badge green">Live</span>
                      <span className="fw-semibold">{h.title}</span>
                    </div>
                    <p className="text-secondary clamp-2 mb-10">{h.desc}</p>
                    <ul className="meta tiny text-secondary">
                      {h.meta.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                    <div className="d-flex gap-10 mt-12">
                      <button className="btn btn-hx-accent">Submit Project</button>
                      <button className="btn btn-outline">…</button>
                    </div>
                  </div>

                  <div className="reg-art">
                    <img src={h.img} alt={h.title} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Open Voting — image ALWAYS RIGHT */}
          <section className="hx-section">
            <h6 className="hx-h6">Open Voting</h6>

<br />
            <div className="vstack gap-12">
              {openVoting.map((c) => (
                <div className="hx-card vote-card" key={c.id}>
                  {/* left text */}
                  <div className="vote-info">
                    <div className="d-flex align-center gap-8 mb-8">
                      <span className="badge green">{c.status}</span>
                      <span className="fw-semibold">{c.title}</span>
                    </div>
                    <p className="text-secondary clamp-2 mb-10">{c.desc}</p>
                    <div className="chips tiny">
                      <span className="chip">{c.voting}</span>
                      <span className="chip">{c.techStack}</span>
                      <span className="chip">{c.level}</span>
                      <span className="chip">{c.prize}</span>
                    </div>
                  </div>

                  {/* right image card */}
                  <div className="vote-art">
                    <div className="hx-vote-card">
                      <div className="hx-vote-art" style={{ backgroundImage: `url(${c.img})` }} />
                      <div className="tiny text-secondary">Partner</div>
                      <div className="fw-semibold mb-4">{c.partner}</div>
                      <div className="tiny">{c.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <footer className="tiny text-center text-secondary py-20">
            © {new Date().getFullYear()} HackX
          </footer>
        </div>
      </main>

      {/* ---------- STYLES ---------- */}
      <style>{`
        :root{
          --hx-page:#0f141b;
          --hx-panel:#0f1216;
          --hx-text:#e9eef6;
          --hx-muted:#95a0b0;
          --hx-line:#1b2434;
          --hx-accent:#4cc9f0;
          --hx-green:#22c55e;
        }

        html,body,#root{min-height:100%}
        body{margin:0;       
  overflow-x: hidden; /* horizontal scroll band */   background:var(--hx-page);color:var(--hx-text);font-family:Inter, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial}

        


/* layout */
.hx-shell {
  display: grid;
  grid-template-columns: 240px 1fr;

        min-height: 100dvh; 
}

/* sidebar */
.hx-sidebar {
  background: var(--bg);
  border-right: 1px solid var(--line);
  padding: 12px 10px;
  // height: 100%;
  overflow-x: hidden;   /* sidebar scroll off */
}

.jr-brand, .hx-brand {
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 8px;
}

.xmark {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  color: var(--accent);
  border: 1px solid #18324a;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(76,201,240,.28);
  font-weight: 800;
}

/* nav */
.nav-label {
  color: var(--hx-muted);
  font-size: .75rem;
  text-transform: uppercase;
  letter-spacing: .08em;
  margin: 10px 0 6px;
  display: block;
}

.hx-sidebar .nav-link {
  display: flex; align-items: center; gap: 10px;
  color: #cfd8e8;
  text-decoration: none !important;
  padding: 10px 10px;
  border-radius: 10px;
  border: 1px solid transparent;
  position: relative;
}
.hx-sidebar .nav-link:hover {
  background:#0e1625;
  border-color:#1b2b45;
}
.hx-sidebar .nav-link.active {
  background:#0e1629;
  border-color:#21406b;
  color:#fff;
  font-weight:700;
  box-shadow:inset 0 0 0 1px rgba(76,201,240,.18);
}
.hx-sidebar .nav-link.active::before {
  content:"";
  position:absolute;
  left:0; top:8px; bottom:8px;
  width:3px;
  border-radius:2px;
  background:var(--accent);
}

/* dot */
.hx-dot {
  width:8px; height:8px; border-radius:50%;
  background:#9aa3af;
  box-shadow:0 0 0 3px rgba(255,255,255,.08);
  display:inline-block;
}
.hx-sidebar .nav-link.active .hx-dot {
  background:#d1d5db;
  box-shadow:0 0 0 4px rgba(255,255,255,.16);
}

/* main */
.hx-main {
  

  // height: 100vh;
  // overflow-y: auto;  

  overflow-x: hidden


}

.hx-wrap {
  max-width: 1080px;
  margin: 0 auto;
  padding: 20px 16px;
}




/* Kill any inherited underline from global styles, just in case */
.hx-sidebar .nav-link, .hx-sidebar .nav-link *{text-decoration:none !important}

        /* topbar */
        .hx-topbar{
          display:flex;align-items:center;gap:12px;justify-content:space-between;
          padding:12px 16px;border-bottom:1px solid var(--hx-line);
          background:rgba(15,18,22,.92);backdrop-filter:saturate(180%) blur(10px);position:sticky;top:0;z-index:5
        }
        .hx-search{display:flex;align-items:center;gap:10px;flex:1;max-width:760px;background:var(--hx-panel);
          border:1px solid var(--hx-line);border-radius:12px;padding:7px 10px}
        .hx-input{width:100%;background:transparent;border:0;outline:0;color:var(--hx-text);font:inherit}
        .hx-input::placeholder{color:#7f8aa0}

        /* buttons */
        .btn{border:1px solid var(--hx-line);background:#0f1622;color:#dbe2ee;border-radius:10px;cursor:pointer}
        .btn-xs{padding:6px 10px;font-size:12px}
        .btn-outline{background:transparent}
        .btn-icon{padding:6px 10px}
        .btn-hx-accent{background:var(--hx-accent);border:none;color:#07121e;font-weight:600;border-radius:10px;padding:.5rem .9rem}

        /* sections */
        .hx-section{padding:18px 0;border-bottom:1px solid var(--hx-line)}
        .hx-sec-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
        .hx-h6{font-size:.95rem;margin:0;color:#dbe2ee}
        .tiny{font-size:.78rem}
        .fw-semibold{font-weight:600}
        .d-flex{display:flex}.align-center{align-items:center}.justify-between{justify-content:space-between}
        .gap-8{gap:8px}.gap-10{gap:10px}.gap-12{gap:12px}.gap-14{gap:14px}
        .mt-8{margin-top:8px}.mt-10{margin-top:10px}.mt-12{margin-top:12px}
        .mb-6{margin-bottom:6px}.mb-8{margin-bottom:8px}.mb-10{margin-bottom:10px}.py-20{padding:20px 0}
        .text-secondary{color:var(--hx-muted)}
        .clamp-2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}

        /* cards */
        .hx-card{background:var(--hx-panel);border:1px solid var(--hx-line);border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.02);color:var(--hx-text);padding:12px}

        /* Active Projects grid (equal cards) */
        .ap-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px}
        .ap-eq{min-height:230px}      
        .ap-center{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
        .hx-folder{width:76px;height:76px;border-radius:16px;display:grid;place-items:center;background:#0f1628;border:1px solid var(--hx-line);font-size:34px;color:#9bb0d3}
        .hx-folder.lg{width:92px;height:92px;font-size:42px}
        .logo-box{width:52px;height:52px;border-radius:12px;background:#0f1628;border:1px solid var(--hx-line);display:grid;place-items:center}
        .logo-box img{width:32px;height:auto;display:block}
        .hx-mini-badge{display:inline-block;margin-left:6px;padding:.18rem .5rem;border-radius:8px;background:#0f1624;border:1px solid var(--hx-line);color:#b7c4df;font-size:.75rem}

        /* Registered Hackathons — image always right */
        .reg-card{display:grid;grid-template-columns:1fr 320px;gap:14px;align-items:center}
        .reg-info{min-width:0}
        .reg-art{display:grid;place-items:center}
        .reg-art img{width:300px;max-width:100%;border-radius:10px;display:block}

        /* Open Voting — image always right */
        .vote-card{display:grid;grid-template-columns:1fr 280px;gap:14px;align-items:center}
        .vote-info{min-width:0}
        .vote-art{display:grid;place-items:center}
        .hx-vote-card{background:#0f1624;border:1px solid var(--hx-line);border-radius:12px;padding:8px 10px;width:100%}
        .hx-vote-art{border-radius:10px;background:#172136 center/cover no-repeat;width:100%;height:110px;margin-bottom:6px}

        /* badges & chips */
        .badge{display:inline-block;border-radius:999px;padding:2px 8px;font-size:11px;border:1px solid transparent}
        .badge.green{color:#22c55e;background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.25)}
        .chips{display:flex;flex-wrap:wrap;gap:6px}
        .chip{background:#141c2b;color:#d5deed;border:1px solid #1b2434;border-radius:999px;padding:2px 8px}

        /* meta list */
        .meta{display:flex;gap:14px;flex-wrap:wrap;list-style:none;padding:0;margin:0}

        /* responsive */
        @media (max-width: 992px){
          .hx-sidebar{display:none}
          .reg-card{grid-template-columns:1fr 240px}
          .reg-art img{width:220px}
          .vote-card{grid-template-columns:1fr 220px}
        }
        @media (max-width: 560px){
          .reg-card{grid-template-columns:1fr 180px}
          .reg-art img{width:170px}
          .vote-card{grid-template-columns:1fr 180px}
          .hx-vote-art{height:120px}
        }
      `}</style>
    </div>
  );
}
