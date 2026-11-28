import { Head, useForm } from '@inertiajs/react'
import type { FormEvent } from 'react'
import Button from '../../components/admin/Button'
import Checkbox from '../../components/admin/Checkbox'
import Field, { controlClassName, describedBy } from '../../components/admin/Field'
import styles from './Login.module.css'

export default function Login() {
  const form = useForm({ email: '', password: '', remember: false })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    form.post('/admin/login', { onFinish: () => form.reset('password') })
  }

  return (
    <>
      <Head title="Connexion">
        <meta head-key="robots" name="robots" content="noindex, nofollow" />
      </Head>

      <main className={styles.page}>
        <form onSubmit={submit} className={styles.card} noValidate>
          <h1 className={styles.title}>Administration</h1>

          <Field id="email" label="Adresse e-mail" error={form.errors.email}>
            <input
              id="email"
              type="email"
              autoComplete="username"
              autoFocus
              value={form.data.email}
              onChange={(event) => form.setData('email', event.target.value)}
              aria-invalid={form.errors.email ? true : undefined}
              aria-describedby={describedBy('email', form.errors.email)}
              className={controlClassName}
            />
          </Field>

          <Field id="password" label="Mot de passe" error={form.errors.password}>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={form.data.password}
              onChange={(event) => form.setData('password', event.target.value)}
              aria-invalid={form.errors.password ? true : undefined}
              aria-describedby={describedBy('password', form.errors.password)}
              className={controlClassName}
            />
          </Field>

          <Checkbox id="remember" label="Rester connecté" checked={form.data.remember} onChange={(checked) => form.setData('remember', checked)} />

          <Button type="submit" disabled={form.processing}>
            {form.processing ? 'Connexion…' : 'Se connecter'}
          </Button>
        </form>
      </main>
    </>
  )
}
