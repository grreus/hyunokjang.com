# The English funnel: what is done, what is left, what to decide

Audit of 7 December 2026: hyunokjang.com live, this repo, koreanischkurs.com
(repo, read only), both YouTube channels (read signed out) and the vault plans
(eLearning platform, books, email doctrine, YouTube). Who: G = Gerhard,
H = Hyunok, A = agent.

**State on 8 December 2026:** everything for A here is done and live:
sections 3 (all 82 YouTube uploads link their lessons), 4, 6, the k-jang.com
card, and the German gap of section 5 (`/videos/` lists "Vokabeln und
Ausdrücke", and Fortgeschrittene with all 30 public lessons). The 27 lesson
addresses with Hangul were renamed to Latin letters, with 301s. What is left
belongs to G and H and is tracked in Linear KOR-109 and
`open-after-launch.md`.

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

## 4. koreanischkurs.com /en/ now sends English learners here (done, 7 December 2026)

Before: no page linked hyunokjang.com, `/en/videos/` sent every lesson to
YouTube, the English Lernpfad card offered the German emails, and a
Classroom-era ruling forbade promoting hyunokjang.com. Why send them here:
koreanischkurs.com has nothing in English to sign up for or to buy yet;
hyunokjang.com has the English lesson pages, worksheets and the English
lesson path. One English course, one English list, two doors.

Done in koreanischkurs.com, branch `work/en-to-hyunokjang` (commit
ef51f97, not pushed): the English lesson path card and the English home card
point to `hyunokjang.com/join/`; every lesson on `/en/videos/` adds "Summary
and worksheets" to its hyunokjang.com page (65 of 65 mapped); the English
books and eLearning "in preparation" pages start learners on
`hyunokjang.com/course/`; `docs/decisions.md` records the new ruling and
marks the old one superseded. When English books or eLearning exist, they
are still offered from koreanischkurs.com.

## 5. German: no open lesson pages, on either site

The question: German lesson pages on hyunokjang.com, or on
koreanischkurs.com. **Recommendation, revised after the owner's points of 7
December 2026: neither, for now.**

- The German structured course already exists, and it is the paid product:
  the eLearning teaches the same lessons, in order, with exercises. Open
  German lesson pages with summaries and worksheets would give away the
  structure the eLearning sells. In English nothing is sold yet, so open
  pages are the funnel there; in German they would compete with the
  checkout.
- koreanischkurs.com is a magazine, not a course: it covers topics in
  articles, many with the video inside (56 videos are joined to articles),
  and `/videos/` gives the order of all 157 course videos with the book
  each belongs to. That is the right free layer for German: videos, the
  Lernpfad, the articles, then book and eLearning.
- On hyunokjang.com a German course would not collide with German lesson
  pages (there are none), but with those articles and with the German
  brand, and it would split the German list.

Gap found on the way: the German YouTube playlist "Koreanische Vokabeln und
Ausdrücke" (about 70 videos) is not on `/videos/`; the expressions live as
24 articles under Sprache → Vokabeln. Listing that playlist on `/videos/`
(as a section, like Fortgeschrittene) is a small koreanischkurs.com task;
merging articles is not needed for it.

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
