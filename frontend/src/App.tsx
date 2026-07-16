import { useState } from "react"

function App() {

  const [image, setImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
const [extractedText, setExtractedText] = useState("")
const [loading, setLoading] = useState(false)

const [scamScore, setScamScore] = useState<number | null>(null)
const [verdict, setVerdict] = useState("")
const [detectedKeywords, setDetectedKeywords] = useState<string[]>([])
const [qrDetected, setQrDetected] = useState(false)
const [qrData, setQrData] = useState<string[]>([])
const [qrWarning, setQrWarning] = useState(false)
const [urlAnalysis, setUrlAnalysis] = useState<any[]>([])
const [upiDetected, setUpiDetected] = useState(false)
const [fakeUpiReasons, setFakeUpiReasons] = useState<string[]>([])
const [fakeScore, setFakeScore] = useState(0)

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0]

    if (file) {
      setSelectedFile(file)

      const imageUrl = URL.createObjectURL(file)
      setImage(imageUrl)
    }
  }

  const handleScan = async () => {

    if (!selectedFile) return

    setLoading(true)

    const formData = new FormData()
    formData.append("file", selectedFile)

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/extract-text",
        {
          method: "POST",
          body: formData,
        }
      )

      const data = await response.json()

      setExtractedText(data.extracted_text)
      setScamScore(data.scam_score)
      setVerdict(data.verdict)
      setDetectedKeywords(data.detected_keywords)
      setQrDetected(data.qr_detected || false)
      setQrData(data.qr_data || [])
      setQrWarning(data.qr_warning || false)
      setUrlAnalysis(data.url_analysis || [])
      setUpiDetected(data.upi_detected || false)
      setFakeUpiReasons(data.fake_upi_reasons || [])
      setFakeScore(data.fake_score || 0)

    } catch (error) {
      console.error(error)
      alert("Error scanning image")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">

        <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
          ScamShield AI
        </h1>

        <button className="bg-cyan-500 text-black px-5 py-2 rounded-lg font-semibold">
          AI Protection Active
        </button>

      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-16">

        <div className="mb-6">
          <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500 px-4 py-1 rounded-full text-sm">
            AI-Powered Fraud Detection Platform
          </span>
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold leading-tight max-w-5xl">
          Detect Scams,
          <span className="text-cyan-400"> Phishing </span>
          & Fake Screenshots
        </h1>

        <p className="mt-8 text-gray-400 text-lg max-w-2xl leading-relaxed">
          Upload suspicious screenshots and let ScamShield AI analyze fraud risks.
        </p>

      </section>

{/* Features Section */}
<section className="px-6 py-20 flex justify-center">

  <div className="max-w-7xl w-full">

    <div className="text-center mb-16">

      <h2 className="text-5xl font-extrabold text-white">
        Powerful AI Security Features
      </h2>

      <p className="text-gray-400 mt-5 text-lg max-w-3xl mx-auto leading-relaxed">
        ScamShield AI intelligently detects scams, phishing attacks,
        fake payment screenshots, malicious QR codes, and suspicious links
        using OCR, Machine Learning, and Cybersecurity Intelligence.
      </p>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

      {/* Feature Card */}
      <div className="bg-gray-900/50 border border-cyan-500/20 rounded-3xl p-8 hover:border-cyan-400 transition duration-300 hover:scale-105">

        <div className="text-5xl mb-5">
          🧠
        </div>

        <h3 className="text-2xl font-bold text-cyan-400 mb-4">
          AI Scam Detection
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Advanced Machine Learning model analyzes suspicious screenshots
          and predicts scam probability instantly.
        </p>

      </div>

      {/* Feature Card */}
      <div className="bg-gray-900/50 border border-pink-500/20 rounded-3xl p-8 hover:border-pink-400 transition duration-300 hover:scale-105">

        <div className="text-5xl mb-5">
          🔍
        </div>

        <h3 className="text-2xl font-bold text-pink-400 mb-4">
          OCR Text Intelligence
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Extracts hidden text from screenshots and detects phishing,
          fraud keywords, fake offers, and scam patterns.
        </p>

      </div>

      {/* Feature Card */}
      <div className="bg-gray-900/50 border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-400 transition duration-300 hover:scale-105">

        <div className="text-5xl mb-5">
          📱
        </div>

        <h3 className="text-2xl font-bold text-yellow-400 mb-4">
          QR Scam Detection
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Detects dangerous QR codes, fake payment links,
          malicious redirects, and phishing campaigns.
        </p>

      </div>

      {/* Feature Card */}
      <div className="bg-gray-900/50 border border-red-500/20 rounded-3xl p-8 hover:border-red-400 transition duration-300 hover:scale-105">

        <div className="text-5xl mb-5">
          🌐
        </div>

        <h3 className="text-2xl font-bold text-red-400 mb-4">
          Phishing URL Analysis
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Analyzes suspicious domains like .click, .xyz,
          fake banking URLs, and malicious phishing links.
        </p>

      </div>

      {/* Feature Card */}
      <div className="bg-gray-900/50 border border-green-500/20 rounded-3xl p-8 hover:border-green-400 transition duration-300 hover:scale-105">

        <div className="text-5xl mb-5">
          💳
        </div>

        <h3 className="text-2xl font-bold text-green-400 mb-4">
          Fake UPI Detection
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Identifies manipulated payment screenshots,
          edited transaction proofs, and suspicious UPI activity.
        </p>

      </div>

      {/* Feature Card */}
      <div className="bg-gray-900/50 border border-purple-500/20 rounded-3xl p-8 hover:border-purple-400 transition duration-300 hover:scale-105">

        <div className="text-5xl mb-5">
          ⚡
        </div>

        <h3 className="text-2xl font-bold text-purple-400 mb-4">
          Real-Time Threat Score
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Generates instant fraud probability scores and intelligent
          cybersecurity verdicts in real time.
        </p>

      </div>

    </div>

  </div>

</section>


      {/* Upload Section */}
      <section className="px-6 pb-24 flex justify-center">

        <div className="w-full max-w-3xl border border-gray-800 rounded-3xl p-10 bg-gray-900/40">

          <h2 className="text-3xl font-bold mb-6 text-center">
            Upload Suspicious Screenshot
          </h2>

          <label className="border-2 border-dashed border-cyan-500 rounded-2xl h-72 flex flex-col items-center justify-center cursor-pointer hover:bg-cyan-500/10 transition">

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />

            <p className="text-cyan-400 text-xl font-semibold">
              Click to Upload Image
            </p>

            <p className="text-gray-500 mt-3">
              PNG, JPG, JPEG supported
            </p>

          </label>

          {/* Preview */}
          {image && (
            <div className="mt-10">

              <h3 className="text-2xl font-semibold mb-4">
                Uploaded Screenshot
              </h3>

              <img
                src={image}
                alt="Uploaded"
                className="rounded-2xl border border-gray-700 max-h-[500px] object-contain w-full"
              />

              <button
                onClick={handleScan}
                className="mt-6 bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold transition"
              >
                {loading ? "Scanning..." : "Scan with AI"}
              </button>

            </div>
          )}

          {/* OCR Output */}
          {/* AI Results */}
{(extractedText || qrDetected) && (
  <div className="mt-10 space-y-6">

    {/* Verdict Card */}
    <div className="border border-cyan-500 rounded-2xl p-6 bg-black">

      <h3 className="text-3xl font-bold text-cyan-400 mb-4">
        AI Fraud Analysis
      </h3>

      <div className="flex flex-col gap-4">

        <div>
          <p className="text-gray-400">
            Verdict
          </p>

          <h2 className="text-2xl font-bold mt-1">
            {verdict}
          </h2>
        </div>

        <div>
          <p className="text-gray-400">
            Scam Probability
          </p>

          <h2 className="text-5xl font-extrabold text-cyan-400 mt-2">
            {scamScore}%
          </h2>
        </div>

      </div>

    </div>

    {/* Suspicious Keywords */}
{detectedKeywords.length > 0 && (
  <div className="border border-red-500 rounded-2xl p-6 bg-black">

    <h3 className="text-2xl font-bold text-red-400 mb-4">
      Suspicious Keywords Detected
    </h3>

    <div className="flex flex-wrap gap-3">

      {detectedKeywords.map((keyword, index) => (
        <span
          key={index}
          className="bg-red-500/20 text-red-400 border border-red-500 px-4 py-2 rounded-full font-semibold"
        >
          {keyword}
        </span>
      ))}

    </div>

  </div>
)}

{/* QR Detection */}
{qrDetected && (
  <div className="border border-yellow-500 rounded-2xl p-6 bg-black">

    <h3 className="text-2xl font-bold text-yellow-400 mb-4">
      QR Code Detected
    </h3>

    {qrData.map((qr, index) => (
      <div
        key={index}
        className="bg-gray-900 border border-gray-700 rounded-xl p-4 mb-3 break-all"
      >
        {qr}
      </div>
    ))}

    {qrWarning && (
      <div className="mt-4 text-red-400 font-bold text-lg">
        ⚠️ Suspicious QR Code Detected
      </div>
    )}

  </div>
)}

{/* Fake UPI Detection */}
{upiDetected && (
  <div className="border border-pink-500 rounded-2xl p-6 bg-black">

    <h3 className="text-2xl font-bold text-pink-400 mb-4">
      UPI Screenshot Analysis
    </h3>

    <div className="mb-4">
      <span className="bg-pink-500/20 text-pink-400 border border-pink-500 px-4 py-2 rounded-full font-semibold">
        UPI Payment Screenshot Detected
      </span>
    </div>

    {fakeScore >= 3 ? (

      <div>

        <h4 className="text-xl font-bold text-red-400 mb-3">
          ⚠️ Possible Fake UPI Screenshot
        </h4>

        <div className="flex flex-col gap-3">

          {fakeUpiReasons.map((reason, index) => (
            <div
              key={index}
              className="bg-red-500/10 border border-red-500 rounded-xl p-4 text-red-300"
            >
              {reason}
            </div>
          ))}

        </div>

      </div>

    ) : (

      <div className="text-green-400 font-semibold">
        ✅ No obvious manipulation detected
      </div>

    )}

  </div>
)}

{/* URL Intelligence */}
{urlAnalysis.length > 0 && (
  <div className="border border-purple-500 rounded-2xl p-6 bg-black">

    <h3 className="text-2xl font-bold text-purple-400 mb-4">
      URL Threat Intelligence
    </h3>

    <div className="space-y-4">

      {urlAnalysis.map((item, index) => (
        <div
          key={index}
          className="border border-gray-700 rounded-xl p-4 bg-gray-900"
        >

          <p className="break-all text-white font-semibold">
            {item.url}
          </p>

          <p
            className={`mt-2 font-bold ${
              item.suspicious
                ? "text-red-400"
                : "text-green-400"
            }`}
          >
            {item.suspicious
              ? "⚠️ Suspicious URL"
              : "✅ Safe URL"}
          </p>

          {item.reasons.length > 0 && (
            <ul className="mt-3 list-disc list-inside text-gray-400">
              {item.reasons.map((reason: string, i: number) => (
                <li key={i}>{reason}</li>
              ))}
            </ul>
          )}

        </div>
      ))}

    </div>

  </div>
)}


    {/* OCR Text */}
    <div className="border border-gray-700 rounded-2xl p-6 bg-black">

      <h3 className="text-2xl font-bold text-cyan-400 mb-4">
        Extracted Text
      </h3>

      <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
        {extractedText}
      </p>

    </div>

  </div>
)}

        </div>

      </section>

    </div>
  )
}

export default App