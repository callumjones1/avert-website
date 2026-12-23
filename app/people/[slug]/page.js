import Link from 'next/link'
import Image from 'next/image'
import people from '@/data/people.json'
import { plainBio } from '@/lib/plain-bio'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const person = people.find((p) => p.slug === slug)
  if (!person) return {}
  return {
    title: person.name,
    description: plainBio(person.bio).substring(0, 160),
  }
}

function buildBio(text) {
  if (!text) return []
  return text.split('\n').map((l) => l.trim()).filter((l) => l.length > 20)
}

const ROLE_COLOURS = {
  'Convenor': 'bg-[#0c7c59] text-white',
  'Coordinator': 'bg-[#0c7c59]/80 text-white',
  'Technical Coordinator': 'bg-[#0c7c59]/80 text-white',
  'HDR Coordinator': 'bg-[#0c7c59]/80 text-white',
  'Executive Committee': 'bg-[#e8f5f0] text-[#0c7c59] border border-[#0c7c59]/30',
  'Research Member': 'bg-[#f3f3f3] text-[#5a5a5a]',
  'Affiliate Member': 'bg-[#f3f3f3] text-[#717171]',
}

// Render [text](url) and bare URLs in bio text as links, and *text* as italics (e.g. journal names).
function linkify(text) {
  return text.split(/(\[[^\]\n]+\]\(https?:[^)\s]+\)|https?:\/\/[^\s<>]+[^\s<>.,;:!?)]|\*[^*\n]+\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:[^)\s]+)\)$/)
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    return /^https?:\/\//.test(part)
      ? <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all">{part}</a>
      : /^\*[^*]+\*$/.test(part)
        ? <em key={i}>{part.slice(1, -1)}</em>
        : part
  })
}

