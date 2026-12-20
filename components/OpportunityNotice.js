import Link from 'next/link'

// Temporary homepage hero flag for the Christchurch Call Foundation call for
// research proposals (requested by Michele, 19 Dec 2026).
// To remove after the deadline (29 Jan 2027): delete this file and the
// <OpportunityNotice /> line in app/page.js.

export default function OpportunityNotice() {
  return (
    <div className="border border-white/40 bg-white/10 px-5 py-4 mb-4 max-w-4xl">
      <p className="type-body text-white leading-relaxed font-sans">
        <strong className="font-semibold">Call for research proposals:</strong>
        {' '}The Christchurch Call Foundation is offering US$70,000 for a research partnership on misogyny, online exploitation, and violent extremism.
        {' '}<strong className="font-semibold">Applications close 29 January 2027.</strong>
      </p>
      <Link
        href="/opportunities#christchurch-call-research"
        className="type-small inline-block mt-3 bg-white text-[#0c7c59] hover:bg-white/90 px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
      >
        Details &amp; how to apply →
      </Link>
    </div>
  )
}
