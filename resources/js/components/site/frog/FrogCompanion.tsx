import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState } from 'react'
import { useGaze } from '../../../hooks/useGaze'
import Fly from './Fly'
import { onFrog } from './frogEvents'
import FrogSprite, { type FrogPose } from './FrogSprite'
import styles from './FrogCompanion.module.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Ligne du viewport vers laquelle elle préfère sauter.
const FOCUS_LINE = 0.6
// Hauteur du header fixe : un perchoir caché dessous ne compte pas.
const HEADER_SPACE = 90
// Repères du sprite, en fraction de sa taille (viewBox 200 × 200).
const FEET = 0.91
const MOUTH_Y = 0.62
const EYES_Y = 0.39
// Poses de perchoir où elle peut chasser (pas en dormant).
const HUNTING_POSES: string[] = ['sit', 'peek', 'croak']

/**
 * Grenouille qui accompagne le scroll : elle reste sur son perchoir tant qu'il
 * est visible, puis saute vers le perchoir visible le plus proche du centre.
 * Une étape est un élément marqué `data-frog-spot="<pose>"` (+ `data-frog-x`,
 * position horizontale entre 0 et 1). L'étape `home` est la mascotte du Hero :
 * la compagne prend sa place au départ et la lui rend au retour.
 *
 * Posée, elle vit sa vie : elle chasse les mouches, sursaute au clic et
 * se réjouit quand un message est envoyé (événement `cheer`).
 */
