import React, { useState } from "react";
import { Link, useNavigate,  NavLink, useParams, useLocation } from "react-router-dom";
import { FiChevronLeft, FiSearch } from "react-icons/fi";

export default function ProjectReview() {
  
  const [tab, setTab] = useState("overview");
  const [vTab, setVTab] = useState("demo");
  

const nav = useNavigate();
const { id } = useParams();
const { pathname } = useLocation();

const base = id ? `/projectreview/${id}` : `/projectreview`;
const isOverview  = pathname === base || pathname === `${base}/`;
const isHackathon = pathname === "/projectreviewhackathon" || pathname === `${base}/hackathon`;
const isJudging   = pathname === "/projectjudgingreview"  || pathname === `${base}/judging`;


  const videoDemoUrl = "https://www.youtube.com/embed/VIDEO_ID"; 
  const videoPitchUrl = "https://player.vimeo.com/video/VIDEO_ID"; 

  const currentVideo = vTab === "demo" ? videoDemoUrl : videoPitchUrl;

  return (
    <div className="jr-shell">
      {/* SIDEBAR */}
      <aside className="jr-aside">
        <div className="jr-brand">
        <img src="./images/x logo.png" alt="logo" />
        </div>

        <nav className="jr-nav">
          <NavItem label="Judge Dashboard" active to="/judge-dashboard" />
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

          {/* Tabs */}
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
    onClick={() => nav("/projectreviewhackathon")} // ya `${base}/hackathon`
  >
    Hackathon
  </button>

  <button
    type="button"
    className={`tab ${isJudging ? "on" : ""}`}
    onClick={() => nav("/projectjudgingreview")} // ya `${base}/judging`
  >
    Judging
  </button>
</div>


          {/* CONTENT GRID */}
          <div className="grid">
            {/* LEFT PRIMARY */}
            <div className="left">
              <div className="logo">
                <div className="logo-box">int</div>
              </div>

              <h1 className="title">Init Club Pro</h1>
              <p className="lede">
                Dunk Verse is an innovative blockchain-based sports engagement
                platform designed to revolutionize the fan experience.
                Leveraging Mantle’s Layer 2 infrastructure, the platform
                combines GameFi, SocialFi, and NFT to offer unique features like
                AI-generated quizzes, live NFT auctions tied to Top Shots NBA
                sports events, and leaderboard competitions. Fans can upload
                videos that are automatically minted into NFTs, participate in
                AI quizzes.
              </p>

              {/* Video Tabs */}
              <div className="mini-tabs">
                <button
                  className={`pill ${vTab === "demo" ? "on" : ""}`}
                  onClick={() => setVTab("demo")}
                >
                  Demo Video
                </button>
                <button
                  className={`pill ${vTab === "pitch" ? "on" : ""}`}
                  onClick={() => setVTab("pitch")}
                >
                  Pitch Video
                </button>
              </div>

              {/* Video */}
              <VideoPlayer url={currentVideo} />

              <h3 className="h3">Progress During Hackathon</h3>
              <p className="body">
                During hackathon, we accomplished following: — Frontend
                Development: Built a user-friendly interface for NFT auctions,
                AI quizzes, and Social interactions. — Smart Contracts: Deployed
                key smart contracts for the token and Betting Pool on the Mantle
                Testnet. — AI Quiz integration: Implemented AI/GPT models that
                generate dynamic quizzes based on live sports events. —
                Developed a functional NFT auction system that allows users to
                bid using our tokens. — Testing and Deployment: Conducted
                rigorous testing to ensure seamless operations and deployed the
                project with all features integrated.
              </p>

              <h3 className="h3">Fundraising Status</h3>
              <p className="body">
                Not raised any funds, but actively looking to raise.
              </p>
            </div>

            {/* RIGHT SIDECARD */}
            <aside className="right">
              <div className="side-card">
                <div className="side-row">
                  <span className="muted">Team Leader</span>
                  <span className="value">Aman Sayyiad</span>
                </div>
                <div className="side-row">
                  <span className="muted">Github Link</span>
                  <a
                    className="value link"
                    href="#"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com
                  </a>
                </div>
                <div className="side-row">
                  <span className="muted">Sector</span>
                  <div className="chips">
                    <span className="chip">Security</span>
                    <span className="chip">Infra</span>
                    <span className="chip">GameFi</span>
                    <span className="chip">NFT</span>
                    <span className="chip">AI</span>
                    <span className="chip">DeFi</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* STYLES */}
      <style>{`
        :root{ --bg:#0b0f14; --panel:#0f1216; --line:#1b2230; --text:#e9eef6; --muted:#9aa3af; --accent:#1da1f2; }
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
        /* 🔵 Active tab blue */
        .tab.on{background:var(--accent); border-color:var(--accent); color:#0b1320}

        /* Grid */
        .grid{display:grid; grid-template-columns: minmax(0,1fr) 320px; gap:16px}
        .left{min-width:0}
        .right{min-width:0}

        .logo{margin:8px 0 6px}
        .logo-box{width:44px; height:44px; border-radius:10px; display:grid; place-items:center; background:#0b1016; color:#fff; font-weight:800; border:1px solid #172237}
        .title{margin:8px 0 8px; font-size:24px}
        .lede{color:#c7d2e3; line-height:1.65; margin:0 0 16px}

        .mini-tabs{display:flex; gap:8px; margin-bottom:10px}
        .pill{background:#0f1627; border:1px solid #22314d; color:#cfe1ff; border-radius:999px; padding:6px 10px; font-size:12px}
        /* 🔵 Active pill blue */
        .pill.on{background:var(--accent); border-color:var(--accent); color:#0b1320}

        /* Video wrapper: supports iframe or video */
        .video{position:relative; background:#0b1016; border:1px solid #172237; border-radius:10px; margin-bottom:14px}
        .video.embed{padding-top:56.25%; height:auto;}
        .video.embed iframe, .video.embed video{position:absolute; inset:0; width:100%; height:100%; border:0; border-radius:10px}
        /* fallback placeholder play button */
        .play{width:54px; height:54px; border-radius:999px; display:grid; place-items:center; background:#111a2d; border:1px solid #2a3b58; color:#fff; font-weight:700; font-size:20px; margin:100px auto}

        .h3{font-size:16px; margin:12px 0 8px}
        .body{color:#c2cbda; line-height:1.7}

        .side-card{background:#0f1216; border:1px solid #1b2230; border-radius:12px; padding:12px}
        .side-row{display:flex; flex-direction:column; gap:4px; margin:8px 0}
        .muted{color:#9fb0cc; font-size:12px}
        .value{color:#e9eef6; font-weight:600}
        .link{color:#9ec5ff; text-decoration:none}
        .chips{display:flex; gap:6px; flex-wrap:wrap}
        .chip{background:#0f1627; border:1px solid #22314d; color:#d5deed; border-radius:999px; padding:4px 8px; font-size:12px}

        @media (max-width: 1020px){ .grid{grid-template-columns:1fr} }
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

function VideoPlayer({ url }) {
  if (!url) {
    return (
      <div className="video">
        <div className="play">▶</div>
      </div>
    );
  }
  const isEmbed = /youtube\\.com|youtu\\.be|vimeo\\.com/.test(url);
  if (isEmbed) {
    return (
      <div className="video embed">
        <iframe
          src={url}
          title="Project video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  // MP4 or other direct source
  return (
    <div className="video embed">
      <video src={url} controls />
    </div>
  );
}
