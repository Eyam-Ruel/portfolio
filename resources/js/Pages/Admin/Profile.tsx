import { Head, router, useForm } from '@inertiajs/react'
import Button from '../../components/admin/Button'
import Field, { controlClassName, describedBy } from '../../components/admin/Field'
import FormCard, { formGridClassName } from '../../components/admin/FormCard'
import ListEditor from '../../components/admin/ListEditor'
import PageHeader from '../../components/admin/PageHeader'
import TextField from '../../components/admin/TextField'
import type { Profile as ProfileModel } from '../../types/models'
import styles from './admin.module.css'

const MAX_CV_SIZE = 5 * 1024 * 1024

export default function Profile({ profile }: { profile: ProfileModel }) {
  const form = useForm({
    name: profile.name,
    role: profile.role,
    school: profile.school,
    availability: profile.availability,
    email: profile.email,
    tagline: profile.tagline,
    bio: profile.bio,
    anecdote: profile.anecdote ?? '',
    rhythm: profile.rhythm ?? '',
  })

  const cvForm = useForm<{ cv: File | null }>({ cv: null })

  const text = (name: 'name' | 'role' | 'school' | 'availability' | 'email' | 'rhythm', label: string, options: { type?: 'email'; required?: boolean; hint?: string } = {}) => (
    <TextField
      id={`profile-${name}`}
      label={label}
      value={form.data[name]}
      onChange={(value) => form.setData(name, value)}
      error={form.errors[name]}
      maxLength={255}
      {...options}
    />
  )

  const uploadCv = () => {
    const file = cvForm.data.cv
    if (!file) return cvForm.setError('cv', 'Choisissez un fichier PDF.')
    if (file.size > MAX_CV_SIZE) return cvForm.setError('cv', 'Le CV ne doit pas dépasser 5 Mo.')

    cvForm.transform((data) => ({ ...data, _method: 'put' }))
    cvForm.post('/admin/profile/cv', { forceFormData: true, preserveScroll: true, onSuccess: () => cvForm.reset() })
  }

  const deleteCv = () => {
    if (window.confirm('Supprimer le CV ? Le bouton de téléchargement disparaîtra du site.')) {
      router.delete('/admin/profile/cv', { preserveScroll: true })
    }
  }

  return (
    <>
      <Head title="Profil" />
      <PageHeader title="Profil" description="Identité, accroche et présentation affichées sur la page d'accueil." />

      <FormCard
        onSubmit={() => form.put('/admin/profile', { preserveScroll: true })}
        processing={form.processing}
        submitLabel="Enregistrer le profil"
        errorCount={Object.keys(form.errors).length}
      >
        <div className={formGridClassName}>
          {text('name', 'Nom', { required: true })}
          {text('role', 'Poste', { required: true })}
          {text('school', 'Formation', { required: true })}
          {text('email', 'E-mail de contact', { type: 'email', required: true })}
          {text('availability', 'Disponibilité', { required: true, hint: 'Ex. « En recherche d’alternance d’un an ».' })}
          {text('rhythm', 'Rythme de l’alternance')}
        </div>

        <TextField
          id="profile-tagline"
          label="Accroche"
          multiline
          required
          value={form.data.tagline}
          onChange={(value) => form.setData('tagline', value)}
          error={form.errors.tagline}
          maxLength={500}
        />

        <ListEditor
          id="profile-bio"
          name="bio"
          label="Biographie"
          itemLabel="Paragraphe"
          hint="Un bloc par paragraphe, dans l'ordre d'affichage (5 maximum)."
          multiline
          max={5}
          maxLength={1500}
          items={form.data.bio}
          onChange={(bio) => form.setData('bio', bio)}
          errors={form.errors}
        />

        <TextField
          id="profile-anecdote"
          label="Anecdote"
          multiline
          value={form.data.anecdote}
          onChange={(value) => form.setData('anecdote', value)}
          error={form.errors.anecdote}
          maxLength={500}
        />
      </FormCard>

      <section className={styles.section} aria-labelledby="cv-title">
        <h2 id="cv-title" className={styles.sectionTitle}>
          CV
        </h2>

        <FormCard onSubmit={uploadCv} processing={cvForm.processing} submitLabel={profile.cv_url ? 'Remplacer le CV' : 'Envoyer le CV'}>
          {profile.cv_url ? (
            <p>
              CV actuel :{' '}
              <a href={profile.cv_url} target="_blank" rel="noopener noreferrer">
                ouvrir le PDF<span className="visually-hidden"> (nouvel onglet)</span>
              </a>
            </p>
          ) : (
            <p>Aucun CV en ligne : le bouton de téléchargement est masqué sur le site.</p>
          )}

          <Field id="profile-cv" label="Nouveau CV (PDF, 5 Mo maximum)" error={cvForm.errors.cv}>
            <input
              id="profile-cv"
              type="file"
              accept="application/pdf"
              onChange={(event) => cvForm.setData('cv', event.target.files?.[0] ?? null)}
              aria-invalid={cvForm.errors.cv ? true : undefined}
              aria-describedby={describedBy('profile-cv', cvForm.errors.cv)}
              className={controlClassName}
            />
          </Field>

          {profile.cv_url && (
            <div>
              <Button variant="danger" size="sm" onClick={deleteCv}>
                Supprimer le CV
              </Button>
            </div>
          )}
        </FormCard>
      </section>
    </>
  )
}
