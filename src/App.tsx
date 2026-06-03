import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "@/pages/Home";
import History from "@/pages/History";
import { History as HistoryIcon, Home as HomeIcon } from "lucide-react";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-4 py-2 bg-slate-800/80 backdrop-blur-lg rounded-full border border-slate-700/50 shadow-lg">
      <Link
        to="/"
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
          location.pathname === "/"
            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            : "text-slate-400 hover:text-white"
        }`}
      >
        <HomeIcon className="w-4 h-4" />
        <span className="text-sm font-medium">首页</span>
      </Link>
      <Link
        to="/history"
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
          location.pathname === "/history"
            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            : "text-slate-400 hover:text-white"
        }`}
      >
        <HistoryIcon className="w-4 h-4" />
        <span className="text-sm font-medium">历史记录</span>
      </Link>
    </nav>
  );
}

function AppContent() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
