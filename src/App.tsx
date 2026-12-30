import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import oasysLogo from './assets/oasys-logo.png'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

const partners = [
  {
    name: 'UM Palu',
    src: 'https://unismuhpalu.ac.id/wp-content/uploads/2025/02/SITE-LOGO-03-1.svg',
  },
  {
    name: 'UIN Antasari',
    src: 'https://elearning.unbl.ac.id/pluginfile.php?file=%2F1%2Ftheme_almondb%2Fsliderimageblock19img2%2F1765204865%2FLogo%20UIN%20Antasari%20Banjarmasin.png',
  },
  {
    name: 'PIP Makassar',
    src: 'https://upload.wikimedia.org/wikipedia/id/8/8f/Logo_PIP_Makassar.png',
  },
  {
    name: 'Uniprima',
    src: 'https://siakaduniprima.aistech.id/assets/images/logo.png',
  },
]

const products = [
  {
    name: 'OASYS SIAKAD',
    tag: 'Akademik',
    icon: 'fa-graduation-cap',
    color: 'from-blue-500 to-indigo-600',
    glow: 'bg-blue-500/20',
    desc: 'Kelola seluruh siklus akademik dari KRS, KHS, presensi, hingga pelaporan Feeder DIKTI dalam satu sistem terintegrasi.',
    points: ['KRS & KHS Online', 'Presensi & Jadwal Kuliah', 'Sinkronisasi Feeder DIKTI'],
  },
  {
    name: 'OASYS PMB',
    tag: 'Penerimaan',
    icon: 'fa-user-plus',
    color: 'from-purple-500 to-pink-600',
    glow: 'bg-purple-500/20',
    desc: 'Digitalisasi proses penerimaan mahasiswa baru mulai dari pendaftaran, seleksi, hingga daftar ulang secara real-time.',
    points: ['Pendaftaran Online', 'Seleksi & Pengumuman', 'Dashboard Calon Mahasiswa'],
  },
  {
    name: 'OASYS Finance',
    tag: 'Keuangan',
    icon: 'fa-wallet',
    color: 'from-emerald-500 to-teal-600',
    glow: 'bg-emerald-500/20',
    desc: 'Pantau tagihan, pembayaran, dan laporan keuangan kampus dengan transparan, akurat, dan mudah direkonsiliasi.',
    points: ['Tagihan BPP/UKT', 'Virtual Account & Payment', 'Laporan Keuangan Real-time'],
  },
]

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [overDark, setOverDark] = useState(false)

  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,
      effects: true,
      normalizeScroll: true,
    })

    const updateOverDark = () => {
      const isDark = ['#ai-demo', '#kontak'].some((sel) => {
        const el = document.querySelector(sel)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= 80 && r.bottom > 80
      })
      setOverDark(isDark)
    }

    const darkTriggers = ['#ai-demo', '#kontak'].map((sel) =>
      ScrollTrigger.create({
        trigger: sel,
        start: 'top 80px',
        end: 'bottom 80px',
        onEnter: updateOverDark,
        onLeave: updateOverDark,
        onEnterBack: updateOverDark,
        onLeaveBack: updateOverDark,
      }),
    )

    const productCtx = gsap.context(() => {
      const track = document.querySelector<HTMLElement>('.products-track')
      const section = document.querySelector<HTMLElement>('#produk')
      if (!track || !section) return
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      tl.to(track, { x: () => -getDistance(), ease: 'none' }, 0)
      tl.fromTo('.produk-parallax-bg', { xPercent: -10 }, { xPercent: 10, ease: 'none' }, 0)
      tl.fromTo('.produk-parallax-fg', { x: -90 }, { x: 90, ease: 'none' }, 0)
      tl.fromTo('.produk-parallax-num', { x: 140 }, { x: -40, ease: 'none' }, 0)
    }, '#produk')

    return () => {
      productCtx.revert()
      darkTriggers.forEach((t) => t.kill())
      smoother.kill()
    }
  }, [])

  return (
    <>
      <div className="mesh-bg"></div>
      <div className="fixed top-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float z-[-1]"></div>
      <div className="fixed top-40 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed z-[-1]"></div>
      <div className="fixed -bottom-8 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float z-[-1]"></div>

      <nav
        id="navbar"
        className="fixed w-full z-50 transition-all duration-300 border-b border-transparent bg-transparent"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div
              className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
              onClick={() => window.scrollTo(0, 0)}
            >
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
              <div
                className="w-10 h-10 bg-gradient-to-br from-brand-600 to-indigo-600 rounded-xl items-center justify-center text-white font-bold text-xl shadow-glow"
                style={{ display: 'none' }}
              >
                O
              </div>
              <div>
                <span className={`font-bold text-2xl tracking-tight transition-colors ${overDark ? 'text-white' : 'text-slate-900'}`}>OASYS</span>
                <span className={`block text-[10px] font-semibold uppercase tracking-widest -mt-1 transition-colors ${overDark ? 'text-slate-300' : 'text-slate-500 group-hover:text-brand-600'}`}>
                  Edutech Indonesia
                </span>
              </div>
            </div>

            <div className="hidden md:flex space-x-1 bg-white/80 p-1.5 rounded-full border border-slate-200/60">
              <a href="#beranda" className="px-5 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-white transition-all">Beranda</a>
              <a href="#fitur" className="px-5 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-white transition-all">Fitur</a>
              <a href="#ai-demo" className="px-5 py-2 rounded-full text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 hover:text-brand-600 hover:bg-white transition-all">
                <i className="fas fa-sparkles text-yellow-400 mr-1"></i> AI Intelligence
              </a>
              <a href="#mobile" className="px-5 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-white transition-all">App</a>
              <a href="#harga" className="px-5 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-white transition-all">Harga</a>
            </div>

            <div className="hidden md:flex items-center">
              <a href="#kontak" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-slate-700/50">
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

        <div
          id="mobile-menu"
          className={`${mobileOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-slate-100 absolute w-full shadow-2xl`}
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#beranda" className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition" onClick={() => setMobileOpen(false)}>Beranda</a>
            <a href="#fitur" className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition" onClick={() => setMobileOpen(false)}>Fitur</a>
            <a href="#ai-demo" className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition" onClick={() => setMobileOpen(false)}>
              <i className="fas fa-sparkles text-yellow-500 mr-2"></i>AI Intelligence
            </a>
            <a href="#mobile" className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition" onClick={() => setMobileOpen(false)}>Mobile App</a>
            <a href="#harga" className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition" onClick={() => setMobileOpen(false)}>Harga</a>
            <a href="#kontak" className="block px-4 py-3 rounded-xl text-base font-bold bg-brand-600 text-white text-center mt-4 shadow-lg" onClick={() => setMobileOpen(false)}>Hubungi Kami</a>
          </div>
        </div>
      </nav>

      <div id="smooth-wrapper">
        <div id="smooth-content">
      <section id="beranda" className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 pb-16">
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          data-speed="0.8"
        >
          <div className="absolute top-24 left-[10%] w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-[10%] w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
        </div>

        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full"
          data-speed="0.9"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-8rem)]">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-blue-200 text-brand-700 text-sm font-bold mb-8 shadow-sm">
                <span className="flex h-2 w-2 relative mr-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                </span>
                Terintegrasi Feeder DIKTI &amp; Merdeka Belajar
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                Transformasi Digital <br />
                <span className="text-gradient">Kampus Modern</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                OASYS adalah solusi Sistem Informasi Akademik (SaaS) yang <strong>estetik dan fungsional</strong>. Kelola data Mahasiswa, Dosen, dan Keuangan dalam satu dashboard terpusat.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <a href="#harga" className="bg-gradient-to-r from-brand-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-1 transition-all duration-300">
                  Lihat Penawaran
                </a>
                <a href="#ai-demo" className="glass text-slate-700 border border-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:border-slate-200 transition-all duration-300 flex items-center justify-center gap-3">
                  <i className="fas fa-sparkles text-yellow-500"></i> Coba Demo AI
                </a>
              </div>
              <div className="mt-10">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
                  Dipercaya oleh Institusi Pendidikan Indonesia
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-8 gap-y-4">
                  {partners.map((p) => (
                    <div
                      key={p.name}
                      className="group flex items-center justify-center transition-all duration-300 opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                    >
                      <img src={p.src} alt={`Logo ${p.name}`} className="h-8 md:h-10 w-auto object-contain" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group mx-auto w-full max-w-lg lg:max-w-full" style={{ perspective: '1000px' }}>
              <div className="relative glass rounded-2xl p-2 shadow-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500 border border-white/50 bg-white/20">
                <div className="bg-slate-50 rounded-xl overflow-hidden shadow-inner flex h-[400px] md:h-[450px]">
                  <div className="w-16 md:w-64 bg-slate-900 flex-col p-4 hidden sm:flex">
                    <div className="flex items-center gap-3 mb-8 px-2">
                      <img
                        src={oasysLogo}
                        alt="Logo"
                        className="h-8 w-auto object-contain bg-white rounded p-0.5"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                          const fallback = e.currentTarget.nextElementSibling as HTMLElement | null
                          if (fallback) fallback.style.display = 'flex'
                        }}
                      />
                      <div className="hidden w-8 h-8 bg-brand-600 rounded items-center justify-center text-white font-bold text-xs" style={{ display: 'none' }}>O</div>
                      <span className="text-white font-bold text-lg hidden md:block">OASYS</span>
                    </div>
                    <div className="space-y-1">
                      <div className="dash-sidebar-item active">
                        <i className="fas fa-home"></i>
                        <span className="hidden md:block text-sm font-medium">Dashboard</span>
                      </div>
                      <div className="dash-sidebar-item">
                        <i className="fas fa-user-graduate"></i>
                        <span className="hidden md:block text-sm font-medium">Akademik</span>
                      </div>
                      <div className="dash-sidebar-item">
                        <i className="fas fa-chalkboard-teacher"></i>
                        <span className="hidden md:block text-sm font-medium">Data Dosen</span>
                      </div>
                      <div className="dash-sidebar-item">
                        <i className="fas fa-wallet"></i>
                        <span className="hidden md:block text-sm font-medium">Keuangan</span>
                      </div>
                      <div className="dash-sidebar-item">
                        <i className="fas fa-file-alt"></i>
                        <span className="hidden md:block text-sm font-medium">Laporan Feeder</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col bg-slate-50">
                    <div className="h-16 bg-white border-b border-slate-200 flex justify-between items-center px-6">
                      <h3 className="font-bold text-slate-700">Dashboard Rektorat</h3>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 relative">
                          <i className="fas fa-bell"></i>
                          <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-brand-100 border border-brand-200"></div>
                      </div>
                    </div>

                    <div className="p-6 overflow-hidden relative">
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                          <p className="text-xs text-slate-500 mb-1">Total Mahasiswa</p>
                          <h4 className="text-xl font-bold text-slate-800">12,450</h4>
                          <p className="text-[10px] text-green-500 mt-1"><i className="fas fa-arrow-up"></i> +12% PMB</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                          <p className="text-xs text-slate-500 mb-1">Dosen Aktif</p>
                          <h4 className="text-xl font-bold text-slate-800">348</h4>
                          <p className="text-[10px] text-slate-400 mt-1">NIDN Terdaftar</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                          <p className="text-xs text-slate-500 mb-1">Pembayaran SPP</p>
                          <h4 className="text-xl font-bold text-slate-800">89%</h4>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                            <div className="bg-brand-500 h-1.5 rounded-full w-[89%]"></div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 h-40 relative overflow-hidden mb-6">
                        <div className="flex justify-between items-center mb-4">
                          <h5 className="text-sm font-bold text-slate-700">Statistik Kehadiran</h5>
                          <span className="text-xs bg-slate-50 rounded px-2 py-1 text-slate-500">Semester Genap</span>
                        </div>
                        <div className="flex items-end justify-between h-24 gap-2 px-2">
                          <div className="w-full bg-blue-100 rounded-t-sm h-[40%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500"></div></div>
                          <div className="w-full bg-blue-100 rounded-t-sm h-[60%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500 delay-75"></div></div>
                          <div className="w-full bg-blue-100 rounded-t-sm h-[75%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500 delay-100"></div></div>
                          <div className="w-full bg-blue-100 rounded-t-sm h-[50%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500 delay-150"></div></div>
                          <div className="w-full bg-blue-100 rounded-t-sm h-[85%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500 delay-200"></div></div>
                          <div className="w-full bg-blue-100 rounded-t-sm h-[90%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500 delay-300"></div></div>
                          <div className="w-full bg-blue-100 rounded-t-sm h-[65%] relative group"><div className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm h-0 group-hover:h-full transition-all duration-500"></div></div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <table className="w-full text-left text-[10px] md:text-xs">
                          <thead className="bg-slate-50 text-slate-500">
                            <tr>
                              <th className="p-3">NIM</th>
                              <th className="p-3">Mahasiswa</th>
                              <th className="p-3">Prodi</th>
                              <th className="p-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr>
                              <td className="p-3 text-slate-500">202401</td>
                              <td className="p-3 font-medium">Ahmad Dahlan</td>
                              <td className="p-3">Informatika</td>
                              <td className="p-3"><span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-[10px]">Aktif</span></td>
                            </tr>
                            <tr>
                              <td className="p-3 text-slate-500">202402</td>
                              <td className="p-3 font-medium">Siti Aminah</td>
                              <td className="p-3">Ekonomi</td>
                              <td className="p-3"><span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-[10px]">Aktif</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 glass px-5 py-4 rounded-xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-white animate-float-delayed z-20">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-600 border border-green-200">
                      <i className="fas fa-check-circle text-xl"></i>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Sync Data</p>
                      <p className="font-bold text-slate-800 text-lg">Feeder DIKTI</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ai-section" className="relative z-10 min-h-screen w-full flex overflow-hidden">
        <div id="ai-demo" className="relative min-h-screen w-full flex items-center bg-slate-900 py-24 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" data-speed="1.2"></div>
            <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: '1.5s' }} data-speed="1.2"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10" data-speed="0.95">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-bold mb-4 backdrop-blur-md">
                <i className="fas fa-sparkles text-yellow-400 mr-2"></i> Powered by Gemini AI
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                OASYS <span className="text-gradient-ai">AI Intelligence</span>
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Tingkatkan efisiensi akademik dengan kecerdasan buatan. Bantu dosen membuat silabus, analisis performa mahasiswa, hingga asisten virtual 24/7.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <div className="glass-dark p-6 rounded-2xl flex gap-5 hover:bg-white/5 transition group cursor-pointer border border-white/5 hover:border-purple-500/30">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition">
                    <i className="fas fa-file-alt"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">Generator Silabus Kilat</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Buat deskripsi mata kuliah, capaian pembelajaran (CPMK), dan rencana pertemuan hanya dengan memasukkan nama mata kuliah.</p>
                  </div>
                </div>

                <div className="glass-dark p-6 rounded-2xl flex gap-5 hover:bg-white/5 transition group cursor-pointer border border-white/5 hover:border-pink-500/30">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-pink-500/20 group-hover:scale-110 transition">
                    <i className="fas fa-comments"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition">Asisten Mahasiswa Virtual</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Chatbot cerdas yang siap menjawab pertanyaan seputar jadwal, nilai, dan info akademik mahasiswa 24 jam nonstop.</p>
                  </div>
                </div>

                <div className="glass-dark p-6 rounded-2xl flex gap-5 hover:bg-white/5 transition group cursor-pointer border border-white/5 hover:border-emerald-500/30">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition">
                    <i className="fas fa-brain"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition">Analisis Prediktif Studi</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Deteksi dini mahasiswa yang berpotensi drop-out atau perlu bimbingan khusus berdasarkan data historis nilai.</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-[2rem] blur opacity-30 animate-pulse"></div>
                <div className="relative bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-[1.8rem] p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white"><i className="fas fa-robot text-purple-400 mr-2"></i> Coba Generator Silabus</h3>
                    <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30">Live Demo</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Nama Mata Kuliah</label>
                      <input type="text" placeholder="Contoh: Digital Marketing, Hukum Bisnis..." className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-slate-500 transition" readOnly />
                    </div>
                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-purple-900/50 flex items-center justify-center gap-2 group">
                      <i className="fas fa-magic"></i> Buat Silabus dengan Gemini ✨
                    </button>
                    <p className="text-xs text-slate-500 text-center">Demo UI — integrasi AI menyusul.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fitur" className="relative min-h-screen w-full flex items-center py-24 overflow-hidden">
        <div className="absolute top-10 right-[8%] w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" data-speed="0.85"></div>
        <div className="absolute bottom-10 left-[8%] w-80 h-80 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" data-speed="0.85"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10" data-speed="0.95">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Mengapa Memilih OASYS?</h2>
            <p className="text-xl text-slate-600 font-medium">Kami memahami tantangan manajemen kampus. Oasys hadir sebagai solusi investasi jangka panjang tanpa beban awal.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-10 rounded-3xl group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-600 text-3xl mb-8 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                <i className="fas fa-coins"></i>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-brand-600 transition-colors">Tanpa Biaya Instalasi</h3>
              <p className="text-slate-600 leading-relaxed">
                Layanan berbasis SaaS. Tidak perlu biaya besar untuk server fisik atau instalasi awal. Cukup berlangganan per semester.
              </p>
            </div>

            <div className="glass-card p-10 rounded-3xl group">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 text-3xl mb-8 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                <i className="fas fa-sync-alt"></i>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-purple-600 transition-colors">Integrasi Feeder DIKTI</h3>
              <p className="text-slate-600 leading-relaxed">
                Pelaporan data ke Pangkalan Data Pendidikan Tinggi menjadi otomatis, akurat, dan meminimalisir kesalahan manusia.
              </p>
            </div>

            <div className="glass-card p-10 rounded-3xl group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 text-3xl mb-8 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
                <i className="fas fa-rocket"></i>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">Support Merdeka Belajar</h3>
              <p className="text-slate-600 leading-relaxed">
                Sistem dirancang fleksibel untuk mendukung implementasi kurikulum Merdeka Belajar Kampus Merdeka (MBKM).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="produk" className="relative w-full overflow-hidden bg-slate-50">
        <div className="products-track flex h-screen will-change-transform">
          <div className="w-screen h-screen flex-shrink-0 flex items-center justify-center relative overflow-hidden border-r border-slate-200/60">
            <div className="produk-parallax-bg absolute top-16 left-[8%] w-80 h-80 bg-blue-200/50 rounded-full blur-3xl pointer-events-none"></div>
            <div className="produk-parallax-bg absolute bottom-16 right-[8%] w-80 h-80 bg-purple-200/50 rounded-full blur-3xl pointer-events-none"></div>
            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-slate-200 text-brand-700 text-sm font-bold mb-6 shadow-sm">
                Produk OASYS
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                Satu Ekosistem untuk <br />
                <span className="text-gradient">Kampus Digital</span>
              </h2>
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                OASYS menghadirkan rangkaian produk modular yang saling terintegrasi untuk mengelola akademik, penerimaan mahasiswa, hingga keuangan kampus.
              </p>
              <div className="flex items-center justify-center gap-3 text-slate-400">
                <span className="text-sm font-semibold tracking-widest uppercase">Scroll untuk jelajahi</span>
                <i className="fas fa-arrow-right animate-pulse"></i>
              </div>
            </div>
          </div>

          {products.map((p, i) => (
            <div
              key={p.name}
              className="w-screen h-screen flex-shrink-0 flex items-center relative overflow-hidden bg-white border-r border-slate-100"
            >
              <div className={`produk-parallax-bg absolute top-10 right-[-5%] w-[45%] h-[70%] ${p.glow} blur-3xl opacity-40 pointer-events-none`}></div>
              <div className={`produk-parallax-num absolute left-[6%] top-1/2 -translate-y-1/2 text-[18rem] md:text-[24rem] font-extrabold text-slate-100/80 leading-none select-none pointer-events-none`}>
                0{i + 1}
              </div>
              <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <div className="produk-parallax-fg">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-6xl md:text-7xl font-extrabold text-slate-200">0{i + 1}</span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${p.color}`}>
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 tracking-tight">{p.name}</h3>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">{p.desc}</p>
                  <ul className="space-y-4">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-slate-700 font-medium">
                        <span className={`w-8 h-8 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center text-white text-sm shadow-sm`}>
                          <i className="fas fa-check"></i>
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`relative produk-parallax-fg ${i === products.length - 1 ? 'lg:mr-16' : ''}`}>
                  <div className={`absolute -inset-4 bg-gradient-to-r ${p.color} rounded-[2rem] blur-2xl opacity-20`}></div>
                  <div className="relative glass rounded-3xl p-8 md:p-10 border border-white/70 shadow-2xl">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white text-2xl shadow-lg mb-6`}>
                      <i className={`fas ${p.icon}`}></i>
                    </div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Modul</p>
                    <p className="text-2xl font-bold text-slate-900 mb-6">{p.name}</p>
                    <div className="space-y-3">
                      {p.points.map((pt) => (
                        <div key={pt} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 border border-slate-100">
                          <span className="text-sm font-medium text-slate-700">{pt}</span>
                          <i className="fas fa-arrow-right text-slate-300 text-xs"></i>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="kontak" className="relative min-h-screen w-full flex items-center bg-slate-900 text-slate-300 py-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 via-purple-500 to-brand-500"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" data-speed="0.9"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" data-speed="0.9"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={oasysLogo}
                  alt="Oasys Logo"
                  className="h-10 w-auto object-contain bg-slate-800 rounded-lg p-1"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement | null
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
                <div className="hidden w-10 h-10 bg-brand-600 rounded-xl items-center justify-center text-white font-bold shadow-lg shadow-brand-900/50" style={{ display: 'none' }}>O</div>
                <span className="font-bold text-2xl text-white">OASYS</span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-8">
                Oasys Edutech Indonesia. Partner teknologi terpercaya untuk modernisasi sistem akademik perguruan tinggi di Indonesia.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white transition-all">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white transition-all">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white transition-all">
                  <i className="fab fa-facebook-f"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
                Hubungi Kami
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-600 rounded-full"></span>
              </h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition"><i className="fas fa-map-marker-alt"></i></div>
                  <span className="mt-2 text-slate-400">Bandung, Jawa Barat, Indonesia</span>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition"><i className="fab fa-whatsapp"></i></div>
                  <a href="https://wa.me/6285399055225" className="hover:text-white transition">+62 853 9905 5225</a>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition"><i className="fas fa-envelope"></i></div>
                  <a href="mailto:hi@oasys.id" className="hover:text-white transition">hi@oasys.id</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
                Tautan Cepat
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-600 rounded-full"></span>
              </h4>
              <ul className="space-y-4">
                <li><a href="#beranda" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Beranda</a></li>
                <li><a href="#fitur" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Fitur &amp; Modul</a></li>
                <li><a href="#produk" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Produk</a></li>
                <li><a href="#ai-demo" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">AI Intelligence</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <p>© 2024 Oasys Edutech Indonesia. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-6">
              <a href="#kontak" className="hover:text-white transition">Privacy Policy</a>
              <a href="#kontak" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
        </div>
      </div>
    </>
  )
}

export default App
