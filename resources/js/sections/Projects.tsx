import { useMemo, useState } from 'react'
import ProjectCard from '../components/site/ProjectCard'
import Reveal from '../components/site/Reveal'
import SectionHeading from '../components/site/SectionHeading'
import type { PublicProject } from '../types/site'
import styles from './Projects.module.css'

const ALL = 'Tous'

/** Projets publiés, déjà triés par le serveur (mis en avant, puis du plus récent au plus ancien). */
export default function Projects({ projects }: { projects: PublicProject[] }) {
  const [filter, setFilter] = useState(ALL)

  const filters = useMemo(() => [ALL, ...new Set(projects.flatMap((project) => project.stack))], [projects])
  const visible = filter === ALL ? projects : projects.filter((project) => project.stack.includes(filter))

  return (
    <section id="projets" className="section" aria-labelledby="projets-title">
      <div className="container">
        <SectionHeading id="projets-title" eyebrow="Projets" title="Ce que j'ai construit" data-frog-spot="sit" data-frog-x="0.9">
          Une sélection de projets d'école, d'entreprise et personnels, du maquettage au back-end.
        </SectionHeading>

        <Reveal className={styles.filters} role="group" aria-label="Filtrer par technologie">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className={styles.filter}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </Reveal>

        <p className="visually-hidden" aria-live="polite">
          {visible.length} projet{visible.length > 1 ? 's' : ''} affiché{visible.length > 1 ? 's' : ''}
        </p>

        <ul role="list" className={styles.grid}>
          {visible.map((project, index) => {
            const featured = filter === ALL && project.featured
            return (
              <Reveal
                as="li"
                key={project.slug}
                delay={(index % 3) * 90}
                className={featured ? styles.featured : undefined}
                data-frog-spot="peek"
                data-frog-x={index % 2 ? 0.2 : 0.8}
              >
                <ProjectCard project={project} featured={featured} />
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
