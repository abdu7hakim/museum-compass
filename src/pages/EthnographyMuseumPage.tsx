import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, MapPin, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ethnographicArtifacts, type EthnographicArtifact } from '../data/ethnographicArtifacts'

function EthnographyImage({ artifact, className }: { artifact: EthnographicArtifact; className: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${className} artwork-image-fallback ethnography-image-fallback`} role="img" aria-label={`${artifact.imageAlt}. Rasm yuklanmadi.`}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>Rasm vaqtincha yuklanmadi. Manba kolleksiya sahifasida mavjud.</span>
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

function artifactMapUrl(artifact: EthnographicArtifact) {
  const { latitude, longitude, zoom } = artifact.map
  return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`
}

function artifactMapEmbedUrl(artifact: EthnographicArtifact) {
  const { latitude, longitude, bounds } = artifact.map
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bounds}&layer=mapnik&marker=${latitude}%2C${longitude}`
}

export function EthnographyMuseumPage() {
  const [search, setSearch] = useState('')
  const [continent, setContinent] = useState('all')
  const [country, setCountry] = useState('all')
  const query = search.trim().toLocaleLowerCase()
  const continents = [...new Set(ethnographicArtifacts.map((artifact) => artifact.continent))]
  const countries = [...new Set(ethnographicArtifacts.map((artifact) => artifact.countryOrRegion))]
  const visibleArtifacts = ethnographicArtifacts.filter((artifact) => {
    const searchableText = [
      artifact.titleUz,
      artifact.originalTitle,
      artifact.culturalGroup,
      artifact.countryOrRegion,
      artifact.continent,
      artifact.period,
      artifact.origin,
      artifact.museum,
    ].join(' ').toLocaleLowerCase()

    return searchableText.includes(query)
      && (continent === 'all' || artifact.continent === continent)
      && (country === 'all' || artifact.countryOrRegion === country)
  })

  return (
    <>
      <section className="art-museum-hero ethnography-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Xalqlar, hunarmandchilik va kundalik hayot</p>
          <h1>Etnografiya muzeyi</h1>
          <p>Dunyoning turli hududlaridan muzey kolleksiyalarida saqlanayotgan sakkizta aniq buyum bilan tanishing.</p>
        </div>
      </section>

      <section className="art-museum-section ethnography-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Madaniy meros to‘plami</p>
            <h2>Buyumlar hikoya qiladi:<br /><em>ustalik, xotira va makon.</em></h2>
          </div>
          <p>Har bir kartochka aniq muzey kolleksiya yozuviga bog‘langan. Nom, davr yoki madaniyat bo‘yicha qidiring, qit’a va mamlakat/hudud filtrlaridan foydalaning. Kelib chiqish xaritalari taxminiy hududni ko‘rsatadi, topilgan joyni emas.</p>
        </div>

        <div className="artwork-controls ethnography-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Etnografik eksponatni qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, madaniyat, davr yoki hududni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Qit’a bo‘yicha filtrlash</span>
            <select value={continent} onChange={(event) => setContinent(event.target.value)}>
              <option value="all">Barcha qit’alar</option>
              {continents.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select">
            <span className="sr-only">Mamlakat yoki hudud bo‘yicha filtrlash</span>
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              <option value="all">Barcha mamlakat va hududlar</option>
              {countries.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
        </div>

        <p className="artwork-result-count" aria-live="polite">{visibleArtifacts.length} ta eksponat</p>

        {visibleArtifacts.length > 0 ? (
          <div className="artwork-grid">
            {visibleArtifacts.map((artifact) => (
              <Link className="artwork-card ethnography-card" key={artifact.id} to={`/museums/ethnography/${artifact.id}`}>
                <span className="artwork-card-image">
                  <EthnographyImage artifact={artifact} className="artwork-image" />
                </span>
                <span className="artwork-card-copy">
                  <span className="artwork-card-movement">{artifact.culturalGroup} · {artifact.period}</span>
                  <strong>{artifact.titleUz}</strong>
                  <span className="artwork-original-title"><i>{artifact.originalTitle}</i></span>
                  <span className="artwork-card-meta">{artifact.countryOrRegion} · {artifact.museum}</span>
                  <span className="artwork-card-link">Batafsil ma’lumot <ArrowRight size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="artwork-empty-state">
            <Search size={22} />
            <p>Qidiruvingizga mos eksponat topilmadi.</p>
            <button type="button" onClick={() => { setSearch(''); setContinent('all'); setCountry('all') }}>
              Filtrlarni tozalash
            </button>
          </div>
        )}

        <p className="ethnography-credits">
          Tasvirlar: © Victoria and Albert Museum, London. V&A Explore shartlari notijorat foydalanish, 768 px gacha va loyiha mazmunining 25%idan oshmaslik talablarini belgilaydi; bu CC litsenziyasi emas. Tijoriy foydalanish uchun muzey ruxsati talab qilinadi.
          {' '}<a href="https://www.vam.ac.uk/info/va-websites-terms-conditions" target="_blank" rel="noreferrer">Foydalanish shartlari <ExternalLink size={13} /></a>
        </p>
      </section>
    </>
  )
}

export function EthnographicArtifactDetailPage() {
  const { artifactId } = useParams()
  const artifactIndex = ethnographicArtifacts.findIndex((item) => item.id === artifactId)
  const artifact = ethnographicArtifacts[artifactIndex]

  if (!artifact) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu buyum etnografiya katalogida yo‘q.</h1>
        <Link to="/museums/ethnography"><ArrowLeft size={15} /> Etnografiya muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = ethnographicArtifacts[(artifactIndex - 1 + ethnographicArtifacts.length) % ethnographicArtifacts.length]
  const next = ethnographicArtifacts[(artifactIndex + 1) % ethnographicArtifacts.length]

  return (
    <article className="artwork-detail-page ethnography-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/ethnography">Etnografiya muzeyi</Link><span>›</span>
          <span>{artifact.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <EthnographyImage key={artifact.id} artifact={artifact} className="artwork-detail-image" />
            <figcaption>{artifact.originalTitle} · Tasvir: © {artifact.imageSource}, London</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{artifact.culturalGroup} · {artifact.period}</p>
            <h1>{artifact.titleUz}</h1>
            <p className="artwork-detail-original"><i>{artifact.originalTitle}</i></p>
            <p className="artwork-detail-artist">{artifact.museum}</p>
            <p className="artwork-detail-year">{artifact.museumLocation}</p>
            <p className="artwork-detail-summary">{artifact.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Eksponat haqida ma’lumot">
          <div><span>Madaniyat yoki xalq</span><strong>{artifact.culturalGroup}</strong></div>
          <div><span>Yaratilgan davri</span><strong>{artifact.period}</strong></div>
          <div><span>Kelib chiqishi</span><strong>{artifact.origin}</strong></div>
          <div><span>Muallif yoki usta</span><strong>{artifact.creator}</strong></div>
          <div><span>Materiallar</span><strong>{artifact.materials}</strong></div>
          <div><span>Texnika</span><strong>{artifact.technique}</strong></div>
          <div><span>O‘lchamlari</span><strong>{artifact.dimensions}</strong></div>
          <div><span>Vazifasi</span><strong>{artifact.function}</strong></div>
          <div><span>Saqlanayotgan joy</span><strong>{artifact.museumLocation}</strong></div>
        </section>

        <section className="ethnography-map" aria-labelledby="origin-map-title">
          <div className="ethnography-map-copy">
            <p className="eyebrow"><MapPin size={14} /> Kelib chiqish hududi</p>
            <h2 id="origin-map-title">{artifact.countryOrRegion}</h2>
            <p>{artifact.map.note}</p>
            <a href={artifactMapUrl(artifact)} target="_blank" rel="noreferrer">
              OpenStreetMap’da ochish <ExternalLink size={14} />
            </a>
            <small>© OpenStreetMap contributors</small>
          </div>
          <iframe
            title={`${artifact.titleUz} — kelib chiqish hududining xaritasi`}
            src={artifactMapEmbedUrl(artifact)}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </section>

        <section className="artwork-sources ethnography-sources" aria-label="Muzey va rasm manbalari">
          <div>
            <h2>Rasmiy kolleksiya yozuvi</h2>
            <p>{artifact.museum}. Katalogdagi nom, sana, material va joylashuv ma’lumotlari shu yozuvga asoslangan.</p>
            <a href={artifact.museumUrl} target="_blank" rel="noreferrer">
              Muzey eksponati sahifasi <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va huquqlari</h2>
            <p>{artifact.imageLicense}</p>
            <a href={artifact.imageSourceUrl} target="_blank" rel="noreferrer">
              Rasm manbasi <ExternalLink size={14} />
            </a>
            <a href={artifact.imageLicenseUrl} target="_blank" rel="noreferrer">
              V&A foydalanish shartlari <ExternalLink size={14} />
            </a>
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa etnografik eksponatlar">
          <Link to={`/museums/ethnography/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi eksponat</small>{previous.titleUz}</span></Link>
          <Link to="/museums/ethnography">Barcha eksponatlar</Link>
          <Link to={`/museums/ethnography/${next.id}`}><span><small>Keyingi eksponat</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
