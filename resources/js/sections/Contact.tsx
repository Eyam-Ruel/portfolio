import { useForm, usePage } from '@inertiajs/react'
import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import Button from '../components/site/Button'
import Field from '../components/site/Field'
import { emitFrog } from '../components/site/frog/frogEvents'
import Icon from '../components/site/Icon'
import Reveal from '../components/site/Reveal'
import SectionHeading from '../components/site/SectionHeading'
import { FIELDS, validateContact, type ContactErrors, type ContactField } from '../lib/validate'
import type { PublicLink } from '../types/site'
import styles from './Contact.module.css'

type ControlEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | FocusEvent<HTMLInputElement | HTMLTextAreaElement>

/**
 * Formulaire de contact : validé dans le navigateur pour un retour immédiat,
 * puis par le serveur (ContactRequest), qui fait foi.
 */
export default function Contact({ email, links }: { email: string; links: PublicLink[] }) {
  const { flash } = usePage()
  // `website` est le pot de miel : invisible pour les humains, rempli par les robots.
  const form = useForm({ name: '', email: '', subject: '', message: '', website: '' })
  const [isSent, setIsSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const errors: ContactErrors = form.errors

  const focusFirstInvalid = (found: ContactErrors) => {
    const firstInvalid = FIELDS.find((field) => found[field])
    if (!firstInvalid) return
    const invalidControl = formRef.current?.elements.namedItem(firstInvalid) as HTMLElement | null
    invalidControl?.focus()
  }

  // Met à jour l'erreur d'un champ à partir des valeurs données.
  const revalidate = (name: ContactField, values: typeof form.data) => {
    const error = validateContact(values)[name]
    if (error) form.setError(name, error)
    else form.clearErrors(name)
  }

  const onChange = (event: ControlEvent) => {
    const name = event.target.name as ContactField
    const values = { ...form.data, [name]: event.target.value }
    form.setData(name, event.target.value)
    setIsSent(false)
    // Corrige l'erreur dès que la saisie devient valide.
    if (errors[name]) revalidate(name, values)
  }

  const onBlur = (event: ControlEvent) => {
    const name = event.target.name as ContactField
    if (form.data[name]) revalidate(name, form.data)
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateContact(form.data)
    form.clearErrors()
    if (Object.keys(found).length > 0) {
      form.setError(found as Record<ContactField, string>)
      focusFirstInvalid(found)
      return
    }

    form.post('/contact', {
      preserveScroll: true,
      onSuccess: () => {
        form.reset()
        setIsSent(true)
        emitFrog('cheer')
      },
      onError: (serverErrors) => focusFirstInvalid(serverErrors),
    })
  }

  const status = form.processing ? 'sending' : isSent ? 'success' : 'idle'
  const statusText = { sending: 'Envoi en cours…', success: flash.success ?? '', idle: '' }[status]

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Travaillons ensemble !" data-frog-spot="sit" data-frog-x="0.9">
          Une offre d'alternance, une question ou un projet ? Écrivez-moi, je réponds rapidement.
        </SectionHeading>

        <div className={styles.layout}>
          <Reveal
            as="form"
            ref={formRef}
            className={styles.form}
            onSubmit={onSubmit}
            noValidate
            data-frog-spot="peek"
            data-frog-x="0.9"
          >
            <div className={styles.row}>
              <Field
                id="name"
                name="name"
                label="Nom"
                autoComplete="name"
                placeholder="Votre nom"
                value={form.data.name}
                error={errors.name}
                onChange={onChange}
                onBlur={onBlur}
                required
              />
              <Field
                id="email"
                name="email"
                type="email"
                label="E-mail"
                autoComplete="email"
                placeholder="nom@domaine.fr"
                value={form.data.email}
                error={errors.email}
                onChange={onChange}
                onBlur={onBlur}
                required
              />
            </div>
            <Field
              id="subject"
              name="subject"
              label="Objet"
              placeholder="Proposition d'alternance, question…"
              value={form.data.subject}
              error={errors.subject}
              onChange={onChange}
              onBlur={onBlur}
              required
            />
            <Field
              id="message"
              name="message"
              label="Message"
              placeholder="Votre message"
              rows={6}
              multiline
              value={form.data.message}
              error={errors.message}
              onChange={onChange}
              onBlur={onBlur}
              required
            />

            {/* Piège à robots : invisible pour les humains */}
            <div className={styles.honey} aria-hidden="true">
              <label htmlFor="website">Ne pas remplir</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.data.website}
                onChange={(event) => form.setData('website', event.target.value)}
              />
            </div>

            <div className={styles.submit}>
              <Button type="submit" icon="send" disabled={form.processing}>
                {form.processing ? 'Envoi…' : 'Envoyer'}
              </Button>
              <p className={styles.status} data-status={status} role="status">
                {statusText}
              </p>
            </div>
          </Reveal>

          <Reveal as="aside" delay={120} className={styles.links} aria-labelledby="links-title">
            <h3 id="links-title" className={styles.linksTitle} data-frog-spot="sit" data-frog-x="0.8">
              Restons en contact
            </h3>
            <ul role="list" className={styles.linkList}>
              <li className={styles.linkItem}>
                <a href={`mailto:${email}`} className={styles.linkCard}>
                  <span className={styles.linkIcon}>
                    <Icon name="mail" />
                  </span>
                  <span>
                    <span className={styles.linkLabel}>E-mail</span>
                    <span className={styles.linkValue}>{email}</span>
                  </span>
                </a>
                <button type="button" className={styles.copy} onClick={copyEmail}>
                  <Icon name={copied ? 'check' : 'copy'} size={18} />
                  <span className="visually-hidden">Copier l'adresse e-mail</span>
                </button>
                <span className="visually-hidden" aria-live="polite">
                  {copied ? 'Adresse e-mail copiée' : ''}
                </span>
              </li>
              {links.map((link) => (
                <li key={link.platform} className={styles.linkItem}>
                  <a href={link.url} className={styles.linkCard} target="_blank" rel="noopener noreferrer">
                    <span className={styles.linkIcon}>
                      <Icon name={link.platform} />
                    </span>
                    <span>
                      <span className={styles.linkLabel}>{link.label}</span>
                      <span className={styles.linkValue}>{link.handle}</span>
                    </span>
                    <span className="visually-hidden"> (nouvel onglet)</span>
                    <Icon name="arrowUpRight" size={18} className={styles.linkArrow} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
