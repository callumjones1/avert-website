import Link from 'next/link'
import { getPreview } from '@/lib/preview'
import commentary from '@/data/commentary.json'

export const metadata = {
  title: 'Commentary',
  description: 'Expert analysis and commentary from AVERT researchers on violent extremism and radicalisation.',
}

export default function CommentaryPage() {
  return (
    <>
      <div className="bg-[#0c7c59] text-white py-14 px-6">
        <div className="max-w-site mx-auto">
          <h1 className="type-h1 mb-3">Commentary</h1>
          <div className="w-12 h-0.5 bg-white/40 mb-4" />
          <p className="type-lead text-white/80 max-w-2xl">
            Expert analysis and public commentary from AVERT researchers on terrorism, radicalisation, and violent extremism — translating research for broader audiences.
          </p>
        </div>
      </div>

      <div className="max-w-site mx-auto px-6 py-12">
        {/* Article grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commentary.map((article) => (
            <Link
              key={article.slug}
              href={`/commentary/${article.slug}`}
              className="group border border-[#e2e2dc] hover:border-[#0c7c59] bg-white transition-colors overflow-hidden flex flex-col"
            >
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  {article.author && (
                    <span className="type-label text-[#0c7c59] font-sans">
                      {article.author}
                    </span>
                  )}
                  {article.date && (
                    <span className="type-caption text-[#999999] font-sans">{article.date}</span>
                  )}
                </div>
                <h3 className="type-h3 text-[#1a1a1a] group-hover:text-[#0c7c59] transition-colors line-clamp-2 min-h-[2lh]">
                  {article.title}
                </h3>
                {article.body_html && (
                  <p className="type-small text-[#717171] mt-2 line-clamp-3 min-h-[3lh] leading-relaxed">
                    {getPreview(article.body_html, article.title)}
                  </p>
                )}
                {article.original_publication && (
                  <p className="type-caption text-[#999999] mt-3 font-sans">
                    via {article.original_publication}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
