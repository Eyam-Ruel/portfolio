/*
| Modèles tels que sérialisés par Laravel (noms de colonnes en snake_case).
*/

export interface Option {
  value: string
  label: string
}

export interface Profile {
  id: number
  name: string
  role: string
  school: string
  availability: string
  email: string
  tagline: string
  bio: string[]
  anecdote: string | null
  rhythm: string | null
  cv_path: string | null
  cv_url: string | null
}

export interface SocialLink {
  id: number
  platform: string
  label: string
  handle: string
  url: string
  position: number
}

export interface EducationEntry {
  id: number
  period: string
  title: string
  place: string
  detail: string | null
  position: number
}

export interface Expertise {
  id: number
  label: string
  position: number
}

export interface Skill {
  id: number
  name: string
  position: number
}

export interface SkillGroup {
  id: number
  name: string
  illustration: string
  position: number
  skills?: Skill[]
}

export interface Technology {
  id: number
  name: string
  slug: string
}

export interface ProjectSkill {
  id: number
  label: string
}

export interface Project {
  id: number
  slug: string
  title: string
  summary: string
  image_path: string | null
  image_url: string | null
  image_alt: string | null
  image_width: number | null
  image_height: number | null
  url: string | null
  /** Mois au format AAAA-MM. */
  started_on: string
  ended_on: string | null
  is_featured: boolean
  is_visible: boolean
  technologies?: Technology[]
  skills?: ProjectSkill[]
}

export interface ContactMessage {
  id: number
  name: string
  email: string
  subject: string
  /** Absent de la liste, présent sur la page du message. */
  message?: string
  mailed_at: string | null
  read_at: string | null
  created_at: string
}
