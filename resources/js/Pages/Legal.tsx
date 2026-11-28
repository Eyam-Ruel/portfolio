import { Head } from '@inertiajs/react'
import Button from '../components/site/Button'
import SiteLayout from '../layouts/SiteLayout'
import type { SiteInfo } from '../types/site'
import styles from './Legal.module.css'

export default function Legal({ site }: { site: SiteInfo }) {
  return (
    <SiteLayout site={site} base="/">
      <Head title={`Mentions légales · ${site.name}`} />
    <div id="top" className={`container ${styles.page}`}>
      <h1 className={styles.title}>Mentions légales</h1>

      <article className={styles.card}>
        <h2>1. Éditeur du site</h2>
        <p>
          Ce site est édité par <strong>{site.name}</strong>, étudiant en BUT MMI.
        </p>
        <p>
          Contact : <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </article>

      <article className={styles.card}>
        <h2>2. Hébergeur</h2>
        <p>
          Le site est hébergé par <strong>alwaysdata</strong>, 91 rue du Faubourg Saint-Honoré, 75008 Paris, France (
          <a href="https://www.alwaysdata.com">alwaysdata.com</a>).
        </p>
      </article>

      <article className={styles.card}>
        <h2>3. Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus de ce site (textes, images, graphismes, logos) est la propriété exclusive de{' '}
          {site.name}, sauf mention contraire. Toute reproduction, distribution ou modification est interdite
          sans accord préalable.
        </p>
      </article>

      <article className={styles.card}>
        <h2>4. Données personnelles</h2>
        <p>Ce site ne collecte aucune donnée personnelle à votre insu.</p>
        <p>
          <strong>Formulaire de contact :</strong> les données envoyées (nom, e-mail, objet, message) sont
          enregistrées sur le serveur du site et transmises par e-mail à {site.name}, via le service d'envoi
          Resend, dans le seul but de répondre à votre demande. Elles ne sont ni vendues, ni partagées, et sont
          supprimées une fois la demande traitée. Vous pouvez demander leur consultation ou leur suppression à
          l'adresse ci-dessus.
        </p>
        <p>
          <strong>Cookies et stockage local :</strong> le site dépose uniquement des cookies techniques nécessaires
          à son fonctionnement (session et protection des formulaires). Votre préférence de thème (clair ou sombre)
          est enregistrée dans le stockage local de votre navigateur. Aucun cookie de suivi ni de mesure
          d'audience n'est utilisé. L'hébergeur peut conserver des journaux techniques pour des raisons de sécurité.
        </p>
      </article>

      <Button href="/" icon="arrowRight" className={styles.back}>
        Retour au portfolio
      </Button>
    </div>
    </SiteLayout>
  )
}
