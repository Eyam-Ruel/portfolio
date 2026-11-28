import { Head, useForm } from '@inertiajs/react'
import FormCard, { formGridClassName } from '../../../components/admin/FormCard'
import PageHeader from '../../../components/admin/PageHeader'
import TextField from '../../../components/admin/TextField'
import type { EducationEntry } from '../../../types/models'

export default function Form({ entry }: { entry: EducationEntry | null }) {
  const form = useForm({
    period: entry?.period ?? '',
    title: entry?.title ?? '',
    place: entry?.place ?? '',
    detail: entry?.detail ?? '',
  })

  const submit = () => (entry ? form.put(`/admin/education-entries/${entry.id}`) : form.post('/admin/education-entries'))

  return (
    <>
      <Head title={entry ? `Modifier ${entry.title}` : 'Nouvelle étape'} />
      <PageHeader title={entry ? "Modifier l'étape" : 'Nouvelle étape du parcours'} />

      <FormCard
        onSubmit={submit}
        processing={form.processing}
        submitLabel={entry ? 'Enregistrer' : "Ajouter l'étape"}
        cancelHref="/admin/education-entries"
        errorCount={Object.keys(form.errors).length}
      >
        <TextField id="entry-title" label="Intitulé" required maxLength={255} value={form.data.title} onChange={(value) => form.setData('title', value)} error={form.errors.title} />
        <div className={formGridClassName}>
          <TextField
            id="entry-period"
            label="Période"
            required
            maxLength={50}
            hint="Ex. « 2024 – aujourd'hui »."
            value={form.data.period}
            onChange={(value) => form.setData('period', value)}
            error={form.errors.period}
          />
          <TextField id="entry-place" label="Établissement" required maxLength={255} value={form.data.place} onChange={(value) => form.setData('place', value)} error={form.errors.place} />
        </div>
        <TextField id="entry-detail" label="Détail" multiline maxLength={1000} value={form.data.detail} onChange={(value) => form.setData('detail', value)} error={form.errors.detail} />
      </FormCard>
    </>
  )
}
