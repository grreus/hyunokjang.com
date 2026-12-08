/* The free course: every lesson of the former Classroom, in its order, on
 * the address it had there (/lesson/{slug}/), so links from ChatGPT,
 * YouTube descriptions and old emails keep answering without a redirect.
 *
 * Sources, read on 4 December 2026:
 * - slugs: the old site's sitemap (post-type community-content);
 * - order, titles and video ids: Hyunok's five public playlists;
 * - the Hangul introduction: its WordPress post (text only, no video);
 * - summaries (src/data/summaries.json): written for these pages from each
 *   video's own YouTube description, in Hyunok's voice, because the Classroom
 *   lesson posts held only the video. Facts come only from those
 *   descriptions. scripts/check-site.mjs fails a lesson page without one.
 * Worksheets (`sheets`): the English PDFs in the arbeitsblaetter bucket,
 * mapped to lessons by each sheet's own heading on 5 December 2026. Their
 * numbers follow the German course: beginner 001 to 030 match these 30
 * lessons (except the Yes and No sheet, numbered 021, which is lesson 22);
 * the irregular sheets run in the German order, not the playlist order.
 *
 * Slugs are Latin letters only (owner, 8 December 2026: no Korean in
 * addresses). The 27 lessons whose old slug had Hangul were renamed; their
 * old addresses redirect (src/data/renamed-lessons.json). */

import SUMMARIES from './summaries.json';

export interface Lesson {
  slug: string;
  /** Short title for lists and the page heading. */
  title: string;
  /** YouTube id of the lesson video. The introduction has none. */
  video?: string;
  /** An unnumbered introduction before the numbered lessons of a part. */
  intro?: boolean;
  /** YouTube id of the pronunciation drill that goes with it, if any. */
  drill?: string;
  /** A few sentences in Hyunok's voice: what the lesson covers. */
  summary?: string;
  /** English worksheet files on the arbeitsblaetter bucket (see WORKSHEET_URL). */
  sheets?: string[];
}

export interface Part {
  id: string;
  title: string;
  intro: string;
  lessons: Lesson[];
}

