import { Head, Link, router } from '@inertiajs/react'
import PageHeader from '../../../components/admin/PageHeader'
import { formatDateTime } from '../../../lib/format'
import type { ContactMessage } from '../../../types/models'
import styles from './Messages.module.css'

function destroy(message: ContactMessage): void {
  if (window.confirm(`Supprimer définitivement le message de ${message.name} ?`)) {
    router.delete(`/admin/messages/${message.id}`, { preserveScroll: true })
  }
}

export default function Index({ messages }: { messages: ContactMessage[] }) {
  return (
    <>
      <Head title="Messages" />
      <PageHeader title="Messages" description="Messages reçus par le formulaire de contact, du plus récent au plus ancien." />

      {messages.length === 0 ? (
        <p className={styles.empty}>Aucun message pour le moment.</p>
      ) : (
        <ul role="list" className={styles.list}>
          {messages.map((message) => (
            <li key={message.id} className={styles.item} data-unread={message.read_at === null}>
              <Link href={`/admin/messages/${message.id}`} className={styles.link}>
                <span className={styles.subject}>
                  {message.read_at === null && <span className={styles.dot} aria-label="Non lu" role="img" />}
                  {message.subject}
                </span>
                <span className={styles.meta}>
                  {message.name} · <time dateTime={message.created_at}>{formatDateTime(message.created_at)}</time>
                  {message.mailed_at === null && <span className={styles.warning}> · mail non envoyé</span>}
                </span>
              </Link>
              <button type="button" className={styles.delete} onClick={() => destroy(message)}>
                Supprimer<span className="visually-hidden"> le message de {message.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