// Grant titles were scraped with wrapping curly quotes; funder fields sometimes
// hold several grants joined with " | " — show each segment on its own line.
function stripQuotes(s) {
  return s.replace(/^[\s“"‘']+|[\s”"’']+$/g, '')
}

function GrantsList({ items }) {
  return (
    <ul className="space-y-5">
      {items.map((item, i) => (
        <li key={i} className="border-l-2 border-[#0c7c59]/30 pl-4">
          <p className="font-medium text-[#1a1a1a] leading-snug">
            {item.url
              ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#0c7c59] hover:underline">{stripQuotes(item.title)}</a>
              : stripQuotes(item.title)}
          </p>
          {item.funder && (
            <div className="type-small mt-1 text-[#5a5a5a] leading-relaxed space-y-0.5">
              {item.funder.split(/\s*\|\s*/).filter(Boolean).map((seg, j) => <p key={j}>{seg}</p>)}
            </div>
          )}
          {item.authors && (
            <p className="type-small mt-1 text-[#717171] leading-snug">{item.authors}</p>
          )}
        </li>
      ))}
    </ul>
  )
}

function Publications({ sections }) {
  if (!sections || sections.length === 0) return null

  return (
    <div className="mt-10 pt-10 border-t border-[#e2e2dc]">
      <h2 className="type-h2 text-[#1a1a1a] mb-8 font-sans">Key Publications</h2>
      {sections.map((section) => (
        <div key={section.type} className="mb-8">
          <h3 className="type-h3 text-[#717171] mb-3 font-sans">
            {section.type}
          </h3>
          {/grant/i.test(section.type) ? <GrantsList items={section.items} /> : (
          <table className="type-body w-full border-collapse">
            <tbody>
              {section.items.map((item, i) => (
                <tr key={i} className="border-b border-[#f0f0ec] last:border-b-0">
                  <td className="py-3 pr-4 align-top text-[#1a1a1a] leading-snug w-2/3">
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0c7c59] hover:underline">{item.title}</a>
                    ) : (
                      <span className="font-medium">{item.title}</span>
                    )}
                    {item.in && (
                      <span className="type-small block text-[#717171] mt-0.5">
                        {item.editors ? 'in ' : ''}<em>{item.in}</em>
                        {item.editors ? `, ${item.editors}` : ''}
                      </span>
                    )}
                    {item.funder && (
                      <span className="type-small block text-[#717171] mt-0.5">{item.funder}</span>
                    )}
                  </td>
                  <td className="type-small py-3 align-top text-[#5a5a5a] leading-snug w-1/3">
                    {item.authors || ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
        </div>
      ))}
    </div>
  )
}

export default async function PersonPage({ params }) {
  const { slug } = await params
  const person = people.find((p) => p.slug === slug)
  if (!person) notFound()

  const initials = person.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
  const bioParagraphs = buildBio(person.bio)
  const publications = person.publications || []

  return (
    <>
      {/* Header */}
      <div className="bg-[#0c7c59] text-white py-12 px-6">
        <div className="max-w-site mx-auto">
          <Link href="/people" className="type-small text-white/60 hover:text-white mb-6 inline-block transition-colors font-sans">
            ← All Researchers
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 mt-4">
            {/* Headshot or initials */}
            {person.headshot ? (
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden bg-white/20 flex-shrink-0 border-4 border-white/40">
                <Image
                  src={`/headshots-thumb/${person.headshot}`}
                  alt={person.name}
                  width={192}
                  height={192}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white/20 text-white flex items-center justify-center text-5xl font-bold flex-shrink-0 border-2 border-white/40">
                {initials}
              </div>
            )}
            <div>
              {person.role && (
                <span className={`type-small font-semibold px-2 py-0.5 mb-3 inline-block font-sans ${ROLE_COLOURS[person.role] || ROLE_COLOURS['Research Member']}`}>
                  {person.role}
                </span>
              )}
              <h1 className="type-h1">{person.name}</h1>
              {person.title && person.title !== person.name && (
                <p className="type-lead text-white/85 mt-2">{person.title}</p>
              )}
              {person.institution && (
                <p className="type-body text-white/75 mt-1 font-sans">{person.institution}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-site mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            {person.email && (
              <div>
                <h4 className="type-h4 text-[#717171] mb-2 font-sans">Contact</h4>
                <a
                  href={`mailto:${person.email}`}
                  className="type-body text-[#0c7c59] hover:underline break-all"
                >
                  {person.email}
                </a>
              </div>
            )}
            {person.website && (
              <div>
                <h4 className="type-h4 text-[#717171] mb-2 font-sans">Website</h4>
                <a
                  href={person.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body text-[#0c7c59] hover:underline break-all"
                >
                  {person.website.replace(/^https?:\/\/|\/$/g, '')}
                </a>
              </div>
            )}
            {person.institution && (
              <div>
                <h4 className="type-h4 text-[#717171] mb-2 font-sans">Institution</h4>
                <p className="type-body text-[#2d2d2d]">{person.institution}</p>
              </div>
            )}
            {person.research_areas && (
              <div>
                <h4 className="type-h4 text-[#717171] mb-3 font-sans">Research Areas</h4>
                <div className="flex flex-wrap gap-1.5">
                  {person.research_areas.split(/[;,]/).map((k) => k.trim()).filter(Boolean).map((k) => (
                    <span
                      key={k}
                      className="type-small bg-[#f7f7f5] text-[#5a5a5a] px-2 py-1 border border-[#e2e2dc] leading-snug"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bio + Publications */}
          <div className="md:col-span-2">
            {bioParagraphs.length > 0 ? (
              <div className="type-body prose-article text-[#2d2d2d]">
                {bioParagraphs.map((para, i) => (
                  <p key={i} className="mb-4 leading-relaxed">{linkify(para)}</p>
                ))}
              </div>
            ) : (
              <p className="text-[#999999] italic">No biography available.</p>
            )}
            <Publications sections={publications} />
          </div>
        </div>
      </div>
    </>
  )
}
