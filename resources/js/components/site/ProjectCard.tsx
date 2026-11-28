import { formatPeriod } from '../../lib/format'
import type { PublicProject } from '../../types/site'
import Icon from './Icon'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, featured = false }: { project: PublicProject; featured?: boolean }) {
  const { title, summary, image, url, stack, skills, start, end } = project
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <article className={styles.card} data-featured={featured} data-linked={Boolean(url)}>
      <div className={styles.media}>
        {image ? (
          <img
            src={image.url}
            alt={image.alt}
            width={image.width ?? undefined}
            height={image.height ?? undefined}
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {initials}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.period}>
          <time dateTime={start}>{formatPeriod(start, end)}</time>
        </p>
        <h3 className={styles.title}>
          {url ? (
            <a href={url} className={styles.link} target="_blank" rel="noopener noreferrer">
              {title}
              <span className="visually-hidden"> (nouvel onglet)</span>
              <Icon name="arrowUpRight" size={18} className={styles.arrow} />
            </a>
          ) : (
            title
          )}
        </h3>
        <p className={styles.summary}>{summary}</p>

        <ul role="list" className={styles.tags} aria-label="Technologies et compétences">
          {stack.map((tech) => (
            <li key={tech} className={styles.tech}>
              {tech}
            </li>
          ))}
          {skills.map((skill) => (
            <li key={skill} className={styles.skill}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
