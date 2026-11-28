import { Head, Link, usePage } from '@inertiajs/react'
import type { ReactNode } from 'react'
import ThemeToggle from '../components/admin/ThemeToggle'
import styles from './AdminLayout.module.css'

const NAV_ITEMS = [
  { href: '/admin', label: 'Tableau de bord' },
  { href: '/admin/messages', label: 'Messages' },
  { href: '/admin/profile', label: 'Profil' },
  { href: '/admin/projects', label: 'Projets' },
  { href: '/admin/skill-groups', label: 'Compétences' },
  { href: '/admin/expertises', label: 'Expertise' },
  { href: '/admin/education-entries', label: 'Parcours' },
  { href: '/admin/social-links', label: 'Liens' },
]

/** Le tableau de bord n'est actif que sur « /admin » ; les autres entrées couvrent aussi leurs sous-pages. */
function isActive(currentPath: string, href: string): boolean {
  return href === '/admin' ? currentPath === href : currentPath === href || currentPath.startsWith(`${href}/`)
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { url, props, flash } = usePage()
  const currentPath = url.split('?')[0]

  return (
    <>
      <Head>
        <meta head-key="robots" name="robots" content="noindex, nofollow" />
      </Head>

      <a href="#contenu" className={styles.skipLink}>
        Aller au contenu
      </a>

      <header className={styles.header}>
        <div className={styles.bar}>
          <Link href="/admin" className={styles.brand}>
            Eyam<span className={styles.brandAccent}>.admin</span>
          </Link>

          <div className={styles.tools}>
            {props.auth.user && <span className={styles.user}>{props.auth.user.name}</span>}
            <ThemeToggle />
            <Link href="/admin/logout" method="post" as="button" className={styles.logout}>
              Déconnexion
            </Link>
          </div>
        </div>

        <nav aria-label="Administration" className={styles.nav}>
          <ul role="list" className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const active = isActive(currentPath, item.href)

              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? 'page' : undefined} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main id="contenu" tabIndex={-1} className={styles.main}>
        <p role="status" className={flash.success ? styles.flash : 'visually-hidden'}>
          {flash.success}
        </p>

        {children}
      </main>
    </>
  )
}
