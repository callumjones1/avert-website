// Temporary notice for the end-of-year staff leave period, shown in the homepage
// hero directly above the main heading.
// To remove: delete this file and the <LeaveNotice /> line in app/page.js.
// To change the dates, edit the text below.

export default function LeaveNotice() {
  return (
    <div className="border border-white/40 bg-white/10 px-5 py-4 mb-8 max-w-4xl">
      <p className="type-body text-white leading-relaxed font-sans">
        <strong className="font-semibold">End-of-year break:</strong>
        {' '}AVERT staff will be on leave from 20 December 2026 until 21 January 2027. Responses to enquiries may be delayed during this time.
      </p>
    </div>
  )
}
