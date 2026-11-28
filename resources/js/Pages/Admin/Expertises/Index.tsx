import { Head } from '@inertiajs/react'
import AdminList from '../../../components/admin/AdminList'
import Button from '../../../components/admin/Button'
import PageHeader from '../../../components/admin/PageHeader'
import type { Expertise } from '../../../types/models'
import styles from '../admin.module.css'

export default function Index({ expertises }: { expertises: Expertise[] }) {
  return (
    <>
      <Head title="Expertise" />
      <PageHeader
        title="Expertise"
        description="Domaines listés dans la section À propos, dans cet ordre."
        action={<Button href="/admin/expertises/create">Ajouter un domaine</Button>}
      />

      <AdminList
        items={expertises}
        baseUrl="/admin/expertises"
        reorderList="expertises"
        itemLabel={(expertise) => expertise.label}
        emptyMessage="Aucun domaine pour le moment."
        renderItem={(expertise) => <p className={styles.itemTitle}>{expertise.label}</p>}
      />
    </>
  )
}
