export type CatalogKind =
  | 'about'
  | 'exhibitions'
  | 'presentations'
  | 'assignments'
  | 'lectures'
  | 'weekly'
  | 'videos'
  | 'kahoot'
  | 'library'
  | 'news'
  | 'tour'
  | 'contact'
  | 'account'

export type Resource = {
  id: string
  title: string
  description: string
  category: string
  format?: string
  date?: string
  status?: 'Upcoming' | 'In progress' | 'Complete'
  image?: string
  fallbackImage?: string
  imageAttribution?: {
    author: string
    sourceUrl: string
    license: string
    licenseUrl: string
    changes: string
  }
  href?: string
  duration?: string
  type?: 'youtube' | 'external'
  embedUrl?: string
  url?: string
}

export type PageDetails = {
  eyebrow: string
  title: string
  intro: string
  image: string
  kind: CatalogKind
}
