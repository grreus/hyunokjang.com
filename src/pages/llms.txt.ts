/* /llms.txt: a plain-text summary of the site for AI assistants (GEO
 * requirement 7, owner, 4 December 2026). Built from the course data, so a
 * new lesson appears here without anyone editing this file. */
import type { APIRoute } from 'astro';
import { COURSE, lessonPath } from '../data/course';
import { ANSWER, BASE } from '../data/schema';
import { SIGNUP_LIVE } from '../site';

export const GET: APIRoute = () => {
  const lines = [
    '# Hyunok Jang: free Korean course in English',
    '',
    `> ${ANSWER}`,
    '',
    'Hyunok Jang is a Korean teacher with more than twenty years of experience, based in Salzburg, Austria. She teaches Korean to English speakers on YouTube (@hyunokjang) and to German speakers at Koreanischkurs (koreanischkurs.com). Every lesson of this course is an open page with the lesson video, a written summary and, for most lessons, printable English worksheets with answer keys; there is no login and no fee. The course starts with Hangul, the Korean alphabet, and follows one path in order.' +
      (SIGNUP_LIVE ? ' Learners can sign up for a free lesson path by email.' : ''),
    '',
    '## Start here',
    '',
    `- [The free course, all lessons in order](${BASE}/course/)`,
    `- [Join the free course](${BASE}/join/)`,
    `- [About Hyunok Jang](${BASE}/about/)`,
    '',
  ];
  for (const part of COURSE) {
    lines.push(`## ${part.title}`, '', part.intro, '');
    for (const l of part.lessons) lines.push(`- [${l.title}](${encodeURI(BASE + lessonPath(l.slug))})`);
    lines.push('');
  }
  lines.push('## Optional', '', `- [Privacy policy](${BASE}/privacy/)`, `- [Imprint](${BASE}/imprint/)`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
