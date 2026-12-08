import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          SSC CGL Preparation
        </Heading>
        <p className={styles.heroSubtitle}>Complete guide to master the Staff Selection Commission Combined Graduate Level exam</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Learning 🚀
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/docs/tutorial-basics/maths"
            style={{marginLeft: '1rem'}}>
            Maths Guide 📐
          </Link>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNumber}>100+</div>
            <div className={styles.statLabel}>Topics Covered</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>500+</div>
            <div className={styles.statLabel}>Practice Questions</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>20+</div>
            <div className={styles.statLabel}>Mock Tests</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`SSC CGL Prep - Complete Preparation Guide`}
      description="Comprehensive guide for Staff Selection Commission Combined Graduate Level exam preparation. Learn maths, english, reasoning, and general awareness.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
