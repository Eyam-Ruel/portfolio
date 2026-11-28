import { Link, router } from '@inertiajs/react'
import { useState, type ReactNode } from 'react'
import styles from './AdminList.module.css'

interface AdminListProps<Item extends { id: number }> {
  items: Item[]
  /** Nom lisible de l'élément, repris dans les libellés accessibles et la confirmation. */
  itemLabel: (item: Item) => string
  renderItem: (item: Item) => ReactNode
  /** Préfixe des URL de la ressource, ex. « /admin/expertises ». */
  baseUrl: string
  /** Liste réordonnable (segment d'URL de /admin/{list}/order). Absent : ordre non modifiable. */
  reorderList?: string
  emptyMessage: string
  /** Précision ajoutée à la confirmation de suppression. */
  deleteWarning?: string
}

/**
 * Liste d'administration : chaque ligne propose Modifier et Supprimer, et
 * des boutons Monter/Descendre quand l'ordre d'affichage se règle à la main.
 */
export default function AdminList<Item extends { id: number }>({
  items,
  itemLabel,
  renderItem,
  baseUrl,
  reorderList,
  emptyMessage,
  deleteWarning,
}: AdminListProps<Item>) {
  const [isSaving, setIsSaving] = useState(false)

  if (items.length === 0) {
    return <p className={styles.empty}>{emptyMessage}</p>
  }

  const move = (index: number, offset: -1 | 1) => {
    const ids = items.map((item) => item.id)
    ;[ids[index], ids[index + offset]] = [ids[index + offset], ids[index]]

    router.put(`/admin/${reorderList}/order`, { ids }, {
      preserveScroll: true,
      onStart: () => setIsSaving(true),
      onFinish: () => setIsSaving(false),
    })
  }

  const destroy = (item: Item) => {
    const warning = deleteWarning ? `\n${deleteWarning}` : ''
    if (!window.confirm(`Supprimer définitivement « ${itemLabel(item)} » ?${warning}`)) return

    router.delete(`${baseUrl}/${item.id}`, { preserveScroll: true })
  }

  return (
    <ul role="list" className={styles.list} aria-busy={isSaving}>
      {items.map((item, index) => {
        const label = itemLabel(item)

        return (
          <li key={item.id} className={styles.item}>
            {reorderList && (
              <div className={styles.order}>
                <button
                  type="button"
                  className={styles.orderButton}
                  onClick={() => move(index, -1)}
                  disabled={index === 0 || isSaving}
                  aria-label={`Monter « ${label} »`}
                >
                  <span aria-hidden="true">↑</span>
                </button>
                <button
                  type="button"
                  className={styles.orderButton}
                  onClick={() => move(index, 1)}
                  disabled={index === items.length - 1 || isSaving}
                  aria-label={`Descendre « ${label} »`}
                >
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            )}

            <div className={styles.content}>{renderItem(item)}</div>

            <div className={styles.actions}>
              <Link href={`${baseUrl}/${item.id}/edit`} className={styles.edit}>
                Modifier<span className="visually-hidden"> « {label} »</span>
              </Link>
              <button type="button" className={styles.delete} onClick={() => destroy(item)}>
                Supprimer<span className="visually-hidden"> « {label} »</span>
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
