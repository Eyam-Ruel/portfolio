import Reveal from '../components/site/Reveal'
import SectionHeading from '../components/site/SectionHeading'
import SkillIllustration from '../components/site/SkillIllustration'
import type { PublicEducationEntry, PublicProfile, PublicSkillGroup } from '../types/site'
import styles from './About.module.css'

interface AboutProps {
  profile: PublicProfile
  education: PublicEducationEntry[]
  expertise: string[]
  skillGroups: PublicSkillGroup[]
}

export default function About({ profile, education, expertise, skillGroups }: AboutProps) {
  return (
    <section id="a-propos" className="section" aria-labelledby="a-propos-title">
      <div className="container">
        <SectionHeading id="a-propos-title" eyebrow="À propos" title="Qui suis-je ?" data-frog-spot="sit" data-frog-x="0.9">
          {profile.tagline}
        </SectionHeading>

        <div className={styles.layout}>
          <div className={styles.story}>
            {profile.bio.map((paragraph, index) => (
              <Reveal as="p" key={index} delay={index * 80}>
                {paragraph}
              </Reveal>
            ))}

            {profile.anecdote && (
              <Reveal
                as="aside"
                delay={160}
                className={styles.anecdote}
                aria-label="Anecdote"
                data-frog-spot="croak"
                data-frog-x="0.85"
              >
                <span className={styles.anecdoteIcon} aria-hidden="true">
                  🎮
                </span>
                <div>
                  <p className={styles.anecdoteTitle}>Anecdote</p>
                  <p>{profile.anecdote}</p>
                </div>
              </Reveal>
            )}
          </div>

          <div className={styles.side}>
            <Reveal className={styles.panel} data-frog-spot="peek" data-frog-x="0.85">
              <h3 className={styles.panelTitle}>Formation</h3>
              <ol role="list" className={styles.timeline}>
                {education.map((step) => (
                  <li key={step.id} className={styles.step}>
                    <p className={styles.stepPeriod}>{step.period}</p>
                    <p className={styles.stepTitle}>{step.title}</p>
                    <p className={styles.stepPlace}>{step.place}</p>
                    {step.detail && <p>{step.detail}</p>}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={100} className={styles.panel} data-frog-spot="sit" data-frog-x="0.15">
              <h3 className={styles.panelTitle}>Domaines d'expertise</h3>
              <ul role="list" className={styles.expertise}>
                {expertise.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <h3 className={styles.skillsTitle}>Compétences &amp; technologies</h3>
        <ul role="list" className={styles.skills} data-frog-spot="peek" data-frog-x="0.1">
          {skillGroups.map((group, index) => (
            <Reveal as="li" key={group.id} delay={(index % 4) * 80} className={`skill-card ${styles.skillGroup}`}>
              <div className={styles.art}>
                <SkillIllustration name={group.illustration} />
              </div>
              <h4 className={styles.groupTitle}>{group.name}</h4>
              <ul role="list" className={styles.chips}>
                {group.skills.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
