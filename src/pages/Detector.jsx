import { useState } from "react"
import { Shield, AlertCircle, CheckCircle2, Loader2, Copy } from "lucide-react"
const API_URL = import.meta.env.VITE_API_URL

export default function Detector() {
  const [url, setUrl] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const checkPhishing = async () => {
    if (!url.trim()) return

    setLoading(true)
    setResult(null)

    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        setResult({ error: data.error || "Server error" })
        return
      }

      setResult({
        url: data.url,
        verdict: data.result,
        confidence: data.confidence || 0,
        probability_phishing: data.probability_phishing || 0,
      })
    } catch (err) {
      setResult({ error: "Failed to connect to the detection engine. Is the backend running?" })
    } finally {
      setLoading(false)
    }
  }

  const copyUrl = () => {
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isPhishing = result?.verdict?.includes("Phishing")

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
          PhishGuard AI Detector
        </h1>
        <p className="text-xl text-gray-600">
          Real-time AI-powered phishing detection
        </p>
      </div>

      {/* Input Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checkPhishing()}
              placeholder="https://example.com/login"
              className="w-full px-5 py-4 pr-12 text-lg border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors"
              disabled={loading}
            />
            {url && (
              <button
                onClick={copyUrl}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                title="Copy URL"
              >
                <Copy className="w-5 h-5" />
                {copied && <span className="text-xs text-green-600 ml-2">Copied!</span>}
              </button>
            )}
          </div>

          <button
            onClick={checkPhishing}
            disabled={loading || !url.trim()}
            className="px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-lg rounded-xl hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-3"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Shield className="w-6 h-6" />
                Detect Phishing
              </>
            )}
          </button>
        </div>

        <p className="text-sm text-gray-500 -mt-3 mb-4">
             Paste the full URL, including http:// or https://
         </p>

        {/* Result Card */}
        {result && (
          <div className="mt-6">
            {/* Compact Result Card */}
            <div
              className={`rounded-xl p-5 shadow-lg border transition-all duration-500 ${result.error
                  ? "bg-red-50 border-red-300"
                  : isPhishing
                    ? "bg-red-50 border-red-400"
                    : "bg-green-50 border-green-400"
                }`}
            >
              {result.error ? (
                <div className="flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-8 h-8 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Detection Error</p>
                    <p className="text-sm opacity-90">{result.error}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Verdict + Icon + Text */}
                  <div className="flex items-center gap-4">
                    {isPhishing ? (
                      <AlertCircle className="w-12 h-12 text-red-600 flex-shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-12 h-12 text-green-600 flex-shrink-0" />
                    )}
                    <div>
                      <h3 className={`text-2xl font-bold ${isPhishing ? "text-red-700" : "text-green-700"}`}>
                        {result.verdict}
                      </h3>
                      <p className="text-gray-600 text-sm truncate max-w-md">
                        {result.url}
                      </p>
                    </div>
                  </div>

                  {/* Compact Confidence Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 font-medium">Phishing Risk</span>
                      <span className={`font-bold ${isPhishing ? "text-red-700" : "text-green-700"}`}>
                        {(result.probability_phishing * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out shadow-inner ${isPhishing
                            ? "bg-gradient-to-r from-orange-500 to-red-600"
                            : "bg-gradient-to-r from-green-500 to-emerald-600"
                          }`}
                        style={{ width: `${Math.min(result.probability_phishing * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Short Safety Message */}
                  <p className="text-center text-sm font-medium text-gray-700 pt-2">
                    {isPhishing
                      ? "Avoid entering passwords or personal info"
                      : "Website appears safe and legitimate"}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Note */}
      {/* <p className="text-center text-gray-500 mt-10 text-sm">
        Made by <span className="text-red-600 font-bold">Biplab Paul</span>
      </p> */}
    </div>
  )
}