export interface EquipmentCategory {
  id: string
  slug: string
  name: string
  description: string
  icon: string
  image: string
  itemCount?: number
}

export interface EquipmentItem {
  id: string
  slug: string
  categoryId: string
  categorySlug: string
  name: string
  brand: string
  applications: string[]
  description: string
  shortDescription: string
  image: string
  images: string[]
  specs: Record<string, string>
  models: EquipmentModel[]
  seoTitle?: string
  seoDescription?: string
}

export interface EquipmentModel {
  id: string
  name: string
  specs: Record<string, string>
}

export interface Project {
  id: string
  slug: string
  title: string
  client: string
  location: string
  year: number
  city: string
  coverImage: string
  images: string[]
  description: string
  paragraphs: string[]
  equipment: { name: string; slug: string; categorySlug: string }[]
  isFeatured: boolean
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  image: string
  publishedAt: string
  author: string
  readTime: number
  seoTitle?: string
  seoDescription?: string
}

export interface NewsItem {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  publishedAt: string
}

export interface TeamMember {
  id: string
  name: string
  position: string
  photo: string
  email?: string
  phone?: string
}

export interface Testimonial {
  id: string
  author: string
  company: string
  position: string
  text: string
  date: string
}

export interface Certificate {
  id: string
  title: string
  image: string
  pdfUrl?: string
  issuer: string
  year: number
}

export interface Partner {
  id: string
  name: string
  logo: string
  since: number
  url?: string
}

export interface FormData {
  name: string
  phone: string
  email: string
  objectType: string
  message: string
  consent: boolean
  productName?: string
  urgency?: string
  honeypot?: string
}

export interface CartItem {
  id: string
  name: string
  brand: string
  categorySlug: string
  slug: string
  image: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
}
