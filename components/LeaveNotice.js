// Temporary site-wide notice for the end-of-year staff leave period.
// To remove: delete this file and the two <LeaveNotice /> lines in app/layout.js.
// To change the dates, edit the text below.

export default function LeaveNotice() {
  return (
    <div className="bg-[#e8f5f0] border-b border-[#0c7c59]/20 px-6 py-2.5">
      <p className="max-w-7xl mx-auto text-sm text-[#0a6b4d] font-sans text-center">
        <strong className="font-semibold">End-of-year break:</strong>
        {' '}AVERT staff will be on leave from 20 December 2026 to 15 January 2027. Responses to enquiries may be delayed during this time.
      </p>
    </div>
  )
}
