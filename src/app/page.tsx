export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-16">
          <h1 className="text-2xl font-bold text-white">Street Ready</h1>
          <div className="space-x-4">
            <button className="text-slate-300 hover:text-white transition">Login</button>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition">
              Get Started
            </button>
          </div>
        </nav>

        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-6">
            Master Finance Modeling.
            <span className="text-emerald-400"> Land Your Dream Job.</span>
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Interactive Excel and finance modeling training that gives you a competitive edge
            in recruiting through hands-on practice, real-world case studies, and automated feedback.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition">
              Start Learning Free
            </button>
            <button className="border border-slate-500 text-white px-8 py-3 rounded-lg text-lg hover:bg-slate-700 transition">
              View Courses
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Hands-On Practice</h3>
            <p className="text-slate-400">
              Build real financial models from scratch with guided exercises and instant feedback.
            </p>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Real Case Studies</h3>
            <p className="text-slate-400">
              Practice with actual deal scenarios used in investment banking and private equity interviews.
            </p>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Automated Feedback</h3>
            <p className="text-slate-400">
              Get instant feedback on your models with detailed explanations and improvement suggestions.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
