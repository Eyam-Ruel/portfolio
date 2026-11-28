import { Head, router } from '@inertiajs/react'
import Button from '../../../components/admin/Button'
import PageHeader from '../../../components/admin/PageHeader'
import { formatDateTime } from '../../../lib/format'
import type { ContactMessage } from '../../../types/models'
import styles from './Messages.module.css'

export default function Show({ message }: { message: ContactMessage }) {
  const destroy = () => {
    if (window.confirm(`Supprimer définitivement le message de ${message.name} ?`)) {
      router.delete(`/admin/messages/${message.id}`)
    }
  }

  return (
    <>
      <Head title={message.subject} />
      <PageHeader title={message.subject} description={`Reçu le ${formatDateTime(message.created_at)}`} />

      <article className={styles.card}>
        <dl className={styles.details}>
          <dt>De</dt>
          <dd>{message.name}</dd>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}>{message.email}</a>
          </dd>
        </dl>

        {message.mailed_at === null && (
          <p className={styles.notice}>Ce message n'a pas pu être envoyé par mail : il n'est disponible qu'ici.</p>
        )}

        <p className={styles.body}>{message.message}</p>

        <div className={styles.actions}>
          <Button href="/admin/messages" variant="neu">
            Retour aux messages
          </Button>
          <Button variant="danger" onClick={destroy}>
            Supprimer
          </Button>
        </div>
      </article>
    </>
  )
}
