import type { FormEvent, ReactNode } from 'react'
import Button from './Button'
import styles from './FormCard.module.css'

/** Grille de champs : une colonne sur mobile, deux à partir des tablettes. */
export const formGridClassName = styles.grid

interface FormCardProps {
  onSubmit: () => void
  processing: boolean
  submitLabel: string
  /** Lien « Annuler » vers la liste. */
  cancelHref?: string
  /** Nombre d'erreurs renvoyées par le serveur, annoncé en tête de formulaire. */
  errorCount?: number
  children: ReactNode
}

/**
 * Carte de formulaire de l'administration : champs, résumé des erreurs et actions.
 * La validation native est désactivée : les règles font foi côté serveur et les erreurs s'affichent sous chaque champ.
 */
export default function FormCard({ onSubmit, processing, submitLabel, cancelHref, errorCount = 0, children }: FormCardProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={submit} className={styles.card} noValidate>
      <p role="alert" className={errorCount > 0 ? styles.summary : 'visually-hidden'}>
        {errorCount > 0 && (errorCount === 1 ? 'Un champ est à corriger.' : `${errorCount} champs sont à corriger.`)}
      </p>

      {children}

      <div className={styles.actions}>
        <Button type="submit" disabled={processing}>
          {processing ? 'Enregistrement…' : submitLabel}
        </Button>
        {cancelHref && (
          <Button href={cancelHref} variant="ghost">
            Annuler
          </Button>
        )}
      </div>
    </form>
  )
}
