import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { artworks, type Artwork } from '../data/artworks'

function ArtworkImage({ artwork, className }: { artwork: Artwork; className: string }) {
  const [failed, setFailed] = useState(false)

  if (!artwork.image || failed) {
    return (
      <div className={`${className} artwork-image-fallback`} role="img" aria-label={artwork.imageAlt}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>{artwork.image ? 'Rasm vaqtincha yuklanmadi' : 'Asar tasviri huquq bilan himoyalangan'}</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={artwork.image}
      alt={artwork.imageAlt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export function ArtMuseumPage() {
  const [search, setSearch] = useState('')
  const [author, setAuthor] = useState('all')
  const [movement, setMovement] = useState('all')
  const [sortOrder, setSortOrder] = useState<'oldest' | 'newest'>('oldest')

  const authors = [...new Set(artworks.map((artwork) => artwork.artist))]
  const movements = [...new Set(artworks.map((artwork) => artwork.movement))]
  const query = search.trim().toLocaleLowerCase()
  const visibleArtworks = artworks
    .filter((artwork) => {
      const searchableText = `${artwork.titleUz} ${artwork.originalTitle} ${artwork.artist}`.toLocaleLowerCase()
      return searchableText.includes(query)
        && (author === 'all' || artwork.artist === author)
        && (movement === 'all' || artwork.movement === movement)
    })
    .sort((first, second) => sortOrder === 'oldest'
      ? first.sortYear - second.sortYear
      : second.sortYear - first.sortYear)

  return (
    <>
      <section className="art-museum-hero">
        <img src="/images/gallery-paintings.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Jahon san’ati durdonalari</p>
          <h1>San’at muzeyi</h1>
          <p>Turli davrlar va madaniyatlarni o‘zgartirgan sakkizta mashhur asar bilan yaqindan tanishing.</p>
        </div>
      </section>

      <section className="art-museum-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Rassomlar va davrlar</p>
            <h2>Har bir asar —<br /><em>o‘z davrining ovozi.</em></h2>
          </div>
          <p>Asarlarni nomi yoki rassom bo‘yicha qidiring, yo‘nalish bo‘yicha saralang va muzey ma’lumotlari hamda tarixiy tavsiflarini ko‘ring.</p>
        </div>

        <div className="artwork-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Asar yoki rassomni qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Asar yoki rassomni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Rassom bo‘yicha saralash</span>
            <select value={author} onChange={(event) => setAuthor(event.target.value)}>
              <option value="all">Barcha rassomlar</option>
              {authors.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select">
            <span className="sr-only">San’at yo‘nalishi bo‘yicha saralash</span>
            <select value={movement} onChange={(event) => setMovement(event.target.value)}>
              <option value="all">Barcha yo‘nalishlar</option>
              {movements.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="artwork-select artwork-sort">
            <span className="sr-only">Tarixiy davr bo‘yicha tartiblash</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'oldest' | 'newest')}>
              <option value="oldest">Eng qadimgidan</option>
              <option value="newest">Eng yangidan</option>
            </select>
          </label>
        </div>

        <p className="artwork-result-count" aria-live="polite">
          {visibleArtworks.length} ta asar
        </p>

        {visibleArtworks.length > 0 ? (
          <div className="artwork-grid">
            {visibleArtworks.map((artwork) => (
              <Link className="artwork-card" key={artwork.id} to={`/museums/art/${artwork.id}`}>
                <span className="artwork-card-image">
                  <ArtworkImage artwork={artwork} className="artwork-image" />
                </span>
                <span className="artwork-card-copy">
                  <span className="artwork-card-movement">{artwork.movement}</span>
                  <strong>{artwork.titleUz}</strong>
                  <span className="artwork-original-title">{artwork.originalTitle}</span>
                  <span className="artwork-card-meta">{artwork.artist} · {artwork.year}</span>
                  <span className="artwork-card-link">Batafsil ma’lumot <ArrowRight size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="artwork-empty-state">
            <Search size={22} />
            <p>Qidiruvingizga mos asar topilmadi.</p>
            <button type="button" onClick={() => { setSearch(''); setAuthor('all'); setMovement('all') }}>
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export function ArtworkDetailPage() {
  const { artworkId } = useParams()
  const artworkIndex = artworks.findIndex((artwork) => artwork.id === artworkId)
  const artwork = artworks[artworkIndex]

  if (!artwork) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu asar katalogda yo‘q.</h1>
        <Link to="/museums/art"><ArrowLeft size={15} /> San’at muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = artworks[(artworkIndex - 1 + artworks.length) % artworks.length]
  const next = artworks[(artworkIndex + 1) % artworks.length]

  return (
    <article className="artwork-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/art">San’at muzeyi</Link><span>›</span>
          <span>{artwork.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <ArtworkImage artwork={artwork} className="artwork-detail-image" />
            <figcaption>{artwork.originalTitle} · {artwork.imageSource}</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{artwork.movement}</p>
            <h1>{artwork.titleUz}</h1>
            <p className="artwork-detail-original">{artwork.originalTitle}</p>
            <p className="artwork-detail-artist">{artwork.artist}</p>
            <p className="artwork-detail-year">{artwork.year}</p>
            <p className="artwork-detail-summary">{artwork.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Asar haqida ma’lumot">
          <div><span>San’at yo‘nalishi</span><strong>{artwork.movement}</strong></div>
          <div><span>Material va texnika</span><strong>{artwork.medium}</strong></div>
          <div><span>O‘lchami</span><strong>{artwork.dimensions}</strong></div>
          <div><span>Yaratilgan mamlakat</span><strong>{artwork.creationCountry}</strong></div>
          <div><span>Saqlanayotgan muzey</span><strong>{artwork.museum}</strong></div>
          <div><span>Muzey joylashuvi</span><strong>{artwork.museumLocation}</strong></div>
        </section>

        <section className="artwork-sources" aria-label="Rasm va kolleksiya manbalari">
          <div>
            <h2>Muzey kolleksiyasi</h2>
            <p>{artwork.museum}, {artwork.museumLocation}</p>
            <a href={artwork.museumUrl} target="_blank" rel="noreferrer">
              Rasmiy kolleksiya sahifasi <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va litsenziya</h2>
            <p>{artwork.imageSource} · {artwork.imageLicense}</p>
            <a href={artwork.imageSourceUrl} target="_blank" rel="noreferrer">
              Manbani ko‘rish <ExternalLink size={14} />
            </a>
            {artwork.imageLicenseUrl && (
              <a href={artwork.imageLicenseUrl} target="_blank" rel="noreferrer">
                Litsenziya tafsilotlari <ExternalLink size={14} />
              </a>
            )}
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa san’at asarlari">
          <Link to={`/museums/art/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi asar</small>{previous.titleUz}</span></Link>
          <Link to="/museums/art">Barcha asarlar</Link>
          <Link to={`/museums/art/${next.id}`}><span><small>Keyingi asar</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
