import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type CourseCard = {
  title: string;
  icon: string;
  description: ReactNode;
  color: string;
  link: string;
};

const CourseList: CourseCard[] = [
  {
    title: 'Maths',
    icon: '📐',
    description: (
      <>
        Master Quantitative Aptitude with comprehensive coverage of all SSC CGL topics. Learn calculation speed, number systems, algebra, geometry, and more.
      </>
    ),
    color: '#FF6B6B',
    link: '/docs/tutorial-basics/maths',
  },
  {
    title: 'Learning Roadmaps',
    icon: '🗺️',
    description: (
      <>
        Step-by-step topic-wise guides with bilingual content, practice quizzes, and progressive difficulty. Track your learning journey!
      </>
    ),
    color: '#A78BFA',
    link: '/docs/roadmaps',
  },
  {
    title: 'English',
    icon: '📚',
    description: (
      <>
        Perfect your English language skills with focused sections on grammar, vocabulary, comprehension, and sentence correction for SSC CGL.
      </>
    ),
    color: '#4ECDC4',
    link: '/docs/tutorial-basics/english',
  },
  {
    title: 'Reasoning',
    icon: '🧩',
    description: (
      <>
        Develop logical reasoning abilities with sections on verbal and non-verbal reasoning. Includes patterns, analogies, and analytical problems.
      </>
    ),
    color: '#FFE66D',
    link: '/docs/tutorial-basics/reasoning',
  },
  {
    title: 'General Awareness',
    icon: '🌍',
    description: (
      <>
        Stay updated with current affairs, history, geography, economics, and science. Everything you need for the GK section of SSC CGL.
      </>
    ),
    color: '#95E1D3',
    link: '#',
  },
  {
    title: 'Mock Tests',
    icon: '✏️',
    description: (
      <>
        Test your knowledge with full-length mock tests designed to match the actual SSC CGL exam pattern and difficulty level.
      </>
    ),
    color: '#A8E6CF',
    link: '#',
  },
  {
    title: 'Study Resources',
    icon: '📖',
    description: (
      <>
        Access curated study materials, YouTube playlists, formulas, shortcuts, and tips from experts. Free learning resources.
      </>
    ),
    color: '#FFD3B6',
    link: '/docs/study-resources',
  },
];

function CourseCard({title, icon, description, color, link}: CourseCard) {
  return (
    <div className={clsx('col col--4', styles.cardWrapper)}>
      <Link to={link} className={styles.cardLink}>
        <div className={styles.card} style={{borderTopColor: color}}>
          <div className={styles.cardIcon}>{icon}</div>
          <Heading as="h3" className={styles.cardTitle}>{title}</Heading>
          <p className={styles.cardDescription}>{description}</p>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2">Comprehensive SSC CGL Preparation</Heading>
          <p>Everything you need to ace the Staff Selection Commission Combined Graduate Level exam</p>
        </div>
        <div className="row">
          {CourseList.map((props, idx) => (
            <CourseCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
