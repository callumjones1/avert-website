'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

const navItems = [
  {
    label: 'About',
    href: '/about-avert',
    children: [
      { label: 'About AVERT', href: '/about-avert' },
      { label: 'Structure & Governance', href: '/about-avert/governance' },
      { label: 'FAQs', href: '/about-avert/faqs' },
    ],
  },
  { label: 'People', href: '/people' },
  {
    label: 'Research',
    href: '/publications',
    children: [
      { label: 'Publications', href: '/publications' },
      { label: 'Resources', href: '/resources' },
    ],
  },
  { label: 'Commentary', href: '/commentary' },
  {
    label: 'News',
    href: '/news',
    children: [
      { label: 'News', href: '/news' },
      { label: 'Newsletters', href: '/newsletters' },
    ],
  },
  {
    label: 'Events',
    href: '/events',
    children: [
      { label: 'Upcoming Events', href: '/events' },
      { label: 'Webinars', href: '/events-webinars' },
      { label: 'Symposiums', href: '/events/symposiums' },
      { label: 'Special Events', href: '/events/special-events' },
    ],
  },
  { label: 'Opportunities', href: '/opportunities' },
  {
    label: 'Join',
    href: '/join',
    children: [
      { label: 'Research Membership', href: '/opportunities/research' },
      { label: 'Affiliate Membership', href: '/opportunities/affiliate' },
    ],
  },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ, setSearchQ] = useState('')
  const [mobileSection, setMobileSection] = useState(null)
  const searchInputRef = useRef(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus()
  }, [searchOpen])

  // Close the drawer on navigation.
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // While the drawer is open: lock page scroll behind it, close on Escape,
  // and open the section containing the current page.
  useEffect(() => {
    if (!mobileOpen) return
    const current = navItems.find((it) => it.children?.some((c) => c.href === pathname))
    setMobileSection(current?.label ?? null)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen, pathname])

  function handleSearchSubmit(e) {
    e.preventDefault()
    const q = searchQ.trim()
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`)
      setSearchOpen(false)
      setSearchQ('')
    }
  }

  return (
    <nav className="bg-[#0c7c59] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-site mx-auto px-6 flex items-center justify-between h-16">
        {/* Left: logo */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <Image
            src="/avert-logo-inverse.png"
            alt="AVERT Research Network"
            width={140}
            height={40}
            className="h-9 w-auto"
            priority
          />
        </Link>

        {/* Right: nav + search */}
        <div className="flex items-center gap-2">
          {/* Desktop nav — right-aligned */}
          <div className="hidden xl:flex items-center">
            {navItems.map((item, idx) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="nav-link px-3.5 py-2 text-base text-white/90 hover:text-white transition-colors inline-block font-sans"
              >
                {item.label}
                {item.children && (
                  <span className="ml-1 text-xs text-white/60">▾</span>
                )}
              </Link>
              {item.children && openDropdown === item.label && (
                <div className={`absolute top-full ${idx >= navItems.length - 2 ? 'right-0' : 'left-0'} bg-white min-w-56 py-1 shadow-xl border border-[#eeeeee]`}>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2.5 text-base text-[#3d3d3d] hover:text-[#0c7c59] hover:bg-[#f9f9f9] transition-colors font-sans"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          </div>

          <button
            onClick={() => setSearchOpen(v => !v)}
            className="hidden xl:block p-2 text-white/80 hover:text-white"
            aria-label="Search"
          >
            {searchOpen
              ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" /></svg>
            }
          </button>

          <button
            className="xl:hidden p-2 -mr-2 text-white/90 hover:text-white"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>{/* end right group */}
      </div>

      {/* Desktop search dropdown — spans full width below the bar */}
      {searchOpen && (
        <div className="hidden xl:block bg-[#0a6b4d] border-t border-[#085c41]">
          <form onSubmit={handleSearchSubmit} className="max-w-site mx-auto px-6 py-4 flex gap-0">
            <input
              ref={searchInputRef}
              type="search"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}
              placeholder="Search news, commentary, people…"
              className="flex-1 border border-white/30 bg-white/10 px-4 py-2.5 text-white placeholder-white/60 focus:outline-none focus:border-white text-sm font-sans"
            />
            <button type="submit" className="bg-white text-[#0c7c59] hover:bg-white/90 px-5 py-2.5 text-sm font-semibold font-sans flex-shrink-0 transition-colors">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {/* Mobile drawer: slides in from the right, scrolls independently,
          sections collapse into an accordion. */}
      <div
        className={`xl:hidden fixed inset-0 z-[60] transition-opacity duration-200 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute top-0 right-0 h-full w-[88vw] max-w-sm bg-white text-[#1a1a1a] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="bg-[#0c7c59] h-16 px-5 flex items-center justify-between flex-shrink-0">
            <span className="text-white font-semibold tracking-wide font-sans">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="p-2 -mr-2 text-white/90 hover:text-white" aria-label="Close menu">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain">
            <form
              onSubmit={e => { e.preventDefault(); const q = searchQ.trim(); if (q) { router.push(`/search?q=${encodeURIComponent(q)}`); setMobileOpen(false); setSearchQ('') } }}
              className="flex p-5 border-b border-[#e2e2dc]"
            >
              <input
                type="search"
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                placeholder="Search…"
                className="flex-1 min-w-0 border border-[#e2e2dc] bg-[#f7f7f5] px-3 py-2.5 text-[#1a1a1a] placeholder-[#999999] focus:outline-none focus:border-[#0c7c59] text-base font-sans"
              />
              <button type="submit" className="bg-[#0c7c59] hover:bg-[#0a6b4d] px-4 text-white" aria-label="Search">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
              </button>
            </form>

            <ul className="pb-8">
              {navItems.map((item) => {
                const expanded = mobileSection === item.label
                const active = pathname === item.href || item.children?.some((c) => c.href === pathname)
                return (
                  <li key={item.label} className="border-b border-[#e2e2dc]">
                    {item.children ? (
                      <>
                        <button
                          onClick={() => setMobileSection(expanded ? null : item.label)}
                          aria-expanded={expanded}
                          className={`w-full flex items-center justify-between px-5 py-4 text-lg font-semibold font-sans text-left ${active ? 'text-[#0c7c59]' : 'text-[#1a1a1a]'}`}
                        >
                          {item.label}
                          <svg className={`w-5 h-5 text-[#717171] transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {expanded && (
                          <ul className="bg-[#f7f7f5] py-1">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={`block pl-8 pr-5 py-3 text-base font-sans border-l-4 ${pathname === child.href ? 'border-[#0c7c59] text-[#0c7c59] font-semibold' : 'border-transparent text-[#2d2d2d]'}`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-5 py-4 text-lg font-semibold font-sans ${active ? 'text-[#0c7c59]' : 'text-[#1a1a1a]'}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}
