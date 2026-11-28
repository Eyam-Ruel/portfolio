import type { ReactNode } from 'react'
import Field, { controlClassName, describedBy } from './Field'

interface TextFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  required?: boolean
  multiline?: boolean
  type?: 'text' | 'email' | 'url' | 'month'
  maxLength?: number
  placeholder?: string
  autoComplete?: string
}

/** Champ texte (ou zone de texte) relié à son libellé, son aide et son erreur. */
export default function TextField({ id, label, value, onChange, error, hint, required, multiline = false, type = 'text', ...props }: TextFieldProps) {
  const controlProps = {
    id,
    value,
    required,
    'aria-required': required || undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy(id, error, hint),
    className: controlClassName,
    ...props,
  }

  let control: ReactNode
  if (multiline) {
    control = <textarea {...controlProps} onChange={(event) => onChange(event.target.value)} />
  } else {
    control = <input type={type} {...controlProps} onChange={(event) => onChange(event.target.value)} />
  }

  return (
    <Field id={id} label={label} error={error} hint={hint} required={required}>
      {control}
    </Field>
  )
}
