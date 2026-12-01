import { useEffect, useMemo, useRef, useState, type FormEvent, type SyntheticEvent } from 'react'
import { ArrowDownToLine, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Clock3, FileText, Play, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { KahootQuizSection } from '../components/KahootQuizSection'
import { categoriesByPage, pageDetails, resources } from '../data/catalog'
import { weeklyLessons, type WeeklyLesson } from '../data/weeklyLessons'
import type { CatalogKind, Resource } from '../types'

const emptyResources: Resource[] = []
const defaultVideoFallbackImage = '/images/gallery-main-hall.jpg'

function applyThumbnailFallback(event: SyntheticEvent<HTMLImageElement>, fallback = defaultVideoFallbackImage) {
  const img = event.currentTarget
  if (img.dataset.fallbackApplied === 'true') return
  img.dataset.fallbackApplied = 'true'
  img.src = fallback
}

function normalizeSearchText(value: string) {
  return value.toLowerCase().replace(/[\u2018\u2019'`ʼ]/g, "'")
}

function downloadDetails(title: string, format: string) {
  const contents = `${title}\n\nNamuna resurs\nFayl turi: ${format}\n\nUshbu namuna muzey resurslari omboriga ulanmagan.`
  const url = URL.createObjectURL(new Blob([contents], { type: 'text/plain;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-details.txt`
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function SectionHero({ page }: { page: CatalogKind }) {
  const detail = pageDetails[page]
  return (
    <section className={`inner-hero inner-hero-${page}`}>
      <img src={detail.image} alt="" />
      <div className="inner-hero-overlay" />
      {page === 'kahoot' && (
        <div className="kahoot-hero-visual" aria-hidden="true">
          <span>Kahoot!</span>
          <i>?</i><i>✦</i><i>✓</i>
        </div>
      )}
      <div className="inner-hero-content frame-corners">
        <p className="eyebrow">{detail.eyebrow}</p>
        <h1>{detail.title}</h1>
        <p>{detail.intro}</p>
      </div>
    </section>
  )
}

function ResourceDialog({ resource, onClose, video = false, assignment = false }: { resource: Resource; onClose: () => void; video?: boolean; assignment?: boolean }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [onClose])

  const isExternalVideo = video && resource.type === 'external'
  const isEmbedVideo = video && !isExternalVideo && Boolean(resource.embedUrl)

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="resource-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Ko‘rishni yopish" onClick={onClose}><X size={20} /></button>
        {isEmbedVideo ? (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#110d0a' }}>
            <iframe
              src={resource.embedUrl}
              title={resource.title}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        ) : resource.image ? (
          <img
            className="modal-image"
            src={resource.image}
            alt={isExternalVideo ? resource.title : ''}
            onError={video ? (event) => applyThumbnailFallback(event, resource.fallbackImage) : undefined}
          />
        ) : null}
        <div className="modal-content">
          <span className="eyebrow">{resource.category} {resource.format ? `· ${resource.format}` : ''}</span>
          <h2 id="modal-title">{resource.title}</h2>
          <p>{resource.description}</p>
          {isExternalVideo && resource.url && (
            <a className="button button-gold" href={resource.url} target="_blank" rel="noopener noreferrer">
              Havolani ochish ↗
            </a>
          )}
          {!video && (
            <div className="preview-notice">
              {assignment
                ? 'Bajargan ishingizni elektron portfoliongizda saqlang. Topshiriqni sayt orqali yuborish funksiyasi hozircha mavjud emas.'
                : 'Hujjat ko‘rinishi hozircha namuna. To‘liq resursni ko‘rsatish uchun muzey hujjatlar kutubxonasini ulang.'}
            </div>
          )}
          {resource.format && !video && <button className="button button-dark" type="button" onClick={() => downloadDetails(resource.title, resource.format ?? 'hujjat')}><ArrowDownToLine size={15} /> Ma’lumotni yuklab olish</button>}
        </div>
      </section>
    </div>
  )
}

function ResourceCard({ item, kind, onSelect }: { item: Resource; kind: CatalogKind; onSelect: (item: Resource, video?: boolean) => void }) {
  const isImageCard = Boolean(item.image)
  return (
    <article className={`resource-card${isImageCard ? ' resource-card-visual' : ''}`}>
      {item.image && (
        <button type="button" className="resource-image-button" onClick={() => onSelect(item, kind === 'videos')} aria-label={`${kind === 'videos' ? 'Ijro etish' : 'Ko‘rish'}: ${item.title}`}>
          <img src={item.image} alt="" loading="lazy" />
          {kind === 'videos' && <span className="video-play"><Play size={17} fill="currentColor" /></span>}
        </button>
      )}
      <div className="resource-card-body">
        <div className="resource-meta"><span>{item.category}</span>{item.format && <span>{item.format}</span>}</div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.date && <div className="resource-date"><Clock3 size={14} />{item.date}</div>}
        {item.duration && <div className="resource-date"><Play size={13} />{item.duration}</div>}
        {item.status && <span className={`status-pill status-${item.status.toLowerCase().replace(' ', '-')}`}>{({ Upcoming: 'Kutilmoqda', 'In progress': 'Jarayonda', Complete: 'Yakunlangan' } as const)[item.status]}</span>}
        <div className="resource-actions">
          {kind === 'kahoot' ? (
            <a className="text-link" href="https://kahoot.it/" target="_blank" rel="noreferrer">Kahoot’ni ochish <ArrowUpRight size={14} /></a>
          ) : kind === 'videos' ? (
            <button type="button" className="text-link button-as-link" onClick={() => onSelect(item, true)}>Namunani ko‘rish <Play size={13} /></button>
          ) : (
            <>
              <button type="button" className="text-link button-as-link" onClick={() => onSelect(item)}>Ko‘rib chiqish <ArrowRight size={14} /></button>
              {item.format && kind !== 'weekly' && <button type="button" className="download-button" onClick={() => downloadDetails(item.title, item.format ?? 'hujjat')} aria-label={`${item.title} ma’lumotini yuklab olish`}><ArrowDownToLine size={15} /></button>}
            </>
          )}
        </div>
      </div>
    </article>
  )
}

function PresentationGallery({
  items,
  search,
  onSearchChange,
}: {
  items: Resource[]
  search: string
  onSearchChange: (value: string) => void
}) {
  return (
    <section className="presentation-gallery">
      <label className="presentation-search">
        <span className="sr-only">Taqdimotlarni qidirish</span>
        <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Taqdimotlarni qidirish..." />
        <Search size={17} />
      </label>
      {items.length > 0 ? (
        <div className="presentation-grid">
          {items.map((item) => (
            <article className="presentation-card" key={item.id}>
              <div className="presentation-image">
                {item.image && <img src={item.image} alt={item.title} loading="lazy" />}
                <span>{item.category}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.format}</p>
              <a
                href={item.href}
                download
                className="presentation-download"
                style={{ textDecoration: 'none' }}
              >
                Yuklab olish <ArrowDownToLine size={14} />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><Search size={20} /><p>Qidiruvingizga mos taqdimot topilmadi.</p></div>
      )}
    </section>
  )
}

function VideoGallery({
  items,
  selectedVideo,
  search,
  onSearchChange,
  onSelectVideo,
  onOpenModal,
}: {
  items: Resource[]
  selectedVideo: Resource | undefined
  search: string
  onSearchChange: (value: string) => void
  onSelectVideo: (item: Resource) => void
  onOpenModal: () => void
}) {
  const previewVideo = selectedVideo ?? items[0]

  return (
    <section className="video-gallery">
      <div className="video-gallery-heading">
        <div><p className="eyebrow">Muzey hikoyalari</p><h2>Ko‘ring. Tinglang. Kashf eting.</h2></div>
        <label className="video-search">
          <span className="sr-only">Videolarni qidirish</span>
          <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Videolarni qidirish..." />
          <Search size={16} />
        </label>
      </div>
      {items.length > 0 && previewVideo ? (
        <div className="video-feature-layout">
          <div className="video-featured-column">
            <button type="button" className="video-featured" onClick={onOpenModal} aria-label={`${previewVideo.title} videosini tomosha qilish`}>
              {previewVideo.image && (
                <img
                  key={previewVideo.id}
                  src={previewVideo.image}
                  alt={previewVideo.title}
                  onError={(event) => applyThumbnailFallback(event, previewVideo.fallbackImage)}
                />
              )}
              <span className="video-featured-shade" />
              <span className="video-featured-play"><Play size={24} fill="currentColor" /></span>
              <span className="video-featured-caption">
                <strong>{previewVideo.title}</strong>
                <small>{previewVideo.category}{previewVideo.format ? ` · ${previewVideo.format}` : ''}</small>
              </span>
            </button>
            {previewVideo.imageAttribution && (
              <p className="video-image-credit">
                Rasm: <a href={previewVideo.imageAttribution.sourceUrl} target="_blank" rel="noreferrer">{previewVideo.imageAttribution.author}</a>
                {' · '}
                <a href={previewVideo.imageAttribution.licenseUrl} target="_blank" rel="noreferrer">{previewVideo.imageAttribution.license}</a>
                {' · '}{previewVideo.imageAttribution.changes}
              </p>
            )}
          </div>
          <div className="video-playlist">
            {items.map((item) => {
              const isSelected = previewVideo.id === item.id
              return (
                <button
                  type="button"
                  className="video-playlist-item"
                  key={item.id}
                  aria-current={isSelected ? 'true' : undefined}
                  onClick={() => onSelectVideo(item)}
                  style={{
                    padding: '6px 8px',
                    borderLeft: isSelected ? '2px solid var(--gold-light)' : '2px solid transparent',
                    background: isSelected ? 'rgba(211, 184, 121, 0.14)' : 'transparent',
                    transition: 'background .2s ease, border-color .2s ease',
                  }}
                >
                  <span
                    className="video-playlist-image"
                    style={isSelected ? { borderColor: 'var(--gold-light)' } : undefined}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        onError={(event) => applyThumbnailFallback(event, item.fallbackImage)}
                      />
                    )}
                    <span><Play size={13} fill="currentColor" /></span>
                  </span>
                  <span className="video-playlist-copy">
                    <strong style={isSelected ? { color: 'var(--gold-light)' } : undefined}>{item.title}</strong>
                    <small>{item.category}{item.format ? ` · ${item.format}` : ''}</small>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="video-empty"><Search size={20} /><p>Qidiruvingizga mos video topilmadi.</p></div>
      )}
    </section>
  )
}

function AssignmentList({ items, onSelect }: { items: Resource[]; onSelect: (item: Resource) => void }) {
  const statusLabels = { Upcoming: 'Yangi', 'In progress': 'Jarayonda', Complete: 'Bajarildi' } as const

  return (
    <section className="assignment-section">
      <div className="assignment-list-heading">
        <p className="eyebrow">Topshiriqlar ro‘yxati</p>
        <span>{items.length} ta topshiriq</span>
      </div>
      {items.length > 0 ? (
        <div className="assignment-list">
          {items.map((item) => (
            <button type="button" className="assignment-row" key={item.id} onClick={() => onSelect(item)}>
              <span className="assignment-file-icon"><FileText size={19} /></span>
              <span className="assignment-copy">
                <strong>{item.title}</strong>
                <small>{item.category}{item.date ? ` · ${item.date}` : ''}</small>
              </span>
              {item.status && <span className={`assignment-status assignment-status-${item.status.toLowerCase().replace(' ', '-')}`}>{statusLabels[item.status]}</span>}
              <ArrowRight className="assignment-row-arrow" size={16} />
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-state"><Search size={20} /><p>Hozircha topshiriqlar topilmadi.</p></div>
      )}
      <p className="assignment-note">Topshiriqlar 1–11-hafta materiallariga asoslangan. Bajarilgan ishlarni elektron portfoliongizda saqlang.</p>
    </section>
  )
}

function WeeklyLessonDialog({ lesson, onClose }: { lesson: WeeklyLesson; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-modal-title"
        style={{
          width: 'min(860px, 100%)',
          maxHeight: 'min(90vh, 840px)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid var(--gold)',
          background: '#FAF6EE',
          color: '#2E2017',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.38)',
        }}
      >
        <header
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid rgba(177, 138, 77, 0.35)',
            background: '#F4EDE0',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <span className="eyebrow" style={{ margin: 0 }}>
              {lesson.weekNumber} · {lesson.eyebrow}{lesson.moduleTag ? ` · ${lesson.moduleTag}` : ''}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <a
                href={lesson.docxHref}
                download
                className="button button-dark"
                style={{ minHeight: '34px', padding: '0 14px', fontSize: '9px', gap: '7px' }}
              >
                <ArrowDownToLine size={14} /> Yuklab olish (.docx)
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Ko‘rishni yopish"
                onClick={onClose}
                style={{
                  width: '34px',
                  height: '34px',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid rgba(117, 87, 52, 0.35)',
                  color: 'var(--espresso)',
                  background: '#FAF6EE',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <h2
            id="lesson-modal-title"
            style={{
              margin: 0,
              color: 'var(--espresso)',
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(23px, 3vw, 31px)',
              lineHeight: 1.08,
              fontWeight: 500,
            }}
          >
            {lesson.documentTitle || lesson.title}
          </h2>
        </header>

        <div style={{ overflowY: 'auto', padding: '24px 28px 32px' }}>
          {lesson.objective && (
            <div
              style={{
                padding: '14px 16px',
                marginBottom: '16px',
                borderLeft: '3px solid var(--gold)',
                background: '#F1E8D7',
              }}
            >
              <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--burgundy)', marginBottom: '5px' }}>
                O‘quv maqsadi
              </div>
              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.72, color: '#2E2017' }}>
                {lesson.objective}
              </p>
            </div>
          )}

          {lesson.keyTerms.length > 0 && (
            <div style={{ marginBottom: '22px' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7D6A54', marginBottom: '8px' }}>
                Tayanch tushunchalar
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {lesson.keyTerms.map((term) => (
                  <span
                    key={term}
                    style={{
                      padding: '4px 11px',
                      borderRadius: '999px',
                      border: '1px solid rgba(177, 138, 77, 0.45)',
                      background: '#F8F3E9',
                      color: 'var(--burgundy)',
                      fontSize: '11px',
                      lineHeight: 1.4,
                    }}
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            {lesson.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h3
                    key={index}
                    style={{
                      margin: '24px 0 10px',
                      paddingBottom: '6px',
                      borderBottom: '1px solid rgba(177, 138, 77, 0.3)',
                      color: 'var(--espresso)',
                      fontFamily: 'var(--serif)',
                      fontSize: '21px',
                      lineHeight: 1.18,
                      fontWeight: 600,
                    }}
                  >
                    {block.text}
                  </h3>
                )
              }

              if (block.type === 'callout') {
                return (
                  <div
                    key={index}
                    style={{
                      padding: '13px 16px',
                      margin: '14px 0',
                      borderLeft: '3px solid var(--gold)',
                      background: '#F3EBDD',
                      fontSize: '12.5px',
                      lineHeight: 1.7,
                      color: '#2E2017',
                    }}
                  >
                    {block.text}
                  </div>
                )
              }

              if (block.type === 'table') {
                return (
                  <div key={index} style={{ margin: '18px 0' }}>
                    {(block.label || block.caption) && (
                      <div style={{ marginBottom: '8px' }}>
                        {block.label && (
                          <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--burgundy)', marginRight: '8px' }}>
                            {block.label}
                          </span>
                        )}
                        {block.caption && (
                          <strong style={{ fontFamily: 'var(--serif)', fontSize: '17px', color: 'var(--espresso)', fontWeight: 600 }}>
                            {block.caption}
                          </strong>
                        )}
                      </div>
                    )}
                    <div style={{ overflowX: 'auto', border: '1px solid rgba(177, 138, 77, 0.38)' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', lineHeight: 1.55, textAlign: 'left' }}>
                        <thead>
                          <tr style={{ background: '#EFE5D3', borderBottom: '1px solid rgba(177, 138, 77, 0.5)' }}>
                            {block.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                style={{
                                  padding: '9px 11px',
                                  color: 'var(--espresso)',
                                  fontWeight: 600,
                                  verticalAlign: 'top',
                                  borderRight: hIdx < block.headers.length - 1 ? '1px solid rgba(177, 138, 77, 0.22)' : undefined,
                                }}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              style={{
                                background: rIdx % 2 === 0 ? '#FAF6EE' : '#F6EFE2',
                                borderBottom: rIdx < block.rows.length - 1 ? '1px solid rgba(117, 87, 52, 0.16)' : undefined,
                              }}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  style={{
                                    padding: '8px 11px',
                                    color: '#38271D',
                                    verticalAlign: 'top',
                                    whiteSpace: 'pre-line',
                                    borderRight: cIdx < row.length - 1 ? '1px solid rgba(117, 87, 52, 0.14)' : undefined,
                                  }}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )
              }

              const isListLine = /^(?:–|-|\d+[).])\s/.test(block.text)
              return (
                <p
                  key={index}
                  style={{
                    margin: '0 0 11px',
                    paddingLeft: isListLine ? '10px' : undefined,
                    fontSize: '13px',
                    lineHeight: 1.78,
                    color: '#38271D',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {block.text}
                </p>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

function WeeklyList({ onOpenLesson }: { onOpenLesson: (lesson: WeeklyLesson) => void }) {
  const [expanded, setExpanded] = useState<string | null>('week-01')
  const downloadLinkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '6px',
    color: 'var(--burgundy)',
    fontSize: '9px',
    textDecoration: 'none',
  } as const

  return (
    <div className="weekly-list">
      {weeklyLessons.map((week) => {
        const isOpen = expanded === week.id
        return (
          <section className={`week-accordion${isOpen ? ' is-expanded' : ''}`} key={week.id}>
            <button type="button" aria-expanded={isOpen} className="week-toggle" onClick={() => setExpanded(isOpen ? null : week.id)}>
              <span className="week-index">{week.weekNumber}</span>
              <span className="week-heading">
                <small>{week.eyebrow}</small>
                <strong>{week.title}</strong>
                <span>{week.summary}</span>
              </span>
              <span className="week-files-count">1 ta fayl</span>
              <ChevronDown className="week-chevron" size={18} />
            </button>
            {isOpen && (
              <div className="week-files">
                <div className="week-file">
                  <span className="file-icon"><FileText size={17} /></span>
                  <span>Darslik matni · {week.docxTitle} ({week.docxSizeLabel})</span>
                  <button
                    type="button"
                    aria-label={`${week.title} darslik matnini ko‘rish`}
                    onClick={() => onOpenLesson(week)}
                  >
                    <BookOpen size={15} /> Ko‘rish
                  </button>
                  <a
                    href={week.docxHref}
                    download
                    aria-label={`${week.docxTitle} faylini yuklab olish`}
                    style={downloadLinkStyle}
                  >
                    <ArrowDownToLine size={15} />
                  </a>
                </div>
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

function AboutContent() {
  return (
    <div className="about-content narrow-content">
      <div className="about-lead">
        <span className="about-monogram">M</span>
        <div><p className="eyebrow">Davom etayotgan muloqot</p><h2>Tarix shunchaki oynalar ortida emas.<br /><em>Uning bir bo‘lagimiz.</em></h2></div>
      </div>
      <p className="about-paragraph">Ushbu raqamli muzey g‘oyalar bilan tanishish, manbalarni o‘rganish va yangi bog‘liqliklarni kashf etish uchun ochiq maskandir. Zallar va ta’lim resurslari yagona qarashni singdirish emas, qiziquvchanlikni uyg‘otish uchun yaratilgan.</p>
      <div className="about-values">
        <article><span>01</span><h3>Diqqat bilan kuzating</h3><p>Shoshilmang, tafsilotlarga e’tibor qarating va notanish narsalarni o‘rganing.</p></article>
        <article><span>02</span><h3>O‘rinli savollar bering</h3><p>Dalillarni turli nuqtayi nazarlar bilan birga ko‘rib chiqing.</p></article>
        <article><span>03</span><h3>Birga o‘rganing</h3><p>Bilim, mushohada va kashfiyotlarni o‘zaro baham ko‘ring.</p></article>
      </div>
      <div className="about-note"><span className="eyebrow">Ushbu loyiha haqida</span><p>Muzey Kompas raqamli muzey loyihasidir. To‘plam ma’lumotlari, muassasa tarixi va tashrif buyuruvchilar uchun tafsilotlar tasdiqlangach yangilanadi.</p></div>
    </div>
  )
}

function ContactContent() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }
  return (
    <div className="contact-layout narrow-content">
      <div className="contact-copy"><p className="eyebrow">Xabar yozing</p><h2>Fikrlaringizni<br /><em>eshitishdan mamnunmiz.</em></h2><p>Ushbu namuna shakli ma’lumot yubormaydi va saqlamaydi. Muzey jamoasi bilan bog‘lanish uchun tasdiqlangan aloqa ma’lumotlari va xavfsiz shakl xizmatini ulang.</p></div>
      <form className="museum-form" onSubmit={handleSubmit}>
        <label>Ismingiz<input name="name" autoComplete="name" required placeholder="Sizga qanday murojaat qilaylik?" /></label>
        <label>Elektron pochta manzili<input name="email" type="email" autoComplete="email" required placeholder="siz@example.com" /></label>
        <label>Xabaringiz<textarea name="message" rows={4} required placeholder="Fikr va takliflaringizni yozing" /></label>
        {submitted && <p className="form-notice" role="status"><Check size={16} /> Namuna shakli — xabaringiz yuborilmadi.</p>}
        <button className="button button-dark" type="submit">Xabarni ko‘rib chiqish <ArrowRight size={15} /></button>
      </form>
    </div>
  )
}

function AccountContent() {
  const [signedIn, setSignedIn] = useState(false)
  const [profileEmail, setProfileEmail] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setProfileEmail(String(new FormData(event.currentTarget).get('email') ?? ''))
    setSignedIn(true)
  }
  return (
    <div className="account-wrap narrow-content">
      <div className="account-card">
        <span className="account-emblem">M</span>
        {signedIn ? (
          <div className="profile-preview">
            <div className="profile-avatar">M</div>
            <p className="eyebrow">Profil namunasi</p>
            <h2>Mutolaa xonangiz.</h2>
            <p className="profile-email">{profileEmail}</p>
            <div className="profile-stats"><div><strong>Saqlangan materiallar</strong><span>Ulanmagan</span></div><div><strong>O‘qish jarayoni</strong><span>Ulanmagan</span></div></div>
            <p className="prototype-note">Bu interfeysning mahalliy namunasidir. Hisob yaratilmagan va ma’lumot yuborilmagan.</p>
            <Link className="text-link" to="/weekly-materials">O‘quv materiallarini ko‘rish <ArrowRight size={15} /></Link>
            <button type="button" className="sign-out-button" onClick={() => setSignedIn(false)}>Kirish sahifasiga qaytish</button>
          </div>
        ) : (
          <>
            <p className="eyebrow">Mutolaa xonangiz</p><h2>Xush kelibsiz!</h2><p className="account-description">O‘qish jarayoningizni davom ettirish uchun tizimga kiring.</p>
            <form className="museum-form" onSubmit={handleSubmit}>
              <label>Elektron pochta manzili<input name="email" type="email" autoComplete="email" required placeholder="siz@example.com" /></label>
              <label>Parol<input type="password" autoComplete="current-password" required placeholder="Parolingizni kiriting" /></label>
              <button className="button button-dark account-submit" type="submit">Tizimga kirish <ArrowRight size={15} /></button>
              <span className="prototype-note">Interfeys namunasi — tizimga kirish xizmati ulanmagan.</span>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

function TourContent() {
  return <div className="tour-note narrow-content"><span className="tour-ornament">✳</span><p className="eyebrow">Virtual sayohat tayyorlanmoqda</p><h2>Ayrim xonalarni<br /><em>shoshilmay tomosha qilgan ma’qul.</em></h2><p>Tanlangan zal bilan tanishish uchun quyidagi bo‘limni oching. Muzeyning sayohat materiallari tayyor bo‘lgach, panoramali tasvirlar va to‘plam ma’lumotlari ham qo‘shiladi.</p></div>
}

export function CatalogPage({ page }: { page: CatalogKind }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Barcha mavzular')
  const [selected, setSelected] = useState<{ resource: Resource; video: boolean } | null>(null)
  const videoItems = resources.videos ?? emptyResources
  const [selectedVideo, setSelectedVideo] = useState<Resource | undefined>(() => videoItems[0])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedLesson, setSelectedLesson] = useState<WeeklyLesson | null>(null)
  const items = resources[page] ?? emptyResources
  const categories = categoriesByPage[page]
  const filtered = useMemo(() => items.filter((item) => {
    const matchesText = normalizeSearchText(`${item.title} ${item.description} ${item.category}`).includes(normalizeSearchText(search))
    return matchesText && (category === 'Barcha mavzular' || item.category === category)
  }), [category, items, search])
  const selectResource = (resource: Resource, video = false) => setSelected({ resource, video })

  return (
    <>
      <SectionHero page={page} />
      {page === 'presentations' && (
        <PresentationGallery
          items={filtered}
          search={search}
          onSearchChange={setSearch}
        />
      )}
      {page === 'videos' && (
        <VideoGallery
          items={filtered}
          selectedVideo={selectedVideo}
          search={search}
          onSearchChange={setSearch}
          onSelectVideo={(item) => setSelectedVideo(item)}
          onOpenModal={() => setIsModalOpen(true)}
        />
      )}
      {page === 'assignments' && <AssignmentList items={filtered} onSelect={(resource) => selectResource(resource)} />}
      {page === 'kahoot' && <KahootQuizSection />}
      {page === 'about' && <AboutContent />}
      {page === 'contact' && <ContactContent />}
      {page === 'account' && <AccountContent />}
      {page === 'tour' && <TourContent />}
      {page === 'weekly' && (
        <section className="catalog-section narrow-content">
          <div className="resource-toolbar"><div><p className="eyebrow">Kurs rejasi</p><h2>Bo‘limni tanlang.</h2></div><span className="resource-count">11 ta hafta · 11 ta fayl</span></div>
          <WeeklyList onOpenLesson={(lesson) => setSelectedLesson(lesson)} />
        </section>
      )}
      {items.length > 0 && page !== 'weekly' && page !== 'presentations' && page !== 'videos' && page !== 'assignments' && page !== 'kahoot' && (
        <section className="catalog-section">
          <div className="resource-toolbar">
            <div><p className="eyebrow">{page === 'news' ? 'So‘nggi xabarlar' : page === 'exhibitions' ? 'Mavzu bo‘yicha kashf eting' : 'To‘plamni ko‘rib chiqing'}</p><h2>{page === 'exhibitions' ? 'To‘plam sari yo‘llar.' : 'Keyingi qadamingizni tanlang.'}</h2></div>
            <span className="resource-count">{filtered.length} ta material</span>
          </div>
          {categories && (
            <div className="catalog-controls">
              <label className="search-field"><Search size={17} /><span className="sr-only">Resurslarni qidirish</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Resurslarni qidirish..." /></label>
              <label className="filter-field"><span className="sr-only">Mavzu bo‘yicha saralash</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={15} /></label>
            </div>
          )}
          {filtered.length > 0 ? (
            <div className={`resource-grid${page === 'exhibitions' || page === 'news' || page === 'tour' ? ' resource-grid-visual' : ''}`}>
              {filtered.map((item) => <ResourceCard key={item.id} item={item} kind={page} onSelect={selectResource} />)}
            </div>
          ) : <div className="empty-state"><Search size={20} /><p>Qidiruvingizga mos material topilmadi.</p><button className="text-link button-as-link" onClick={() => { setSearch(''); setCategory('Barcha mavzular') }}>Saralashni tozalash <X size={14} /></button></div>}
        </section>
      )}
      {page === 'exhibitions' && <section className="collection-note"><p className="eyebrow">To‘plam kengayib bormoqda</p><p>Ushbu mavzular namuna sifatida berilgan. Muzey tasdiqlangan buyum tavsiflari, kelib chiqish tarixi va ko‘rgazma ma’lumotlarini taqdim etgach, ular qo‘shiladi.</p></section>}
      {page === 'library' && <section className="collection-note"><p className="eyebrow">Javonlar tayyorlanmoqda</p><p>Yuqoridagi toifalar boshlang‘ich namuna hisoblanadi. O‘qish ro‘yxati tasdiqlangach, aniq nomlar va nashr ma’lumotlari kiritiladi.</p></section>}
      {page === 'news' && <section className="collection-note"><p className="eyebrow">Sana va tafsilotlar</p><p>Bu yerda ko‘rsatilgan materiallar tasdiqlangan e’lon yoki rejalashtirilgan tadbirlar emas, balki namunalardir.</p></section>}
      {page === 'weekly' && selectedLesson && (
        <WeeklyLessonDialog lesson={selectedLesson} onClose={() => setSelectedLesson(null)} />
      )}
      {page === 'videos' && isModalOpen && selectedVideo && (
        <ResourceDialog resource={selectedVideo} video onClose={() => setIsModalOpen(false)} />
      )}
      {page !== 'videos' && page !== 'weekly' && selected && (
        <ResourceDialog resource={selected.resource} video={selected.video} assignment={page === 'assignments'} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
