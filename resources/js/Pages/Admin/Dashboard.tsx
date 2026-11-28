import { Head, Link } from '@inertiajs/react'
import PageHeader from '../../components/admin/PageHeader'
import styles from './Dashboard.module.css'

interface DashboardProps {
  profileName: string
  counts: {
    unreadMessages: number
    projects: number
    hiddenProjects: number
    socialLinks: number
    educationEntries: number
    expertises: number
    skillGroups: number
    skills: number
  }
}

export default function Dashboard({ profileName, counts }: DashboardProps) {
  const cards = [
    {
      href: '/admin/messages',
      title: 'Messages',
      value: counts.unreadMessages,
      detail: counts.unreadMessages === 1 ? 'message non lu' : 'messages non lus',
    },
    {
      href: '/admin/projects',
      title: 'Projets',
      value: counts.projects,
      detail: counts.hiddenProjects > 0 ? `dont ${counts.hiddenProjects} masqué(s)` : 'tous visibles',
    },
    { href: '/admin/skill-groups', title: 'Compétences', value: counts.skills, detail: `en ${counts.skillGroups} groupes` },
    { href: '/admin/expertises', title: 'Expertise', value: counts.expertises, detail: 'domaines mis en avant' },
    { href: '/admin/education-entries', title: 'Parcours', value: counts.educationEntries, detail: 'étapes de formation' },
    { href: '/admin/social-links', title: 'Liens', value: counts.socialLinks, detail: 'réseaux affichés' },
    { href: '/admin/profile', title: 'Profil', value: null, detail: 'Textes, bio et CV' },
  ]

  return (
    <>
      <Head title="Tableau de bord" />
      <PageHeader title={`Bonjour ${profileName.split(' ')[0]}`} description="Modifiez le contenu du portfolio section par section." />

      <ul role="list" className={styles.grid}>
        {cards.map((card) => (
          <li key={card.href}>
            <Link href={card.href} className={styles.card}>
              <span className={styles.title}>{card.title}</span>
              {card.value !== null && <span className={styles.value}>{card.value}</span>}
              <span className={styles.detail}>{card.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
