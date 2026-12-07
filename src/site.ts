/* Site constants: every outbound target and identity string in one place. */

export const SITE_NAME = 'Hyunok Jang';
export const TAGLINE = 'Learn Korean in English, step by step';

/* Contact goes to koreanischkurs.com (owner ruling of 18 November 2026):
 * this site has no contact page and no form of its own. */
export const CONTACT_URL = 'https://koreanischkurs.com/en/contact/';
export const EMAIL = 'janghyunok@koreanischkurs.com';

export const YOUTUBE = 'https://www.youtube.com/@hyunokjang';
/* The English worksheets: PDFs in the k-jang `arbeitsblaetter` bucket, one
 * flat pool next to the German ones (uploaded 5 December 2026). Answer keys
 * are one PDF per exercise type, covering all lessons. */
export const WORKSHEET_URL = (file: string) => `https://arbeitsblaetter.koreanischkurs.com/${file}`;

const KINDS: [string, string][] = [
  ['writing-practice', 'Writing practice'],
  ['fill-in-the-blank-dialogue', 'Fill-in-the-blank dialogue'],
  ['fill-in-the-blank', 'Fill in the blanks'],
  ['conjugation-table', 'Conjugation table'],
  ['answering-questions', 'Answering questions'],
  ['sentence-practice', 'Sentence practice'],
];

/** Label of a worksheet file, from its exercise type. */
export const worksheetKind = (file: string) => KINDS.find(([k]) => file.replace(/\.pdf$/, '').endsWith(k))!;

/** The answer key for a worksheet, or null (the Hangul writing sheets have none).
 * Two keys keep the names they were uploaded with (the bucket is append-only). */
export const answerKey = (file: string): string | null => {
  if (file.startsWith('hangeul-')) return null;
  const [kind] = worksheetKind(file);
  const series = file.startsWith('irregular-') ? 'irregular' : 'beginner';
  if (series === 'beginner' && kind === 'fill-in-the-blank') return 'Beginner-Fill-in-the-Blank-answer-key.pdf';
  return `${series}-${kind}-answer-key.pdf`;
};
export const KOREANISCHKURS = 'https://koreanischkurs.com/en/';


/* The lesson path signup (owner plan of 4 December 2026; the English
 * worksheets are open on the lesson pages, not behind it): the Brevo form
 * "Lernpfad EN", which adds to the lists Lernpfad EN and Koreanischkurs EN,
 * posted the way koreanischkurs.com posts its Lernpfad form
 * (src/components/CourseSignup.astro). Both values are copied from that
 * form's embed code (7 December 2026, docs/brevo-signup.md): the action is
 * the form's "serve" address, the site key is the Turnstile key in Brevo's
 * embed, the same key koreanischkurs.com uses. Emptying the action hides the
 * form everywhere, because a form that cannot deliver would drop signups
 * silently. */
export const BREVO_FORM_ACTION =
  'https://f0de5c41.sibforms.com/serve/MUIFAAgsoh_hTetlRrk3QCOJvEQex_aoXqGTQp2kdQDZSOratzOLEbh1JBDp2dFHrWu5OS-m26OSm44L-7PVXHuOm0WbLpI9ENYsE-9nYvHV-6U0HRjtSMlgYHxv3wW6jkwFwWeukRzZY1_oNtXkxOGqP3lj1pn4Z_h07ElXAlBngCUSS1jHdusFKLUI6AWkeU8mJAomNvuTPNXa';
export const TURNSTILE_SITEKEY = '0x4AAAAAADvAd3pNTcgJKI1A';
export const SIGNUP_LIVE = BREVO_FORM_ACTION !== '' && TURNSTILE_SITEKEY !== '';
