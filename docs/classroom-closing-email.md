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

When: "a little later", not now (7 December 2026). No send date yet.

**Owner ruling, 7 December 2026, later the same day:** the former members get
the English eLearning free for life when it opens (early 2027, no month named
in the email; the vault plan places the English layer after the member move,
about March to April 2027). They claim it by signing up for the lesson path
within the two weeks; on day 14, before the list is deleted, Brevo marks
those contacts `CLASSROOM = yes`. The grant itself (grant kind `free_english`
in the eLearning plan) is made from that label when the English eLearning
opens.

The drafts of 4 December (a closing notice sent by BCC from the mailbox) are
replaced by this file.

Who does what: Gerhard imports, checks and sends in Brevo. The agent never
sends.

## The import file

`C:\Users\reus\Documents\hyunokjang.com export\hyunokjang-classroom-notice-import.csv`:
62 rows, columns `EMAIL` and `FIRSTNAME`, made on 7 December 2026 from the
member file (64 rows) without Gerhard's and Hyunok's own test accounts
(WordPress users 2 and 3). Every row has a first name. It is outside the repo
and is deleted with the member file.

## The email

Sender: Hyunok Jang, janghyunok@koreanischkurs.com. Reply-to the same.

**Subject:** The Classroom has closed: what changes for you

**Preview text:** Every lesson is still free and now open to everyone, and
my English eLearning is coming for you.

---

Hi {{ contact.FIRSTNAME }},

You joined my Classroom on hyunokjang.com to learn Korean with me. Thank you
for that. The Classroom has closed, and I want to tell you honestly what has
changed.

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

I am also working on something new: my eLearning, so far only in German, is
coming in English early next year. Because you learned with me in the
Classroom, you get it free, for good.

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

- [ ] Hyunok has read the email (her yes).
- [x] The privacy page paragraph "The former Classroom" names Brevo and the
  two weeks (pushed as 10894ee, 7 December 2026).
- [ ] The backup sentence on the privacy page says the backup goes on the
  same day (committed 7 December 2026, push on Gerhard's yes).
- [x] The signup form is live on `/course/` (7 December 2026, tested end to
  end by Gerhard).

## The privacy page (`src/pages/privacy/index.astro`)

"The former Classroom" says, as of 7 December 2026: the one email goes
through Brevo; the list is deleted, in Brevo and on our side, two weeks after
sending; whoever signs up stays only through that signup (pushed as
10894ee); and the backup of the old installation "is kept offline until two
weeks after that one email, then deleted together with the list" (committed
the same day, goes out with the next push).

## Click list for Gerhard (Brevo, Koreanischkurs account)

**A. The temporary list**

1. **Contacts → Lists → Create a list:** `Classroom notice 2026-12`. It is
   only for this one email.
2. **Contacts → Import contacts → Import a file:** the import file above.
   Map `EMAIL` to the email and `FIRSTNAME` to `FIRSTNAME`. Choose the list
   `Classroom notice 2026-12` and no other list.
3. Brevo asks you to confirm something about the contacts before the import.
   **Read it.** These people never agreed to marketing emails; this is a
   one-off notice that a service they used has closed. If Brevo's wording
   asks you to confirm that they agreed to receive your marketing emails,
   stop there and tell the chat: then the fallback is sending from the
   mailbox as BCC in small batches.
4. After the import: the list shows 62 contacts (fewer if some addresses
   were already blocked in Brevo; that is fine).

**B. The campaign**

5. **Campaigns → Create campaign → Email**, name
   `Classroom notice 2026-12`.
6. **Recipients:** only the list `Classroom notice 2026-12`.
7. **Sender:** Hyunok Jang, janghyunok@koreanischkurs.com.
   **Subject** and **preview text** from above.
8. **Design:** a plain text layout (no images needed). Paste the email. The
   greeting uses the first name field, `{{ contact.FIRSTNAME }}` (insert it
   with Brevo's personalization button so the spelling is right). The links
   are plain links.
9. **Tracking:** in the campaign's settings or advanced options, switch off
   Google Analytics tracking, and switch off open tracking and click
   tracking if Brevo offers it for this campaign. If it does not, send
   anyway and tell the chat what you saw.
10. **Send a test** to your own address first. Check the first name, the
    link to `/course/`, the sender and that nothing reads "test".
11. **Send** (now, not scheduled). Note the date: the deletion date is 14 days
    later.

**C. After 14 days: the mark, then the deletion**

Careful: deleting a list in Brevo does not delete its contacts, and
deleting a contact removes it from every list. Someone who signed up through
the form in between is the same contact; they must stay.

12a. **First the mark.** **Contacts → Settings → Contact attributes →
    Create an attribute:** `CLASSROOM`, type **Boolean** (yes/no). Then
    **Contacts:** filter "List `Classroom notice 2026-12`" **and** "in list
    `Koreanischkurs EN`". Select all results → **Edit** → set `CLASSROOM`
    to yes. These are the former members who signed up; they get the free
    English eLearning. Tell the chat how many.
12. **Contacts:** filter "List `Classroom notice 2026-12`" and "not in list
    `Koreanischkurs EN`" (add "not in" for every other list of the account
    too, so nobody who is on a German list is touched). Select all results
    and **delete** those contacts.
13. **Contacts → Lists:** delete the list `Classroom notice 2026-12`. The
    people who signed up stay in `Koreanischkurs EN` through their own
    double opt-in.
14. On this PC: delete `hyunokjang-members-2026-12-04.csv` and
    `hyunokjang-classroom-notice-import.csv` in
    `Documents\hyunokjang.com export\`.
14a. The old WordPress backup, same day: delete the SQL export
    `hyunokjang.com_s_35.6_20261204144321.sql` and `Site folder.zip`
    wherever they are now (Downloads, the website backups folder, and any
    second copy on another drive or in Drive). Then empty the recycle bin.
14b. xCloud: if backups of the deleted hyunokjang.com site are still listed
    (a full backup of 20 November 2026 went to R2), delete them too. They
    hold the same accounts.
15. Tell the chat the date. The agent ticks it in `open-after-launch.md`.
