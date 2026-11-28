import { Head } from '@inertiajs/react'
import styles from './Error.module.css'

const MESSAGES: Record<number, { title: string; description: string }> = {
  403: { title: 'Accès refusé', description: "Vous n'avez pas l'autorisation d'accéder à cette page." },
  404: { title: 'Page introuvable', description: "Cette page n'existe pas ou a été déplacée." },
  419: { title: 'Session expirée', description: 'Votre session a expiré. Rechargez la page puis réessayez.' },
  429: { title: 'Trop de requêtes', description: 'Patientez quelques instants avant de réessayer.' },
  500: { title: 'Erreur du serveur', description: "Un problème est survenu de notre côté. Réessayez dans un instant." },
  503: { title: 'Maintenance', description: 'Le site est en maintenance. Revenez dans quelques minutes.' },
}

/** Page d'erreur rendue par AppServiceProvider : jamais de page blanche ni de trace d'erreur. */
export default function ErrorPage({ status }: { status: number }) {
  const { title, description } = MESSAGES[status] ?? MESSAGES[500]

  return (
    <>
      <Head title={title} />

      <main className={styles.page}>
        <p className={styles.status} aria-hidden="true">
          {status}
        </p>
        <h1 className={styles.title}>{title}</h1>
        <p>{description}</p>
        <a href="/" className={styles.link}>
          Retour à l'accueil
        </a>
      </main>
    </>
  )
}
