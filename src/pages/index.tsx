import React, { useCallback, useEffect, useRef, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
} from '@site/src/components/home/Icons';
import {
  DISCORD_URL,
  FREE_MODULES,
  GITHUB_URL,
  ModuleItem,
  PATREON_URL,
  PREMIUM_MODULES,
} from '@site/src/data/modules';
import styles from './index.module.css';

interface ModuleDeckProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  modules: ModuleItem[];
  variant: 'premium' | 'free';
  viewAllPath: string;
  viewAllLabel: string;
}

function ModuleDeckCarousel({
  id,
  eyebrow,
  title,
  subtitle,
  modules,
  variant,
  viewAllPath,
  viewAllLabel,
}: ModuleDeckProps): React.ReactElement {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-deck-card="true"]');
    const step = card ? (card.offsetWidth + 20) * 2 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id={id}
      className={`${styles.deckSection} ${
        variant === 'premium' ? styles.premiumBand : styles.freeBand
      }`}
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h2 className={styles.sectionTitle}>{title}</h2>
            <p className={styles.sectionSubtitle}>{subtitle}</p>
          </div>
          <div className={styles.headerControls}>
            <Link to={viewAllPath} className={styles.viewAllLink}>
              {viewAllLabel}
              <ArrowRightIcon size={15} />
            </Link>
            <div className={styles.navButtons}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => scrollByCards(-1)}
                disabled={!canPrev}
                aria-label={`Previous ${title}`}
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => scrollByCards(1)}
                disabled={!canNext}
                aria-label={`Next ${title}`}
              >
                <ChevronRightIcon size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.trackWrapper}>
          <div
            ref={trackRef}
            className={styles.track}
            onScroll={syncScrollState}
            role="region"
            aria-label={`${title} carousel`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') scrollByCards(1);
              if (e.key === 'ArrowLeft') scrollByCards(-1);
            }}
          >
            {modules.map((mod) => (
              <article
                key={mod.id}
                data-deck-card="true"
                className={styles.card}
              >
                <Link to={mod.docPath} className={styles.cardMediaLink}>
                  <div className={styles.cardMedia}>
                    <img
                      src={mod.image}
                      alt={`${mod.name} screenshot`}
                      style={{ objectPosition: mod.imagePosition ?? 'center center' }}
                      loading="lazy"
                    />
                  </div>
                </Link>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>
                    <Link to={mod.docPath}>{mod.name}</Link>
                  </h3>
                  <p className={styles.cardDesc}>{mod.description}</p>
                  <div className={styles.cardBadges}>
                    <span
                      className={`${styles.tierBadge} ${
                        mod.tier === 'Early Access'
                          ? styles.tierEarly
                          : mod.tier === 'Supporter'
                            ? styles.tierSupporter
                            : styles.tierFree
                      }`}
                    >
                      {mod.tier}
                    </span>
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <Link to={mod.docPath} className={styles.cardPrimaryAction}>
                    Read Docs
                    <ArrowRightIcon size={14} />
                  </Link>
                  <a
                    href={mod.foundryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardSecondaryAction}
                  >
                    Foundry
                    <ExternalLinkIcon size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ width: `${Math.max(18, Math.round(progress * 100))}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export default function HomePage(): React.ReactElement {
  const logoUrl = useBaseUrl('/img/dfreds-logo.svg');
  const heroLeftTop = PREMIUM_MODULES[0];
  const heroLeftBottom = PREMIUM_MODULES[2];
  const heroRightTop = PREMIUM_MODULES[1];
  const heroRightBottom = FREE_MODULES[0];

  return (
    <Layout description="Documentation for DFreds free and premium Foundry VTT modules">
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroBackdrop} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.heroCollageLeft} aria-hidden="true">
              <div className={`${styles.collageCard} ${styles.collageTiltNeg}`}>
                <img src={heroLeftTop.image} alt="" />
                <span>{heroLeftTop.name}</span>
              </div>
              <div className={`${styles.collageCard} ${styles.collageTiltPos}`}>
                <img src={heroLeftBottom.image} alt="" />
                <span>{heroLeftBottom.name}</span>
              </div>
            </div>

            <div className={styles.heroCenter}>
              <div className={styles.logoMedallion}>
                <img src={logoUrl} alt="DFreds Modules emblem" width={84} height={84} />
              </div>
              <p className={styles.heroKicker}>Foundry VTT Modules Since 2021</p>
              <h1 className={styles.heroTitle}>DFreds Modules</h1>
              <p className={styles.heroSubtitle}>
                Free and premium modules for Foundry VTT. Browse setup guides, features,
                and documentation for every module.
              </p>
              <div className={styles.heroActions}>
                <a href="#premium-modules" className={styles.btnGold}>
                  Browse Modules
                  <ArrowRightIcon size={16} />
                </a>
                <Link to="/installation" className={styles.btnOutline}>
                  Installation Guide
                </Link>
                <a
                  href={PATREON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnGhost}
                >
                  Patreon Tiers
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            </div>

            <div className={styles.heroCollageRight} aria-hidden="true">
              <div className={`${styles.collageCard} ${styles.collageTiltPos}`}>
                <img src={heroRightTop.image} alt="" />
                <span>{heroRightTop.name}</span>
              </div>
              <div className={`${styles.collageCard} ${styles.collageTiltNeg}`}>
                <img src={heroRightBottom.image} alt="" />
                <span>{heroRightBottom.name}</span>
              </div>
            </div>
          </div>

          <div className={styles.ornamentDivider} aria-hidden="true">
            <span className={styles.ornamentLine} />
            <span className={styles.ornamentDiamond} />
            <span className={styles.ornamentLine} />
          </div>
        </header>

        <ModuleDeckCarousel
          id="premium-modules"
          eyebrow="Patreon Exclusive"
          title="Premium Modules"
          subtitle="Unlock Early Access and Supporter modules via Patreon. Every premium module supports any system on Foundry v14."
          modules={PREMIUM_MODULES}
          variant="premium"
          viewAllPath="/category/premium-modules"
          viewAllLabel="All Premium Docs"
        />

        <ModuleDeckCarousel
          id="free-modules"
          eyebrow="Open Source"
          title="Free Modules"
          subtitle="Install directly from the Foundry VTT package browser. Built for everyday quality of life at the table."
          modules={FREE_MODULES}
          variant="free"
          viewAllPath="/category/free-modules"
          viewAllLabel="All Free Docs"
        />

        <section className={styles.resourcesSection}>
          <div className={styles.container}>
            <div className={styles.hubGrid}>
              <div className={styles.hubCard}>
                <h3>Start Using Modules</h3>
                <p>Install packages, connect Patreon to Foundry, and solve common issues.</p>
                <ul className={styles.hubLinks}>
                  <li>
                    <Link to="/installation">
                      Installation Guide <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/faqs">
                      Frequently Asked Questions <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/troubleshooting">
                      Troubleshooting <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/partner-discounts">
                      Partner Discounts <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                </ul>
              </div>

              <div className={styles.hubCard}>
                <h3>For Module Developers</h3>
                <p>Libraries, TypeScript templates, and migration tools maintained by DFreds.</p>
                <ul className={styles.hubLinks}>
                  <li>
                    <Link to="/developers/lib-ui-extender/">
                      UI Extender Library <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/developers/lib-migrations/">
                      Migrations Library <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/developers/module-template-ts/">
                      TypeScript Module Template <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                </ul>
              </div>

              <div className={styles.hubCard}>
                <h3>Community & Updates</h3>
                <p>Follow release announcements, ask questions, and support ongoing work.</p>
                <ul className={styles.hubLinks}>
                  <li>
                    <Link to="/blog">
                      Release Blog <ArrowRightIcon size={14} />
                    </Link>
                  </li>
                  <li>
                    <a href={PATREON_URL} target="_blank" rel="noopener noreferrer">
                      Patreon <ExternalLinkIcon size={13} />
                    </a>
                  </li>
                  <li>
                    <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
                      Discord Server <ExternalLinkIcon size={13} />
                    </a>
                  </li>
                  <li>
                    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                      GitHub Organization <ExternalLinkIcon size={13} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.patreonBanner}>
              <div>
                <h2>Support Ongoing Foundry VTT Development</h2>
                <p>
                  Subscribe on Patreon to access Early Access releases and the full
                  Supporter module library. Need help? Join the Discord community.
                </p>
              </div>
              <div className={styles.patreonBannerActions}>
                <a
                  href={PATREON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnGold}
                >
                  Subscribe on Patreon
                  <ExternalLinkIcon size={14} />
                </a>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnOutline}
                >
                  Join Discord
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
