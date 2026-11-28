import { Head, useForm } from '@inertiajs/react'
import { useEffect, useMemo } from 'react'
import Button from '../../../components/admin/Button'
import Checkbox from '../../../components/admin/Checkbox'
import Field, { controlClassName, describedBy } from '../../../components/admin/Field'
import FormCard, { formGridClassName } from '../../../components/admin/FormCard'
import ListEditor from '../../../components/admin/ListEditor'
import PageHeader from '../../../components/admin/PageHeader'
import TextField from '../../../components/admin/TextField'
import type { Project } from '../../../types/models'
import styles from './Form.module.css'

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ACCEPTED_IMAGES = 'image/jpeg,image/png,image/webp'

interface ProjectFormData {
  title: string
  slug: string
  summary: string
  url: string
  started_on: string
  ended_on: string
  is_featured: boolean
  is_visible: boolean
  stack: string[]
  skills: string[]
  image: File | null
  image_alt: string
  remove_image: boolean
}

/**
 * Ajout ou édition d'un projet. L'édition passe par POST + `_method: put`,
 * car PHP ne lit pas les fichiers d'une requête PUT multipart.
 */
export default function Form({ project }: { project: Project | null }) {
  const form = useForm<ProjectFormData>({
    title: project?.title ?? '',
    slug: project?.slug ?? '',
    summary: project?.summary ?? '',
    url: project?.url ?? '',
    started_on: project?.started_on ?? '',
    ended_on: project?.ended_on ?? '',
    is_featured: project?.is_featured ?? false,
    is_visible: project?.is_visible ?? true,
    stack: project?.technologies?.map((tech) => tech.name) ?? [],
    skills: project?.skills?.map((skill) => skill.label) ?? [],
    image: null,
    image_alt: project?.image_alt ?? '',
    remove_image: false,
  })

  const previewUrl = useMemo(() => (form.data.image ? URL.createObjectURL(form.data.image) : null), [form.data.image])
  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const currentImage = previewUrl ?? (form.data.remove_image ? null : project?.image_url ?? null)

  const chooseImage = (file: File | null) => {
    form.clearErrors('image')
    if (file && file.size > MAX_IMAGE_SIZE) {
      form.setError('image', "L'image ne doit pas dépasser 5 Mo.")
      return
    }
    form.setData((data) => ({ ...data, image: file, remove_image: false }))
  }

  const submit = () => {
    form.transform((data) => ({ ...data, ...(project ? { _method: 'put' } : {}) }))
    form.post(project ? `/admin/projects/${project.id}` : '/admin/projects', { forceFormData: true, preserveScroll: 'errors' })
  }

  return (
    <>
      <Head title={project ? `Modifier ${project.title}` : 'Nouveau projet'} />
      <PageHeader title={project ? 'Modifier le projet' : 'Nouveau projet'} description={project?.title} />

      <FormCard
        onSubmit={submit}
        processing={form.processing}
        submitLabel={project ? 'Enregistrer' : 'Ajouter le projet'}
        cancelHref="/admin/projects"
        errorCount={Object.keys(form.errors).length}
      >
        <div className={formGridClassName}>
          <TextField id="project-title" label="Titre" required maxLength={255} value={form.data.title} onChange={(value) => form.setData('title', value)} error={form.errors.title} />
          <TextField
            id="project-slug"
            label="Identifiant (slug)"
            maxLength={255}
            hint="Laisser vide pour le générer depuis le titre."
            value={form.data.slug}
            onChange={(value) => form.setData('slug', value)}
            error={form.errors.slug}
          />
        </div>

        <TextField id="project-summary" label="Résumé" multiline required maxLength={500} value={form.data.summary} onChange={(value) => form.setData('summary', value)} error={form.errors.summary} />

        <div className={formGridClassName}>
          <TextField id="project-started" label="Début" type="month" required value={form.data.started_on} onChange={(value) => form.setData('started_on', value)} error={form.errors.started_on} />
          <TextField
            id="project-ended"
            label="Fin"
            type="month"
            hint="Laisser vide pour un projet en cours."
            value={form.data.ended_on}
            onChange={(value) => form.setData('ended_on', value)}
            error={form.errors.ended_on}
          />
        </div>

        <TextField
          id="project-url"
          label="Lien du projet"
          type="url"
          maxLength={255}
          placeholder="https://"
          hint="Laisser vide pour une carte sans lien."
          value={form.data.url}
          onChange={(value) => form.setData('url', value)}
          error={form.errors.url}
        />

        <div className={formGridClassName}>
          <ListEditor
            id="project-stack"
            name="stack"
            label="Stack technique"
            itemLabel="Technologie"
            hint="Alimente les filtres de la section Projets."
            max={12}
            maxLength={50}
            items={form.data.stack}
            onChange={(stack) => form.setData('stack', stack)}
            errors={form.errors}
          />
          <ListEditor
            id="project-skills"
            name="skills"
            label="Compétences mises en avant"
            itemLabel="Compétence"
            max={8}
            maxLength={80}
            items={form.data.skills}
            onChange={(skills) => form.setData('skills', skills)}
            errors={form.errors}
          />
        </div>

        <fieldset className={styles.image}>
          <legend className={styles.legend}>Image</legend>

          <div className={styles.imageBody}>
            {currentImage ? (
              <img src={currentImage} alt="" className={styles.preview} />
            ) : (
              <span className={styles.previewEmpty}>Sans image : les initiales du projet seront affichées.</span>
            )}

            <div className={styles.imageFields}>
              <Field id="project-image" label="Nouvelle image" hint="JPEG, PNG ou WebP, 5 Mo maximum. Convertie en WebP et réduite à 1600 px de large." error={form.errors.image}>
                <input
                  id="project-image"
                  type="file"
                  accept={ACCEPTED_IMAGES}
                  onChange={(event) => chooseImage(event.target.files?.[0] ?? null)}
                  aria-invalid={form.errors.image ? true : undefined}
                  aria-describedby={describedBy('project-image', form.errors.image, 'hint')}
                  className={controlClassName}
                />
              </Field>

              {currentImage && (
                <TextField
                  id="project-image-alt"
                  label="Description de l'image"
                  required
                  maxLength={255}
                  hint="Lue par les lecteurs d'écran."
                  value={form.data.image_alt}
                  onChange={(value) => form.setData('image_alt', value)}
                  error={form.errors.image_alt}
                />
              )}

              {project?.image_url && !form.data.image && (
                <div>
                  <Button variant={form.data.remove_image ? 'neu' : 'danger'} size="sm" onClick={() => form.setData('remove_image', !form.data.remove_image)}>
                    {form.data.remove_image ? "Conserver l'image" : "Retirer l'image"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </fieldset>

        <div className={styles.toggles}>
          <Checkbox
            id="project-featured"
            label="Mettre en avant"
            hint="Affiché en grand en tête de liste. Remplace le projet actuellement mis en avant."
            checked={form.data.is_featured}
            onChange={(checked) => form.setData('is_featured', checked)}
            error={form.errors.is_featured}
          />
          <Checkbox
            id="project-visible"
            label="Visible sur le site"
            checked={form.data.is_visible}
            onChange={(checked) => form.setData('is_visible', checked)}
            error={form.errors.is_visible}
          />
        </div>
      </FormCard>
    </>
  )
}
