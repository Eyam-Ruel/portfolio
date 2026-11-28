import { useGaze } from '../../hooks/useGaze'
import FrogSprite, { type FrogPose } from './frog/FrogSprite'
import styles from './Frog.module.css'

// Mascotte du Hero : les pupilles suivent le pointeur.
export default function Frog({ pose = 'sit', className = '' }: { pose?: FrogPose; className?: string }) {
  const gazeRef = useGaze<SVGSVGElement>()

  return (
    <div className={`${styles.disc} ${className}`}>
      <FrogSprite
        ref={gazeRef}
        pose={pose}
        className={styles.frog}
        label="Grenouille mascotte"
        data-frog-spot="home"
      />
    </div>
  )
}
