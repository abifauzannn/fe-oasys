import { useEffect } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'

const leaders = [
  { name: 'Nama Lengkap', role: 'Chief Executive Officer', photo: 'https://i.pravatar.cc/400?img=12' },
  { name: 'Nama Lengkap', role: 'Chief Operating Officer', photo: 'https://i.pravatar.cc/400?img=32' },
  { name: 'Nama Lengkap', role: 'Chief Technology Officer', photo: 'https://i.pravatar.cc/400?img=53' },
  { name: 'Nama Lengkap', role: 'Head of Product', photo: 'https://i.pravatar.cc/400?img=47' },
  { name: 'Nama Lengkap', role: 'Head of Implementation', photo: 'https://i.pravatar.cc/400?img=68' },
  { name: 'Nama Lengkap', role: 'Head of Business & Partnership', photo: 'https://i.pravatar.cc/400?img=5' },
]

function Organization() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <SiteNav />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-brand-500"></span>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">Struktur Organisasi</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
              Tim di Balik <span className="text-gradient">OASYS</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Kenali orang-orang yang berdedikasi membangun solusi digital untuk memajukan pengelolaan pendidikan tinggi di Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((person) => (
              <div key={`${person.role}-${person.name}`} className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="aspect-[4/4.5] bg-slate-100 overflow-hidden">
                  <img
                    src={person.photo}
                    alt={person.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 mb-2">{person.role}</p>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{person.name}</h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default Organization
