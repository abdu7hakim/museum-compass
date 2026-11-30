import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">M</span>
          <div>
            <p className="footer-title">Muzey Kompas.</p>
            <p className="footer-copy">Kashfiyot, mushohada va hamkorlikda o‘rganish uchun raqamli maskan.</p>
          </div>
        </div>
        <div className="footer-column">
          <span className="footer-label">Kashf eting</span>
          <Link to="/#collection">To‘plamlar</Link>
          <Link to="/museums">Muzeylar galereyasi</Link>
          <Link to="/exhibitions">Ko‘rgazmalar</Link>
          <Link to="/about">Biz haqimizda</Link>
          <Link to="/virtual-tour">Tashrifni rejalashtirish</Link>
          <Link to="/news-events">Yangiliklar va tadbirlar</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">O‘rganing</span>
          <Link to="/presentations">Taqdimotlar</Link>
          <Link to="/assignments">Topshiriqlar</Link>
          <Link to="/lectures">Ma’ruzalar</Link>
          <Link to="/weekly-materials">Haftalik materiallar</Link>
          <Link to="/videos">Videolar</Link>
          <Link to="/kahoot-tests">Kahoot testlari</Link>
          <Link to="/library">Elektron kutubxona</Link>
        </div>
        <div className="footer-note">
          <span className="footer-label">Qiziquvchan bo‘ling</span>
          <p>Bu yerda yangi hikoyalar va o‘quv materiallari bilan tanishib boring.</p>
          <Link to="/contact">Bizga yozing <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Muzey Kompas · Raqamli makon</span>
        <span>Qiziquvchan insonlar uchun mehr bilan yaratildi</span>
        <Link to="/account" aria-label="Profilingiz"><MoveUpRight size={16} /></Link>
      </div>
    </footer>
  )
}
