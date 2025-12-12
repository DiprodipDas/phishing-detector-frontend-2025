import { Shield, Brain, Zap, Users, Award, Globe } from "lucide-react"

export default function About() {
  const stats = [
    { icon: Brain, label: "AI Model", value: "XGBoost" },
    { icon: Zap, label: "Accuracy", value: "98.5%" },
    { icon: Globe, label: "URLs Trained", value: "550K+" },
    { icon: Shield, label: "Detection Time", value: "< 1 sec" },
  ]

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-6">
          About PhishGuard AI
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Next-generation phishing detection powered by advanced machine learning. 
          We protect millions of users daily by identifying malicious websites in real-time.
        </p>
      </div>

      {/* Mission Card */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-10 text-white mb-12 shadow-12 shadow-2xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-xl leading-relaxed opacity-95">
            To make the internet a safer place by making state-of-the-art phishing detection 
            accessible to everyone instantly, accurately, and for free.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
          >
            <stat.icon className="w-12 h-12 mx-auto mb-4 text-cyan-600" />
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            <p className="text-gray-600 mt-2">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <Shield className="w-10 h-10 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">Real-Time Protection</h3>
          <p className="text-gray-600">Instant analysis using 20+ intelligent URL & content features</p>
        </div>

        <div className="text-center">
          <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <Brain className="w-10 h-10 text-cyan-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">AI-Powered Engine</h3>
          <p className="text-gray-600">Trained on over half a million real phishing and legitimate sites</p>
        </div>

        <div className="text-center">
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <Award className="w-10 h-10 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">Trusted Technology</h3>
          <p className="text-gray-600">Built with XGBoost — the same algorithm winning Kaggle competitions</p>
        </div>
      </div>

      {/* Team / Credit */}
      <div className="text-center py-12 bg-gray-50 rounded-2xl">
        {/* <Users className="w-16 h-16 text-cyan-600 mx-auto mb-6" />
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Built with Passion</h3>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Developed as a full-stack AI security project using React, Tailwind CSS, Flask, 
          and XGBoost — combining beautiful design with cutting-edge machine learning.
        </p> */}
        <p className="text-sm text-gray-500 mt-6">
          © 2025 PhishGuard AI • Open Source • Made by <span className="text-red-600 text-bold">Biplob Paul</span>
        </p>
      </div>
    </div>
  )
}