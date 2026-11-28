import type { ReactNode } from 'react'
import styles from './Field.module.css'

/** Classe des contrôles texte (input, textarea, select) de l'administration. */
export const controlClassName = styles.control

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactNode
}

/**
 * Champ de formulaire : libellé visible, contrôle, aide et erreur.
 * Le contrôle doit porter `id` et `aria-describedby={describedBy(id, error, hint)}`.
 */
export default function Field({ id, label, error, hint, required = false, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}

/** Identifiant à passer à `aria-describedby` pour relier le contrôle à son erreur ou à son aide. */
export function describedBy(id: string, error?: string, hint?: string): string | undefined {
  if (error) return `${id}-error`
  return hint ? `${id}-hint` : undefined
}

/**
 * Première erreur d'un champ liste : Laravel renvoie « stack » ou une erreur par élément (« stack.0 »…).
 */
export function firstListError(errors: Partial<Record<string, string>>, field: string): string | undefined {
  return errors[field] ?? Object.entries(errors).find(([key]) => key.startsWith(`${field}.`))?.[1]
}
