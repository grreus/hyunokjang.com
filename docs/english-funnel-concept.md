# The English funnel: what is done, what is left, what to decide

Audit of 7 December 2026: hyunokjang.com live, this repo, koreanischkurs.com
(repo, read only), both YouTube channels (read signed out) and the vault plans
(eLearning platform, books, email doctrine, YouTube). Who: G = Gerhard,
H = Hyunok, A = agent.

## 1. The funnel as it stands

YouTube @hyunokjang (82 uploads, about 2,000 subscribers) → hyunokjang.com
(61 open lesson pages, 44 with English worksheets, live since 5 December) →
Brevo lesson path (live since 7 December: double opt-in, E1 to E7, then the
permanent list `Koreanischkurs EN`) → **nothing to buy in English.**

ChatGPT and Perplexity already send about 15 signups a month (the old
Classroom figure); the GEO work protects that.

The vault's own value ladder is free videos → email → book → eLearning. In
English the last two rungs do not exist yet, and the vault rules why: "no
paid English before Book 1 English sells", the English book is "planned, not
started", the English layer of the new eLearning comes after the member move
(about March to April 2027) and covers Hangul and the beginner lessons only.
So the English funnel's job until then is **to grow the English list and the
English channel**, and to keep the one public promise honest: "I am building
a course in English" (home page, signup consent). Nothing here should sell a
German product to English speakers.

## 2. Close out the Classroom (this week)

| What | Who | Time |
|---|---|---|
| H reads the notice email (`classroom-closing-email.md`) | H | 5 min |
| Brevo steps A and B: temporary list, import, campaign, test, send | G | 30 min |
| Day 14: step C, contacts only on the temporary list, the list, both CSVs, the WordPress backup copies, any xCloud backup of the site | G | 20 min |

Why not wait: the privacy page (live) now says the list and the backup are
deleted two weeks after the one email. It names no date, so a delay breaks
no promise, but every week the addresses sit on this PC without being used
is a week of keeping data with no purpose, and the backup with the old
`wp-config.php` secrets sits in Downloads. Sending now closes it in 14 days.

## 3. YouTube, the English channel (the biggest lever)

| What | Who | Time |
|---|---|---|
| Descriptions and pinned comments, `youtube-links.md`, pieces 1 to 7 (65 videos) | G | 7 × 30 min |
| Shorts (piece 8): instead of a text link, set each Short's **related video** to its full lesson video (Shorts links are not clickable; the related video is) | G | 30 min |
| **Upload defaults** (Studio → Settings → Upload defaults → Description): a first line with `https://hyunokjang.com/course/`, so every future upload carries it. 111 English Shorts are scheduled to May 2027; check whether the scheduled ones already have descriptions, because upload defaults only apply to new uploads | G | 10 min |
| Playlist descriptions (the five lesson playlists): one line each to the matching section of `/course/` | A writes, G pastes | 20 min |
| End screens on the lesson videos: next lesson + subscribe (the site already orders them) | G | later, optional |
| Channel About text: one sentence naming the free course on hyunokjang.com | A writes, G pastes | 10 min |
| The channel's Links section holds only hyunokjang.com (G: intended). 25 or so descriptions still point to instagram.com/koreanischkurs; they can stay | none | |

## 4. koreanischkurs.com /en/ sends English learners nowhere (biggest gap)

Found in the koreanischkurs.com repo:

- **No page links to hyunokjang.com.** It appears only as plain text in the
  legal pages.
- `/en/videos/` repeats the same 65 English videos as hyunokjang.com but links
  each to YouTube, not to the lesson pages with summaries and worksheets.
- The English Lernpfad card says the emails are in German, and `/en/` has no
  signup form. An English visitor on koreanischkurs.com cannot join the
  English lesson path.
- `docs/decisions.md` line 146 still says: "Do not promote the separate
  hyunokjang.com learning area as the English destination." That ruling is
  from the Classroom era (a login area with no legal pages). Since 5
  December the reason is gone.

