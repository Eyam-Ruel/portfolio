const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const FIELDS = ['name', 'email', 'subject', 'message'] as const

export type ContactField = (typeof FIELDS)[number]
export type ContactValues = Record<ContactField, string>
export type ContactErrors = Partial<Record<ContactField, string>>

// Renvoie un message d'erreur par champ invalide.
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Indiquez votre nom (2 caractères minimum).'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Indiquez une adresse e-mail valide, ex. nom@domaine.fr.'
  if (!values.subject.trim()) errors.subject = "Indiquez l'objet de votre message."
  if (values.message.trim().length < 10) errors.message = 'Votre message doit contenir au moins 10 caractères.'
  return errors
}
