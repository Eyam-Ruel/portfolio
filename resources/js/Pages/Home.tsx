import { Head } from '@inertiajs/react'
import SiteLayout from '../layouts/SiteLayout'
import About from '../sections/About'
import Contact from '../sections/Contact'
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import type { PublicEducationEntry, PublicLink, PublicProfile, PublicProject, PublicSkillGroup, SiteInfo } from '../types/site'

interface HomeProps {
  site: SiteInfo
  profile: PublicProfile
  links: PublicLink[]
  education: PublicEducationEntry[]
  expertise: string[]
  skillGroups: PublicSkillGroup[]
  projects: PublicProject[]
}

export default function Home({ site, profile, links, education, expertise, skillGroups, projects }: HomeProps) {
  return (
    <SiteLayout site={site}>
      <Head title={`${profile.name} · ${profile.role}`} />
      <Hero profile={profile} hasCv={site.hasCv} />
      <Projects projects={projects} />
      <About profile={profile} education={education} expertise={expertise} skillGroups={skillGroups} />
      <Contact email={site.email} links={links} />
    </SiteLayout>
  )
}
