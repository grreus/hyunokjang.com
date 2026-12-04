/* Structured data shared by the home page and /course/: one Course node,
 * provided by Koreanischkurs (k-jang OG) and taught by Hyunok Jang, with
 * stable @ids so every page describes the same course, person and
 * organisation (GEO requirement 5, owner, 4 December 2026). */
import { COURSE, VIDEO_LESSONS } from './course';
import { SITE_NAME, YOUTUBE, KOREANISCHKURS } from '../site';

export const BASE = 'https://hyunokjang.com';
const count = (id: string) => COURSE.find((p) => p.id === id)!.lessons.length;

/** The one sentence an assistant can quote. Numbers come from the course data. */
export const ANSWER = `A free Korean course for beginners by Korean teacher Hyunok Jang: Hangul in eight steps and ${count('beginners')} beginner lessons with videos, plus ${count('pronunciation')} lessons on pronunciation rules and ${count('irregular')} on irregular verbs. No account, no fee.`;

export const PERSON = {
  '@type': 'Person',
  '@id': `${BASE}/#hyunok`,
  name: SITE_NAME,
  url: `${BASE}/about/`,
  image: `${BASE}/images/hyunok-jang-1080.jpg`,
  jobTitle: 'Korean teacher',
  worksFor: { '@id': `${BASE}/#koreanischkurs` },
  sameAs: [YOUTUBE],
};

export const ORG = {
  '@type': 'Organization',
  '@id': `${BASE}/#koreanischkurs`,
  name: 'Koreanischkurs',
  legalName: 'k-jang OG',
  url: KOREANISCHKURS,
  address: { '@type': 'PostalAddress', addressLocality: 'Salzburg', addressCountry: 'AT' },
};

export const COURSE_NODE = {
  '@type': 'Course',
  '@id': `${BASE}/course/#course`,
  name: 'Free Korean Course in English',
  description: ANSWER,
  url: `${BASE}/course/`,
  inLanguage: 'en',
  isAccessibleForFree: true,
  educationalLevel: 'Beginner',
  teaches: 'Reading and writing Hangul, Korean pronunciation and beginner Korean grammar',
  provider: { '@id': ORG['@id'] },
  instructor: { '@id': PERSON['@id'] },
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR', category: 'Free' },
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'online',
    courseWorkload: `${VIDEO_LESSONS.length} video lessons`,
    instructor: { '@id': PERSON['@id'] },
  },
};
