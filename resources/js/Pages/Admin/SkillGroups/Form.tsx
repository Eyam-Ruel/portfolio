import { Head, useForm } from '@inertiajs/react'
import FormCard, { formGridClassName } from '../../../components/admin/FormCard'
import ListEditor from '../../../components/admin/ListEditor'
import PageHeader from '../../../components/admin/PageHeader'
import SelectField from '../../../components/admin/SelectField'
import TextField from '../../../components/admin/TextField'
import type { Option, SkillGroup } from '../../../types/models'

interface FormProps {
  group: SkillGroup | null
  illustrations: Option[]
}

export default function Form({ group, illustrations }: FormProps) {
  const form = useForm({
    name: group?.name ?? '',
    illustration: group?.illustration ?? '',
    skills: group?.skills?.map((skill) => skill.name) ?? [''],
  })

  const submit = () => (group ? form.put(`/admin/skill-groups/${group.id}`) : form.post('/admin/skill-groups'))

  return (
    <>
      <Head title={group ? `Modifier ${group.name}` : 'Nouveau groupe'} />
      <PageHeader title={group ? 'Modifier le groupe' : 'Nouveau groupe de compétences'} />

      <FormCard
        onSubmit={submit}
        processing={form.processing}
        submitLabel={group ? 'Enregistrer' : 'Ajouter le groupe'}
        cancelHref="/admin/skill-groups"
        errorCount={Object.keys(form.errors).length}
      >
        <div className={formGridClassName}>
          <TextField id="group-name" label="Nom du groupe" required maxLength={100} value={form.data.name} onChange={(value) => form.setData('name', value)} error={form.errors.name} />
          <SelectField
            id="group-illustration"
            label="Illustration"
            required
            value={form.data.illustration}
            options={illustrations}
            onChange={(value) => form.setData('illustration', value)}
            error={form.errors.illustration}
          />
        </div>

        <ListEditor
          id="group-skills"
          name="skills"
          label="Compétences"
          itemLabel="Compétence"
          max={30}
          maxLength={50}
          items={form.data.skills}
          onChange={(skills) => form.setData('skills', skills)}
          errors={form.errors}
        />
      </FormCard>
    </>
  )
}
