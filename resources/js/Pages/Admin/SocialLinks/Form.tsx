import { Head, useForm } from '@inertiajs/react'
import FormCard, { formGridClassName } from '../../../components/admin/FormCard'
import PageHeader from '../../../components/admin/PageHeader'
import SelectField from '../../../components/admin/SelectField'
import TextField from '../../../components/admin/TextField'
import type { Option, SocialLink } from '../../../types/models'

interface FormProps {
  link: SocialLink | null
  platforms: Option[]
}

export default function Form({ link, platforms }: FormProps) {
  const form = useForm({
    platform: link?.platform ?? '',
    label: link?.label ?? '',
    handle: link?.handle ?? '',
    url: link?.url ?? '',
  })

  // Le libellé suit le réseau choisi tant qu'il n'a pas été personnalisé.
  const choosePlatform = (value: string) => {
    const previous = platforms.find((option) => option.value === form.data.platform)?.label ?? ''
    const next = platforms.find((option) => option.value === value)?.label ?? ''
    form.setData((data) => ({ ...data, platform: value, label: data.label === '' || data.label === previous ? next : data.label }))
  }

  const submit = () => (link ? form.put(`/admin/social-links/${link.id}`) : form.post('/admin/social-links'))

  return (
    <>
      <Head title={link ? `Modifier ${link.label}` : 'Nouveau lien'} />
      <PageHeader title={link ? 'Modifier le lien' : 'Nouveau lien'} />

      <FormCard
        onSubmit={submit}
        processing={form.processing}
        submitLabel={link ? 'Enregistrer' : 'Ajouter le lien'}
        cancelHref="/admin/social-links"
        errorCount={Object.keys(form.errors).length}
      >
        <div className={formGridClassName}>
          <SelectField
            id="link-platform"
            label="Réseau"
            required
            value={form.data.platform}
            options={platforms}
            onChange={choosePlatform}
            error={form.errors.platform}
            hint="Détermine l'icône affichée."
          />
          <TextField id="link-label" label="Libellé" required maxLength={50} value={form.data.label} onChange={(value) => form.setData('label', value)} error={form.errors.label} />
          <TextField
            id="link-handle"
            label="Identifiant affiché"
            required
            maxLength={100}
            value={form.data.handle}
            onChange={(value) => form.setData('handle', value)}
            error={form.errors.handle}
          />
          <TextField
            id="link-url"
            label="Adresse"
            type="url"
            required
            maxLength={255}
            placeholder="https://"
            value={form.data.url}
            onChange={(value) => form.setData('url', value)}
            error={form.errors.url}
          />
        </div>
      </FormCard>
    </>
  )
}
