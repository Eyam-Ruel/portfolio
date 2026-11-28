import { Head } from '@inertiajs/react'
import AdminList from '../../../components/admin/AdminList'
import Button from '../../../components/admin/Button'
import PageHeader from '../../../components/admin/PageHeader'
import type { SocialLink } from '../../../types/models'
import styles from '../admin.module.css'

export default function Index({ links }: { links: SocialLink[] }) {
  return (
    <>
      <Head title="Liens" />
      <PageHeader
        title="Liens"
        description="Réseaux affichés dans la section Contact, dans cet ordre."
        action={<Button href="/admin/social-links/create">Ajouter un lien</Button>}
      />

      <AdminList
        items={links}
        baseUrl="/admin/social-links"
        reorderList="social-links"
        itemLabel={(link) => link.label}
        emptyMessage="Aucun lien pour le moment."
        renderItem={(link) => (
          <>
            <p className={styles.itemTitle}>
              {link.label} · {link.handle}
            </p>
            <p className={styles.itemMeta}>{link.url}</p>
          </>
        )}
      />
    </>
  )
}
