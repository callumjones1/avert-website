import Link from 'next/link'
import Image from 'next/image'
import symposiumsData from '@/data/symposiums.json'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return symposiumsData.map(s => ({ year: s.slug }))
}

export async function generateMetadata({ params }) {
  const { year } = await params
  const sym = symposiumsData.find(s => s.slug === year)
  if (!sym) return {}
  return { title: `${sym.title} — AVERT Research Network` }
}

export default async function SymposiumPage({ params }) {
  const { year } = await params
  const sym = symposiumsData.find(s => s.slug === year)
  if (!sym) notFound()

  return (
    <>
      {sym.international_note && (
        <div className="bg-[#e8f5f0] border-b border-[#0c7c59]/20 px-6 py-3">
          <p className="max-w-site mx-auto text-sm text-[#0a6b4d] font-sans">
            <strong className="font-semibold">International submissions welcome:</strong>
            {' '}{sym.international_note}
          </p>
        </div>
      )}
      <div className="bg-[#0c7c59] text-white py-14 px-6">
        <div className="max-w-site mx-auto">
          <Link href="/events/symposiums" className="text-white/60 hover:text-white text-sm mb-6 inline-block font-sans transition-colors">← Symposiums</Link>
          {sym.location_notice ? (
            <div className="mt-4 mb-4 font-sans">
              <span className="inline-block bg-[#f5c518] text-[#1a1a1a] text-xs font-bold uppercase tracking-widest px-3 py-1 mb-2">
                {sym.location_notice}
              </span>
              <p className="text-white text-lg md:text-xl font-bold">{sym.dates} – {sym.location}</p>
            </div>
          ) : (
            <p className="text-white/60 text-sm mt-4 mb-2 font-sans">{sym.dates} · {sym.location}</p>
          )}
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-2">{sym.title}</h1>
          {sym.theme && (
            <p className="text-white/80 text-lg italic mt-2">{sym.theme}</p>
          )}
          {sym.registrations_closed ? (
            <span className="inline-block bg-white/15 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 mt-5 font-sans">
              Registrations Closed
            </span>
          ) : sym.register_url ? (
            <span className="inline-block bg-white/15 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 mt-5 font-sans">
              Registrations Open
            </span>
          ) : sym.cfp && (
            <span className="inline-block bg-white/15 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 mt-5 font-sans">
              {sym.cfp_closed ? 'Call for Proposals Closed' : 'Call for Proposals Open'}
            </span>
          )}
        </div>
      </div>

      {sym.hero_image && (
        <div className="max-w-site mx-auto px-6 pt-10">
          <div className="relative w-full h-64 md:h-80 overflow-hidden">
            <Image src={sym.hero_image} alt={sym.title} fill className="object-cover" unoptimized />
          </div>
        </div>
      )}

      <div className="max-w-site mx-auto px-6 py-12 space-y-14">

        {sym.registration_notice && (
          <section className="max-w-3xl bg-[#e8f5f0] border-l-4 border-[#0c7c59] px-6 py-5 space-y-3">
            <h2 className="font-bold text-[#0a6b4d] text-lg">{sym.registration_notice.heading}</h2>
            {sym.registration_notice.paragraphs.map((para, i) => (
              <p key={i} className="text-[#2d2d2d] leading-relaxed">{para}</p>
            ))}
            {sym.registration_notice.email && (
              <p className="text-[#2d2d2d] leading-relaxed">
                For any enquiries, please contact <a href={`mailto:${sym.registration_notice.email}`} className="text-[#0c7c59] font-semibold hover:underline">{sym.registration_notice.email}</a>.
              </p>
            )}
          </section>
        )}

        {/* Calls to action — top of page */}
        {(sym.register_url || sym.program_url) && (
          <section className="flex flex-wrap gap-4">
            {sym.register_url && (
              <a
                href={sym.register_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                Register Now →
              </a>
            )}
            {sym.program_url && (
              <a
                href={sym.program_url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  sym.register_url
                    ? "inline-flex items-center gap-2 border border-[#0c7c59] text-[#0c7c59] hover:bg-[#e8f5f0] px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
                    : "inline-flex items-center gap-2 bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
                }
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                Download Program
              </a>
            )}
          </section>
        )}

        {/* Description */}
        {sym.description && (
          <section className="max-w-3xl space-y-4">
            {sym.description.split('\n\n').map((para, i) => (
              <p key={i} className="text-[#2d2d2d] leading-relaxed">{para}</p>
            ))}
          </section>
        )}

        {/* Program preview — inline PDF viewer with a fallback link for mobile browsers that can't embed PDFs */}
        {sym.program_url && sym.program_embed && (
          <section>
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">Program at a Glance</h2>
              <div className="flex-1 h-px bg-[#e2e2dc]" />
            </div>
            <div className="border border-[#e2e2dc] bg-[#f7f7f5] max-w-4xl">
              <iframe
                src={`${sym.program_url}#view=FitH`}
                title={`${sym.title} program`}
                className="w-full h-[75vh] min-h-[500px]"
              />
            </div>
            <p className="text-sm text-[#5a5a5a] font-sans mt-3">
              Can&apos;t see the program?{' '}
              <a href={sym.program_url} target="_blank" rel="noopener noreferrer" className="text-[#0c7c59] font-semibold hover:underline">
                Open the PDF in a new tab →
              </a>
            </p>
          </section>
        )}

        {/* Keynotes — surfaced high on the page */}
        {sym.keynotes?.length > 0 && (
          <section>
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">
                Keynote Speaker{sym.keynotes.length > 1 ? 's' : ''}
              </h2>
              <div className="flex-1 h-px bg-[#e2e2dc]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
              {sym.keynotes.map((k, i) => (
                <div key={i} className="border border-[#e2e2dc] bg-white p-6">
                  {k.image && (
                    <div className="relative w-20 h-20 overflow-hidden rounded-full bg-[#f3f3f3] mb-4">
                      <Image src={`/${k.image_dir}/${k.image}`} alt={k.name} fill className="object-cover object-top" />
                    </div>
                  )}
                  {k.day && (
                    <p className="text-xs text-white bg-[#0c7c59] inline-block px-2 py-0.5 font-semibold uppercase tracking-widest font-sans mb-2">{k.day} Keynote</p>
                  )}
                  <p className="font-bold text-[#1a1a1a] leading-snug mb-1">{k.name}</p>
                  <p className="text-xs text-[#0c7c59] font-semibold font-sans mb-3">{k.institution}</p>
                  <p className="text-sm text-[#5a5a5a] leading-relaxed">{k.bio}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Dates — surfaced high on the page (repeated below near the submission link) */}
        {sym.cfp?.key_dates?.length > 0 && (
          <section className="max-w-3xl">
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">Key Dates</h2>
              <div className="flex-1 h-px bg-[#e2e2dc]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sym.cfp.key_dates.map((d, i) => (
                <div key={i} className="border border-[#e2e2dc] bg-[#f7f7f5] px-4 py-3">
                  <p className="text-xs uppercase tracking-wide text-[#0c7c59] font-semibold font-sans mb-1">{d.label}</p>
                  <p className="text-sm text-[#2d2d2d] font-sans">{d.date}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Symposium topics */}
        {sym.topics?.length > 0 && (
          <section className="max-w-3xl">
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">Symposium Topics</h2>
              <div className="flex-1 h-px bg-[#e2e2dc]" />
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-[#2d2d2d] leading-relaxed">
              {sym.topics.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </section>
        )}

        {/* Call for Proposals */}
        {sym.cfp && (
          <section className="max-w-3xl space-y-10">
            <div>
              <div className="flex items-baseline gap-3 mb-6">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">Call for Proposals</h2>
                <div className="flex-1 h-px bg-[#e2e2dc]" />
              </div>
              {sym.cfp.outcomes_notice ? (
                <p className="text-[#2d2d2d] leading-relaxed mb-6 font-semibold">
                  {sym.cfp.outcomes_notice}
                  {sym.cfp.enquiries_email && (
                    <> Please contact <a href={`mailto:${sym.cfp.enquiries_email}`} className="text-[#0c7c59] hover:underline">{sym.cfp.enquiries_email}</a>.</>
                  )}
                </p>
              ) : sym.cfp_closed && (
                <p className="text-[#2d2d2d] leading-relaxed mb-6 font-semibold">
                  The Call for Proposals have now closed and we would like to thank everyone who submitted a proposal.
                </p>
              )}
              {sym.cfp.themes?.length > 0 && (
                <>
                  <p className="text-[#2d2d2d] leading-relaxed mb-3">
                    AVERT {sym.cfp_closed ? 'invited' : 'invites'} proposals that address the theme of <em className="italic">{sym.theme}</em>, including but not limited to:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#2d2d2d] leading-relaxed">
                    {sym.cfp.themes.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                </>
              )}
              {sym.cfp.encouraged?.length > 0 && (
                <div className="mt-6">
                  <p className="text-[#2d2d2d] leading-relaxed mb-3">We particularly {sym.cfp_closed ? 'encouraged' : 'encourage'} proposals from practitioners and researchers that:</p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#2d2d2d] leading-relaxed">
                    {sym.cfp.encouraged.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                </div>
              )}
            </div>

            {sym.cfp.categories?.length > 0 && (
              <div>
                <h3 className="font-bold text-[#1a1a1a] mb-4">Submission Categories</h3>
                <div className="space-y-5">
                  {sym.cfp.categories.map((c, i) => (
                    <div key={i} className="border-l-2 border-[#0c7c59]/30 pl-4">
                      <p className="font-semibold text-[#1a1a1a] text-sm mb-1 font-sans">{c.name}</p>
                      <p className="text-sm text-[#5a5a5a] leading-relaxed">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sym.cfp.requirements?.length > 0 && (
              <div>
                <h3 className="font-bold text-[#1a1a1a] mb-3">All Proposals Should Include</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[#2d2d2d] leading-relaxed text-sm">
                  {sym.cfp.requirements.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            )}

            {sym.cfp.key_dates?.length > 0 && (
              <div>
                <h3 className="font-bold text-[#1a1a1a] mb-4">Key Dates</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sym.cfp.key_dates.map((d, i) => (
                    <div key={i} className="border border-[#e2e2dc] bg-[#f7f7f5] px-4 py-3">
                      <p className="text-xs uppercase tracking-wide text-[#0c7c59] font-semibold font-sans mb-1">{d.label}</p>
                      <p className="text-sm text-[#2d2d2d] font-sans">{d.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              {sym.cfp.submission_url && !sym.cfp_closed && (
                <a
                  href={sym.cfp.submission_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Submit a Proposal →
                </a>
              )}
              {sym.cfp.enquiries_email && (
                <p className="text-sm text-[#5a5a5a] font-sans">
                  Enquiries: <a href={`mailto:${sym.cfp.enquiries_email}`} className="text-[#0c7c59] hover:underline font-semibold">{sym.cfp.enquiries_contact || sym.cfp.enquiries_email}</a>
                </p>
              )}
            </div>
          </section>
        )}

        {/* Recordings */}
        {sym.recordings?.length > 0 && (
          <section>
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">Session Recordings</h2>
              <div className="flex-1 h-px bg-[#e2e2dc]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {sym.recordings.map((rec, i) => (
                <a
                  key={i}
                  href={`https://www.youtube.com/watch?v=${rec.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative w-full overflow-hidden bg-[#111]" style={{ paddingBottom: '56.25%' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://img.youtube.com/vi/${rec.videoId}/hqdefault.jpg`}
                      alt={rec.title}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-75"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-[#ff0000] rounded-full flex items-center justify-center shadow-lg opacity-90 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-[#2d2d2d] group-hover:text-[#0c7c59] leading-snug line-clamp-2 transition-colors mt-2 font-sans">
                    {rec.title}
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Recordings placeholder — shown after a symposium until its videos are uploaded */}
        {!(sym.recordings?.length > 0) && sym.recordings_pending && (
          <section>
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0c7c59] font-sans">Session Recordings</h2>
              <div className="flex-1 h-px bg-[#e2e2dc]" />
            </div>
            <div className="max-w-3xl border border-[#e2e2dc] bg-[#f7f7f5] px-6 py-5">
              <p className="text-[#2d2d2d] leading-relaxed">
                Session recordings from the {sym.year} symposium are being prepared and will be available here soon.
              </p>
            </div>
          </section>
        )}

      </div>
    </>
  )
}
