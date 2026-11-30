import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { jewelryArtifacts, type JewelryArtifact } from '../data/jewelryArtifacts'

function JewelryArtifactImage({ artifact, className }: { artifact: JewelryArtifact; className: string }) {
  const [failed, setFailed] = useState(false)

  if (!artifact.image || failed) {
    return (
      <div className={`${className} artwork-image-fallback jewelry-image-fallback`} role="img" aria-label={artifact.imageAlt}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>{artifact.image ? 'Rasm vaqtincha yuklanmadi' : 'Ochiq litsenziyali asl tasvir topilmadi'}</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={artifact.image}
      alt={artifact.imageAlt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export function JewelryMuseumPage() {
  const [search, setSearch] = useState('')
  const [museum, setMuseum] = useState('all')
  const [sortOrder, setSortOrder] = useState<'oldest' | 'newest'>('oldest')

  const museums = [...new Set(jewelryArtifacts.map((artifact) => artifact.museum))]
  const query = search.trim().toLocaleLowerCase()
  const visibleArtifacts = jewelryArtifacts
    .filter((artifact) => {
      const searchableText = [
        artifact.titleUz,
        artifact.originalTitle,
        artifact.period,
        artifact.jeweler,
        artifact.origin,
        artifact.materials,
        artifact.museum,
      ].join(' ').toLocaleLowerCase()
      return searchableText.includes(query) && (museum === 'all' || artifact.museum === museum)
    })
    .sort((first, second) => sortOrder === 'oldest'
      ? first.sortYear - second.sortYear
      : second.sortYear - first.sortYear)

  return (
    <>
      <section className="art-museum-hero jewelry-museum-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Qirollik xazinalari va zargarlar mahorati</p>
          <h1>Zargarlik muzeyi</h1>
          <p>Turli davrlarda yaratilgan sakkizta tarixiy taqinchoq va ularning saqlanish tarixi bilan tanishing.</p>
        </div>
      </section>

      <section className="art-museum-section jewelry-museum-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Qimmatbaho buyumlar tarixi</p>
            <h2>Oltin, tosh va xotira —<br /><em>avlodlardan qolgan meros.</em></h2>
          </div>
          <p>Eksponatlarni nomi, davri, zargari yoki saqlanayotgan kolleksiya bo‘yicha qidiring. Har bir sahifada tarixiy tavsif, joylashuv hamda rasm manbasi va foydalanish huquqi ko‘rsatilgan.</p>
        </div>

        <div className="artwork-controls jewelry-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Eksponatni qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, davr, zargar yoki materialni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Kolleksiya bo‘yicha filtr</span>
            <select value={museum} onChange={(event) => setMuseum(event.target.value)}>
              <option value="all">Barcha kolleksiyalar</option>
              {museums.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select">
            <span className="sr-only">Davr bo‘yicha tartiblash</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'oldest' | 'newest')}>
              <option value="oldest">Eng qadimgidan</option>
              <option value="newest">Eng yangidan</option>
            </select>
          </label>
        </div>

        <p className="artwork-result-count" aria-live="polite">{visibleArtifacts.length} ta eksponat</p>

        {visibleArtifacts.length > 0 ? (
          <div className="artwork-grid">
            {visibleArtifacts.map((artifact) => (
              <Link className="artwork-card jewelry-card" key={artifact.id} to={`/museums/jewelry/${artifact.id}`}>
                <span className="artwork-card-image">
                  <JewelryArtifactImage artifact={artifact} className="artwork-image" />
                </span>
                <span className="artwork-card-copy">
                  <span className="artwork-card-movement">{artifact.period}</span>
                  <strong>{artifact.titleUz}</strong>
                  <span className="artwork-original-title">{artifact.originalTitle}</span>
                  <span className="artwork-card-meta">{artifact.museum} · {artifact.museumLocation}</span>
                  <span className="artwork-card-link">Batafsil ma’lumot <ArrowRight size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="artwork-empty-state">
            <Search size={22} />
            <p>Qidiruvingizga mos eksponat topilmadi.</p>
            <button type="button" onClick={() => { setSearch(''); setMuseum('all') }}>
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export function JewelryArtifactDetailPage() {
  const { artifactId } = useParams()
  const artifactIndex = jewelryArtifacts.findIndex((item) => item.id === artifactId)
  const artifact = jewelryArtifacts[artifactIndex]

  if (!artifact) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu eksponat katalogda yo‘q.</h1>
        <Link to="/museums/jewelry"><ArrowLeft size={15} /> Zargarlik muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = jewelryArtifacts[(artifactIndex - 1 + jewelryArtifacts.length) % jewelryArtifacts.length]
  const next = jewelryArtifacts[(artifactIndex + 1) % jewelryArtifacts.length]

  return (
    <article className="artwork-detail-page jewelry-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/jewelry">Zargarlik muzeyi</Link><span>›</span>
          <span>{artifact.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <JewelryArtifactImage artifact={artifact} className="artwork-detail-image" />
            <figcaption>{artifact.originalTitle} · {artifact.imageSource}</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{artifact.period}</p>
            <h1>{artifact.titleUz}</h1>
            <p className="artwork-detail-original">{artifact.originalTitle}</p>
            <p className="artwork-detail-artist">{artifact.jeweler}</p>
            <p className="artwork-detail-year">{artifact.museum} · {artifact.museumLocation}</p>
            <p className="artwork-detail-summary">{artifact.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Eksponat haqida ma’lumot">
          <div><span>Yaratilgan davri</span><strong>{artifact.period}</strong></div>
          <div><span>Muallif yoki zargar</span><strong>{artifact.jeweler}</strong></div>
          <div><span>Kelib chiqishi</span><strong>{artifact.origin}</strong></div>
          <div><span>Topilgan yoki buyurtma qilingan joy</span><strong>{artifact.discovery}</strong></div>
          <div><span>Material va qimmatbaho toshlar</span><strong>{artifact.materials}</strong></div>
          <div><span>O‘lchami</span><strong>{artifact.dimensions}</strong></div>
          <div><span>Hozirgi kolleksiya</span><strong>{artifact.museum}</strong></div>
          <div><span>Saqlanish joyi va holati</span><strong>{artifact.museumLocation} {artifact.holdingStatus}</strong></div>
        </section>

        <section className="artwork-sources" aria-label="Kolleksiya va rasm manbalari">
          <div>
            <h2>Muzey yoki kolleksiya</h2>
            <p>{artifact.museum}. {artifact.holdingStatus}</p>
            <a href={artifact.museumUrl} target="_blank" rel="noreferrer">
              Rasmiy manbani ko‘rish <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va litsenziya</h2>
            <p>{artifact.imageSource} · {artifact.imageLicense}</p>
            <a href={artifact.imageSourceUrl} target="_blank" rel="noreferrer">
              Rasm manbasini ko‘rish <ExternalLink size={14} />
            </a>
            <a href={artifact.imageLicenseUrl} target="_blank" rel="noreferrer">
              Litsenziya yoki foydalanish shartlari <ExternalLink size={14} />
            </a>
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa zargarlik eksponatlari">
          <Link to={`/museums/jewelry/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi eksponat</small>{previous.titleUz}</span></Link>
          <Link to="/museums/jewelry">Barcha eksponatlar</Link>
          <Link to={`/museums/jewelry/${next.id}`}><span><small>Keyingi eksponat</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
