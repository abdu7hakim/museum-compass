import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Landmark,
  PlayCircle,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const exhibitions = [
  {
    title: 'Buyumlar hikoyasi',
    subtitle: 'Moddiy madaniyat · To‘plam mavzusi',
    image: '/images/gallery-paintings.jpg',
  },
  {
    title: 'Xotiralarni saqlagan maskanlar',
    subtitle: 'Makon va an’analar · To‘plam mavzusi',
    image: '/images/gallery-main-hall.jpg',
  },
]

export function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-photo" />
        <div className="hero-grain" />
        <div className="hero-statue" aria-hidden="true">
          <img
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/British_Museum_sculpture_%2853518038140%29.jpg/960px-British_Museum_sculpture_%2853518038140%29.jpg"
            alt=""
          />
        </div>
        <div className="hero-halo" aria-hidden="true" />
        <div className="hero-content frame-corners">
          <p className="eyebrow hero-eyebrow">O‘tmishni kashf eting</p>
          <h1>Abadiy meros<br /><em>muzeyi</em></h1>
          <p className="hero-description">
            Tarix, san’at va madaniyat xazinalarini<br className="hero-copy-break" /> bir maskanda kashf eting.
          </p>
          <div className="hero-actions">
            <Link to="/exhibitions" className="button button-gold">To‘plamni ko‘rish <ArrowRight size={16} /></Link>
            <Link to="/virtual-tour" className="button-watch"><PlayCircle size={25} strokeWidth={1.2} />Sayohatni boshlash</Link>
          </div>
          <a className="hero-scroll" href="#welcome" aria-label="Batafsil ma’lumot uchun pastga o‘ting"><ArrowDown size={14} /></a>
        </div>
        <div className="hero-caption">
          <span>Ariadna · marmar haykal</span>
          <a href="https://commons.wikimedia.org/wiki/File:British_Museum_sculpture_(53518038140).jpg" target="_blank" rel="noreferrer">Surat: Dale Cruse · CC BY 2.0</a>
        </div>
      </section>

      <section id="welcome" className="welcome-section section-pad">
        <div className="welcome-mark" aria-hidden="true">❧</div>
        <p className="eyebrow">Kashfiyot sari taklif</p>
        <h2>Har bir buyumning o‘z tarixi bor.<br /><em>Har bir tashrifchi yangi hikoya olib keladi.</em></h2>
        <p className="welcome-copy">
          Muzeylar o‘tmish va bugun, ijodkor va tomoshabin, bilganlarimiz va hali o‘rganayotganlarimiz o‘rtasidagi muloqot maskanidir. Zallarni aylaning yoki sizni qiziqtirgan mavzuni yangicha kashf eting.
        </p>
        <Link to="/about" className="text-link">Biz haqimizda <ArrowRight size={15} /></Link>
      </section>

      <section className="experience-facts" aria-label="Raqamli muzey haqida">
        <p>Raqamli muzey bo‘ylab</p>
        <div><strong>06</strong><span>ta’lim yo‘nalishi</span></div>
        <div><strong>13</strong><span>kashf etiladigan bo‘lim</span></div>
        <div><strong>01</strong><span>yagona raqamli muzey</span></div>
      </section>

      <section id="collection" className="exhibitions-section">
        <div className="section-heading">
          <div><p className="eyebrow">Muzey zallaridan</p><h2>Hikoya izidan boring.</h2></div>
          <Link className="text-link" to="/exhibitions">Mavzularni ko‘rish <ArrowRight size={15} /></Link>
        </div>
        <div className="exhibition-grid">
          {exhibitions.map((item, index) => (
            <Link className={`exhibition-card exhibition-card-${index + 1}`} to="/exhibitions" key={item.title}>
              <img src={item.image} alt="" loading="lazy" />
              <span className="exhibition-shade" />
              <span className="exhibition-copy"><small>{item.subtitle}</small><strong>{item.title}</strong><span>Hikoyani kashf eting <ArrowUpRight size={15} /></span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="museum-about-section">
        <div className="museum-about-copy">
          <p className="eyebrow">Muzeyimiz haqida</p>
          <h2>Tarix, madaniyat va<br /><em>bilim bir maskanda.</em></h2>
          <p>O‘tmish merosini asrash, uni bugun bilan bog‘lash va yangi avlodni ilhomlantirish — muzeyimizning asosiy maqsadi.</p>
          <Link to="/about" className="button button-gold">Batafsil ma’lumot <ArrowRight size={15} /></Link>
          <div className="museum-about-stats">
            <div><BookOpen size={18} /><strong>6 ta</strong><span>ta’lim resursi</span></div>
            <div><Landmark size={18} /><strong>13 ta</strong><span>muzey bo‘limi</span></div>
            <div><UsersRound size={18} /><strong>Hamma uchun</strong><span>ochiq bilim maskani</span></div>
          </div>
        </div>
        <div className="museum-about-visual">
          <img
            src="/images/gallery-red-room.jpg"
            alt="Muzey zalining ichki ko‘rinishi"
            loading="lazy"
          />
        </div>
      </section>

      <section className="invitation-band">
        <div className="invitation-image" />
        <div className="invitation-copy">
          <p className="eyebrow">Istalgan joydan tashrif buyuring</p>
          <h2>Bir zum to‘xtang.<br /><em>Virtual sayohatga chiqing.</em></h2>
          <p>Muzey xonalari bo‘ylab sayr qiling va e’tiboringizni tortgan tafsilotlarni yaqindan tomosha qiling.</p>
          <Link to="/virtual-tour" className="button button-outline-light">Sayohatni boshlash <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="journal-section section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">Muzey yangiliklari</p><h2>Yangi xabarlar.</h2></div>
          <Link className="text-link" to="/news-events">Barcha yangiliklar <ArrowRight size={15} /></Link>
        </div>
        <div className="journal-grid">
          <article className="journal-card journal-feature">
            <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1100&q=80" alt="Mutolaa zalidagi kitob javonlari" loading="lazy" />
            <div className="journal-card-copy"><span className="eyebrow">Mutolaa zali</span><h3>Yangi bilimlar sari qadam.</h3><p>Raqamli kutubxonamiz shakllanmoqda. Siz uchun foydali manbalar to‘plami tez orada taqdim etiladi.</p><Link to="/library" className="text-link">Kutubxonaga o‘tish <ArrowRight size={14} /></Link></div>
          </article>
          <article className="journal-note">
            <span className="journal-date">Taqvimingiz uchun eslatma</span>
            <span className="journal-rule" />
            <p className="eyebrow">Uchrashuv va suhbatlar</p>
            <h3>Yaxshi savollar baham ko‘rilsa, yanada qadrli.</h3>
            <p>Ma’ruzalar, mashg‘ulotlar va boshqa uchrashuvlar tafsilotlari ma’lum bo‘lgach, shu yerda e’lon qilinadi.</p>
            <Link to="/news-events" className="text-link">Rejalarni ko‘rish <ArrowRight size={14} /></Link>
          </article>
        </div>
      </section>
    </>
  )
}
