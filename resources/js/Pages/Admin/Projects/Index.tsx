import { Head } from '@inertiajs/react'
import AdminList from '../../../components/admin/AdminList'
import Button from '../../../components/admin/Button'
import PageHeader from '../../../components/admin/PageHeader'
import { formatPeriod } from '../../../lib/format'
import type { Project } from '../../../types/models'
import styles from '../admin.module.css'

export default function Index({ projects }: { projects: Project[] }) {
  return (
    <>
      <Head title="Projets" />
      <PageHeader
        title="Projets"
        description="Sur le site, le projet mis en avant s'affiche en premier, puis les autres du plus récent au plus ancien."
        action={<Button href="/admin/projects/create">Nouveau projet</Button>}
      />

      <AdminList
        items={projects}
        baseUrl="/admin/projects"
        itemLabel={(project) => project.title}
        deleteWarning="Son image sera aussi supprimée."
        emptyMessage="Aucun projet pour le moment."
        renderItem={(project) => (
          <div className={styles.row}>
            {project.image_url ? (
              <img src={project.image_url} alt="" width={64} height={64} loading="lazy" className={styles.thumb} />
            ) : (
              <span className={styles.thumbEmpty} aria-hidden="true">
                {project.title.charAt(0)}
              </span>
            )}
            <div>
              <p className={styles.itemTitle}>
                {project.title}
                {project.is_featured && <span className={styles.badge}>En avant</span>}
                {!project.is_visible && <span className={styles.badgeMuted}>Masqué</span>}
              </p>
              <p className={styles.itemMeta}>
                {formatPeriod(project.started_on, project.ended_on)}
                {project.technologies && project.technologies.length > 0 && ` · ${project.technologies.map((tech) => tech.name).join(', ')}`}
              </p>
            </div>
          </div>
        )}
      />
    </>
  )
}
