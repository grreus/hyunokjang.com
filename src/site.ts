/* Site constants: every outbound target and identity string in one place. */

export const SITE_NAME = 'Hyunok Jang';
export const TAGLINE = 'Learn Korean in English, step by step';

/* Contact goes to koreanischkurs.com (owner ruling of 18 November 2026):
 * this site has no contact page and no form of its own. */
export const CONTACT_URL = 'https://koreanischkurs.com/en/contact/';
export const EMAIL = 'janghyunok@koreanischkurs.com';

export const YOUTUBE = 'https://www.youtube.com/@hyunokjang';
export const WORKSHEETS = 'https://koreanischkurs.com/en/downloads/';
export const KOREANISCHKURS = 'https://koreanischkurs.com/en/';

/* Her English playlists in the order a beginner takes them (read from the
 * channel on 4 December 2026; counts are the playlist sizes that day and are
 * not shown on the page, so they cannot go stale there). */
const PL = (id: string) => `https://www.youtube.com/playlist?list=${id}`;
export const PLAYLISTS = [
  {
    title: 'The Korean alphabet in 8 steps',
    text: 'Start here. Eight short lessons take you through every letter of Hangeul, and after them you can read Korean.',
    href: PL('PLN9K6U8skCgsYM6RpYdhoQKhYzMcROhAY'),
  },
  {
    title: 'Hangeul pronunciation drills',
    text: 'Repeat after me. Extra practice for the alphabet, so the sounds sit right from the first day.',
    href: PL('PLN9K6U8skCguldJJrYWdDFnfP2jkTa0ys'),
  },
  {
    title: 'Korean for beginners',
    text: 'Thirty lessons in order: greetings, introducing yourself, particles, verbs, numbers and your first real sentences.',
    href: PL('PLN9K6U8skCgskauMocQyr1FlwnCVi7imK'),
  },
  {
    title: 'Pronunciation rules',
    text: 'Why Korean is not always read the way it is written, one rule at a time.',
    href: PL('PLN9K6U8skCgutI-bzpvN3OBt-LkiRswhI'),
  },
  {
    title: 'Irregular verbs and adjectives',
    text: 'The verbs that change shape when you conjugate them, and the pattern behind each group.',
    href: PL('PLN9K6U8skCgvJhUfKym-SSkPswgUyV0tZ'),
  },
] as const;
