import { useEffect, useRef } from 'react'
import { controlClassName } from './Field'
import styles from './ListEditor.module.css'

interface ListEditorProps {
  id: string
  label: string
  /** Libellé d'un élément, numéroté automatiquement (ex. « Paragraphe » → « Paragraphe 2 »). */
  itemLabel: string
  items: string[]
  onChange: (items: string[]) => void
  /** Erreurs Laravel du formulaire : « {name} » et « {name}.{index} ». */
  errors: Partial<Record<string, string>>
  name: string
  hint?: string
  multiline?: boolean
  max?: number
  maxLength?: number
}

/**
 * Édition d'une liste ordonnée de textes : ajout, suppression et déplacement des éléments.
 * Sert aux paragraphes de la bio, à la stack et aux compétences.
 */
export default function ListEditor({
  id,
  label,
  itemLabel,
  items,
  onChange,
  errors,
  name,
  hint,
  multiline = false,
  max,
  maxLength,
}: ListEditorProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const focusIndex = useRef<number | null>(null)
  const listError = errors[name]
  const Control = multiline ? 'textarea' : 'input'

  // Place le focus sur l'élément ajouté, pour enchaîner la saisie au clavier.
  useEffect(() => {
    if (focusIndex.current === null) return
    listRef.current?.querySelectorAll<HTMLElement>('input, textarea')[focusIndex.current]?.focus()
    focusIndex.current = null
  }, [items.length])

  const update = (index: number, value: string) => onChange(items.map((item, i) => (i === index ? value : item)))

  const remove = (index: number) => onChange(items.filter((_, i) => i !== index))

  const move = (index: number, offset: -1 | 1) => {
    const next = [...items]
    ;[next[index], next[index + offset]] = [next[index + offset], next[index]]
    onChange(next)
  }

  const add = () => {
    focusIndex.current = items.length
    onChange([...items, ''])
  }

  return (
    <fieldset className={styles.fieldset} aria-describedby={listError ? `${id}-error` : hint ? `${id}-hint` : undefined}>
      <legend className={styles.legend}>{label}</legend>
      {hint && !listError && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}

      <ol ref={listRef} role="list" className={styles.list}>
        {items.map((item, index) => {
          const itemId = `${id}-${index}`
          const itemName = `${itemLabel} ${index + 1}`
          const error = errors[`${name}.${index}`]

          return (
            <li key={index} className={styles.item}>
              <label htmlFor={itemId} className="visually-hidden">
                {itemName}
              </label>
              <Control
                id={itemId}
                value={item}
                maxLength={maxLength}
                onChange={(event) => update(index, event.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${itemId}-error` : undefined}
                className={controlClassName}
              />
              <div className={styles.tools}>
                <button type="button" className={styles.tool} onClick={() => move(index, -1)} disabled={index === 0} aria-label={`Monter ${itemName}`}>
                  <span aria-hidden="true">↑</span>
                </button>
                <button
                  type="button"
                  className={styles.tool}
                  onClick={() => move(index, 1)}
                  disabled={index === items.length - 1}
                  aria-label={`Descendre ${itemName}`}
                >
                  <span aria-hidden="true">↓</span>
                </button>
                <button type="button" className={`${styles.tool} ${styles.remove}`} onClick={() => remove(index)} aria-label={`Retirer ${itemName}`}>
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              {error && (
                <p id={`${itemId}-error`} className={styles.error}>
                  {error}
                </p>
              )}
            </li>
          )
        })}
      </ol>

      {listError && (
        <p id={`${id}-error`} className={styles.error}>
          {listError}
        </p>
      )}

      {(max === undefined || items.length < max) && (
        <button type="button" className={styles.add} onClick={add}>
          + Ajouter {itemLabel.toLowerCase()}
        </button>
      )}
    </fieldset>
  )
}