Proposal (needs G's yes, then a session in the koreanischkurs.com repo):
revise that ruling; `/en/videos/` and the English learning cards point to
`hyunokjang.com/course/` and its lesson pages; the English Lernpfad card
points to the English lesson path on hyunokjang.com. One English course, one
English list, two doors.

## 5. German: not on hyunokjang.com, but the same pattern on koreanischkurs.com

The question was: translate hyunokjang.com to German, add all German videos,
and use it for the German Lernpfad, books and eLearning.

**Recommendation: no German on hyunokjang.com.** Build the German version of
the lesson pages on koreanischkurs.com instead. Reasons, all from the record:

- The German audience is on @koreanisch (about 24,900 subscribers, 311
  uploads) and on koreanischkurs.com, which already sells the books
  (Amazon.de) and the eLearning and runs the German Lernpfad. A German course
  on hyunokjang.com would compete with koreanischkurs.com for the same German
  searches, split the German list in two, and add a site where the owner said
  "we want less sites".
- The content rule: one master per language, never a second editable copy.
- koreanischkurs.com already has every ingredient: `/videos/` lists 157
  course videos from `src/data/curriculum.json` (Hangeul 8, Übungen 6,
  Anfänger 100, unregelmäßige Verben 9, Aussprache 13, Fortgeschrittene 21),
  mapped to Buch Teil 1 to 3, and the worksheet catalogue holds 270 PDFs keyed
  by series and lesson. What it lacks is a page per lesson: today every video
  links out to YouTube and the worksheets sit on a separate download page.

What the German lesson pages would be: `/lektion/{slug}/` (or under
`/videos/`), one per course video, with the video facade, a summary in
Hyunok's German voice, the matching worksheets and answer keys, the
Lernpfad signup, and as the next step **the book that contains this lesson**
(Teil 1, 2 or 3, by lesson number) and the eLearning. That is the ladder the
vault describes, on the site that can sell it. The English site proved the
template; on koreanischkurs.com it is a chassis component plus a data join,
not a new site.

Naming: not "Kurs". `/kurse/` on koreanischkurs.com is the paid live
courses and the eLearning is the paid online course; the free pages are
"Videolektionen" or "Der Lernweg" (the `/videos/` page is already titled
"Der Lernweg auf YouTube").

Size: about 157 summaries to write (from the YouTube descriptions, as here),
one page template, the data join to worksheets and books. A project of its
own: its own session in the koreanischkurs.com repo.

Timing against the eLearning: the WordPress eLearning offer closes on 28
December 2026 and the new platform takes members from about March to April
2027. German lesson pages that end in "eLearning" should link to
`/elearning/`, whose offer state that repo already manages.

## 6. hyunokjang.com fixes (small, A)

| What | Time |
|---|---|
| `/course/` never mentions the worksheets (44 lessons have them). One line in the intro, plus a marker per lesson that has them | 20 min |
| README: still says "the worksheet signup" and that worksheets come by email; the backup line is out of date | 10 min |
| `llms.txt` and the home FAQ: say plainly that worksheets and answer keys are free on the lesson pages (assistants quote these) | 15 min |
| After 30 days (about 7 January 2027): signups per month in Brevo against the 15 a month baseline, and the GEO re-check from `geo-baseline.md` | 30 min |

## 7. Still open from `open-after-launch.md`

- H reads her first-person texts: home, about, the lesson summaries. The site
  speaks for her without her yes. Plan: home, about and ten summaries first
  (about 20 minutes).
- H fixes three PDFs, re-uploaded under new names (beginner-053,
  irregular-001, irregular-005).
- G: Search Console and Bing Webmaster Tools (sitemap, inspect `/` and
  `/join/`), and proof that IndexNow runs (`INDEXNOW=on` in xCloud).
- A, on G's yes: the k-jang.com card for hyunokjang.com still says "a
  community, free, with an account".
- G decides keep or cancel: the SureCart account "Hyunok Jang", the
  SureContact workspace, the licence seats of the deleted install, the
  failing Claude connector `novamira-hyunokjang-com`, the MXroute mailbox
  (MX still points there).
- A: tell the Portal desk the English door is parked; rewrite Linear
  KOR-109 to this list.
- Vault (not this repo): the note "Learn Korean Path Email Funnel (English)"
  still describes SureContact and is superseded by the Brevo sequence.

## 8. Decisions for G

1. Send the Classroom notice this week (recommended).
2. Revise koreanischkurs.com ruling 146 so `/en/` sends English learners to
   hyunokjang.com (recommended).
3. German lesson pages on koreanischkurs.com, not German on hyunokjang.com
   (recommended), as its own project.
4. Is there anything to sell in English before the English eLearning? The
   record has nothing (no English book, no paid English tier). Live online
   lessons in English with Hyunok would be the only thing possible now; that
   needs her hours. Not recommended until she says she has them.
