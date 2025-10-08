import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Register from "./pages/Register.jsx";
import ExploreDashboard from "./pages/ExploreDashboard.jsx";
import OneHackathon from "./pages/OneHackathon.jsx";
import HackathonFull from "./pages/HackathonFull.jsx";
import JudgeRegister from "./pages/JudgeRegister.jsx";
import JudgeDashboard from "./pages/JudgeDashboard.jsx";
import JudgeDashboardProject from "./pages/JudgeDashboardProject.jsx";
import ProjectReview from "./pages/ProjectReview.jsx";
import ProjectReviewHackathon from "./pages/ProjectReviewHackathon.jsx";
import ProjectJudgingReview from "./pages/ProjectJudgingReview.jsx";
import OverViewScroll from "./pages/OverViewScroll.jsx";
import PrizeJudge from "./pages/PrizeJudge.jsx";
import SchedulePage from "./pages/Schedulepage.jsx";
import SchedulePage2 from "./pages/SchedulePage2.jsx";
import SubmitProject from "./pages/SubmitProject.jsx";
import RegisterHackathon from "./pages/RegisterHackathon.jsx";





export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />
       <Route path="/judgeregister" element={<JudgeRegister/>}/>

      <Route path="/exploredashboard" element={<ExploreDashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/onehackathon/:id" element={<OneHackathon />} />
      <Route path="/hackathonfull" element={<HackathonFull/>}  />
     <Route path="/judgedashboard" element={<JudgeDashboard/>}/>
     <Route path="/judgedashboardproject"  element={<JudgeDashboardProject/>}/>
    <Route path="/projectreview/:id" element={<ProjectReview />} />

<Route path="/projectreviewhackathon"  element={<ProjectReviewHackathon/>}/>
<Route path="/projectjudgingreview" element={<ProjectJudgingReview/>} />

<Route path="/overviewscroll"  element={<OverViewScroll/>} />

<Route path="/prizejudge"  element={<PrizeJudge/>}/>

<Route path="/schedulepage"  element={<SchedulePage/>}/>
<Route path="/schedulepage2" element={<SchedulePage2/>}/>
<Route path="/submitproject"  element={<SubmitProject/>}/>
<Route path="/registerhackathon"  element={<RegisterHackathon/>}/>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
