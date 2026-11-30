import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, ImageOff, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { historicalBooks, type HistoricalBook } from '../data/historicalBooks'

function HistoricalBookImage({ book, className }: { book: HistoricalBook; className: string }) {
  const [failed, setFailed] = useState(false)

  if (!book.image || failed) {
    return (
      <div className={`${className} artwork-image-fallback books-image-fallback`} role="img" aria-label={book.imageAlt}>
        <ImageOff size={28} strokeWidth={1.4} />
        <span>{book.image ? 'Rasm vaqtincha yuklanmadi' : 'Ochiq litsenziyali asl tasvir topilmadi'}</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={book.image}
      alt={book.imageAlt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export function BooksManuscriptsMuseumPage() {
  const [search, setSearch] = useState('')
  const [institution, setInstitution] = useState('all')
  const [sortOrder, setSortOrder] = useState<'oldest' | 'newest'>('oldest')

  const institutions = [...new Set(historicalBooks.map((book) => book.holdingInstitution))]
  const query = search.trim().toLocaleLowerCase()
  const visibleBooks = historicalBooks
    .filter((book) => {
      const searchableText = [
        book.titleUz,
        book.originalTitle,
        book.creator,
        book.period,
        book.origin,
        book.language,
        book.holdingInstitution,
      ].join(' ').toLocaleLowerCase()
      return searchableText.includes(query)
        && (institution === 'all' || book.holdingInstitution === institution)
    })
    .sort((first, second) => sortOrder === 'oldest'
      ? first.sortYear - second.sortYear
      : second.sortYear - first.sortYear)

  return (
    <>
      <section className="art-museum-hero books-museum-hero">
        <img src="/images/gallery-main-hall.jpg" alt="" />
        <div className="art-museum-hero-shade" />
        <div className="art-museum-hero-copy">
          <Link to="/museums"><ArrowLeft size={15} /> Muzeylar galereyasiga qaytish</Link>
          <p className="eyebrow">Nodir kitoblar va yozma meros</p>
          <h1>Kitob va qo‘lyozmalar muzeyi</h1>
          <p>Asrlar davomida bilim, e’tiqod va tarixni saqlagan sakkizta noyob kitob hamda qo‘lyozmani kashf eting.</p>
        </div>
      </section>

      <section className="art-museum-section books-museum-section">
        <div className="art-museum-intro">
          <div>
            <p className="eyebrow">Yozuv va xotira tarixi</p>
            <h2>Har bir sahifa —<br /><em>o‘tmishdan qolgan ovoz.</em></h2>
          </div>
          <p>Nom, muallif, til yoki saqlanayotgan kolleksiya bo‘yicha izlang. Har bir eksponatda aynan qaysi nusxa yoki folio ko‘rsatilgani, tarixiy tavsifi va tasvir huquqlari berilgan.</p>
        </div>

        <div className="artwork-controls books-controls">
          <label className="artwork-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Kitob yoki qo‘lyozmani qidirish</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, muallif, til yoki davrni qidiring"
            />
          </label>
          <label className="artwork-select">
            <span className="sr-only">Kolleksiya bo‘yicha filtrlash</span>
            <select value={institution} onChange={(event) => setInstitution(event.target.value)}>
              <option value="all">Barcha kolleksiyalar</option>
              {institutions.map((name) => <option key={name} value={name}>{name}</option>)}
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

        <p className="artwork-result-count" aria-live="polite">{visibleBooks.length} ta eksponat</p>

        {visibleBooks.length > 0 ? (
          <div className="artwork-grid">
            {visibleBooks.map((book) => (
              <Link className="artwork-card books-card" key={book.id} to={`/museums/books/${book.id}`}>
                <span className="artwork-card-image">
                  <HistoricalBookImage book={book} className="artwork-image" />
                </span>
                <span className="artwork-card-copy">
                  <span className="artwork-card-movement">{book.period}</span>
                  <strong>{book.titleUz}</strong>
                  <span className="artwork-original-title">{book.originalTitle}</span>
                  <span className="artwork-card-meta">{book.holdingInstitution} · {book.holdingLocation}</span>
                  <span className="artwork-card-link">Batafsil ma’lumot <ArrowRight size={14} /></span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="artwork-empty-state">
            <Search size={22} />
            <p>Qidiruvingizga mos eksponat topilmadi.</p>
            <button type="button" onClick={() => { setSearch(''); setInstitution('all') }}>
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export function BookManuscriptDetailPage() {
  const { artifactId } = useParams()
  const bookIndex = historicalBooks.findIndex((item) => item.id === artifactId)
  const book = historicalBooks[bookIndex]

  if (!book) {
    return (
      <section className="artwork-not-found">
        <p className="eyebrow">Topilmadi</p>
        <h1>Bu qo‘lyozma katalogda yo‘q.</h1>
        <Link to="/museums/books"><ArrowLeft size={15} /> Kitob va qo‘lyozmalar muzeyiga qaytish</Link>
      </section>
    )
  }

  const previous = historicalBooks[(bookIndex - 1 + historicalBooks.length) % historicalBooks.length]
  const next = historicalBooks[(bookIndex + 1) % historicalBooks.length]

  return (
    <article className="artwork-detail-page books-detail-page">
      <div className="artwork-detail-wrap">
        <nav className="artwork-breadcrumb" aria-label="Sahifa yo‘li">
          <Link to="/museums">Muzeylar</Link><span>›</span>
          <Link to="/museums/books">Kitob va qo‘lyozmalar muzeyi</Link><span>›</span>
          <span>{book.titleUz}</span>
        </nav>

        <div className="artwork-detail-layout">
          <figure className="artwork-detail-figure">
            <HistoricalBookImage key={book.id} book={book} className="artwork-detail-image" />
            <figcaption>{book.originalTitle} · {book.imageSource}</figcaption>
          </figure>

          <div className="artwork-detail-copy">
            <p className="eyebrow">{book.period}</p>
            <h1>{book.titleUz}</h1>
            <p className="artwork-detail-original">{book.originalTitle}</p>
            <p className="artwork-detail-artist">{book.creator}</p>
            <p className="artwork-detail-year">{book.holdingInstitution} · {book.holdingLocation}</p>
            <p className="artwork-detail-summary">{book.description}</p>
          </div>
        </div>

        <section className="artwork-facts" aria-label="Kitob yoki qo‘lyozma haqida ma’lumot">
          <div><span>Yozilgan davri</span><strong>{book.period}</strong></div>
          <div><span>Muallif, xattot yoki bosmachi</span><strong>{book.creator}</strong></div>
          <div><span>Kelib chiqishi</span><strong>{book.origin}</strong></div>
          <div><span>Yaratilgan mamlakat</span><strong>{book.creationCountry}</strong></div>
          <div><span>Materiali</span><strong>{book.material}</strong></div>
          <div><span>Til</span><strong>{book.language}</strong></div>
          <div><span>Yozuv va tayyorlash usuli</span><strong>{book.technique}</strong></div>
          <div><span>O‘lchami</span><strong>{book.dimensions}</strong></div>
          <div><span>Saqlanayotgan kolleksiya</span><strong>{book.holdingInstitution}</strong></div>
          <div><span>Saqlanish joyi va aniq nusxa</span><strong>{book.holdingLocation}. {book.holdingStatus}</strong></div>
        </section>

        <section className="artwork-sources" aria-label="Kolleksiya va rasm manbalari">
          <div>
            <h2>Kolleksiya va nusxa</h2>
            <p>{book.holdingInstitution}. {book.holdingStatus}</p>
            <a href={book.institutionUrl} target="_blank" rel="noreferrer">
              Rasmiy manba sahifasi <ExternalLink size={14} />
            </a>
          </div>
          <div>
            <h2>Rasm manbasi va litsenziya</h2>
            <p>{book.imageSource} · {book.imageLicense}</p>
            <a href={book.imageSourceUrl} target="_blank" rel="noreferrer">
              Rasm manbasini ko‘rish <ExternalLink size={14} />
            </a>
            {book.imageLicenseUrl && (
              <a href={book.imageLicenseUrl} target="_blank" rel="noreferrer">
                Litsenziya yoki foydalanish shartlari <ExternalLink size={14} />
              </a>
            )}
          </div>
        </section>

        <nav className="artwork-neighbors" aria-label="Boshqa kitob va qo‘lyozmalar">
          <Link to={`/museums/books/${previous.id}`}><ArrowLeft size={16} /><span><small>Oldingi eksponat</small>{previous.titleUz}</span></Link>
          <Link to="/museums/books">Barcha eksponatlar</Link>
          <Link to={`/museums/books/${next.id}`}><span><small>Keyingi eksponat</small>{next.titleUz}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </article>
  )
}
