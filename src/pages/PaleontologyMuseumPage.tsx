import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { paleontologicalArtifacts, type PaleontologicalArtifact } from '../data/paleontologyArtifacts'

function PaleontologyImage({ artifact, className }: { artifact: PaleontologicalArtifact; className: string }) {
  const [failed, setFailed] = useState(false)

  if (!artifact.image || failed) {
    const message = artifact.image
      ? 'Rasm vaqtincha yuklanmadi'
      : 'Aynan shu namunaning ochiq litsenziyali rasmi topilmadi'
    return (
      <div className={`${className} artwork-image-fallback paleontology-image-fallback`} role="img" aria-label={artifact.imageAlt}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>{message}</span>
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

export function PaleontologyMuseumPage() {
  const [search, setSearch] = useState('')
  const [period, setPeriod] = useState('all')
  const [museum, setMuseum] = useState('all')
  const [sortOrder, setSortOrder] = useState<'oldest' | 'newest'>('oldest')

  const periods = [...new Set(paleontologicalArtifacts.map((artifact) => artifact.geologicalPeriod))]
  const museums = [...new Set(paleontologicalArtifacts.map((artifact) => artifact.museum))]
  const query = search.trim().toLocaleLowerCase()
  const visibleArtifacts = paleontologicalArtifacts
    .filter((artifact) => {
      const searchableText = [
        artifact.titleUz,
        artifact.originalTitle,
        artifact.scientificName,
        artifact.period,
        artifact.geologicalPeriod,
        artifact.discovery,
        artifact.museum,
      ].join(' ').toLocaleLowerCase()
      return searchableText.includes(query)
        && (period === 'all' || artifact.geologicalPeriod === period)
        && (museum === 'all' || artifact.museum === museum)
    })
    .sort((first, second) => sortOrder === 'oldest'
      ? second.ageMillionsAgo - first.ageMillionsAgo
      : first.ageMillionsAgo - second.ageMillionsAgo)

  return (
    <>
      <section className="art-museum-hero paleontology-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Yer tarixi va qadimiy hayot</p>
          <h1>Paleontologiya muzeyi</h1>
          <p>Qadimgi hayot izlarini saqlagan sakkizta qazilma namunasi bilan geologik vaqt bo‘ylab sayohat qiling.</p>
        </div>
      </section>

      <section className="art-museum-section paleontology-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Qazilma va geologik davrlar</p>
            <h2>Tosh qatlamlarida<br /><em>saqlangan hayot.</em></h2>
          </div>
          <p>Nom, ilmiy nom, davr yoki muzey bo‘yicha qidiring. Har bir sahifada aynan qaysi namuna ko‘rsatilgani, fossil yoki montaj ekanligi, manba va tasvir litsenziyasi qayd etilgan.</p>
        </div>

        <div className="artwork-controls paleontology-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Paleontologik eksponatni qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, tur, davr yoki muzeyni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Geologik davr bo‘yicha filtrlash</span>
            <select value={period} onChange={(event) => setPeriod(event.target.value)}>
              <option value="all">Barcha geologik davrlar</option>
              {periods.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select">
            <span className="sr-only">Muzey bo‘yicha filtrlash</span>
            <select value={museum} onChange={(event) => setMuseum(event.target.value)}>
              <option value="all">Barcha muzeylar</option>
              {museums.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select">
            <span className="sr-only">Geologik yosh bo‘yicha tartiblash</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'oldest' | 'newest')}>
              <option value="oldest">Eng qadimgi geologik yosh</option>
              <option value="newest">Eng yangi geologik yosh</option>
            </select>
          </label>
        </div>

        <p className="artwork-result-count" aria-live="polite">{visibleArtifacts.length} ta eksponat</p>

        {visibleArtifacts.length > 0 ? (
          <div className="artwork-grid">
            {visibleArtifacts.map((artifact) => (
              <Link className="artwork-card paleontology-card" key={artifact.id} to={`/museums/paleontology/${artifact.id}`}>
                <span className="artwork-card-image">
                  <PaleontologyImage artifact={artifact} className="artwork-image" />
                </span>
                <span className="artwork-card-copy">
                  <span className="artwork-card-movement">{artifact.geologicalPeriod} · {artifact.period.split('·')[1]?.trim()}</span>
                  <strong>{artifact.titleUz}</strong>
                  <span className="artwork-original-title"><i>{artifact.scientificName}</i></span>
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
            <button type="button" onClick={() => { setSearch(''); setPeriod('all'); setMuseum('all') }}>
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export function PaleontologicalArtifactDetailPage() {
  const { artifactId } = useParams()
  const artifactIndex = paleontologicalArtifacts.findIndex((item) => item.id === artifactId)
  const artifact = paleontologicalArtifacts[artifactIndex]

  if (!artifact) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu qazilma namunasi katalogda yo‘q.</h1>
        <Link to="/museums/paleontology"><ArrowLeft size={15} /> Paleontologiya muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = paleontologicalArtifacts[(artifactIndex - 1 + paleontologicalArtifacts.length) % paleontologicalArtifacts.length]
  const next = paleontologicalArtifacts[(artifactIndex + 1) % paleontologicalArtifacts.length]

  return (
    <article className="artwork-detail-page paleontology-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/paleontology">Paleontologiya muzeyi</Link><span>›</span>
          <span>{artifact.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <PaleontologyImage key={artifact.id} artifact={artifact} className="artwork-detail-image" />
            <figcaption>{artifact.originalTitle} · {artifact.imageSource}</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{artifact.period}</p>
            <h1>{artifact.titleUz}</h1>
            <p className="artwork-detail-original"><i>{artifact.scientificName}</i></p>
            <p className="artwork-detail-artist">{artifact.museum}</p>
            <p className="artwork-detail-year">{artifact.museumLocation}</p>
            <p className="artwork-detail-summary">{artifact.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Qazilma namunasi haqida ma’lumot">
          <div><span>Ilmiy nomi</span><strong><i>{artifact.scientificName}</i></strong></div>
          <div><span>Geologik davri va yoshi</span><strong>{artifact.period}</strong></div>
          <div><span>Topilgan joyi va yili</span><strong>{artifact.discovery}</strong></div>
          <div><span>Saqlangan qismlari</span><strong>{artifact.remains}</strong></div>
          <div><span>Asl qazilma yoki montaj</span><strong>{artifact.specimenStatus}</strong></div>
          <div><span>Saqlanayotgan muzey</span><strong>{artifact.museum}</strong></div>
          <div><span>Muzey joylashuvi</span><strong>{artifact.museumLocation}</strong></div>
        </section>

        <section className="artwork-sources" aria-label="Muzey va rasm manbalari">
          <div>
            <h2>Muzey manbasi va namuna holati</h2>
            <p>{artifact.museum}. {artifact.specimenStatus}</p>
            <a href={artifact.museumUrl} target="_blank" rel="noreferrer">
              Rasmiy muzey manbasi <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va litsenziya</h2>
            <p>{artifact.imageSource} · {artifact.imageLicense}</p>
            {artifact.imageSourceUrl && (
              <a href={artifact.imageSourceUrl} target="_blank" rel="noreferrer">
                Rasm yoki manba sahifasini ko‘rish <ExternalLink size={14} />
              </a>
            )}
            {artifact.imageLicenseUrl && (
              <a href={artifact.imageLicenseUrl} target="_blank" rel="noreferrer">
                Litsenziya tafsilotlari <ExternalLink size={14} />
              </a>
            )}
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa paleontologik eksponatlar">
          <Link to={`/museums/paleontology/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi eksponat</small>{previous.titleUz}</span></Link>
          <Link to="/museums/paleontology">Barcha eksponatlar</Link>
          <Link to={`/museums/paleontology/${next.id}`}><span><small>Keyingi eksponat</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
