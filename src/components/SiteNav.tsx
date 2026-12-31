import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import oasysLogo from '../assets/oasys-logo.png'

const links = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Brainys', href: '#ai-demo', ai: true },
  { label: 'App', href: '#mobile' },
  { label: 'Harga', href: '#harga' },
]

const darkSections = ['#ai-demo', '#kontak']

function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [overDark, setOverDark] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'
  const resolve = (href: string) => (onHome ? href : `/${href}`)

  useEffect(() => {
    const update = () => {
      const dark = darkSections.some((sel) => {
        const el = document.querySelector(sel)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= 80 && r.bottom > 80
      })
      setOverDark(dark)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [location.pathname])

  return (
    <nav id="navbar" className="fixed w-full z-50 transition-all duration-300 border-b border-transparent bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {onHome ? (
            <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo(0, 0)}>
              <img
                src={oasysLogo}
                alt="Oasys Logo"
                className="h-10 w-auto object-contain transition group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement | null
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
              <div className="w-10 h-10 bg-gradient-to-br from-brand-600 to-indigo-600 rounded-xl items-center justify-center text-white font-bold text-xl shadow-glow" style={{ display: 'none' }}>O</div>
              <div>
                <span className={`font-bold text-2xl tracking-tight transition-colors ${overDark ? 'text-white' : 'text-slate-900'}`}>OASYS</span>
                <span className={`block text-[10px] font-semibold uppercase tracking-widest -mt-1 transition-colors ${overDark ? 'text-slate-300' : 'text-slate-500 group-hover:text-brand-600'}`}>
                  Edutech Indonesia
                </span>
              </div>
            </div>
          ) : (
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
              <img src={oasysLogo} alt="Oasys Logo" className="h-10 w-auto object-contain transition group-hover:scale-105" />
              <div>
                <span className={`font-bold text-2xl tracking-tight transition-colors ${overDark ? 'text-white' : 'text-slate-900'}`}>OASYS</span>
                <span className={`block text-[10px] font-semibold uppercase tracking-widest -mt-1 transition-colors ${overDark ? 'text-slate-300' : 'text-slate-500 group-hover:text-brand-600'}`}>
                  Edutech Indonesia
                </span>
              </div>
            </Link>
          )}

          <div className="hidden md:flex space-x-1 bg-white/80 p-1.5 rounded-full border border-slate-200/60">
            {links.map((l) => (
              <a
                key={l.href}
                href={resolve(l.href)}
                className={l.ai
                  ? 'px-5 py-2 rounded-full text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 hover:text-brand-600 hover:bg-white transition-all'
                  : 'px-5 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-white transition-all'}
              >
                {l.ai && <i className="fas fa-sparkles text-yellow-400 mr-1"></i>}
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <a href={resolve('#kontak')} className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-slate-700/50">
              Hubungi Kami
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-btn"
              className="p-2 rounded-lg bg-white/80 text-slate-600 hover:text-brand-600 focus:outline-none"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className={`${mobileOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-slate-100 absolute w-full shadow-2xl`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={resolve(l.href)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition"
              onClick={() => setMobileOpen(false)}
            >
              {l.ai && <i className="fas fa-sparkles text-yellow-500 mr-2"></i>}
              {l.label === 'App' ? 'Mobile App' : l.label}
            </a>
          ))}
          <a href={resolve('#kontak')} className="block px-4 py-3 rounded-xl text-base font-bold bg-brand-600 text-white text-center mt-4 shadow-lg" onClick={() => setMobileOpen(false)}>
            Hubungi Kami
          </a>
        </div>
      </div>
    </nav>
  )
}

export default SiteNav
