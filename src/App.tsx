import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { CatalogPage } from './pages/CatalogPage'
import { ArtMuseumPage, ArtworkDetailPage } from './pages/ArtMuseumPage'
import { ArchaeologyMuseumPage, ArchaeologicalArtifactDetailPage } from './pages/ArchaeologyMuseumPage'
import { JewelryMuseumPage, JewelryArtifactDetailPage } from './pages/JewelryMuseumPage'
import { BooksManuscriptsMuseumPage, BookManuscriptDetailPage } from './pages/BooksManuscriptsMuseumPage'
import { PaleontologyMuseumPage, PaleontologicalArtifactDetailPage } from './pages/PaleontologyMuseumPage'
import { EthnographyMuseumPage, EthnographicArtifactDetailPage } from './pages/EthnographyMuseumPage'
import { TechnologyMuseumPage, TechnologyArtifactDetailPage } from './pages/TechnologyMuseumPage'
import { HomePage } from './pages/HomePage'
import { MuseumsPage } from './pages/MuseumsPage'
import './App.css'

const catalogRoutes = [
  { path: '/about', page: 'about' },
  { path: '/exhibitions', page: 'exhibitions' },
  { path: '/presentations', page: 'presentations' },
  { path: '/assignments', page: 'assignments' },
  { path: '/lectures', page: 'lectures' },
  { path: '/weekly-materials', page: 'weekly' },
  { path: '/videos', page: 'videos' },
  { path: '/kahoot-tests', page: 'kahoot' },
  { path: '/library', page: 'library' },
  { path: '/news-events', page: 'news' },
  { path: '/virtual-tour', page: 'tour' },
  { path: '/contact', page: 'contact' },
  { path: '/account', page: 'account' },
] as const

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        className="page-transition"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/museums/art" element={<ArtMuseumPage />} />
          <Route path="/museums/art/:artworkId" element={<ArtworkDetailPage />} />
          <Route path="/museums/archaeology" element={<ArchaeologyMuseumPage />} />
          <Route path="/museums/archaeology/:artifactId" element={<ArchaeologicalArtifactDetailPage />} />
          <Route path="/museums/jewelry" element={<JewelryMuseumPage />} />
          <Route path="/museums/jewelry/:artifactId" element={<JewelryArtifactDetailPage />} />
          <Route path="/museums/books" element={<BooksManuscriptsMuseumPage />} />
          <Route path="/museums/books/:artifactId" element={<BookManuscriptDetailPage />} />
          <Route path="/museums/paleontology" element={<PaleontologyMuseumPage />} />
          <Route path="/museums/paleontology/:artifactId" element={<PaleontologicalArtifactDetailPage />} />
          <Route path="/museums/ethnography" element={<EthnographyMuseumPage />} />
          <Route path="/museums/ethnography/:artifactId" element={<EthnographicArtifactDetailPage />} />
          <Route path="/museums/technology" element={<TechnologyMuseumPage />} />
          <Route path="/museums/technology/:artifactId" element={<TechnologyArtifactDetailPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/museums" element={<MuseumsPage />} />
          {catalogRoutes.map(({ path, page }) => (
            <Route key={path} path={path} element={<CatalogPage page={page} />} />
          ))}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

function SiteLayout() {
  const { pathname } = useLocation()
  const homeClass = pathname === '/' ? ' home-shell' : ''

  return (
    <div className={`site-shell${homeClass}`}>
      <SiteHeader />
      <AnimatedRoutes />
      <SiteFooter />
    </div>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SiteLayout />
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
