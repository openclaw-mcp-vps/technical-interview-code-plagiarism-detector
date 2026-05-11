export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Technical Recruiters &amp; Engineering Managers
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Detect If Candidates Copied Code During Interviews
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload any coding submission and instantly compare it against GitHub, Stack Overflow, and LeetCode using fuzzy matching and AST analysis. Get a plagiarism confidence score with direct source links.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Detecting Plagiarism
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ["GitHub", "Public repos scanned"],
            ["Stack Overflow", "Answers analyzed"],
            ["LeetCode", "Solutions matched"]
          ].map(([platform, label]) => (
            <div key={platform} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold text-sm">{platform}</div>
              <div className="text-[#8b949e] text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$16</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited candidate submissions",
              "GitHub + Stack Overflow + LeetCode scanning",
              "AST-based similarity analysis",
              "Confidence score with source links",
              "CSV export of results",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Get Started — $16/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the plagiarism detection work?",
              "We use a combination of fuzzy string matching and Abstract Syntax Tree (AST) analysis to compare submitted code against millions of public sources on GitHub, Stack Overflow, and LeetCode. This catches both direct copies and lightly modified code."
            ],
            [
              "What programming languages are supported?",
              "We support Python, JavaScript, TypeScript, Java, C++, Go, and Ruby. More languages are added regularly based on user demand."
            ],
            [
              "Is candidate data kept private?",
              "Yes. Submitted code is analyzed in memory and never stored or indexed. We do not retain any candidate submissions after the analysis is complete."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold text-sm mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} CodeGuard. All rights reserved.
      </footer>
    </main>
  );
}
