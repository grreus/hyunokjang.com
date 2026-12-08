# The Classroom notice (one email, then the list is deleted)

**Owner ruling, 7 December 2026** (replaces the ruling of 6 December, "keep
the list until a date"): the former Classroom members never paid, and the
course was always advertised as free. So they get one honest email: the
Classroom is closed, everything is free and open on hyunokjang.com with the
worksheets, and whoever wants the lesson path by email signs up there. No
automatic signup and no second email. About two weeks after sending, the
temporary list and the old Classroom data are deleted. Anyone who signed up
in the meantime stays on our lists only through their own double opt-in.

**Owner ruling on the backup, 7 December 2026:** the old WordPress backup
(the SQL export and the site zip) is deleted on the same day 14, as part of
the same task, because it holds the same accounts.

**Sent 8 December 2026** from eM Client, one BCC email to all 62. Day 14,
the mark and the deletion, is **22 December 2026**. The text sent is the
owner's final edit of the one below (subject "The Classroom has closed. What
changes.").

**Owner ruling, 7 December 2026, later the same day:** the former members get
the English eLearning free for life when it opens (early 2027, no month named
in the email; the vault plan places the English layer after the member move,
about March to April 2027). They claim it by signing up for the lesson path
within the two weeks; on day 14, before the list is deleted, their Brevo
contacts get `CLASSROOM = yes`. The grant itself (grant kind `free_english`
in the eLearning plan) is made from that label when the English eLearning
opens.

The drafts of 4 December (a closing notice sent by BCC from the mailbox) are
replaced by this file.

**Owner ruling, 8 December 2026:** the email goes out from Hyunok's own
mailbox in eM Client, by BCC in small batches, not as a Brevo campaign. No
import into Brevo, no consent question there, replies land in her inbox.
The cost: no first name in the greeting. The privacy page names no channel.

Who does what: Gerhard sends from eM Client. The agent never sends.

## The import file

`C:\Users\reus\Documents\hyunokjang.com export\hyunokjang-classroom-notice-import.csv`:
62 rows, columns `EMAIL` and `FIRSTNAME`, made on 7 December 2026 from the
member file (64 rows) without Gerhard's and Hyunok's own test accounts
(WordPress users 2 and 3). Every row has a first name. It is outside the repo
and is deleted with the member file.

## The email

Sender: Hyunok Jang, janghyunok@koreanischkurs.com. Reply-to the same.

**Subject:** The Classroom has closed: what changes for you

---

Hi,

You joined my Classroom on hyunokjang.com to learn Korean with me. Thank you
for that. The Classroom has closed, and I want to tell you honestly why.

The plan for the Classroom was a full learning platform in English, with
quizzes and exercises. At the same time we have our German eLearning, which is
much bigger, and we are rebuilding it right now on new technology. Building a
second, smaller platform only for English would have doubled that work and
still given you half a course. So we decided differently: the free lessons now
live on a simple website without a login, and our full eLearning is being
translated into English.

The lessons are still free, as they always were, and now they are open to
everyone. There is no login any more. Every lesson has its own page with the video and a short summary,
in the same order as before. Most lessons also have worksheets to download,
with answer keys:

https://hyunokjang.com/course/

The old lesson links still work, so you can go straight back to the lesson
where you stopped. If you are new to Korean, start with Hangul, the Korean
alphabet.

Your account, your progress tracking and the community closed with the old
login. I am sorry if you were in the middle of something.

The English eLearning opens early next year. As a thank you for learning
with me in the Classroom, you get it free, for good, and you get in before
everyone else. You would be among the first to learn with it in English, and
what you tell me helps me make it right.

To claim it, sign up for my lesson path on the course page within the next
two weeks. You get my lessons by email, step by step, and I mark you as a
former Classroom member, so you hear first when the English eLearning opens
and get in free. I will not add you myself, and this is the only email you
will get from me about it. Two weeks from now I delete the list of Classroom
accounts.

If you have a question, just reply to this email.

We take this step by step. Keep going.

Hyunok

Hyunok Jang
https://hyunokjang.com/
https://www.youtube.com/@hyunokjang

---

Voice: Hyunok-led, first person, by the Koreanischkurs English Voice Delta
(restrained warmth, no hype, practical next step). Hyunok reads it before it
goes out: it speaks for her.

## Before sending

- [x] Hyunok has read the email (her yes).
- [x] The privacy page paragraph "The former Classroom" is cut to the one
  email, the two weeks and the mark (owner, 8 December 2026).
- [x] The backup sentence on the privacy page says the backup goes on the
  same day (pushed as a80d64b, 7 December 2026).
- [x] The signup form is live on `/course/` (7 December 2026, tested end to
  end by Gerhard).

## Click list for Gerhard (eM Client, Hyunok's mailbox)

**A. The send**

The addresses are split into three batches of about 20, one line each,
separated by semicolons, in
`Documents\hyunokjang.com export\classroom-notice-bcc-batches.txt` (made
8 December 2026 from the import file; deleted with it on day 14).

1. eM Client, **New email**, from **janghyunok@koreanischkurs.com**.
2. **To:** janghyunok@koreanischkurs.com itself (her own address, so the
   email has a visible recipient).
3. **BCC:** paste batch 1 (show the BCC field first if it is hidden).
   **Never To or CC:** that would show every address to everyone.
4. **Subject** and the text from above, as plain text. Links stay plain
   links.
5. Send a test to your own address first; check the text and the link to
   `/course/`.
6. Send batch 1. Then the same email with batch 2, then batch 3, a few
   minutes apart.
7. Bounces ("undeliverable") come back to her inbox; nothing to do about
   them. Replies she answers as usual.
8. Note the send date: day 14 is two weeks later.

**B. After 14 days: the mark, then the deletion**

9. **The mark.** Brevo → Contacts → the list `Koreanischkurs EN` → export it
   as CSV, and tell the chat where the file is. The agent matches it against
   the import file and makes a small CSV of the former members who signed up
   (`EMAIL`, `CLASSROOM` = yes).
10. Brevo → Contacts → Settings → Contact attributes → create `CLASSROOM`,
    type **Boolean**, if it does not exist yet. Then **Import contacts** →
    that small CSV, into the list `Koreanischkurs EN`, with "update existing
    contacts" on. Those people get the free English eLearning. Then delete
    the exported list CSV.
11. On this PC: delete `hyunokjang-members-2026-12-04.csv`,
    `hyunokjang-classroom-notice-import.csv` and
    `classroom-notice-bcc-batches.txt` in `Documents\hyunokjang.com export\`.
12. The old WordPress backup, same day: delete the SQL export
    `hyunokjang.com_s_35.6_20261204144321.sql` and `Site folder.zip`
    wherever they are now (Downloads, the website backups folder, and any
    second copy on another drive or in Drive). Then empty the recycle bin.
13. xCloud: if backups of the deleted hyunokjang.com site are still listed
    (a full backup of 20 November 2026 went to R2), delete them too. They
    hold the same accounts.
14. Tell the chat the date. The agent ticks it in `open-after-launch.md`
    and shortens the privacy paragraph.
