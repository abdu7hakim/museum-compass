import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { archaeologicalArtifacts, type ArchaeologicalArtifact } from '../data/archaeologicalArtifacts'

function ArtifactImage({ artifact, className }: { artifact: ArchaeologicalArtifact; className: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${className} artwork-image-fallback`} role="img" aria-label={artifact.imageAlt}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>Rasm vaqtincha yuklanmadi</span>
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

export function ArchaeologyMuseumPage() {
  const [search, setSearch] = useState('')
  const [museum, setMuseum] = useState('all')
  const [sortOrder, setSortOrder] = useState<'oldest' | 'newest'>('oldest')

  const museums = [...new Set(archaeologicalArtifacts.map((artifact) => artifact.museum))]
  const query = search.trim().toLocaleLowerCase()
  const visibleArtifacts = archaeologicalArtifacts
    .filter((artifact) => {
      const searchableText = [
        artifact.titleUz,
        artifact.originalTitle,
        artifact.artist,
        artifact.period,
        artifact.origin,
        artifact.museum,
      ].join(' ').toLocaleLowerCase()
      return searchableText.includes(query) && (museum === 'all' || artifact.museum === museum)
    })
    .sort((first, second) => sortOrder === 'oldest'
      ? first.sortYear - second.sortYear
      : second.sortYear - first.sortYear)

  return (
    <>
      <section className="art-museum-hero archaeology-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Qadimgi tamaddunlar merosi</p>
          <h1>Arxeologiya muzeyi</h1>
          <p>Qadimgi dunyo tarixini o‘zgartirgan sakkizta asl eksponat va ularning hikoyalarini kashf eting.</p>
        </div>
      </section>

      <section className="art-museum-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Asarlar va tamaddunlar</p>
            <h2>Tosh, metall va xotirada<br /><em>saqlangan tarix.</em></h2>
          </div>
          <p>Eksponatlarni nomi, davri yoki saqlanayotgan muzey bo‘yicha qidiring. Har bir sahifada kelib chiqishi, topilgan joyi, o‘lchami, tarixiy tavsifi va tasvir manbasi keltirilgan.</p>
        </div>

        <div className="artwork-controls archaeology-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Eksponatni qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, davr yoki kelib chiqishni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Muzey bo‘yicha saralash</span>
            <select value={museum} onChange={(event) => setMuseum(event.target.value)}>
              <option value="all">Barcha muzeylar</option>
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
              <Link className="artwork-card" key={artifact.id} to={`/museums/archaeology/${artifact.id}`}>
                <span className="artwork-card-image">
                  <ArtifactImage artifact={artifact} className="artwork-image" />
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

export function ArchaeologicalArtifactDetailPage() {
  const { artifactId } = useParams()
  const artifactIndex = archaeologicalArtifacts.findIndex((item) => item.id === artifactId)
  const artifact = archaeologicalArtifacts[artifactIndex]

  if (!artifact) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu eksponat katalogda yo‘q.</h1>
        <Link to="/museums/archaeology"><ArrowLeft size={15} /> Arxeologiya muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = archaeologicalArtifacts[(artifactIndex - 1 + archaeologicalArtifacts.length) % archaeologicalArtifacts.length]
  const next = archaeologicalArtifacts[(artifactIndex + 1) % archaeologicalArtifacts.length]

  return (
    <article className="artwork-detail-page archaeology-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/archaeology">Arxeologiya muzeyi</Link><span>›</span>
          <span>{artifact.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <ArtifactImage artifact={artifact} className="artwork-detail-image" />
            <figcaption>{artifact.originalTitle} · {artifact.imageSource}</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{artifact.period}</p>
            <h1>{artifact.titleUz}</h1>
            <p className="artwork-detail-original">{artifact.originalTitle}</p>
            <p className="artwork-detail-artist">{artifact.artist}</p>
            <p className="artwork-detail-year">{artifact.period}</p>
            <p className="artwork-detail-summary">{artifact.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Eksponat haqida ma’lumot">
          <div><span>Yaratilgan davri</span><strong>{artifact.period}</strong></div>
          <div><span>Muallif</span><strong>{artifact.artist}</strong></div>
          <div><span>Kelib chiqishi</span><strong>{artifact.origin}</strong></div>
          <div><span>Topilgan joyi</span><strong>{artifact.discovery}</strong></div>
          <div><span>Materiali</span><strong>{artifact.medium}</strong></div>
          <div><span>O‘lchami</span><strong>{artifact.dimensions}</strong></div>
          <div><span>Saqlanayotgan muzey</span><strong>{artifact.museum}</strong></div>
          <div><span>Muzey joylashuvi</span><strong>{artifact.museumLocation}</strong></div>
        </section>

        <section className="artwork-sources" aria-label="Muzey va rasm manbalari">
          <div>
            <h2>Muzey kolleksiyasi</h2>
            <p>{artifact.museum}, {artifact.museumLocation}</p>
            <a href={artifact.museumUrl} target="_blank" rel="noreferrer">
              Rasmiy kolleksiya sahifasi <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va litsenziya</h2>
            <p>{artifact.imageSource} · {artifact.imageLicense}</p>
            <a href={artifact.imageSourceUrl} target="_blank" rel="noreferrer">
              Rasm manbasini ko‘rish <ExternalLink size={14} />
            </a>
            <a href={artifact.imageLicenseUrl} target="_blank" rel="noreferrer">
              Litsenziya tafsilotlari <ExternalLink size={14} />
            </a>
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa arxeologik eksponatlar">
          <Link to={`/museums/archaeology/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi eksponat</small>{previous.titleUz}</span></Link>
          <Link to="/museums/archaeology">Barcha eksponatlar</Link>
          <Link to={`/museums/archaeology/${next.id}`}><span><small>Keyingi eksponat</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
