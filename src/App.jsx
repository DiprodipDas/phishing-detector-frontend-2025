import { Routes, Route, Link, useLocation } from "react-router-dom"
import About from "./pages/About"
import Detector from "./pages/Detector"
import Profile from "./pages/Profile"

export default function App() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50">

      {/* Elegant Sidebar */}
      <div className="w-72 bg-gradient-to-b from-blue-950 via-blue-900 to-indigo-950 text-white shadow-2xl flex flex-col">
        {/* Logo & Title */}
        <div className="p-8 border-b border-blue-800">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <span className="w-10 h-10 bg-cyan-400 rounded-lg flex items-center justify-center text-blue-950 font-black">
              PG
            </span>
            PhishGuard AI
          </h1>
          <p className="text-blue-300 text-sm mt-2">Advanced Phishing Detection System</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2">
          <Link
            to="/detector"
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 font-medium text-lg
              ${isActive("/detector") || isActive("/")
                ? "bg-cyan-500 text-blue-950 shadow-lg shadow-cyan-500/30 scale-105"
                : "hover:bg-white/10 hover:translate-x-2 hover:shadow-lg"
              }`}
          >
            <span className="text-2xl">🔍</span>
            Phishing Detector
          </Link>

          <Link
            to="/about"
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 font-medium text-lg
              ${isActive("/about")
                ? "bg-cyan-500 text-blue-950 shadow-lg shadow-cyan-500/30 scale-105"
                : "hover:bg-white/10 hover:translate-x-2 hover:shadow-lg"
              }`}
          >
            <span className="text-2xl">ℹ️</span>
            About
          </Link>

          <Link
            to="/profile"
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 font-medium text-lg
              ${isActive("/profile")
                ? "bg-cyan-500 text-blue-950 shadow-lg shadow-cyan-500/30 scale-105"
                : "hover:bg-white/10 hover:translate-x-2 hover:shadow-lg"
              }`}
          >
            <span className="text-2xl">👤</span>
            Profile
          </Link>
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-blue-800 text-center">
          <p className="text-blue-400 text-sm">
            Powered by <span className="font-bold text-cyan-300">XGBoost AI</span>
          </p>
          <p className="text-xs text-blue-500 mt-1">© 2025 PhishGuard</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="min-h-screen bg-white/70 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto p-8 pt-12">
            <Routes>
              <Route path="/" element={<Detector />} />
              <Route path="/detector" element={<Detector />} />
              <Route path="/about" element={<About />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  )
}