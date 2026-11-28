import BackToTop from './BackToTop'
import styles from './Footer.module.css'

export default function Footer({ name }: { name: string }) {
  return (
    <footer className={styles.footer} data-frog-spot="sleep" data-frog-x="0.12">
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {name}. Conçu et développé avec Laravel et React.
        </p>
        <ul role="list" className={styles.links}>
          <li>
            <a href="/mentions-legales">Mentions légales</a>
          </li>
        </ul>
      </div>
      <BackToTop />
    </footer>
  )
}
