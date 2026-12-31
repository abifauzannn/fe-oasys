import oasysLogo from '../assets/oasys-logo.png'
function SiteFooter() {
  return (
    <footer id="kontak" className="relative w-full bg-slate-900 text-slate-300 py-20 overflow-hidden">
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
                <li><a href="#tentang" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Tentang Kami</a></li>
                <li><a href="#fitur" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Fitur &amp; Modul</a></li>
                <li><a href="#produk" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Produk</a></li>
                <li><a href="#ai-demo" className="text-slate-400 hover:text-white hover:pl-2 transition-all block">Brainys</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <p>� 2024 Oasys Edutech Indonesia. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-6">
              <a href="#kontak" className="hover:text-white transition">Privacy Policy</a>
              <a href="#kontak" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
  )
}

export default SiteFooter

