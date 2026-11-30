import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { technologyArtifacts, type TechnologyArtifact } from '../data/technologyArtifacts'

function TechnologyImage({ artifact, className }: { artifact: TechnologyArtifact; className: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${className} artwork-image-fallback technology-image-fallback`} role="img" aria-label={`${artifact.imageAlt}. Rasm yuklanmadi.`}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>Rasm vaqtincha yuklanmadi. Rasmiy manba sahifasida ko‘rish mumkin.</span>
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

export function TechnologyMuseumPage() {
  const [search, setSearch] = useState('')
  const [period, setPeriod] = useState('all')
  const [discipline, setDiscipline] = useState('all')
  const query = search.trim().toLocaleLowerCase()
  const periods = [...new Set(technologyArtifacts.map((artifact) => artifact.period))]
    .sort((first, second) => Math.min(...technologyArtifacts.filter((artifact) => artifact.period === first).map((artifact) => artifact.yearForSort))
      - Math.min(...technologyArtifacts.filter((artifact) => artifact.period === second).map((artifact) => artifact.yearForSort)))
  const disciplines = [...new Set(technologyArtifacts.map((artifact) => artifact.discipline))]
  const visibleArtifacts = technologyArtifacts.filter((artifact) => {
    const searchableText = [
      artifact.titleUz,
      artifact.originalTitle,
      artifact.creator,
      artifact.discipline,
      artifact.period,
      artifact.origin,
      artifact.museum,
      artifact.objectType,
    ].join(' ').toLocaleLowerCase()

    return searchableText.includes(query)
      && (period === 'all' || artifact.period === period)
      && (discipline === 'all' || artifact.discipline === discipline)
  })
  const timelineArtifacts = [...technologyArtifacts].sort((first, second) => first.yearForSort - second.yearForSort)

  return (
    <>
      <section className="art-museum-hero technology-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Ilmiy g‘oyalar, muhandislik va kashfiyotlar</p>
          <h1>Fan va texnologiya muzeyi</h1>
          <p>Haqiqiy kolleksiya buyumlari va aniq belgilangan modellar orqali insoniyatning texnologik taraqqiyotini kuzating.</p>
        </div>
      </section>

      <section className="art-museum-section technology-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Sakkizta namuna · XVII–XX asrlar</p>
            <h2>G‘oyadan ixtiroga:<br /><em>texnologiyaning yo‘li.</em></h2>
          </div>
          <p>Qidiruv, davr va fan yo‘nalishi bo‘yicha filtrlash mumkin. Har bir sahifada asl buyum, sinov qismi, rekonstruksiya yoki masshtabli model ekanligi hamda tasvir huquqlari alohida ko‘rsatilgan.</p>
        </div>

        <section className="technology-timeline" aria-labelledby="technology-timeline-title">
          <div className="technology-timeline-heading">
            <p className="eyebrow">Vaqt chizig‘i</p>
            <h2 id="technology-timeline-title">Ilmiy taraqqiyot bosqichlari</h2>
          </div>
          <div className="technology-timeline-track">
            {timelineArtifacts.map((artifact) => (
              <Link key={artifact.id} to={`/museums/technology/${artifact.id}`} className="technology-timeline-item">
                <span>{artifact.yearForSort}</span>
                <strong>{artifact.titleUz}</strong>
                <small>{artifact.discipline}</small>
              </Link>
            ))}
          </div>
        </section>

        <div className="artwork-controls technology-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Eksponatlarni qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, ixtirochi, davr yoki yo‘nalishni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Tarixiy davr bo‘yicha filtrlash</span>
            <select value={period} onChange={(event) => setPeriod(event.target.value)}>
              <option value="all">Barcha davrlar</option>
              {periods.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select">
            <span className="sr-only">Fan yo‘nalishi bo‘yicha filtrlash</span>
            <select value={discipline} onChange={(event) => setDiscipline(event.target.value)}>
              <option value="all">Barcha yo‘nalishlar</option>
              {disciplines.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
        </div>

        <p className="artwork-result-count" aria-live="polite">{visibleArtifacts.length} ta eksponat</p>

        {visibleArtifacts.length > 0 ? (
          <div className="artwork-grid">
            {visibleArtifacts.map((artifact) => (
              <Link className="artwork-card technology-card" key={artifact.id} to={`/museums/technology/${artifact.id}`}>
                <span className="artwork-card-image">
                  <TechnologyImage artifact={artifact} className="artwork-image" />
                </span>
                <span className="artwork-card-copy">
                  <span className="artwork-card-movement">{artifact.period} · {artifact.discipline}</span>
                  <strong>{artifact.titleUz}</strong>
                  <span className="artwork-original-title"><i>{artifact.originalTitle}</i></span>
                  <span className="artwork-card-meta">{artifact.date} · {artifact.museum}</span>
                  <span className="technology-card-status">{artifact.objectType}</span>
                  <span className="artwork-card-link">Batafsil ma’lumot <ArrowRight size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="artwork-empty-state">
            <Search size={22} />
            <p>Qidiruvingizga mos eksponat topilmadi.</p>
            <button type="button" onClick={() => { setSearch(''); setPeriod('all'); setDiscipline('all') }}>
              Filtrlarni tozalash
            </button>
          </div>
        )}

        <p className="technology-collection-note">
          Tasvirlar Science Museum Group kolleksiya sahifalaridan yuklanadi. Ularning fotosuratlariga alohida ochiq litsenziya ko‘rsatilmagan; sahifalarda huquq egasi qayd etilgan. Katalog matnlariga berilgan CC BY 4.0 litsenziyasi tasvirlarni qamrab olmaydi.
        </p>
      </section>
    </>
  )
}

export function TechnologyArtifactDetailPage() {
  const { artifactId } = useParams()
  const artifactIndex = technologyArtifacts.findIndex((item) => item.id === artifactId)
  const artifact = technologyArtifacts[artifactIndex]

  if (!artifact) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu buyum Fan va texnologiya muzeyi katalogida yo‘q.</h1>
        <Link to="/museums/technology"><ArrowLeft size={15} /> Fan va texnologiya muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = technologyArtifacts[(artifactIndex - 1 + technologyArtifacts.length) % technologyArtifacts.length]
  const next = technologyArtifacts[(artifactIndex + 1) % technologyArtifacts.length]

  return (
    <article className="artwork-detail-page technology-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/technology">Fan va texnologiya muzeyi</Link><span>›</span>
          <span>{artifact.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <TechnologyImage key={artifact.id} artifact={artifact} className="artwork-detail-image" />
            <figcaption>{artifact.originalTitle} · Tasvir: {artifact.imageSource}</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{artifact.period} · {artifact.discipline}</p>
            <h1>{artifact.titleUz}</h1>
            <p className="artwork-detail-original"><i>{artifact.originalTitle}</i></p>
            <p className="artwork-detail-artist">{artifact.museum}</p>
            <p className="artwork-detail-year">{artifact.museumLocation}</p>
            <p className="artwork-detail-summary">{artifact.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Eksponat haqida ma’lumot">
          <div><span>Yaratilgan davri</span><strong>{artifact.date}</strong></div>
          <div><span>Ixtirochi yoki ishlab chiqaruvchi</span><strong>{artifact.creator}</strong></div>
          <div><span>Kelib chiqishi</span><strong>{artifact.origin}</strong></div>
          <div><span>Buyumning holati</span><strong>{artifact.objectType}</strong></div>
          <div><span>Materiallari</span><strong>{artifact.materials}</strong></div>
          <div><span>O‘lchamlari</span><strong>{artifact.dimensions}</strong></div>
          <div><span>Asosiy vazifasi</span><strong>{artifact.function}</strong></div>
          <div><span>Saqlanayotgan muzey</span><strong>{artifact.museumLocation}</strong></div>
        </section>

        <section className="technology-learning-grid" aria-label="Eksponatning ilmiy ahamiyati">
          <div>
            <p className="eyebrow">Bilasizmi?</p>
            <h2>Qiziqarli ma’lumot</h2>
            <p>{artifact.didYouKnow}</p>
          </div>
          <div>
            <p className="eyebrow">Bu ixtiro nima uchun muhim?</p>
            <h2>Tarixiy ahamiyati</h2>
            <p>{artifact.importance}</p>
          </div>
        </section>

        <section className="artwork-sources technology-sources" aria-label="Muzey va rasm manbalari">
          <div>
            <h2>Rasmiy kolleksiya yozuvi</h2>
            <p>{artifact.museum}. Buyumning nomi, sanasi, yaratuvchisi va tavsifi shu katalog yozuviga asoslangan.</p>
            <a href={artifact.museumUrl} target="_blank" rel="noreferrer">
              Eksponatning rasmiy sahifasi <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va huquqlari</h2>
            <p>{artifact.imageLicense}</p>
            <a href={artifact.museumUrl} target="_blank" rel="noreferrer">
              Rasm manbasi <ExternalLink size={14} />
            </a>
            <a href={artifact.imageLicenseUrl} target="_blank" rel="noreferrer">
              Kolleksiya ma’lumotlaridan foydalanish <ExternalLink size={14} />
            </a>
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa texnologik eksponatlar">
          <Link to={`/museums/technology/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi eksponat</small>{previous.titleUz}</span></Link>
          <Link to="/museums/technology">Barcha eksponatlar</Link>
          <Link to={`/museums/technology/${next.id}`}><span><small>Keyingi eksponat</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
