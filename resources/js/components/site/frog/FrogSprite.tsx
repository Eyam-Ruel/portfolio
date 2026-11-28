import { useId, type Ref, type SVGProps } from 'react'
import styles from './FrogSprite.module.css'

export const FROG_POSES = ['sit', 'crouch', 'jump', 'peek', 'hidden', 'tongue', 'croak', 'happy', 'sleep'] as const

export type FrogPose = (typeof FROG_POSES)[number]

interface FrogSpriteProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  ref?: Ref<SVGSVGElement>
  pose?: FrogPose
  label?: string
  interactive?: boolean
}

const EYES = [66, 134]
const EYE_Y = 78

/**
 * Grenouille découpée en parties animables (pattes, corps, tête, langue…).
 * Chaque pose est un état CSS piloté par `data-pose` : le passage d'une pose
 * à l'autre est donc une simple transition, sans JS d'animation.
 *
 * Variables CSS acceptées sur le SVG :
 * - `--px` / `--py` : direction du regard, entre -1 et 1 ;
 * - `--tongue-angle` / `--tongue-length` : visée de la langue (pose `tongue`).
 *
 * `interactive` rend cliquables les seules parties visibles du corps.
 */
export default function FrogSprite({ ref, pose = 'sit', className = '', label, interactive = false, ...props }: FrogSpriteProps) {
  // useId peut contenir des caractères invalides dans url(#…).
  const clipId = `frog-ground${useId().replace(/[^\w-]/g, '')}`
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const }

  return (
    <svg
      ref={ref}
      className={`${styles.frog} ${className}`.trim()}
      viewBox="0 0 200 200"
      data-pose={pose}
      data-interactive={interactive || undefined}
      focusable="false"
      {...a11y}
      {...props}
    >
      <defs>
        {/* Ligne de sol : ce qui passe dessous disparaît (poses peek / hidden). */}
        <clipPath id={clipId}>
          <rect x="-60" y="-120" width="320" height="303" />
        </clipPath>
      </defs>

      <ellipse className={styles.shadow} cx="100" cy="182" rx="58" ry="7" />

      <g clipPath={`url(#${clipId})`}>
        <g className={styles.root}>
          <g className={styles.squash}>
            {[-1, 1].map((side) => (
              <g key={side} className={styles.legBack} data-side={side}>
                <ellipse className={styles.skin} cx={100 + side * 52} cy="150" rx="26" ry="22" />
                <ellipse className={styles.skinDark} cx={100 + side * 60} cy="176" rx="22" ry="6" />
              </g>
            ))}

            <g className={styles.body}>
              <ellipse className={styles.skin} cx="100" cy="128" rx="68" ry="50" />
              <ellipse className={styles.belly} cx="100" cy="152" rx="40" ry="22" />
              <ellipse className={styles.throat} cx="100" cy="146" rx="24" ry="14" />
            </g>

            {[-1, 1].map((side) => (
              <g key={side} className={styles.legFront} data-side={side}>
                <rect className={styles.skin} x={100 + side * 26 - 7} y="146" width="14" height="30" rx="7" />
                <ellipse className={styles.skinDark} cx={100 + side * 29} cy="177" rx="12" ry="5" />
              </g>
            ))}

            <g className={styles.head}>
              {EYES.map((cx) => (
                <g key={cx} className={styles.eye}>
                  <circle className={styles.skin} cx={cx} cy={EYE_Y} r="28" />
                  <circle className={styles.eyeWhite} cx={cx} cy={EYE_Y} r="19" />
                  <g className={styles.pupil}>
                    <circle cx={cx} cy={EYE_Y} r="9" />
                    <circle className={styles.glint} cx={cx + 3} cy={EYE_Y - 4} r="2.5" />
                  </g>
                  <ellipse className={styles.lid} cx={cx} cy={EYE_Y} rx="20.5" ry="20.5" />
                  <path className={`${styles.line} ${styles.sleepLine}`} d={`M${cx - 12} ${EYE_Y + 2} Q${cx} ${EYE_Y + 11} ${cx + 12} ${EYE_Y + 2}`} />
                  <path className={`${styles.line} ${styles.happyLine}`} d={`M${cx - 12} ${EYE_Y + 6} Q${cx} ${EYE_Y - 8} ${cx + 12} ${EYE_Y + 6}`} />
                </g>
              ))}

              <circle className={styles.cheek} cx="52" cy="122" r="9" />
              <circle className={styles.cheek} cx="148" cy="122" r="9" />

              <path className={`${styles.line} ${styles.smile}`} d="M74 118 Q100 140 126 118" />
              <ellipse className={styles.mouth} cx="100" cy="124" rx="15" ry="9" />

              {/* Langue : un trait mis à l'échelle depuis la bouche, orienté par --tongue-angle. */}
              <g className={styles.tongue}>
                <g className={styles.tongueStretch}>
                  <line className={styles.tongueEdge} x1="100" y1="124" x2="200" y2="124" />
                  <line className={styles.tongueLine} x1="100" y1="124" x2="200" y2="124" />
                </g>
                <circle className={styles.tongueTip} cx="100" cy="124" r="9" />
              </g>
            </g>
          </g>
        </g>
      </g>

      <g className={styles.zzz}>
        <text x="150" y="44">z</text>
        <text x="166" y="26">z</text>
        <text x="182" y="8">Z</text>
      </g>
    </svg>
  )
}
