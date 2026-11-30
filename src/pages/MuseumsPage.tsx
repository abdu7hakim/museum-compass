import { ArrowRight, BookOpen, Bone, Cpu, Gem, Globe, Landmark, Palette } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

type MuseumLink = {
  title: string
  description: string
  path: string
  icon: LucideIcon
  className: string
}

const museums: MuseumLink[] = [
  {
    title: 'San’at muzeyi',
    description: 'Jahon san’ati va rassomlik tarixidagi tanlangan asarlar.',
    path: '/museums/art',
    icon: Palette,
    className: 'art',
  },
  {
    title: 'Arxeologiya muzeyi',
    description: 'Qadimgi tamaddunlar va arxeologik topilmalar.',
    path: '/museums/archaeology',
    icon: Landmark,
    className: 'archaeology',
  },
  {
    title: 'Zargarlik muzeyi',
    description: 'Tarixiy taqinchoqlar, toshlar va zargarlik mahorati.',
    path: '/museums/jewelry',
    icon: Gem,
    className: 'jewelry',
  },
  {
    title: 'Kitob va qo‘lyozmalar muzeyi',
    description: 'Qo‘lyozmalar, nodir kitoblar va yozma meros.',
    path: '/museums/books',
    icon: BookOpen,
    className: 'books',
  },
  {
    title: 'Paleontologiya muzeyi',
    description: 'Qadimgi hayot va qazilma namunalari.',
    path: '/museums/paleontology',
    icon: Bone,
    className: 'paleontology',
  },
  {
    title: 'Etnografiya muzeyi',
    description: 'Dunyo xalqlarining buyumlari va hunarmandchiligi.',
    path: '/museums/ethnography',
    icon: Globe,
    className: 'ethnography',
  },
  {
    title: 'Fan va texnologiya muzeyi',
    description: 'Hisoblash, muhandislik, aloqa, aviatsiya va kosmik tadqiqotlar.',
    path: '/museums/technology',
    icon: Cpu,
    className: 'technology',
  },
]

export function MuseumsPage() {
  return (
    <>
      <section className="museum-gallery-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="museum-gallery-hero-shade" />
        <div className="museum-gallery-hero-copy">
          <p className="eyebrow">Muzeylar olamiga sayohat</p>
          <h1>Muzeylar galereyasi</h1>
          <p><Link to="/">Bosh sahifa</Link><span>›</span>Muzeylar</p>
        </div>
      </section>

      <section className="museum-gallery-section">
        <div className="museum-gallery-intro">
          <div>
            <p className="eyebrow">To‘plamni kashf eting</p>
            <h2>Har bir eksponat —<br /><em>o‘tmishga ochilgan daricha.</em></h2>
          </div>
          <p>Tarix, madaniyat va texnologiya bo‘yicha alohida kolleksiyalarni oching. Har bir muzeyda qidiruv, filtrlar va batafsil eksponat sahifalari mavjud.</p>
        </div>

        <div className="museum-directory-grid">
          {museums.map(({ title, description, path, icon: Icon, className }) => (
            <Link className={`museum-directory-card museum-directory-${className}`} key={path} to={path}>
              <span className="museum-directory-icon"><Icon size={24} strokeWidth={1.5} /></span>
              <span className="museum-directory-copy">
                <strong>{title}</strong>
                <span>{description}</span>
                <span className="museum-directory-link">Kolleksiyani ko‘rish <ArrowRight size={14} /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
