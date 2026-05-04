export default function Home() {
  const faqs = [
    {
      q: 'How does it detect prompt regressions?',
      a: 'It runs your test cases on a schedule, scores each response against configurable quality metrics, and alerts you when scores drop below your defined thresholds.'
    },
    {
      q: 'Which AI providers are supported?',
      a: 'Any provider with an OpenAI-compatible API — including OpenAI, Anthropic, Mistral, and self-hosted models — works out of the box.'
    },
    {
      q: 'What happens when a regression is detected?',
      a: 'You receive an instant alert via email or webhook with a diff of the failing test cases, historical trend charts, and the exact metric that dropped.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          AI Prompt Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Detect When Your AI Prompts<br />
          <span className="text-[#58a6ff]">Start Performing Worse</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Continuously monitor AI prompt outputs for quality degradation. Get alerted the moment performance drops — before your users notice.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Monitoring — $29/mo
        </a>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[['Scheduled Tests', 'Run test cases automatically on any cadence'],['Quality Metrics', 'Score responses with configurable rubrics'],['Instant Alerts', 'Email & webhook when thresholds are breached']].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold mb-1 text-sm">{title}</div>
              <div className="text-[#8b949e] text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$29</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {['Unlimited prompts monitored','Up to 10,000 test runs/mo','Custom quality metrics','Email & webhook alerts','Historical trend charts','OpenAI-compatible API support'].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-[#8b949e] text-xs">
        © {new Date().getFullYear()} Prompt Performance Regression Detector. All rights reserved.
      </footer>
    </main>
  )
}
