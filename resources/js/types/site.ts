/*
| Props des pages publiques, telles que produites par les API Resources Laravel (app/Http/Resources).
*/

/** Infos communes à toutes les pages publiques (SiteProfileResource). */
export interface SiteInfo {
  name: string
  email: string
  hasCv: boolean
}

export interface PublicProfile {
  name: string
  role: string
  school: string
  availability: string
  rhythm: string | null
  tagline: string
  bio: string[]
  anecdote: string | null
}

export type SocialPlatform = 'linkedin' | 'github'

export interface PublicLink {
  platform: SocialPlatform
  label: string
  handle: string
  url: string
}

export interface PublicEducationEntry {
  id: number
  period: string
  title: string
  place: string
  detail: string | null
}

export type SkillIllustrationName = 'front' | 'back' | 'devops' | 'design'

export interface PublicSkillGroup {
  id: number
  name: string
  illustration: SkillIllustrationName
  skills: string[]
}

export interface PublicProject {
  slug: string
  title: string
  summary: string
  image: { url: string; alt: string; width: number | null; height: number | null } | null
  url: string | null
  /** Mois au format AAAA-MM. */
  start: string
  end: string | null
  featured: boolean
  stack: string[]
  skills: string[]
}

/** Adresse de téléchargement du CV (CvController). */
export const CV_URL = '/cv'
