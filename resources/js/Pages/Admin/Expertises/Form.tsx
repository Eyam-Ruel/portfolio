import { Head, useForm } from '@inertiajs/react'
import FormCard from '../../../components/admin/FormCard'
import PageHeader from '../../../components/admin/PageHeader'
import TextField from '../../../components/admin/TextField'
import type { Expertise } from '../../../types/models'

export default function Form({ expertise }: { expertise: Expertise | null }) {
  const form = useForm({ label: expertise?.label ?? '' })

  const submit = () => (expertise ? form.put(`/admin/expertises/${expertise.id}`) : form.post('/admin/expertises'))

  return (
    <>
      <Head title={expertise ? 'Modifier un domaine' : 'Nouveau domaine'} />
      <PageHeader title={expertise ? 'Modifier le domaine' : "Nouveau domaine d'expertise"} />

      <FormCard
        onSubmit={submit}
        processing={form.processing}
        submitLabel={expertise ? 'Enregistrer' : 'Ajouter le domaine'}
        cancelHref="/admin/expertises"
        errorCount={Object.keys(form.errors).length}
      >
        <TextField id="expertise-label" label="Libellé" required maxLength={255} value={form.data.label} onChange={(value) => form.setData('label', value)} error={form.errors.label} />
      </FormCard>
    </>
  )
}
