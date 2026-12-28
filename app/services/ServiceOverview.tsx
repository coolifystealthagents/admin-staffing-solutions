import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import directory from './optimized-directory.json';
import styles from './service-overview.module.css';

type TextPanel = { title: string; body: string };
type ServiceOverviewProps = {
  heading: string;
  intro: string;
  hero: { src: string; srcSet: string; alt: string; width: number; height: number };
  directoryTitle: string;
  directoryIntro: string;
  scopeTitle: string;
  scopeIntro: string;
  scope: TextPanel[];
  workflow: TextPanel[];
  faqIntro: string;
  questions: TextPanel[];
  closing: ReactNode;
  extra?: ReactNode;
};

const workflowIcons = [
  <path key="scope" d="M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 12h8m-8 4h6" />,
  <path key="match" d="M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M19 3l2 2 3-3" />,
  <path key="onboard" d="M3 6h18M3 12h18M3 18h18M7 4v4m9 2v4m-5 2v4" />,
  <path key="review" d="M3 3v18h18M7 15l5-5 4 3 5-7M17 6h4v4" />,
];

export default function ServiceOverview({ heading, intro, hero, directoryTitle,
  directoryIntro, scopeTitle, scopeIntro, scope, workflow, faqIntro, questions, closing, extra }: ServiceOverviewProps) {
  const count = directory.reduce((total, group) => total + group.items.length, 0);
  return (
    <div className={styles.page}>
      <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="services-heading">
        <div className={styles.heroCopy}>
          <h1 id="services-heading">{heading}</h1>
          <p>{intro}</p>
          <div className={styles.actions}>
            <a className={styles.button} href="#service-directory">Explore services <span aria-hidden="true">↓</span></a>
            <Link className={styles.secondary} href="/contact-us">Contact us <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <img className={styles.heroImage} src={hero.src} alt={hero.alt} width={hero.width} height={hero.height}
            srcSet={hero.srcSet} sizes="(max-width: 850px) calc(100vw - 36px), (max-width: 1280px) 43vw, 540px"
            loading="eager" decoding="async" fetchPriority="high" />
      </section>

      <section id="service-directory" className={`${styles.wrap} ${styles.directory}`} aria-labelledby="directory-heading" data-service-directory="complete">
        <span id="service-workflows" aria-hidden="true" />
        <span id="additional-services" aria-hidden="true" />
        <span id="mapped-service-catalog" aria-hidden="true" />
        <div className={styles.sectionHeader}>
          <h2 id="directory-heading">{directoryTitle}</h2>
          <p>{directoryIntro} {count} services to explore.</p>
        </div>
        <nav className={styles.categoryNav} aria-label="Service categories">
          {directory.map((group, i) => <a key={group.name} href={`#catalog-group-${i + 1}`}>{group.name}</a>)}
        </nav>
        {directory.map((group, i) => (
          <section className={styles.group} key={group.name} id={`catalog-group-${i + 1}`} aria-labelledby={`group-heading-${i + 1}`}>
            <span id={`service-category-${i}`} aria-hidden="true" />
            <h3 id={`group-heading-${i + 1}`}>{group.name}</h3>
            <ul className={styles.cards}>
              {group.items.map(service => (
                <li key={service.path}>
                  <Link href={service.path} className={styles.serviceCard}>
                    <span className={styles.thumbnail}><Image src={service.image} alt="" width={192} height={128} sizes="96px" /></span>
                    <span className={styles.cardCopy}><strong>{service.title}</strong><span>{service.description}</span></span>
                    <span className={styles.arrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <section className={styles.scope} aria-labelledby="scope-heading">
        <div className={`${styles.wrap} ${styles.scopeLayout}`}>
          <div className={styles.sectionHeader}>
            <h2 id="scope-heading">{scopeTitle}</h2>
            <p>{scopeIntro}</p>
          </div>
          <div className={styles.scopePanels}>
            {scope.map(panel => <article key={panel.title}><h3>{panel.title}</h3><p>{panel.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.workflow}`} aria-labelledby="workflow-heading">
        <div className={styles.sectionHeader}>
          <h2 id="workflow-heading">How we get started</h2>
          <p>Build the role around your operating needs and a reviewable starting scope.</p>
        </div>
        <div className={styles.steps}>
          {workflow.map((step, i) => (
            <article key={step.title}>
              <span className={styles.icon}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{workflowIcons[i]}</svg></span>
              <h3>{step.title}</h3><p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      {extra}

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className={`${styles.wrap} ${styles.faqLayout}`}>
          <div className={styles.sectionHeader}><h2 id="faq-heading">Frequently asked questions</h2><p>{faqIntro}</p></div>
          <div className={styles.questions}>
            {questions.map(question => <details key={question.title}><summary>{question.title}<span aria-hidden="true" /></summary><p>{question.body}</p></details>)}
          </div>
        </div>
      </section>
      {closing}
    </div>
  );
}

export function ServiceClosing({ title, body, ctaId }: TextPanel & { ctaId?: string }) {
  return <section className={styles.closing}><div className={`${styles.wrap} ${styles.closingLayout}`}><div><h2>{title}</h2><p>{body}</p></div><Link id={ctaId} className={styles.closingButton} href="/contact-us">Book a free consultation <span aria-hidden="true">↗</span></Link></div></section>;
}
