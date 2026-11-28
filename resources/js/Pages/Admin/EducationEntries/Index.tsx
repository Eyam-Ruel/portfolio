import { Head } from '@inertiajs/react'
import AdminList from '../../../components/admin/AdminList'
import Button from '../../../components/admin/Button'
import PageHeader from '../../../components/admin/PageHeader'
import type { EducationEntry } from '../../../types/models'
import styles from '../admin.module.css'

export default function Index({ entries }: { entries: EducationEntry[] }) {
  return (
    <>
      <Head title="Parcours" />
      <PageHeader
        title="Parcours"
        description="Formations et diplômes de la section À propos, dans cet ordre."
        action={<Button href="/admin/education-entries/create">Ajouter une étape</Button>}
      />

      <AdminList
        items={entries}
        baseUrl="/admin/education-entries"
        reorderList="education-entries"
        itemLabel={(entry) => entry.title}
        emptyMessage="Aucune étape pour le moment."
        renderItem={(entry) => (
          <>
            <p className={styles.itemTitle}>{entry.title}</p>
            <p className={styles.itemMeta}>
              {entry.period} · {entry.place}
            </p>
          </>
        )}
      />
    </>
  )
}
