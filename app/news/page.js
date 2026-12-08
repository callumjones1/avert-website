import Link from 'next/link'
import { getPreview } from '@/lib/preview'
import newsData from '@/data/news.json'

export const metadata = {
  title: 'News — AVERT Research Network',
  description: 'Latest news and updates from the AVERT Research Network.',
}

export default function NewsPage() {
  return (
    <>
      <div className="bg-[#0c7c59] text-white py-14 px-6">
        <div className="max-w-site mx-auto">
          <h1 className="type-h1 mb-3">News</h1>
          <div className="w-12 h-0.5 bg-white/40 mb-4" />
          <p className="type-lead text-white/80 max-w-2xl">
            Research updates, network news, funding opportunities, and stories from the AVERT Research Network.
          </p>
        </div>
      </div>

      <div className="max-w-site mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((item) => (
            <Link
              key={item.slug}
              href={`/news/${item.slug}`}
              className="group border border-[#e2e2dc] hover:border-[#0c7c59] bg-white transition-colors overflow-hidden flex flex-col"
            >
              <div className="p-6 flex flex-col flex-1">
                {item.date && (
                  <p className="type-label text-[#999999] mb-3 font-sans">{item.date}</p>
                )}
                <h3 className="type-h3 text-[#1a1a1a] group-hover:text-[#0c7c59] transition-colors line-clamp-2 min-h-[2lh]">
                  {item.title}
                </h3>
                {item.body_html && (
                  <p className="type-small text-[#717171] mt-2 line-clamp-3 min-h-[3lh] leading-relaxed">
                    {getPreview(item.body_html, item.title)}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {newsData.length === 0 && (
          <p className="text-[#999999] italic">No items yet.</p>
        )}
      </div>
    </>
  )
}
