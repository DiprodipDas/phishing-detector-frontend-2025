import { Routes, Route, Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import About from "./pages/About"
import Detector from "./pages/Detector"
import Profile from "./pages/Profile"

export default function App() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isActive = (path) =>
    location.pathname === path || (path === "/detector" && location.pathname === "/")

  const navItems = [
    { to: "/detector", icon: "🔍", label: "Phishing Detector" },
    { to: "/about",    icon: "⚠️", label: "About" },
    { to: "/profile",  icon: "👤", label: "Developer Profile" },
  ]

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-72 bg-gradient-to-b from-blue-950 via-blue-900 to-indigo-950 text-white shadow-2xl flex-col">
        <div className="p-8 border-b border-blue-800">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
            <span className="w-10 h-10 bg-cyan-400 rounded-lg flex items-center justify-center text-blue-950 font-black">
              PG
            </span>
            PhishGuard AI
          </h1>
          {/* <p className="text-blue-300 text-sm mt-2">Advanced Phishing Detection System</p> */}
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 font-medium text-lg
                ${isActive(item.to)
                  ? "bg-cyan-500 text-blue-950 shadow-lg shadow-cyan-500/30 scale-105"
                  : "hover:bg-white/10 hover:translate-x-2 hover:shadow-lg"
                }`}
            >
              <span className="text-2xl">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-blue-800 text-center">
          {/* <p className="text-blue-400 text-sm">
            Powered by <span className="font-bold text-cyan-300">XGBoost AI</span>
          </p> */}
          <p className="text-xs text-blue-500 mt-1">
            © 2026 PhishGuard by <span className="text-cyan-300">Biplab Paul</span>
          </p>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-950 to-indigo-950 text-white shadow-xl">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <span className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center text-blue-950 text-sm font-black">
              PG
            </span>
            PhishGuard AI
          </h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-x-0 top-0 bg-gradient-to-b from-blue-950 via-blue-900 to-indigo-950 text-white h-screen pt-20 px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-4 mt-8">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-5 px-6 py-5 rounded-2xl text-xl font-medium transition-all
                    ${isActive(item.to)
                      ? "bg-cyan-500 text-blue-950 shadow-2xl shadow-cyan-500/50"
                      : "hover:bg-white/10 hover:translate-x-3"
                    }`}
                >
                  <span className="text-3xl">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="absolute bottom-10 left-0 right-0 text-center">
              {/* <p className="text-blue-300 text-sm">
                Powered by <span className="font-bold text-cyan-300">XGBoost AI</span>
              </p> */}
              <p className="text-xs text-blue-400 mt-2">© 2026 || Biplab Paul</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pt-16 md:pt-0">
        <div className="min-h-screen bg-white/70 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto p-6 md:p-8 lg:pt-12">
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