export default function FrogCompanion() {
  const boxRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<HTMLDivElement>(null)
  const flyRef = useRef<HTMLDivElement>(null)
  const gazeRef = useGaze<SVGSVGElement>()
  const actionsRef = useRef<{ boing: () => void } | null>(null)
  const [pose, setPose] = useState<FrogPose>('sit')

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const box = boxRef.current
      const fly = flyRef.current
      const svg = gazeRef.current
      if (!box || !fly || !svg) return
      const spots = [...document.querySelectorAll<HTMLElement>('[data-frog-spot]')]
      const home = spots.find((el) => el.dataset.frogSpot === 'home')
      if (!spots.length) return

      let current: HTMLElement | null = null
      let hop: gsap.core.Timeline | null = null
      let act: gsap.core.Timeline | null = null
      let idle: gsap.core.Tween | null = null
      // État suivi à la main : lire l'opacité calculée confond « cachée par le CSS » et « visible ».
      let flyOut = false
      gsap.set(fly, { xPercent: -50, yPercent: -50, autoAlpha: 0 })

      const size = () => box.offsetWidth
      const perchPose = () => (!current || current === home ? 'sit' : (current.dataset.frogSpot as FrogPose))
      const isSettled = () => current !== null && current !== home && !hop?.isActive()
      const frogX = () => Number(gsap.getProperty(box, 'x'))
      const frogY = () => Number(gsap.getProperty(box, 'y'))

      // Position (coordonnées document) et échelle de la grenouille sur une étape.
      const placeOn = (spot: HTMLElement) => {
        const rect = spot.getBoundingClientRect()
        if (spot === home) {
          return { x: rect.left + scrollX, y: rect.top + scrollY, scale: rect.width / size() }
        }
        const ratio = Number(spot.dataset.frogX ?? 0.5)
        const maxX = document.documentElement.clientWidth - size() - 8
        const x = gsap.utils.clamp(8, maxX, rect.left + scrollX + rect.width * ratio - size() / 2)
        return { x, y: rect.top + scrollY - size() * FEET, scale: 1 }
      }

      const setHomeVisible = (visible: boolean) => {
        if (home) home.style.visibility = visible ? '' : 'hidden'
        gsap.set(box, { autoAlpha: visible ? 0 : 1 })
      }

      const face = (direction: number) => gsap.set(flipRef.current, { scaleX: direction, '--flip': direction })

      const snap = (spot: HTMLElement) => {
        gsap.set(box, placeOn(spot))
        setHomeVisible(spot === home)
        setPose(perchPose())
      }

      /* --- Comportements sur place --- */

      const flyAway = () => {
        if (!flyOut) return
        flyOut = false
        gsap.killTweensOf(fly)
        gsap.to(fly, { x: `+=${gsap.utils.random(-200, 200)}`, y: '-=220', autoAlpha: 0, duration: 0.6 })
      }

      const stopActing = () => {
        idle?.kill()
        act?.kill()
        act = null
        flyAway()
      }

      // Lance une action sur place ; à la fin, elle reprend sa pose et guette la prochaine mouche.
      const perform = (build: (timeline: gsap.core.Timeline) => void) => {
        stopActing()
        act = gsap.timeline({
          onComplete: () => {
            setPose(perchPose())
            scheduleHunt(gsap.utils.random(10, 16))
          },
        })
        build(act)
      }

      const lookAt = (x: number, y: number) => {
        const dx = x - (frogX() + size() / 2)
        const dy = y - (frogY() + size() * EYES_Y)
        const distance = Math.hypot(dx, dy) || 1
        svg.style.setProperty('--px', (dx / distance).toFixed(3))
        svg.style.setProperty('--py', (dy / distance).toFixed(3))
      }

      const hunt = () => {
        const mouth = { x: frogX() + size() / 2, y: frogY() + size() * MOUTH_Y }
        const maxX = document.documentElement.clientWidth - 24
        const around = () => ({
          x: gsap.utils.clamp(8, maxX, mouth.x + gsap.utils.random(-130, 130)),
          y: mouth.y + gsap.utils.random(-140, -40),
        })
        const side = gsap.utils.random([-1, 1])
        const follow = () => lookAt(Number(gsap.getProperty(fly, 'x')), Number(gsap.getProperty(fly, 'y')))

        gsap.killTweensOf(fly)
        perform((tl) => {
          tl.call(() => {
            gsap.set(fly, { x: gsap.utils.clamp(8, maxX, mouth.x + side * 280), y: mouth.y - 180, autoAlpha: 1 })
            flyOut = true
            setPose('sit')
          })
          for (let i = 0; i < 5; i += 1) {
            tl.to(fly, { ...around(), duration: gsap.utils.random(0.5, 0.9), ease: 'sine.inOut', onUpdate: follow })
          }
          tl.call(() => {
            const target = { x: Number(gsap.getProperty(fly, 'x')), y: Number(gsap.getProperty(fly, 'y')) }
            const dx = target.x - mouth.x
            const dy = target.y - mouth.y
            face(dx < 0 ? -1 : 1)
            // Le sprite est retourné vers la mouche : l'angle se calcule côté droit.
            svg.style.setProperty('--tongue-angle', `${(Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI}deg`)
            svg.style.setProperty('--tongue-length', (Math.hypot(dx, dy) / (size() / 200)).toFixed(1))
            setPose('tongue')
          })
            .to({}, { duration: 0.16 })
            .call(() => setPose('sit'))
            .to(fly, { x: mouth.x, y: mouth.y, duration: 0.16, ease: 'power2.in' })
            .call(() => {
              gsap.set(fly, { autoAlpha: 0 })
              flyOut = false
            })
            .call(() => setPose('happy'))
            .to({}, { duration: 0.9 })
        })
      }

      const scheduleHunt = (delay: number) => {
        idle?.kill()
        idle = gsap.delayedCall(delay, () => {
          const rect = box.getBoundingClientRect()
          const onScreen = rect.bottom > 0 && rect.top < innerHeight
          if (isSettled() && onScreen && HUNTING_POSES.includes(perchPose())) hunt()
          else scheduleHunt(4)
        })
      }

      const boing = () => {
        if (!isSettled()) return
        perform((tl) =>
          tl
            .call(() => setPose('crouch'))
            .to({}, { duration: 0.1 })
            .call(() => setPose('jump'))
            .to(box, { y: '-=40', duration: 0.22, ease: 'power2.out' })
            .to(box, { y: '+=40', duration: 0.22, ease: 'power2.in' })
            .call(() => setPose('crouch'))
            .to({}, { duration: 0.1 })
            .call(() => setPose('croak'))
            .to({}, { duration: 1.4 }),
        )
      }

      const cheer = () => {
        if (!isSettled()) return
        perform((tl) => tl.call(() => setPose('happy')).to({}, { duration: 2.2 }))
      }

      actionsRef.current = { boing }
      const offCheer = onFrog('cheer', cheer)

      /* --- Sauts entre perchoirs --- */

      const jumpTo = (spot: HTMLElement, direction: number) => {
        stopActing()
        hop?.kill()
        const target = placeOn(spot)
        let from = { x: frogX(), y: frogY() }

        // Partie hors écran : elle rentre par le bord, du côté d'où vient le scroll.
        const top = scrollY - size()
        const bottom = scrollY + innerHeight
        if (current !== home && (from.y < top || from.y > bottom)) {
          from = { x: from.x, y: direction > 0 ? top : bottom }
          gsap.set(box, { ...from, scale: 1 })
        }

        const distance = Math.hypot(target.x - from.x, target.y - from.y)
        const flight = gsap.utils.clamp(0.45, 0.9, distance / 900)
        // Sommet de l'arc gardé sous le header pour ne jamais la perdre de vue.
        const peak = Math.max(
          scrollY + HEADER_SPACE,
          Math.min(from.y, target.y) - Math.min(160, 50 + distance * 0.25),
        )
        current = spot

        hop = gsap
          .timeline({
            onComplete: () => {
              if (spot === home) setHomeVisible(true)
              else scheduleHunt(gsap.utils.random(4, 8))
            },
          })
          .call(() => {
            setHomeVisible(false)
            setPose('crouch')
            face(target.x < from.x ? -1 : 1)
          })
          .to({}, { duration: 0.12 })
          .call(() => setPose('jump'))
          .addLabel('air')
          .to(box, { x: target.x, scale: target.scale, duration: flight, ease: 'none' }, 'air')
          .to(box, { y: peak, duration: flight * 0.45, ease: 'power2.out' }, 'air')
          .to(box, { y: target.y, duration: flight * 0.55, ease: 'power2.in' }, `air+=${flight * 0.45}`)
          .call(() => setPose('crouch'))
          .to({}, { duration: 0.14 })
          .call(() => setPose(perchPose()))
      }

      // Hauteur (viewport) où elle se pose : le haut de l'élément, le centre pour le Hero.
      const perchY = (el: HTMLElement) => {
        const rect = el.getBoundingClientRect()
        return el === home ? rect.top + rect.height / 2 : rect.top
      }
      // Le Hero est quitté tôt : elle part avant que le disque ne disparaisse.
      const isVisible = (el: HTMLElement) => {
        const y = perchY(el)
        const min = el === home ? innerHeight * 0.4 : HEADER_SPACE + size() * FEET
        return y > min && y < innerHeight - 24
      }

      const pickSpot = (): HTMLElement => {
        const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
        if (atBottom) return spots[spots.length - 1]
        if (current && isVisible(current)) return current
        const focus = innerHeight * FOCUS_LINE
        const candidates = spots.filter(isVisible)
        if (!candidates.length) return current ?? spots[0]
        return candidates.reduce((best, el) =>
          Math.abs(perchY(el) - focus) < Math.abs(perchY(best) - focus) ? el : best,
        )
      }

      current = pickSpot()
      snap(current)
      if (current !== home) scheduleHunt(gsap.utils.random(4, 8))

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const next = pickSpot()
          if (next !== current) jumpTo(next, self.direction)
        },
      })

      // La mise en page bouge (resize, filtres, images) : on recale si elle est posée.
      const resync = () => {
        if (current && !hop?.isActive() && !act?.isActive()) snap(current)
      }
      const observer = new ResizeObserver(resync)
      observer.observe(document.body)

      return () => {
        observer.disconnect()
        offCheer()
        actionsRef.current = null
        idle?.kill()
        act?.kill()
        hop?.kill()
        gsap.killTweensOf([box, fly])
        if (home) home.style.visibility = ''
      }
    })
  })

  return (
    <>
      <div ref={boxRef} className={styles.box} aria-hidden="true">
        <div ref={flipRef} className={styles.flip}>
          <FrogSprite ref={gazeRef} pose={pose} interactive onClick={() => actionsRef.current?.boing()} />
        </div>
      </div>
      <Fly ref={flyRef} />
    </>
  )
}
