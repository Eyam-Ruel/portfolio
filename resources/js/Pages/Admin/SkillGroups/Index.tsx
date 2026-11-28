import { Head } from '@inertiajs/react'
import AdminList from '../../../components/admin/AdminList'
import Button from '../../../components/admin/Button'
import PageHeader from '../../../components/admin/PageHeader'
import type { SkillGroup } from '../../../types/models'
import styles from '../admin.module.css'

export default function Index({ groups }: { groups: SkillGroup[] }) {
  return (
    <>
      <Head title="Compétences" />
      <PageHeader
        title="Compétences"
        description="Groupes de compétences de la section À propos, dans cet ordre."
        action={<Button href="/admin/skill-groups/create">Ajouter un groupe</Button>}
      />

      <AdminList
        items={groups}
        baseUrl="/admin/skill-groups"
        reorderList="skill-groups"
        itemLabel={(group) => group.name}
        deleteWarning="Toutes les compétences du groupe seront supprimées."
        emptyMessage="Aucun groupe pour le moment."
        renderItem={(group) => (
          <>
            <p className={styles.itemTitle}>{group.name}</p>
            <ul role="list" className={styles.chips} aria-label={`Compétences ${group.name}`}>
              {group.skills?.map((skill) => (
                <li key={skill.id} className={styles.chip}>
                  {skill.name}
                </li>
              ))}
            </ul>
          </>
        )}
      />
    </>
  )
}
