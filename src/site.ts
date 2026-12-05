/* Site constants: every outbound target and identity string in one place. */

export const SITE_NAME = 'Hyunok Jang';
export const TAGLINE = 'Learn Korean in English, step by step';

/* Contact goes to koreanischkurs.com (owner ruling of 18 November 2026):
 * this site has no contact page and no form of its own. */
export const CONTACT_URL = 'https://koreanischkurs.com/en/contact/';
export const EMAIL = 'janghyunok@koreanischkurs.com';

export const YOUTUBE = 'https://www.youtube.com/@hyunokjang';
/* The Hangul writing sheets: boxes for the letters of each alphabet lesson,
 * made for koreanischkurs.com. Their one instruction line is German; there
 * are no English worksheets yet (checked 5 December 2026), so only these
 * eight are offered, labelled as such (owner ruling of that day). */
export const hangulSheet = (lesson: number) =>
  `https://arbeitsblaetter.koreanischkurs.com/hangeul-${String(lesson).padStart(3, '0')}-schreibuebung.pdf`;
export const KOREANISCHKURS = 'https://koreanischkurs.com/en/';


/* The lesson path signup (owner plan of 4 December 2026, worksheets
 * narrowed to the Hangul sheets on 5 December): a Brevo form on the
 * Koreanischkurs English list, posted the way koreanischkurs.com posts its
 * Lernpfad form (src/components/CourseSignup.astro). Both values come from
 * the form the owner creates in Brevo (docs/brevo-signup.md): the action is
 * the form's "serve" address, the site key is the Turnstile key in Brevo's
 * own embed code. While the action is empty the site shows no form at all,
 * because a form that cannot deliver would drop signups silently. */
export const BREVO_FORM_ACTION = '';
export const TURNSTILE_SITEKEY = '';
export const SIGNUP_LIVE = BREVO_FORM_ACTION !== '' && TURNSTILE_SITEKEY !== '';
