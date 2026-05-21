export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For Creators, Photographers &amp; Digital Artists
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Track Where Your Content<br />Is Being Used
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          CopyGuard monitors the web for unauthorized use of your images, videos, and text — then helps you send DMCA takedowns automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Protecting Your Content
        </a>
        <p className="text-[#8b949e] text-sm mt-3">$15/mo · Cancel anytime</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '🔍', title: 'Reverse Image Search', desc: 'Scans the web for copies of your uploaded images and screenshots.' },
          { icon: '📄', title: 'Text Similarity Detection', desc: 'Finds plagiarized articles, captions, and descriptions across the web.' },
          { icon: '⚡', title: 'Automated DMCA', desc: 'One-click DMCA takedown notices pre-filled with violation details.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Monitor up to 500 content assets',
              'Daily web scans',
              'Unlimited DMCA notices',
              'Violation dashboard & history',
              'Email alerts on new matches',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does CopyGuard find unauthorized uses?',
              a: 'We use reverse image search APIs and text similarity algorithms to scan billions of indexed web pages daily, matching your uploaded content against what\'s live on the internet.',
            },
            {
              q: 'What is a DMCA takedown notice?',
              a: 'A DMCA (Digital Millennium Copyright Act) notice is a legal request to remove infringing content. CopyGuard pre-fills all required fields so you can send one in seconds.',
            },
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Yes. You can cancel at any time from your billing portal. You keep access until the end of your current billing period with no hidden fees.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} CopyGuard. All rights reserved.
      </footer>
    </main>
  )
}
