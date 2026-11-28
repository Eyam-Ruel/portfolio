import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import Footer from '../components/site/Footer'
import Header from '../components/site/Header'
import type { SiteInfo } from '../types/site'

// Chargée après le contenu et uniquement côté client : GSAP ne pèse pas sur le premier affichage.
const FrogCompanion = lazy(() => import('../components/site/frog/FrogCompanion'))

interface SiteLayoutProps {
  site: SiteInfo
  /** Préfixe des ancres du menu : "" sur l'accueil, "/" sur les autres pages. */
  base?: string
  children: ReactNode
}

export default function SiteLayout({ site, base = '', children }: SiteLayoutProps) {
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => setIsMounted(true), [])

  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu
      </a>
      <Header base={base} hasCv={site.hasCv} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer name={site.name} />
      {isMounted && (
        <Suspense fallback={null}>
          <FrogCompanion />
        </Suspense>
      )}
    </>
  )
}
