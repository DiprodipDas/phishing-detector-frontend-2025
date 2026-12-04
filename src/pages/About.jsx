import { Shield, Brain, Zap, Users, Award, Globe } from "lucide-react"

export default function About() {
  const stats = [
    { icon: Brain, label: "AI Model", value: "XGBoost" },
    { icon: Zap, label: "URL Features Analyzed", value: "24" },
    { icon: Globe, label: "Analysis Type", value: "URL-based" },
    // { icon: Zap, label: "Accuracy", value: "98.5%" },
    // { icon: Globe, label: "URLs Trained", value: "550K+" },
    { icon: Shield, label: "Detection Time", value: "< 1 sec" },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center mb-12 sm:mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-6">
          About PhishGuard AI
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
          Next-generation phishing detection powered by advanced machine learning. 
        </p>
      </div>

      {/* Mission Card */}
      {/* <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 sm:p-10 text-white mb-12 shadow-2xl mx-4 sm:mx-0">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Mission</h2>
          <p className="text-lg sm:text-xl leading-relaxed opacity-95">
            To make the internet a safer place by making state-of-the-art phishing detection 
            accessible to everyone instantly, accurately, and for free.
          </p>
        </div>
      </div> */}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 px-4 sm:px-0">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-5 sm:p-6 text-center shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
          >
            <stat.icon className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-cyan-600" />
            <p className="text-2xl sm:text-3xl font-bold text-gray-800">{stat.value}</p>
            <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2">{stat.label}</p>
          </div>
        ))}
      </div>

            {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-12 sm:mb-16 px-4 sm:px-8 lg:px-0">
        <div className="text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5">
            <Shield className="w-9 h-9 sm:w-10 sm:h-10 text-blue-600" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-3">Real-Time Analysis</h3>
          <p className="text-gray-600 text-sm sm:text-base">Instant results based on 24 structural signals taken from the URL</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5">
            <Brain className="w-9 h-9 sm:w-10 sm:h-10 text-cyan-600" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-3">Machine Learning Engine</h3>
          <p className="text-gray-600 text-sm sm:text-base">A model trained on labeled phishing and legitimate website examples</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5">
            <Award className="w-9 h-9 sm:w-10 sm:h-10 text-purple-600" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-3">Proven Algorithm</h3>
          <p className="text-gray-600 text-sm sm:text-base">Built with XGBoost, a widely used gradient boosting method for tabular data</p>
        </div>
      </div>

      {/* Team / Credit */}
      {/* <div className="text-center py-10 sm:py-12 bg-gray-50 rounded-2xl mx-4 sm:mx-0">
        <p className="text-sm text-gray-500 mt-6 px-4">
          © 2026 PhishGuard AI • Open Source • Made by <span className="text-red-600 font-bold">Biplab Paul</span>
        </p>
      </div> */}
    </div>
  )
}