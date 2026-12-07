import Link from 'next/link'
import Image from 'next/image'
import newsData from '@/data/news.json'
import commentaryData from '@/data/commentary.json'
import webinarsData from '@/data/webinars.json'
import eventsData from '@/data/events.json'
import newslettersData from '@/data/newsletters.json'
import WebinarCarousel from '@/components/WebinarCarousel'
import UpcomingEvents from '@/components/UpcomingEvents'
import LeaveNotice from '@/components/LeaveNotice' // temporary — remove after leave period

export const metadata = {
  title: 'AVERT Research Network',
  description: "AVERT brings together Australia's leading research experts in terrorism, radicalisation and violent extremism to produce evidence-based research that matters — for policy, practice and the public good.",
}

function getLatestWebinars(n) {
  const years = Object.keys(webinarsData).sort((a, b) => Number(b) - Number(a))
  const flat = []
  for (const year of years) {
    for (const w of webinarsData[year]) {
      flat.push({ ...w, year })
      if (flat.length >= n) return flat
    }
  }
  return flat
}

function cleanTitle(title) {
  return title.replace(/<[^>]*>/g, '').trim()
}

function stripHtml(html) {
  if (!html) return ''
  return html
    .replace(/<\/?(p|h[1-6]|li|br|div)[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&#\d+;/g, '')
}

function getPreview(bodyHtml, title) {
  if (!bodyHtml) return ''
  const plain = stripHtml(bodyHtml)
  const lines = plain.split('\n').map(l => l.trim()).filter(Boolean)
  const junk = new RegExp(
    [
      '^Written By$',
      '^Apple User$',
      '^AVERT Research Network$',
      '^Lydia Khalil$',
      '^\\d{1,2}\\s+\\w{3,}$',
      'on Unsplash',
      '^Photo:',
      '^Originally published',
      '^Orginally published',
    ].join('|'),
    'i'
  )
  const titleNorm = title?.toLowerCase().trim() ?? ''
  const candidates = lines.filter(l =>
    !junk.test(l) &&
    l.toLowerCase().trim() !== titleNorm &&
    l.length > 40
  )
  const first = candidates[0] ?? ''
  return first.length > 180 ? first.substring(0, 180) + '…' : first
}

export default function HomePage() {
  const latestNewsletter = newslettersData[0]

  const newsItems = newsData
    .filter(item => !item.slug.includes('submission'))
    .slice(0, 3)

  const latestCommentary = commentaryData
    .filter(item => !item.slug.startsWith('category') && !item.slug.startsWith('tag'))
    .slice(0, 6)

  const latestWebinars = getLatestWebinars(12)

  const upcomingEvents = eventsData.filter(e => e.type === 'upcoming')

  return (
    <>
      {/* Hero */}
      <section className="bg-[#0c7c59] text-white">
        <div className="max-w-[1440px] mx-auto px-6 py-14 md:py-20 flex items-center gap-12 xl:gap-16">
          <div className="flex-1 min-w-0">
            <LeaveNotice />
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight mb-5 font-sans">
              Addressing Violent Extremism and Radicalisation to Terrorism
            </h1>
            <div className="inline-block border border-white/40 text-white/90 text-sm font-semibold uppercase tracking-widest px-3 py-1.5 mb-6 font-sans">
              Research for the Public Good
            </div>
            <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-10 max-w-4xl">
              AVERT brings together Australia's leading research experts in terrorism, radicalisation and violent extremism, in collaboration with international researchers, to produce evidence-based research that matters — for policy, practice and the public good.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                href="/about-avert"
                className="bg-white text-[#0c7c59] hover:bg-white/90 px-7 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                About
              </Link>
              <Link
                href="/publications"
                className="bg-white text-[#0c7c59] hover:bg-white/90 px-7 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                Our Research
              </Link>
              <Link
                href="/people"
                className="bg-white text-[#0c7c59] hover:bg-white/90 px-7 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                Meet the Researchers
              </Link>
              <a
                href="#newsletter"
                className="bg-white text-[#0c7c59] hover:bg-white/90 px-7 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                Stay Informed
              </a>
            </div>
          </div>
          <div className="hidden lg:flex flex-shrink-0 w-[280px] xl:w-[380px] justify-end items-center">
            <Image
              src="/AVERT_Mark_Inverse.png"
              alt="AVERT mark"
              width={420}
              height={420}
              className="w-full opacity-90"
            />
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[#1a1a1a]">News & Events</h2>
          <div className="w-12 h-0.5 bg-[#0c7c59] mt-2" />
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* News 2×2 grid */}
          <div className="lg:w-[63%] min-w-0">
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-lg font-bold uppercase tracking-wide text-[#0c7c59] font-sans">Latest News</h3>
              <Link href="/news" className="text-base text-[#0c7c59] hover:underline font-sans font-semibold">
                All news →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {latestNewsletter && (
                <Link
                  href={`/newsletters/${latestNewsletter.slug}`}
                  className="group border border-[#e2e2dc] hover:border-[#0c7c59] bg-white p-6 transition-colors"
                >
                  <p className="text-xs text-[#0c7c59] font-semibold uppercase tracking-wide mb-3 font-sans">
                    Newsletter · {latestNewsletter.date}
                  </p>
                  <h3 className="text-lg font-bold text-[#1a1a1a] group-hover:text-[#0c7c59] leading-snug transition-colors">
                    {latestNewsletter.title}
                  </h3>
                  {latestNewsletter.summary && (
                    <p className="text-sm text-[#717171] mt-3 line-clamp-3 leading-relaxed">
                      {latestNewsletter.summary}
                    </p>
                  )}
                </Link>
              )}
              {newsItems.map((item) => (
                <Link
                  key={item.slug}
                  href={`/news/${item.slug}`}
                  className="group border border-[#e2e2dc] hover:border-[#0c7c59] bg-white p-6 transition-colors"
                >
                  {item.date && (
                    <p className="text-xs text-[#999999] uppercase tracking-wide mb-3 font-sans">{item.date}</p>
                  )}
                  <h3 className="text-lg font-bold text-[#1a1a1a] group-hover:text-[#0c7c59] leading-snug transition-colors">
                    {cleanTitle(item.title)}
                  </h3>
                  {item.body_html && (
                    <p className="text-sm text-[#717171] mt-3 line-clamp-3 leading-relaxed">
                      {getPreview(item.body_html, item.title)}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Upcoming events panel — static, next two events + link to the rest */}
          <div className="lg:w-[33%] flex-shrink-0">
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-lg font-bold uppercase tracking-wide text-[#0c7c59] font-sans">Upcoming Events</h3>
            </div>
            <UpcomingEvents events={upcomingEvents} />
          </div>
        </div>
      </section>

      {/* Commentary */}
      <section className="bg-[#f7f7f5] border-t border-[#e2e2dc]">
        <div className="max-w-[1440px] mx-auto px-6 py-16">
          <div className="flex items-baseline justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a]">Commentary</h2>
              <div className="w-12 h-0.5 bg-[#0c7c59] mt-2" />
            </div>
            <Link href="/commentary" className="text-base text-[#0c7c59] hover:underline font-semibold font-sans">
              All articles →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestCommentary.map((article) => (
              <Link
                key={article.slug}
                href={`/commentary/${article.slug}`}
                className="group border border-[#e2e2dc] hover:border-[#0c7c59] bg-white p-5 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  {article.author && (
                    <span className="text-xs font-semibold text-[#0c7c59] uppercase tracking-wide font-sans">{article.author}</span>
                  )}
                  {article.date && (
                    <span className="text-xs text-[#999999] font-sans">{article.date}</span>
                  )}
                </div>
                <h3 className="text-base font-bold text-[#1a1a1a] group-hover:text-[#0c7c59] leading-snug transition-colors">
                  {article.title}
                </h3>
                {article.body_html && (
                  <p className="text-sm text-[#717171] mt-2 line-clamp-3 leading-relaxed">
                    {getPreview(article.body_html, article.title)}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Webinars */}
      <section className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a]">Recent Webinars</h2>
            <div className="w-12 h-0.5 bg-[#0c7c59] mt-2" />
          </div>
          <Link href="/events-webinars" className="text-base text-[#0c7c59] hover:underline font-semibold font-sans">
            Full archive →
          </Link>
        </div>
        <WebinarCarousel webinars={latestWebinars} />
      </section>
    </>
  )
}
