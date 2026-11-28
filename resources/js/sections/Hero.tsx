import Button from '../components/site/Button'
import Frog from '../components/site/Frog'
import Reveal from '../components/site/Reveal'
import { CV_URL, type PublicProfile } from '../types/site'
import styles from './Hero.module.css'

export default function Hero({ profile, hasCv }: { profile: PublicProfile; hasCv: boolean }) {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <Reveal as="p" className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.badgeText}>
              <span>{profile.availability}</span>
              {profile.rhythm && <span className={styles.badgeRhythm}>{profile.rhythm}</span>}
            </span>
          </Reveal>

          <Reveal as="p" delay={80} className={styles.hello}>
            Bonjour, je suis {profile.name}
          </Reveal>

          <Reveal as="h1" delay={160} id="hero-title" className={styles.title}>
            Développeur web <span className={styles.highlight}>Full Stack</span>
          </Reveal>

          <Reveal as="p" delay={240} className={styles.lead}>
            Étudiant en 3e année de {profile.school}. Je conçois des applications web complètes, de
            l'interface soignée au back-end solide.
          </Reveal>

          <Reveal delay={340} className={styles.ctas}>
            <Button href="#projets" icon="arrowRight">
              Voir mes projets
            </Button>
            {hasCv && (
              <Button href={CV_URL} variant="neu" icon="download">
                Télécharger mon CV
              </Button>
            )}
          </Reveal>
        </div>

        <Reveal delay={200} className={styles.mascot}>
          <Frog />
        </Reveal>
      </div>

      <a href="#projets" className={styles.scroll} aria-hidden="true" tabIndex={-1}>
        <span />
      </a>
    </section>
  )
}
