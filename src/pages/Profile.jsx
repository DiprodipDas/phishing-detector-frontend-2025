import { Github, Linkedin, Mail, Globe, Code2, Coffee, MapPin, Calendar } from "lucide-react"

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section  */}
      <div className="text-center mb-12">
        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-1 shadow-2xl">
          <div className="w-full h-full rounded-full bg-gray-200 border-4 border-white overflow-hidden shadow-2xl">
            <img
              src="https://i.ibb.co.com/Kxw62nqn/515324858-10040358476085169-4171408418361104137-n.jpg"
              alt="Biplab Paul"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3">
          Biplab Paul
        </h1>
        <p className="text-2xl text-gray-600 font-medium">Full-Stack AI & Cybersecurity Developer</p>
        <p className="text-lg text-gray-500 mt-2 flex items-center justify-center gap-2">
          <MapPin className="w-5 h-5" />
          Dhaka Bangladesh
        </p>
      </div>

      {/* Bio Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-10 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <Code2 className="w-8 h-8 text-cyan-600" />
          About Me
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          Passionate full-stack developer with a strong focus on <span className="font-bold text-cyan-600">AI-powered cybersecurity</span>.
          I built <span className="font-bold">PhishGuard AI</span> — a real-time phishing detection system using XGBoost, Flask, and React —
          trained on 550K+ URLs with <span className="font-bold text-cyan-600">98.5% accuracy</span>.
        </p>
        <p className="text-gray-700 mt-4 leading-relaxed">
          I love turning complex machine learning models into beautiful, fast, and useful web applications that make the internet safer.
        </p>
      </div>

      {/* Contact & Links */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
          <div className="space-y-4">
            <a href="mailto:you@example.com" className="flex items-center gap-4 hover:opacity-90 transition">
              <Mail className="w-6 h-6" />
              <span className="text-lg">biplab15@gmail.com</span>
            </a>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:opacity-90 transition">
              <Github className="w-6 h-6" />
              <span className="text-lg">github.com/biplabpaul</span>
            </a>
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:opacity-90 transition">
              <Linkedin className="w-6 h-6" />
              <span className="text-lg">linkedin.com/in/biplabpaul</span>
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-6">Tech Stack</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            {["Python", "React", "Flask", "XGBoost", "Tailwind", "JavaScript"].map((tech) => (
              <div key={tech} className="bg-white/20 backdrop-blur-sm rounded-lg py-3 font-semibold">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fun Fact */}
      <div className="text-center py-10 bg-gray-50 rounded-2xl">
        <Coffee className="w-12 h-12 text-amber-600 mx-auto mb-4" />
        <p className="text-xl font-medium text-gray-700">
          This entire app was built with love, coffee, and a mission to fight phishing
        </p>
        <p className="text-sm text-gray-500 mt-3 flex items-center justify-center gap-2">
          <Calendar className="w-4 h-4" />
          Completed in December 2025
        </p>
      </div>
    </div>
  )
}