import { useEffect, useRef, useState, type MouseEventHandler } from 'react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { CV_URL } from '../../types/site'
import Button from './Button'
import Icon from './Icon'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.css'

export const NAV_ITEMS = [
  { id: 'projets', label: 'Projets' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

// Éléments rendus inertes quand le menu mobile est ouvert.
const INERT_TARGETS = ['main', 'footer']

interface HeaderProps {
  /** Préfixe des ancres : "" sur l'accueil, "/" sur les autres pages. */
  base?: string
  /** Un CV est en ligne : affiche les liens de téléchargement. */
  hasCv: boolean
}

export default function Header({ base = '', hasCv }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(base ? [] : SECTION_IDS)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const targets = INERT_TARGETS.flatMap((selector) => [...document.querySelectorAll<HTMLElement>(selector)])
    targets.forEach((el) => (el.inert = true))
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector('a')?.focus()

    const burger = burgerRef.current
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onResize = () => desktop.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)

    return () => {
      targets.forEach((el) => (el.inert = false))
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      burger?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  const links = (onClick?: MouseEventHandler<HTMLAnchorElement>) =>
    NAV_ITEMS.map((item) => (
      <li key={item.id}>
        <a
          href={`${base}#${item.id}`}
          className={styles.link}
          aria-current={active === item.id ? 'location' : undefined}
          onClick={onClick}
        >
          {item.label}
        </a>
      </li>
    ))

  return (
    <header className={styles.header} data-scrolled={scrolled} data-open={open}>
      <div className={styles.bar}>
        <a href={base || '#top'} className={styles.logo} aria-label="Eyam RUEL, retour à l'accueil">
          <Logo />
        </a>

        <nav aria-label="Navigation principale" className={styles.desktopNav}>
          <ul role="list" className={styles.list}>
            {links()}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          {hasCv && (
            <a href={CV_URL} className={styles.cvLink} aria-label="Télécharger mon CV (PDF)" title="Télécharger mon CV">
              <span className={styles.cvLabel}>CV</span>
              <Icon name="download" size={18} className={styles.cvIcon} />
            </a>
          )}
          <Button href={`${base}#contact`} size="sm" className={styles.cta}>
            Me contacter
          </Button>
          <button
            ref={burgerRef}
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      <nav id="menu-mobile" ref={panelRef} className={styles.panel} aria-label="Menu mobile" hidden={!open}>
        <ul role="list" className={styles.panelList}>
          {links(close)}
          {hasCv && (
            <li>
              <a href={CV_URL} className={styles.link} onClick={close}>
                Télécharger mon CV
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}
