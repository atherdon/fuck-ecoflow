import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import HomepageSearch from '@site/src/components/HomepageSearch';

import styles from './index.module.css';

function Icon({ name }) {
  switch (name) {
    case 'compass':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M15.5 8.5l-2.2 5.3-5.3 2.2 2.2-5.3 5.3-2.2z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'sliders':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="9" cy="7" r="2" fill="currentColor" />
          <circle cx="15" cy="12" r="2" fill="currentColor" />
          <circle cx="10" cy="17" r="2" fill="currentColor" />
        </svg>
      );
    case 'box':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M3 8l9-5 9 5v8l-9 5-9-5V8z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M3 8l9 5 9-5M12 13v8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'scale':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M12 4v16M5 8h14M7 8l-3 6h6l-3-6zm10 0l-3 6h6l-3-6zM8 20h8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <circle
            cx="9"
            cy="8"
            r="3.2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M3.5 19c.6-3.2 2.9-5 5.5-5s4.9 1.8 5.5 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="16.5"
            cy="9.5"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M15.5 14.3c2 .4 3.7 1.8 4.3 4.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'sparkles':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M5 6h14M5 12h14M5 18h10"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function Home() {
  const heroImage = useBaseUrl(
    '/img/y-completed-cases/02-number-two/02-number-two-img19.jpg',
  );
  const missionImage = useBaseUrl(
    '/img/y-completed-cases/02-number-two/02-number-two-img1.jpg',
  );

  const exploreLinks = [
    {
      title: translate({
        id: 'homepage.explore.startHere.title',
        message: 'Start here',
      }),
      description: translate({
        id: 'homepage.explore.startHere.desc',
        message:
          'What the field charging case project is, why it exists, and how to navigate the docs.',
      }),
      to: '/docs/intro',
      icon: 'compass',
    },
    {
      title: translate({
        id: 'homepage.explore.station.title',
        message: 'Charging station',
      }),
      description: translate({
        id: 'homepage.explore.station.desc',
        message:
          'Main build overview, version roadmap, open tasks, and working engineering notes.',
      }),
      to: '/docs/charging-station',
      icon: 'bolt',
    },
    {
      title: translate({
        id: 'homepage.explore.spec.title',
        message: 'Specification only',
      }),
      description: translate({
        id: 'homepage.explore.spec.desc',
        message:
          'Core Case 02 requirements: 60Ah battery, 3 tablets, 10-inch mounts, detachable 220V cable, and Type-C ports.',
      }),
      to: '/docs/charging-station/specification-only',
      icon: 'sliders',
    },
    {
      title: translate({
        id: 'homepage.explore.cases.title',
        message: 'Completed cases',
      }),
      description: translate({
        id: 'homepage.explore.cases.desc',
        message:
          'Builds that already exist — Case 0, Case 01, Case 02, and Case 03 — with field and bench photos.',
      }),
      to: '/docs/charging-station/Y-completed-cases',
      icon: 'box',
    },
    {
      title: translate({
        id: 'homepage.explore.wbVsEcoflow.title',
        message: 'White box vs EcoFlow',
      }),
      description: translate({
        id: 'homepage.explore.wbVsEcoflow.desc',
        message:
          'Field comparisons between a rugged DIY charging case and commercial EcoFlow stations.',
      }),
      to: '/docs/charging-station/wb-vs-ecoflow',
      icon: 'scale',
    },
    {
      title: translate({
        id: 'homepage.explore.team.title',
        message: 'Team & lab',
      }),
      description: translate({
        id: 'homepage.explore.team.desc',
        message:
          'The people, partner organizations, and distributed lab spaces behind the project.',
      }),
      to: '/docs/team',
      icon: 'users',
    },
    {
      title: translate({
        id: 'homepage.explore.inspiration.title',
        message: 'Inspiration & side projects',
      }),
      description: translate({
        id: 'homepage.explore.inspiration.desc',
        message:
          'Antey Energy teardowns, small simple field projects, and outside reference designs.',
      }),
      to: '/docs/charging-station/inspiration',
      icon: 'sparkles',
    },
    {
      title: translate({
        id: 'homepage.explore.allPages.title',
        message: 'All pages',
      }),
      description: translate({
        id: 'homepage.explore.allPages.desc',
        message:
          'Complete index of every documentation page across English, Ukrainian and French.',
      }),
      to: '/docs/pages-index',
      icon: 'list',
    },
  ];

  const principles = [
    {
      title: translate({
        id: 'homepage.principle.openWork.title',
        message: 'Open and work',
      }),
      text: translate({
        id: 'homepage.principle.openWork.text',
        message:
          'Tablets, batteries, and cables live together in one case — open the lid and start working.',
      }),
    },
    {
      title: translate({
        id: 'homepage.principle.evacuate.title',
        message: 'Faster to evacuate',
      }),
      text: translate({
        id: 'homepage.principle.evacuate.text',
        message:
          'Easier to carry into position by hand and quicker to pull out when a point comes under fire.',
      }),
    },
    {
      title: translate({
        id: 'homepage.principle.repair.title',
        message: 'Field-serviceable',
      }),
      text: translate({
        id: 'homepage.principle.repair.text',
        message:
          'Standard parts, a detachable 220V cable, and protected ports that teams can repair themselves.',
      }),
    },
    {
      title: translate({
        id: 'homepage.principle.openDocs.title',
        message: 'Documented in the open',
      }),
      text: translate({
        id: 'homepage.principle.openDocs.text',
        message:
          'Working notes, specs, completed cases, and lessons learned shared in English, Ukrainian and French.',
      }),
    },
  ];

  const platformItems = [
    {
      title: translate({
        id: 'homepage.platform.cases.title',
        message: 'Field charging cases',
      }),
      text: translate({
        id: 'homepage.platform.cases.text',
        message:
          'From the Case 0 prototype to completed Case 01–03 builds powering laptops, controllers, and three tablets at once.',
      }),
    },
    {
      title: translate({
        id: 'homepage.platform.modular.title',
        message: 'White-box modularity',
      }),
      text: translate({
        id: 'homepage.platform.modular.text',
        message:
          'Separate battery packs, converters, and distribution modules so a damaged part can be swapped instead of replacing a sealed station.',
      }),
    },
    {
      title: translate({
        id: 'homepage.platform.companion.title',
        message: 'Other projects & 3D parts',
      }),
      text: translate({
        id: 'homepage.platform.companion.text',
        message:
          'Companion work in outsourcing engineering, 3D-printed mounts, and small field tools tracked alongside the main station.',
      }),
    },
  ];

  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: 'Field charging cases',
      })}
      description={translate({
        id: 'homepage.description',
        message:
          'Documentation for rugged field charging cases, built so drone and reconnaissance positions do not have to depend on EcoFlow.',
      })}
    >
      <main className={styles.page}>
        <section
          className={styles.hero}
          aria-label={translate({
            id: 'homepage.hero.aria',
            message: 'Fuck Ecoflow introduction',
          })}
        >
          <div
            className={styles.heroMedia}
            style={{ backgroundImage: `url(${heroImage})` }}
            role="img"
            aria-label={translate({
              id: 'homepage.hero.imageAlt',
              message:
                'Open field charging case outdoors next to a laptop and drone controller',
            })}
          />
          <div className={styles.heroVeil} />
          <div className={styles.heroInner}>
            <h1 className={styles.brand}>Fuck Ecoflow</h1>
            <p className={styles.headline}>
              <Translate id="homepage.hero.headline">
                Open the case lid — and you are ready to work.
              </Translate>
            </p>
            <p className={styles.lede}>
              <Translate id="homepage.intro">
                Documentation for a rugged charging case — a box you can open
                and start working from — so field positions can charge tablets
                and batteries without depending on expensive EcoFlow stations
                that are hard to carry in and harder to evacuate.
              </Translate>
            </p>

            <HomepageSearch />

            <div className={styles.ctaRow}>
              <Link className={styles.ctaPrimary} to="/docs/intro">
                <Translate id="homepage.button.startHere">Start here</Translate>
              </Link>
              <Link
                className={styles.ctaSecondary}
                to="/docs/charging-station/specification-only"
              >
                <Translate id="homepage.button.specification">
                  Specification only
                </Translate>
              </Link>
              <Link
                className={styles.ctaSecondary}
                to="/docs/00-problem/problem-statement"
              >
                <Translate id="homepage.button.whyThisExists">
                  Why this exists
                </Translate>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.mission}>
          <div className={styles.missionCopy}>
            <p className={styles.sectionEyebrow}>
              <Translate id="homepage.mission.eyebrow">
                Why this exists
              </Translate>
            </p>
            <h2 className={styles.sectionTitle}>
              <Translate id="homepage.mission.title">
                Built for field positions, not living rooms.
              </Translate>
            </h2>
            <p className={styles.sectionBody}>
              <Translate id="homepage.mission.body">
                Volunteer-bought commercial power stations are expensive, heavy
                to carry across a 17 km kill zone, and hard to evacuate when a
                position is discovered. Packing batteries, chargers, tablets,
                and cables into one rugged case makes deployment and teardown
                faster.
              </Translate>
            </p>
            <Link
              className={styles.textLink}
              to="/docs/00-problem/problem-statement"
            >
              <Translate id="homepage.mission.cta">
                Read the problem statement
              </Translate>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <div className={styles.missionVisual}>
            <img
              src={missionImage}
              alt={translate({
                id: 'homepage.mission.imageAlt',
                message:
                  'Charging case enclosure and internal metal tray on an engineering workbench',
              })}
              loading="lazy"
            />
          </div>
        </section>

        <section className={styles.explore}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionEyebrow}>
              <Translate id="homepage.explore.eyebrow">
                Start exploring
              </Translate>
            </p>
            <h2 className={styles.sectionTitle}>
              <Translate id="homepage.explore.title">
                Documentation built for builders
              </Translate>
            </h2>
            <p className={styles.sectionBody}>
              <Translate id="homepage.explore.body">
                Jump straight into the problem context, core specification,
                completed builds, or field comparisons.
              </Translate>
            </p>
          </div>
          <div className={styles.exploreGrid}>
            {exploreLinks.map((item) => (
              <Link key={item.to} className={styles.exploreCard} to={item.to}>
                <span className={styles.exploreIcon} aria-hidden="true">
                  <Icon name={item.icon} />
                </span>
                <span className={styles.exploreTitle}>{item.title}</span>
                <span className={styles.exploreDesc}>{item.description}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.principles}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionEyebrow}>
              <Translate id="homepage.principles.eyebrow">Principles</Translate>
            </p>
            <h2 className={styles.sectionTitle}>
              <Translate id="homepage.principles.title">
                What every field case aims for
              </Translate>
            </h2>
          </div>
          <ul className={styles.principleList}>
            {principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.platform}>
          <div className={styles.platformIntro}>
            <p className={styles.sectionEyebrow}>
              <Translate id="homepage.platform.eyebrow">Architecture</Translate>
            </p>
            <h2 className={styles.sectionTitle}>
              <Translate id="homepage.platform.title">
                Built as a working kit, not a sealed consumer box
              </Translate>
            </h2>
            <p className={styles.sectionBody}>
              <Translate id="homepage.platform.body">
                From the first Case 0 prototype to completed field builds, every
                part of the setup is documented so units and volunteer labs can
                adapt it.
              </Translate>
            </p>
          </div>
          <div className={styles.platformGrid}>
            {platformItems.map((item) => (
              <article key={item.title} className={styles.platformItem}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.closing}>
          <h2 className={styles.closingTitle}>
            <Translate id="homepage.closing.title">Ready to dig in?</Translate>
          </h2>
          <p className={styles.closingBody}>
            <Translate id="homepage.closing.body">
              Start with the main guide, browse every page on the site, or
              switch between English, Ukrainian and French in the navbar.
            </Translate>
          </p>
          <div className={styles.ctaRow}>
            <Link className={styles.ctaPrimary} to="/docs/intro">
              <Translate id="homepage.closing.cta.start">Start here</Translate>
            </Link>
            <Link className={styles.ctaSecondary} to="/docs/pages-index">
              <Translate id="homepage.closing.cta.allPages">
                All pages
              </Translate>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
