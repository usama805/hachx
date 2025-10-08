import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiChevronLeft, FiMoreHorizontal, FiSearch } from "react-icons/fi";

export default function JudgeProjects() {
  const nav = useNavigate();


  const projects = [
    {
      id: "intclub",
      title: "Int Club Pro",
      desc:
        "Int Club Pro was born from a simple but radical belief: true innovation shouldn’t…",
      logo: "/images/logo.png", 
      tags: ["DeFi", "ML"],
      lastEdited: "15 days ago",
      role: "Builder",
      author: "John Mckenzie",
    },
    {
      id: "word",
      title: "Word",
      desc:
        "Word was born from a simple but radical belief: true innovation shouldn’t…",
      logo: "/images/ward.png",
      tags: ["DeFi", "ML"],
      lastEdited: "2 days ago",
      role: "Builder",
      author: "John Mckenzie",
    },
    {
      id: "wind",
      title: "Wind",
      desc:
        "Wind was born from a simple but radical belief: true innovation shouldn’t…",
      logo: "/images/wiral.png",
      tags: ["DeFi", "ML"],
      lastEdited: "6 days ago",
      role: "Builder",
      author: "John Mckenzie",
    },
  ];

  return (
    <div className="jd-shell">
      {/* SIDEBAR */}
      <aside className="jd-aside">
        <div className="jd-brand">
          <img src="./images/x logo.png" alt="logo" />
        </div>
        <nav className="jd-nav">
          <NavItem label="Judge Dashboard" active to="/judge-dashboard" />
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
          <div className="tb-left" />
          <div className="tb-right">
            <div className="search">
              <FiSearch />
              <input placeholder="Search projects" />
            </div>
            <div className="avatar">C</div>
          </div>
        </header>



        <section className="jd-wrap">
          <button className="backlink" onClick={() => nav(-1)}>
            <FiChevronLeft /> Back to Hackathons to judge
          </button>

          <h2 className="section-title">ChainSpark Hackathon Projects</h2>

          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.id}>
                <div className="card-head">
                  <div className="logo-wrap">
                    <Logo src={p.logo} alt={p.title} />
                  </div>
                  <button className="btn-more" aria-label="More options">
                    <FiMoreHorizontal />
                  </button>
                </div>

                <h3 className="card-title">{p.title}</h3>
                <p className="card-desc">{p.desc}</p>

                <div className="meta">
                  <div className="meta-col">
                    <span className="muted">Last edited</span>
                    <span className="dim">{p.lastEdited}</span>
                  </div>
                  <div className="meta-col">
                    <span className="muted">{p.role}</span>
                    <span className="dim">{p.author}</span>
                  </div>
                </div>

                <div className="tags">
                  {p.tags.map((t, i) => (
                    <span key={i} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <button className="btn-primary" onClick={() => nav(`/projectreview/${p.id}`)}>
                  Review Project
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* STYLES */}
      <style>{`
        :root{
          --bg:#0b0f14; --panel:#0f1216; --line:#1b2230; --text:#e9eef6;
          --muted:#9aa3af; --accent:#1da1f2; --blue:#2087ff; --card:#0f1216;
        }
        *{box-sizing:border-box}
        html,body,#root{height:100%}
        body{margin:0; background:var(--bg); color:var(--text);
             font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Roboto,Arial}

        .jd-shell{display:grid; grid-template-columns:240px 1fr; height:100vh}

        /* SIDEBAR */
        .jd-aside{background:#0c1117; border-right:1px solid var(--line);
          padding:12px 10px; display:flex; flex-direction:column}
        .jd-brand{height:48px; display:flex; align-items:center; padding:0 8px}
        .xmark{width:28px; height:28px; display:grid; place-items:center;
          color:var(--accent); border:1px solid #18324a; border-radius:8px;
          box-shadow:0 0 0 1px rgba(29,161,242,.35) inset; font-weight:800}
        .jd-nav{margin-top:8px; display:grid; gap:4px}
        .nav-item{display:flex; align-items:center; gap:10px; color:#cfd8e8;
          text-decoration:none; padding:10px 10px; border-radius:10px;
          border:1px solid transparent; position:relative}
        .nav-item:hover{background:#0e1625; border-color:#1b2b45}
        .nav-item.active{background:#0e1629; border-color:#21406b; color:#fff; font-weight:700;
          box-shadow:inset 0 0 0 1px rgba(29,161,242,.18)}
        .nav-item.active::before{content:""; position:absolute; left:0; top:8px; bottom:8px;
          width:3px; border-radius:2px; background:var(--accent)}
        .hx-dot{display:inline-block; width:8px; height:8px; border-radius:50%;
          background:#9aa3af; margin-right:10px; box-shadow:0 0 0 3px rgba(255,255,255,.08)}
        .nav-item.active .hx-dot{background:#d1d5db; box-shadow:0 0 0 4px rgba(255,255,255,.16)}
        .jd-sep{height:1px; background:var(--line); margin:8px 4px}

        /* MAIN */
        .jd-main{display:flex; flex-direction:column; min-width:0}
        .jd-topbar{height:56px; display:flex; align-items:center; justify-content:space-between;
          padding:0 16px; border-bottom:1px solid var(--line); background:#0c1117}
        .tb-right{display:flex; align-items:center; gap:10px}
        .search{display:flex; align-items:center; gap:8px; background:#0f1627;
          border:1px solid #22314d; padding:8px 10px; border-radius:10px}
        .search input{background:transparent; border:0; outline:0; color:#e6efff; width:200px}
        .avatar{width:30px; height:30px; border-radius:999px; display:grid; place-items:center;
          background:#1a2334; border:1px solid #22334a; color:#d7e3ff; font-weight:700}

        .jd-wrap{max-width:1100px; margin:20px auto; padding:0 16px}
        .backlink{display:inline-flex; align-items:center; gap:6px; color:#b5c6e6;
          background:transparent; border:0; padding:0; margin-bottom:8px; cursor:pointer}
        .section-title{font-size:20px; margin:8px 0 14px}

        /* GRID + CARD */
        .grid{display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:14px}
        .card{background:var(--card); border:1px solid var(--line); border-radius:12px; padding:14px;
          display:flex; flex-direction:column; gap:10px}
        .card-head{display:flex; align-items:center; justify-content:space-between}
        .logo-wrap{width:48px; height:48px; border-radius:10px; overflow:hidden;
          background:#0b1016; display:grid; place-items:center; border:1px solid #172237}
        .card-title{font-size:16px; font-weight:700; margin:0}
        .card-desc{color:var(--muted); margin:0}
        .meta{display:flex; justify-content:space-between; margin-top:6px}
        .meta-col{display:flex; flex-direction:column}
        .muted{color:#9fb0cc; font-size:12px}
        .dim{color:#c9d5ea; font-size:12px}
        .tags{display:flex; gap:6px; flex-wrap:wrap}
        .tag{background:#0f1627; color:#d5deed; border:1px solid #22314d; border-radius:999px; padding:4px 8px; font-size:12px}
        .btn-more{width:34px; height:34px; border-radius:10px; background:#0f1627; color:#cfe1ff;
          border:1px solid #22314d; display:grid; place-items:center; cursor:pointer}
        .btn-primary{margin-top:8px; background:var(--blue); color:#fff; border:0;
          border-radius:10px; padding:10px 12px; font-weight:700; cursor:pointer}

        @media (max-width: 980px){ .grid{grid-template-columns:1fr} }
      `}</style>
    </div>
  );
}

/* helpers */
function Logo({ src, alt }) {
  if (!src) {
    return <div className="logo-wrap" aria-label={alt} />;
  }
  return <img src={src} alt={alt} style={{ width: 48, height: 48, objectFit: "cover" }} />;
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