export const COURSE: Part[] = [
  {
    id: 'hangul',
    title: 'The Korean alphabet',
    intro:
      'Start here. In eight steps you learn every letter of Hangul and how they join into syllables. After them you can read Korean.',
    lessons: [
      {
        slug: 'hangul-how-the-korean-alphabet-works-and-why-it-is-the-easiest-in-the-world',
        title: 'How Hangul works, and why it is the easiest alphabet in the world',
        intro: true,
        summary:
          'Before we learn a single word, we start where every Korean learner should: the alphabet. Hangul was designed to be learned quickly, and once you can read it, everything else gets easier.\n\nIn the next eight lessons I walk you through it step by step. Take your time, and read along out loud.',
      },
      { slug: 'hangul-1-10-basic-vowels', sheets: ['hangeul-001-writing-practice.pdf'], title: 'The 10 basic vowels', video: 'iYE3dXlmI4I' },
      { slug: 'hangul-2-14-basic-consonants', sheets: ['hangeul-002-writing-practice.pdf'], title: 'The 14 basic consonants', video: 'eiMkVojgJV0' },
      { slug: 'hangul-3-combining-letters', sheets: ['hangeul-003-writing-practice.pdf'], title: 'Combining consonants and vowels', video: '_0caBIQ81ns', drill: 'COqtN6WfYTM' },
      { slug: 'hangul-4-the-placeholder-consonant', sheets: ['hangeul-004-writing-practice.pdf'], title: 'The silent placeholder ㅇ', video: 'iDA5kcM-fBg' },
      { slug: 'hangul-5-5-double-consonants', sheets: ['hangeul-005-writing-practice.pdf'], title: 'The 5 double consonants', video: '1fIE_LmEwW0', drill: 'pbpc76ymAOk' },
      { slug: 'hangul-6-11-compound-vowels', sheets: ['hangeul-006-writing-practice.pdf'], title: 'The 11 compound vowels', video: 'U4gwIGEpLag', drill: '5Tno7i8zB7o' },
      { slug: 'hangul-7-final-consonant-batchim', sheets: ['hangeul-007-writing-practice.pdf'], title: 'The final consonant: 받침', video: 'QH0f76p6ySg', drill: 'H_G6jdQqZ78' },
      { slug: 'hangul-8-pronunciation-rule-liaison', sheets: ['hangeul-008-writing-practice.pdf'], title: 'Linking syllables: the liaison rule', video: 'BsSn0QPOhPw', drill: 'jDDFrmhKZU4' },
    ],
  },
  {
    id: 'beginners',
    title: 'Korean for beginners',
    intro:
      'Thirty lessons in order: greetings, introducing yourself, particles, verbs, numbers and your first real sentences. Each one builds on the one before.',
    lessons: [
      { slug: 'greetings-and-goodbyes', sheets: ['beginner-001-writing-practice.pdf'], title: 'Hello and goodbye', video: '39vd92y07uE' },
      { slug: 'politeness-levels', title: 'Politeness levels: 존댓말 and 반말', video: 'ONmZ3mGtzTE' },
      { slug: 'introducing-yourself-i', sheets: ['beginner-003-fill-in-the-blank-dialogue.pdf', 'beginner-003-writing-practice.pdf'], title: 'Introducing yourself I', video: 'Qvf1_d3zUs0' },
      { slug: 'sorry-excuse-me-and-thank-you', sheets: ['beginner-004-writing-practice.pdf'], title: 'Thank you, sorry and excuse me', video: '1-lidlXMHpQ' },
      { slug: 'the-address-terms-ssi-and-nim', title: 'Addressing people: 씨 and 님', video: '6DsnYEi6xks' },
      { slug: 'introducing-yourself-ii', sheets: ['beginner-006-fill-in-the-blank-dialogue.pdf'], title: 'Introducing yourself II: 이에요 and 예요', video: 'gqOx_graH6I' },
      { slug: 'the-topic-particle-eun-neun', sheets: ['beginner-007-fill-in-the-blank.pdf'], title: 'The topic particle 은/는', video: 'S4PGywMb8uY' },
      { slug: 'negating-to-be', sheets: ['beginner-008-fill-in-the-blank-dialogue.pdf'], title: 'Not to be: 아니에요', video: '4f9gvNmfOCE' },
      { slug: 'replying-to-thanks-and-apologies', sheets: ['beginner-009-fill-in-the-blank-dialogue.pdf'], title: "You're welcome and it's okay", video: 'jbKmMhCTD_8' },
      { slug: 'introducing-someone-else', sheets: ['beginner-010-fill-in-the-blank.pdf'], title: 'Introducing someone else', video: 'S8vBHBSlG8M' },
      { slug: 'question-words-for-introductions', sheets: ['beginner-011-fill-in-the-blank-dialogue.pdf'], title: 'Question words: name, country, job', video: 'C844HhrZX5w' },
      { slug: 'korean-verbs', sheets: ['beginner-012-conjugation-table.pdf'], title: 'Korean verbs in the present tense', video: 'NIDBruD47sQ' },
      { slug: 'the-object-particle-eul-reul', sheets: ['beginner-013-fill-in-the-blank.pdf'], title: 'The object particle 을/를', video: '0lQXVm8PZmc' },
      { slug: 'negating-sentences', sheets: ['beginner-014-fill-in-the-blank-dialogue.pdf'], title: 'Saying no with 안', video: '1WyYbX-lEzM' },
      { slug: 'the-location-particle-eseo', sheets: ['beginner-015-fill-in-the-blank.pdf'], title: 'The location particle 에서', video: 'I6XEn2JUhV0' },
      { slug: 'to-have-and-there-is', sheets: ['beginner-016-fill-in-the-blank.pdf'], title: 'To have and there is: 있다 and 없다', video: '7x8lGJT82-Y' },
      { slug: 'where-something-or-someone-is-located', sheets: ['beginner-017-fill-in-the-blank.pdf'], title: 'Where something is: 에 with 있다', video: 'PNgg33qavkY' },
      { slug: 'locations-with-prepositions', sheets: ['beginner-018-fill-in-the-blank.pdf'], title: 'Describing positions', video: '1I8dQJdQq34' },
      { slug: 'korean-adjectives', sheets: ['beginner-019-answering-questions.pdf', 'beginner-019-conjugation-table.pdf'], title: 'Korean adjectives', video: 'c_WXuAGRPqk' },
      { slug: 'expressing-wishes', sheets: ['beginner-020-answering-questions.pdf', 'beginner-020-fill-in-the-blank.pdf'], title: 'Saying what you want: -고 싶다', video: '4Gjn9XIHAMc' },
      { slug: 'negating-verbs-and-adjectives-with-ji-anta', sheets: ['beginner-021-fill-in-the-blank-dialogue.pdf'], title: 'The second way to say no: 지 않다', video: 'pKbUhWvopgE' },
      { slug: 'yes-and-no-in-korean', sheets: ['beginner-021-answering-questions.pdf'], title: 'Yes and no in Korean', video: '-YIGAADyVLU' },
      { slug: 'also-and-too-in-korean', sheets: ['beginner-023-fill-in-the-blank.pdf'], title: 'Also and too: 도', video: 'RuDy6YPqSOU' },
      { slug: 'comparing-with-the-topic-particle-eun-neun', sheets: ['beginner-024-fill-in-the-blank-dialogue.pdf', 'beginner-024-fill-in-the-blank.pdf'], title: 'Contrast with 은/는', video: 'ffd1NdhTL8k' },
      { slug: 'linking-sentences-with-and', sheets: ['beginner-025-sentence-practice.pdf'], title: 'Linking sentences with and', video: 'qG39_tClV34' },
      { slug: 'linking-sentences-with-but', sheets: ['beginner-026-sentence-practice.pdf'], title: 'Linking sentences with but', video: 'Aait4v0aL_M' },
      { slug: 'joining-ieyo-yeyo-sentences-with-and-or-but', title: 'And and but with 이다 sentences', video: 'xgoUxycZ5fE' },
      { slug: 'native-korean-numbers-1-to-99', sheets: ['beginner-028-writing-practice.pdf'], title: 'Native Korean numbers from 1 to 99', video: '2TVnuSoIFpc' },
      { slug: 'korean-counters', sheets: ['beginner-029-answering-questions.pdf'], title: 'Korean counters', video: 'MN7pffuut1k' },
      { slug: 'counting-people-animals-and-age', sheets: ['beginner-030-answering-questions.pdf'], title: 'Counting people, animals and age', video: 'vcCgBB2Llp4' },
    ],
  },
  {
    id: 'pronunciation',
    title: 'Pronunciation rules',
    intro:
      'Korean is not always read the way it is written. These lessons take the rules one at a time, so you know why a word sounds the way it does.',
    lessons: [
      { slug: 'when-batchim-ieung-mieum-bieup-giyeok-meet-consonant-rieul', title: 'When 받침 ㅇ, ㅁ, ㅂ, ㄱ meet ㄹ', video: 'gmch846ggGA' },
      { slug: 'when-the-consonants-giyeok-and-rieul-are-together-as-batchim-rieul-giyeok', title: 'ㄱ and ㄹ together as 받침 ㄺ', video: 'qObWPorDAww' },
      { slug: 'compound-words-with-batchim-meeting-i-ya-yeo-yo-yu', title: 'Compound words: 받침 before ㅣ, ㅑ, ㅕ, ㅛ, ㅠ', video: 'N22_0tE9eIY' },
      { slug: 'when-nieun-comes-before-or-after-rieul', title: 'When ㄴ comes before or after ㄹ', video: '4fBDlM7oMT0' },
      { slug: 'understanding-the-double-vowel-ui', title: 'The double vowel 의', video: 'Sa3kCSqYW7s' },
      { slug: 'pronouncing-f-and-v-sounds-in-korean', title: 'F and V sounds in Korean', video: 'vrU86SJsdsQ' },
      { slug: 'when-digeut-or-tieut-meet-i-and-become-jieut-or-chieut', title: 'When ㄷ or ㅌ meet ㅣ', video: 'wDzxHfLff7o' },
      { slug: 'when-batchim-giyeok-digeut-bieup-meet-consonants-nieun-mieum', title: 'When 받침 ㄱ, ㄷ, ㅂ meet ㄴ, ㅁ', video: 'mls8dMVZDNQ' },
      { slug: 'when-batchim-giyeok-digeut-bieup-meet-consonants-giyeok-digeut-bieup-siot-jieut', title: 'When 받침 ㄱ, ㄷ, ㅂ meet ㄱ, ㄷ, ㅂ, ㅅ, ㅈ', video: 'C1qXXCexNpM' },
      { slug: 'how-to-pronounce-the-korean-consonant-hieut', title: 'The consonant ㅎ', video: 'AItj-GCax10' },
      { slug: 'pronouncing-the-korean-consonant-siot', title: 'The consonant ㅅ', video: 'EBTcggKtrW8' },
      { slug: 'understanding-the-korean-consonant-rieul', title: 'The consonant ㄹ', video: 'XqSgkwXUv-4' },
      { slug: 'master-the-korean-consonants-giyeok-digeut-bieup-jieut', title: 'The consonants ㄱ, ㄷ, ㅂ, ㅈ', video: 'JRTTUySJ4Vg' },
    ],
  },
  {
    id: 'irregular',
    title: 'Irregular verbs and adjectives',
    intro:
      'Some verbs change shape when you conjugate them. Each lesson takes one group and shows the pattern behind it.',
    lessons: [
      { slug: 'irregular-verbs-and-adjectives-where-the-reo-rule-applies', sheets: ['irregular-009-conjugation-table.pdf'], title: 'The 러 rule', video: 'LYI6eY12moE' },
      { slug: 'korean-irregular-adjectives-with-batchim-hieut', sheets: ['irregular-008-conjugation-table.pdf', 'irregular-008-fill-in-the-blank-dialogue.pdf'], title: 'Adjectives with 받침 ㅎ', video: 'CxzEzsZHwbQ' },
      { slug: 'irregular-korean-verbs-and-adjectives-with-batchim-siot', sheets: ['irregular-007-conjugation-table.pdf', 'irregular-007-fill-in-the-blank-dialogue.pdf'], title: 'Verbs and adjectives with 받침 ㅅ', video: 'u0IbI8leywQ' },
      { slug: 'conjugating-verbs-and-adjectives-ending-in-hada', sheets: ['irregular-006-conjugation-table.pdf'], title: 'Verbs and adjectives ending in 하다', video: 'AxBPv14ogB0' },
      { slug: 'irregular-korean-verbs-and-adjectives-with-batchim-rieul', sheets: ['irregular-005-conjugation-table.pdf', 'irregular-005-fill-in-the-blank-dialogue.pdf'], title: 'Verbs and adjectives with 받침 ㄹ', video: '65Vx-4RjpDM' },
      { slug: 'irregular-korean-verbs-and-adjectives-ending-in-reu', sheets: ['irregular-004-conjugation-table.pdf', 'irregular-004-fill-in-the-blank-dialogue.pdf'], title: 'Verbs and adjectives ending in 르', video: 'XFacr8taSMc' },
      { slug: 'understanding-irregular-verbs-and-adjectives-with-batchim-digeut', sheets: ['irregular-003-conjugation-table.pdf', 'irregular-003-fill-in-the-blank-dialogue.pdf'], title: 'Verbs and adjectives with 받침 ㄷ', video: 'Dn9GeTrYh9Y' },
      { slug: 'learn-korean-irregular-verbs-and-adjectives-with-batchim-bieup', sheets: ['irregular-002-conjugation-table.pdf', 'irregular-002-fill-in-the-blank-dialogue.pdf'], title: 'Verbs and adjectives with 받침 ㅂ', video: 'FPDAf1hremk' },
      { slug: 'irregular-korean-verbs-and-adjectives-with-eu', sheets: ['irregular-001-conjugation-table.pdf', 'irregular-001-fill-in-the-blank-dialogue.pdf'], title: 'Verbs and adjectives with ㅡ', video: 'rDBvqlPPpJE' },
    ],
  },
];

const summaries = SUMMARIES as Record<string, string>;

/** Every lesson in course order, each with its part and its summary. */
export const LESSONS = COURSE.flatMap((part) =>
  part.lessons.map((lesson) => ({ ...lesson, summary: lesson.summary ?? summaries[lesson.slug], part })),
);

/** Step 1 of the alphabet: where every "Start" button lands, as on the old site. */
export const FIRST_LESSON = LESSONS.find((l) => l.slug === 'hangul-1-10-basic-vowels')!;

/** Lessons with a video, the numbered ones. */
export const VIDEO_LESSONS = LESSONS.filter((l) => !l.intro);

export const lessonPath = (slug: string) => `/lesson/${slug}/`;
