# The Classroom notice (one email, then the list is deleted)

**Owner ruling, 7 December 2026** (replaces the ruling of 6 December, "keep
the list until a date"): the former Classroom members never paid, and the
course was always advertised as free. So they get one honest email: the
Classroom is closed, everything is free and open on hyunokjang.com with the
worksheets, and whoever wants the lesson path by email signs up there. No
automatic signup and no second email. About two weeks after sending, the
temporary list and the old Classroom data are deleted. Anyone who signed up
in the meantime stays on our lists only through their own double opt-in.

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

**Subject:** My free Korean course is now open to everyone

**Preview text:** The Classroom has closed. Every lesson is still free, now
without a login.

---

Hi {{ contact.FIRSTNAME }},

You joined my Classroom on hyunokjang.com to learn Korean with me. Thank you
for that. The Classroom has closed, and I want to tell you honestly what has
changed.

Everything is still free, and now it is open to everyone. There is no login
any more. Every lesson has its own page with the video and a short summary,
in the same order as before. Most lessons also have worksheets to download,
with answer keys:

https://hyunokjang.com/course/

The old lesson links still work, so you can go straight back to the lesson
where you stopped. If you are new to Korean, start with Hangul, the Korean
alphabet.

Your account, your progress tracking and the community closed with the old
login. I am sorry if you were in the middle of something.

If you would like me to guide you through the lessons by email, you can sign
up for my lesson path on the course page. I will not add you myself, and
this is the only email you will get from me about it. Two weeks from now I
delete the list of Classroom accounts.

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
- [ ] The privacy page paragraph "The former Classroom" is changed and pushed
  (below). Until then the page says the list is deleted "as soon as the
  email is sent" and does not name Brevo for it.
- [x] The signup form is live on `/course/` (7 December 2026, tested end to
  end by Gerhard).

## The privacy page (`src/pages/privacy/index.astro`)

What it says on 7 December 2026: "We use the email address and first name of
each account once, to tell its owner that the Classroom closed and where the
lessons are now. We do not add these addresses to our mailing list [...]. We
delete that list of addresses as soon as the email is sent."

That fits the ruling except two points: the email now goes through Brevo,
and the list is kept two weeks, not deleted on sending. The smallest change
replaces the sentence "We delete that list of addresses as soon as the email
is sent." with:

> We send that one email through Brevo, our email service (see above), and
> delete the list, in Brevo and on our side, two weeks after sending, so that
> replies and returned emails can be handled. Anyone who signs up with the
> form stays on our list through that signup only.

Plus "Last updated" to the day of the change. Not made yet: it needs
Gerhard's yes, then build, check and a push.

The same paragraph says the backup of the old installation "is kept offline
until we delete it". That backup (the SQL export and the site zip) also
holds the Classroom accounts. If "the old Classroom data are deleted" is
meant to include it, the backup goes on the same date and that sentence
changes too; if the backup stays, the sentence stays. Open, see
`open-after-launch.md`, section 3.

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

**C. After 14 days: the deletion**

Careful: deleting a list in Brevo does not delete its contacts, and
deleting a contact removes it from every list. Someone who signed up through
the form in between is the same contact; they must stay.

12. **Contacts:** filter "List `Classroom notice 2026-12`" and "not in list
    `Koreanischkurs EN`" (add "not in" for every other list of the account
    too, so nobody who is on a German list is touched). Select all results
    and **delete** those contacts.
13. **Contacts → Lists:** delete the list `Classroom notice 2026-12`. The
    people who signed up stay in `Koreanischkurs EN` through their own
    double opt-in.
14. On this PC: delete `hyunokjang-members-2026-12-04.csv` and
    `hyunokjang-classroom-notice-import.csv` in
    `Documents\hyunokjang.com export\`, and empty the recycle bin.
15. Tell the chat the date. The agent ticks it in `open-after-launch.md`.
