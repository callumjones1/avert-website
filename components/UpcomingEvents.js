import Image from 'next/image'
import Link from 'next/link'

// Static homepage list of upcoming events (replaces the old auto-rotating carousel).
// Shows the next `limit` events in full; if there are more, a prominent button
// links through to the events page.

function EventCard({ event }) {
  const speakers = event.speakers
    ? event.speakers.map((s) => ({ name: s.name, title: s.title, src: `/${s.image_dir}/${s.image}` }))
    : (event.speaker || event.speaker_image)
      ? [{ name: event.speaker, title: event.speaker_title, src: event.speaker_image && `/images/${event.speaker_image}` }]
      : []

  return (
    <div className="border border-[#e2e2dc] bg-white overflow-hidden">
      {event.date_aedt && (
        <div className="bg-[#0c7c59] text-white px-5 py-4">
          <p className="text-base font-bold font-sans leading-snug">{event.date_aedt}</p>
          {event.date_other && (
            <p className="text-sm opacity-70 mt-1 font-sans">{event.date_other}</p>
          )}
        </div>
      )}
      <div className="p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {event.platform && (
            <span className="text-xs bg-[#e8f5f0] text-[#0c7c59] px-2 py-0.5 font-semibold font-sans">{event.platform}</span>
          )}
          {event.format && (
            <span className="text-xs bg-[#ebebeb] text-[#5a5a5a] px-2 py-0.5 font-sans">{event.format}</span>
          )}
        </div>
        <h3 className="text-lg font-bold text-[#1a1a1a] mb-2 leading-snug">{event.title}</h3>
        {event.description && (
          <p className="text-sm text-[#5a5a5a] leading-relaxed mb-4 line-clamp-3">{event.description}</p>
        )}
        {speakers.length > 0 && (
          <div className="flex flex-col gap-3">
            {speakers.map((s, si) => (
              <div key={si} className="flex items-center gap-3">
                {s.src && (
                  <div className="relative flex-shrink-0 w-16 h-16 overflow-hidden rounded-full bg-[#f3f3f3]">
                    <Image src={s.src} alt={s.name || 'Speaker'} fill className="object-cover object-top" />
                  </div>
                )}
                <div className="min-w-0">
                  {s.name && <p className="text-sm font-semibold text-[#0c7c59] font-sans">{s.name}</p>}
                  {s.title && <p className="text-sm text-[#717171] font-sans mt-0.5 leading-snug">{s.title}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
        {event.register_url ? (
          <a
            href={event.register_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-5 bg-[#0c7c59] hover:bg-[#0a6b4d] text-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
          >
            Register →
          </a>
        ) : event.detail_url && (
          <Link
            href={event.detail_url}
            className="inline-block mt-5 bg-[#0c7c59] hover:bg-[#0a6b4d] text-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
          >
            {event.detail_label || 'Learn More →'}
          </Link>
        )}
      </div>
    </div>
  )
}

export default function UpcomingEvents({ events, limit = 2 }) {
  const shown = events.slice(0, limit)
  const remaining = events.length - shown.length

  return (
    <div className="flex flex-col gap-5">
      {shown.length > 0 ? (
        shown.map((event, i) => <EventCard key={i} event={event} />)
      ) : (
        <div className="border border-[#e2e2dc] bg-[#f7f7f5] p-6">
          <p className="text-base text-[#2d2d2d] leading-relaxed">
            No upcoming events are scheduled just now — new webinars will be announced here.
          </p>
          <Link href="/events-webinars" className="inline-block mt-3 text-base font-semibold text-[#0c7c59] hover:underline font-sans">
            Watch past webinar recordings →
          </Link>
        </div>
      )}
      <Link
        href="/events"
        className="block text-center border-2 border-[#0c7c59] text-[#0c7c59] hover:bg-[#0c7c59] hover:text-white px-5 py-3 text-base font-semibold transition-colors font-sans"
      >
        {remaining > 0
          ? `${remaining} more upcoming event${remaining === 1 ? '' : 's'} →`
          : 'All events →'}
      </Link>
    </div>
  )
}
