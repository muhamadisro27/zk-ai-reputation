import { useState } from "react"
import { Brain, Shield, Zap, AlertCircle } from "lucide-react"

type ReputationScore = {
  overall: number
  tier: string
  riskScore: number
  trustLevel: string
  breakdown: {
    transactionHistory: number
    contractInteractions: number
    tokenHoldings: number
    defiActivity: number
    nftEngagement: number
  }
}

const ZKAIReputation = () => {
  const [activeTab, setActiveTab] = useState("overview")
  const [walletAddress, setWalletAddress] = useState("")
  const [loading, setLoading] = useState(false)
  const [reputationScore, setReputationScore] =
    useState<ReputationScore | null>(null)
  const [proofGenerated, setProofGenerated] = useState(false)

  const analyzeReputation = async () => {
    if (!walletAddress) return

    setLoading(true)

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const mockScore: ReputationScore = {
      overall: 847,
      breakdown: {
        transactionHistory: 92,
        contractInteractions: 88,
        tokenHoldings: 85,
        defiActivity: 91,
        nftEngagement: 79,
      },
      tier: "Platinum",
      trustLevel: "High",
      riskScore: 12,
    }

    setReputationScore(mockScore)
    setLoading(false)
  }

  const generateZKProof = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setProofGenerated(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-pink-400" />
            <Shield className="w-12 h-12 text-purple-400" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            ZK-AI Reputation Oracle
          </h1>
          <p className="text-xl text-purple-200">
            AI-powered reputation scoring with zero-knowledge privacy
          </p>
          <div className="flex items-center justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-pink-400" />
              <span>Claude AI Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-400" />
              <span>Noir ZK Proofs</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Lisk L2</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 bg-white/10 rounded-xl p-2 backdrop-blur-sm">
          {["overview", "analyze", "architecture"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? "bg-white text-purple-900"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Brain,
                  title: "AI-Powered Analysis",
                  description:
                    "Claude analyzes 50+ on-chain metrics to calculate reputation score",
                  color: "pink",
                },
                {
                  icon: Shield,
                  title: "Zero-Knowledge Proofs",
                  description:
                    "Prove your reputation tier without revealing transaction history",
                  color: "purple",
                },
                {
                  icon: Zap,
                  title: "Lisk L2 Speed",
                  description:
                    "Deploy and verify proofs for $0.01 with 2-second finality",
                  color: "indigo",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <feature.icon
                    className={`w-12 h-12 text-${feature.color}-400 mb-4`}
                  />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-purple-200">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Use Cases */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6">Use Cases</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: "🏦 DeFi Lending",
                    desc: "Get better rates by proving high reputation score privately",
                  },
                  {
                    title: "🎮 Gaming",
                    desc: "Access exclusive tournaments for platinum-tier players",
                  },
                  {
                    title: "🏛️ DAO Voting",
                    desc: "Weighted voting based on verified reputation without exposing identity",
                  },
                  {
                    title: "💼 Job Market",
                    desc: "Prove Web3 expertise level to employers anonymously",
                  },
                  {
                    title: "🎨 NFT Marketplaces",
                    desc: "Early access for verified high-reputation collectors",
                  },
                  {
                    title: "🤝 P2P Trading",
                    desc: "Build trust in OTC deals with ZK reputation badges",
                  },
                ].map((useCase, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded-lg p-4 border border-white/10"
                  >
                    <h4 className="font-semibold mb-1">{useCase.title}</h4>
                    <p className="text-sm text-purple-200">{useCase.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analyze Tab */}
        {activeTab === "analyze" && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6">
                Analyze Wallet Reputation
              </h2>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Wallet Address
                </label>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <button
                onClick={analyzeReputation}
                disabled={loading || !walletAddress}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5" />
                    Analyze Reputation
                  </>
                )}
              </button>
            </div>

            {reputationScore && (
              <>
                {/* Score Display */}
                <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-8 border border-pink-400/30">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 mb-4">
                      <span className="text-5xl font-bold">
                        {reputationScore.overall}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">
                      {reputationScore.tier} Tier
                    </h3>
                    <p className="text-purple-200">
                      Trust Level: {reputationScore.trustLevel} • Risk Score:{" "}
                      {reputationScore.riskScore}/100
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(reputationScore.breakdown).map(
                      ([key, value]) => (
                        <div key={key} className="bg-white/10 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium capitalize">
                              {key.replace(/([A-Z])/g, " $1")}
                            </span>
                            <span className="text-lg font-bold">{value}%</span>
                          </div>
                          <div className="w-full bg-white/20 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-pink-400 to-purple-400 h-2 rounded-full transition-all"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Generate Proof */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="flex items-start gap-4 mb-6">
                    <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold mb-2">
                        Generate ZK Proof
                      </h3>
                      <p className="text-purple-200">
                        Create a zero-knowledge proof that verifies your
                        reputation tier without revealing your exact score or
                        transaction history.
                      </p>
                    </div>
                  </div>

                  {!proofGenerated ? (
                    <button
                      onClick={generateZKProof}
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Generating Proof...
                        </>
                      ) : (
                        <>
                          <Shield className="w-5 h-5" />
                          Generate ZK Proof
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="bg-green-500/20 border border-green-400 rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                          <Shield className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">
                            Proof Generated!
                          </h4>
                          <p className="text-sm text-green-200">
                            Ready to submit to Lisk L2
                          </p>
                        </div>
                      </div>
                      <div className="bg-black/30 rounded p-3 font-mono text-xs overflow-x-auto">
                        0xproof_a1b2c3d4e5f6...
                      </div>
                      <button className="w-full mt-4 bg-green-500 py-2 rounded-lg font-semibold hover:bg-green-600 transition-all">
                        Submit to Lisk ($0.01 gas)
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Architecture Tab */}
        {activeTab === "architecture" && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6">
                Technical Architecture
              </h2>

              <div className="space-y-6">
                {[
                  {
                    step: "1",
                    title: "AI Analysis Layer",
                    tech: "Claude AI via Anthropic API",
                    description:
                      "Analyzes wallet transactions, token holdings, DeFi interactions, NFT activity",
                    code: `// AI analyzes on-chain data
const analysis = await fetch('/api/analyze', {
  body: JSON.stringify({ 
    address: wallet,
    metrics: ['transactions', 'defi', 'nfts']
  })
});`,
                  },
                  {
                    step: "2",
                    title: "Score Calculation",
                    tech: "Weighted algorithm",
                    description:
                      "Combines multiple factors into single reputation score (0-1000)",
                    code: `// Calculate weighted score
score = (
  txHistory * 0.25 +
  defiActivity * 0.30 +
  tokenHoldings * 0.20 +
  nftEngagement * 0.15 +
  contractInteractions * 0.10
)`,
                  },
                  {
                    step: "3",
                    title: "ZK Proof Generation",
                    tech: "Noir Language",
                    description:
                      "Generate proof that score >= threshold without revealing exact score",
                    code: `fn main(
  score: Field,
  threshold: pub Field
) {
  assert(score >= threshold);
  // Proves: "I'm Platinum tier"
  // Hides: exact score & transactions
}`,
                  },
                  {
                    step: "4",
                    title: "On-Chain Verification",
                    tech: "Lisk L2 + Foundry",
                    description:
                      "Smart contract verifies proof and grants access/benefits",
                    code: `// Solidity verifier
function verify(
  bytes proof,
  uint threshold
) returns (bool) {
  return verifier.verify(proof);
}`,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded-xl p-6 border border-white/10"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 flex items-center justify-center font-bold text-lg flex-shrink-0">
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-purple-300 mb-2">
                          {item.tech}
                        </p>
                        <p className="text-purple-200 mb-4">
                          {item.description}
                        </p>
                        <div className="bg-black/40 rounded p-3 font-mono text-xs overflow-x-auto">
                          <pre className="text-green-300">{item.code}</pre>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">Tech Stack</h3>
                <div className="space-y-3">
                  {[
                    { name: "Noir", desc: "ZK circuit language" },
                    { name: "Lisk L2", desc: "Low-cost verification" },
                    { name: "Foundry", desc: "Smart contract development" },
                    { name: "Claude AI", desc: "Reputation analysis" },
                    { name: "React", desc: "Frontend interface" },
                    { name: "Ethers.js", desc: "Web3 integration" },
                  ].map((tech, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2 border-b border-white/10"
                    >
                      <span className="font-semibold">{tech.name}</span>
                      <span className="text-sm text-purple-300">
                        {tech.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">Cost Comparison</h3>
                <div className="space-y-3">
                  {[
                    { action: "AI Analysis", cost: "$0.02", per: "per wallet" },
                    {
                      action: "Proof Generation",
                      cost: "Free",
                      per: "client-side",
                    },
                    {
                      action: "Deploy Contract",
                      cost: "$0.50",
                      per: "one-time",
                    },
                    {
                      action: "Verify Proof",
                      cost: "$0.01",
                      per: "transaction",
                    },
                    { action: "Read Status", cost: "$0.001", per: "query" },
                    {
                      action: "Total per User",
                      cost: "$0.03",
                      per: "complete flow",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2 border-b border-white/10"
                    >
                      <span className="text-sm">{item.action}</span>
                      <div className="text-right">
                        <span className="font-bold text-green-400">
                          {item.cost}
                        </span>
                        <span className="text-xs text-purple-300 ml-2">
                          {item.per}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ZKAIReputation
