# Open after the launch

Gathered on 6 December 2026, after hyunokjang.com went live on the new site in
the night of 4 to 5 December 2026 and the WordPress site was deleted. Sources:
the plan and build chats of 18 November to 6 December 2026 and their closure
audit, this repo's docs, and the owner's rulings of 6 December 2026. Tick a
line when it is done; do not let a second list grow elsewhere. The task
carrier in Linear is KOR-109 (it still describes the old SureContact and
SMTP2GO path and is to be rewritten to this list).

Who: G = Gerhard, H = Hyunok, A = agent in this repo.

## 1. The signup goes live (Brevo, then one push)

The click list is in [brevo-signup.md](brevo-signup.md); the mail texts are in
[lesson-path-emails.md](lesson-path-emails.md). Live state on 6 December 2026:
`/join/` shows no form, because `BREVO_FORM_ACTION` and `TURNSTILE_SITEKEY` in
`src/site.ts` are empty. On 7 December 2026 both are filled in locally (not
pushed): the form shows on 64 pages.

- [x] G: Brevo steps A to C of the click list: the lists `Lernpfad EN` and
  `Koreanischkurs EN`, the value `hyunokjang` on the category attribute
  `SOURCE`, the template `EN double opt-in` (active, its button uses Brevo's
  double opt-in link), the form, named `Lernpfad EN` in Brevo (7 December
  2026).
- [x] G: send the two values from step 10 into the chat: the form's
  `action` address and the captcha `data-sitekey` (7 December 2026).
- [x] G: Brevo step D: the seven templates `EN path E1` to `EN path E7` and
  the automation `EN lesson path`, left **paused**.
- [ ] G: check that janghyunok@koreanischkurs.com is a verified sender in
  Brevo. Every English mail uses it, and nobody has confirmed it in either
  chat.
- [x] A: put the two values into `src/site.ts`, build, `npm run check`
  (7 December 2026, green). On the built pages the form shows on `/`,
  `/join/`, `/course/` and every lesson page (64 pages), with exactly the
  Brevo form's fields `FIRSTNAME`, `EMAIL`, `OPT_IN` and the honeypot
  `email_address_check`, no hidden labels. A page nobody touches loads
  nothing from another host and sets no cookie; the first click into the
  form loads only `challenges.cloudflare.com`. On localhost the captcha says
  "Unable to connect to website", as expected for a key that does not list
  localhost; the test signup on the live site shows whether it accepts
  hyunokjang.com. The site key is the same Brevo key koreanischkurs.com
  uses.
- [x] A, on G's yes: push (d74f36b, 7 December 2026). The push also carries the local commits that are
  not on GitHub yet. On 6 December 2026 `main` is four commits ahead of
  `origin/main` (d39ac5a): 5b7a3de, b55e7c7 and 925f40e from the build chat
  (docs, and the form component without hidden fields), and 2466911 (asset
  folder paths). They go out together with the form values, never the form
  values alone: the remote version of the component still sends the old
  hidden fields.
- [x] G, after the push (the form has a captcha, so a person does it): one
  real test signup with his own test address. A checks after it: the
  confirmation mail, its button lands on `/thank-you/`, the contact is
  confirmed in `Lernpfad EN` and `Koreanischkurs EN`. Unknown until then:
  whether Brevo's captcha key accepts hyunokjang.com. Brevo's own embed
  carries `locale=de` and German messages because the account is German;
  the site sends `locale=en` and shows its own English messages. No
  mishandling of that is known; the test signup is the proof.
- [x] G: switch the automation on (1 minute), then E1 arrives for the test
  address. Done 7 December 2026: his test signup worked end to end
  (confirmation mail, `/thank-you/`, E1); the automation "Lernpfad EN Email
  Sequence" is active with E1 to E7, proofread by G; Brevo's Turnstile
  widget lists koreanischkurs.com and hyunokjang.com.
- [x] A: `src/site.ts` header comment still said "worksheets narrowed to
  the Hangul sheets on 5 December". Rewritten on 7 December 2026 with the
  form values; goes out with the push above.
- [x] A: the privacy page already describes the signup form, Turnstile and
  Brevo's processing. Acceptable for a few days; check it matches the moment
  the form is live. Checked 8 December 2026: double opt-in, Turnstile and
  Brevo are described as the live form works.

## 2. The former Classroom members

**Owner ruling, 7 December 2026** (replaces the ruling of 6 December, "keep
the list for now"): they never paid and the course was always advertised as
free, so they get one honest email from Hyunok through a one-off Brevo
campaign to a temporary list: the Classroom is closed, everything is free and
open here with worksheets, and whoever wants the lesson path signs up. No
automatic signup, no second email. About two weeks after sending, the
temporary list and the old Classroom data are deleted; whoever signed up
stays only through their own double opt-in. The free tester access for old
members in the eLearning plan stays, for those who answer or sign up.

The email, the privacy change and the click list (import, campaign, send,
deletion) are in [classroom-closing-email.md](classroom-closing-email.md).
The import file (62 rows, test accounts removed) is next to the member file
in `Documents\hyunokjang.com export\` on this PC, not in the repo.

- [x] A: email text, privacy wording, click list and import file (7 December
  2026).
- [x] H: reads the email (it speaks for her). Sent 8 December 2026 in the
  wording Gerhard finalised with her.
- [x] G approves, A: the privacy sentence "We delete that list of addresses
  as soon as the email is sent" becomes the two-week wording (pushed as
  10894ee, 7 December 2026).
- [x] A, on G's yes (pushed as a80d64b, 7 December 2026): push the backup sentence ("kept offline until two weeks
  after that one email, then deleted together with the list"). Before the
  send. The send itself comes "a little later" (7 December 2026).
- [x] G: step A of the click list: sent from eM Client by BCC on
  8 December 2026 (owner ruling the same day: not through Brevo). Two
  signups the same hour. **Day 14 is 22 December 2026.**
- [ ] G: 14 days after sending, step B: the CLASSROOM mark (export of
  `Koreanischkurs EN`, the agent matches), then delete the CSV files and the
  batch file on this PC, and the old
  WordPress backup (SQL export, site zip, any xCloud backup of the site).
- [ ] A, once G reports step C done: cut the privacy paragraph "The former
  Classroom" down to what is still true. The list, the CSVs and the backup
  are gone, so their sentences go; the CLASSROOM mark stays, so its sentence
  stays, with one line saying the Classroom closed in December 2026.
- [x] G decides: does "the old Classroom data" include the WordPress backup
  (section 3)? Yes (7 December 2026): deleted on day 14 with the list, steps
  14a and 14b of the click list; the privacy sentence says so.
- [ ] A: the eLearning plan (vault, `06 work/Koreanischkurs Elearning Platform/`)
  still expects to import "hyunokjang.com members" by email. Under the
  ruling that becomes tester access for members who answer or sign up. The
  vault side is written down there, not here.

## 3. The WordPress backup

State on 6 December 2026, as found on this PC:

- One copy only, in the Downloads folder: the database export
  `hyunokjang.com_s_35.6_20261204144321.sql` (4 December, 14:43) and
  `Site folder.zip` (about 165 MB). The zip holds the old `wp-config.php`
  with its secrets.
- The export predates one late registration (4 December, 19:06). That
  person is in the member file, so the notice reaches them, but is not in
  the SQL. The fresh export that `docs/deploy.md` asked for right before the
  deletion was not found in Downloads, Documents or Desktop.
- A second copy (Drive or an external disk) was never confirmed.
- The privacy page says a backup "is kept offline until we delete it", with
  no date.

- [ ] G: move both files out of Downloads into the website backups folder
  and onto a second drive.
- [x] G: name a delete date for the backup (7 December 2026: day 14 after
  the Classroom notice, section 2); the privacy text gets it in the
  same A2 rewrite.

## 4. Search engines and AI assistants

The click list is in [deploy.md](deploy.md), "Search engines and AI
assistants".

- [ ] G: proof that IndexNow runs: is `INDEXNOW=on` set in the xCloud
  Environment of the site? Then a screenshot of a deploy log with the
  `indexnow:` line. Promised in the build chat, never sent. The key file
  answers 200.
- [ ] G: Bing Webmaster Tools: add the site (import from Search Console
  should work: DNS carries a google-site-verification record), submit
  `sitemap-index.xml`, inspect `/` and `/join/`. Plan: in one go with
  koreanischkurs.com.
- [ ] G: the same in Google Search Console: submit the sitemap, inspect `/`
  and `/join/`.

## 5. Hyunok

- [ ] H: read the texts written in her first person: Home and About ("my
  business partner Gerhard Reus", "20+ years") and the lesson summaries in
  her voice (61; the agent wrote 52 of them from the YouTube descriptions,
  six were spot-checked). Her yes is the standing rule for lines about
  herself. The site went live without it. Plan: Home, About and ten lesson
  summaries first (about 20 minutes).
- [ ] H: three PDF fixes, each re-uploaded under a **new name** because the
  bucket is append-only: `beginner-053-sentence-practice.pdf` (the sentences
  are still German; held back, recorded with an `issues` field in
  koreanischkurs.com `src/data/worksheets.json`), `irregular-001`
  ("Conjugataion"), `irregular-005` ("Lession").
- [x] H: English answer keys: there are 9, one per exercise type, the same
  as the German set (`beginner-{type}-answer-key.pdf`,
  `irregular-{type}-answer-key.pdf`, two under their upload names). An
  early listing of the Drive folder missed six of them; corrected 7 December
  2026. Nothing to do.

## 6. Outside this repo

- [x] A, G approves the push: the k-jang.com card for hyunokjang.com is now
  false. Fixed in k-jang.com 17647fa (6 December) and 353aaf5 (8 December,
  names the lesson path), both live. EN "and a community. Free, with an account."; DE "Community.
  Kostenlos, mit Anmeldung." There is no account and no community any more.
  Recorded in k-jang.com `docs/copy-review.md` and its README Triggers; the
  new card text is written there (batch A4).
- [ ] G decides, keep or cancel, for what the deleted WordPress left behind.
  Nothing in the repo or the vault decides any of these:
  - the SureCart store account "Hyunok Jang" with 5 products, separate from
    the shop's;
  - the SureContact workspace "koreanisch-englisch" with its draft sequence
    and its MCP;
  - the licence seats the deleted install used (SureDash, SureMembers,
    SureContact, SureRank, Presto, Wordfence, Novamira Pro);
  - the Claude connector `novamira-hyunokjang-com`, still configured and
    failing;
  - the xCloud R2 backups of the deleted site (a full backup of 20 November
    2026): kept or deleted with the site, unknown;
  - the MXroute mailbox for hyunokjang.com: MX still points to MXroute. On
    18 November G said he does not want an `email@hyunokjang.com` address
    ("we want less sites"); contact now goes to koreanischkurs.com.

## 7. The Portal door (parked)

Ordered, then parked by G's choice of 5 December 2026: "Brevo form now". The
Portal desk's contract and the rulings of 2 December live only in a temporary
hand-over note (`portal-hyunokjang-answer-2026-12-02.md`); the facts that
matter are copied here. Portal's repo docs have no hyunokjang door. Nobody
has told the Portal desk that the door is parked.

- Rulings of 2 December 2026 (relayed to the Portal desk): brand
  Koreanischkurs with locale `en` (one English Koreanischkurs list, later
  shared by koreanischkurs.com's `/en/` pages); site code `hyunokjang`,
  separate from `janghyunok` (janghyunok.com); success address
  `https://hyunokjang.com/thank-you/`; after confirmation
  `https://hyunokjang.com/confirmed/`; G had not given his yes to build or
  deploy the door.
- The proposed contract: `POST https://portal.introducingsalzburg.com/hyunokjang/forms/newsletter`,
  form-encoded; fields `first_name` (optional, at most 80 characters),
  `email` (required), `consent` (required, unticked), `locale` (hidden,
  `en`), `website` (Portal's empty spam field); allowed origin
  `https://hyunokjang.com`. The consent label in Portal's form definition is
  the sentence Portal stores, so the site must show exactly that sentence and
  both change together. Portal stores the consent, hands the address to
  Brevo's double opt-in for the brand and language, sends no mail of its own;
  the address leaves Portal after 90 days, the consent record stays. No bot
  check (no Turnstile) unless asked for. It needs the Portal newsletter lane
  switched on in production (R1 owner steps, the Brevo step), plus the Brevo
  list and double opt-in template numbers for the English list in Portal's
  target row.
- Since 5 December: `/confirmed/` does not exist (404) and is no longer
  planned; Brevo redirects to `/thank-you/`.
- A later move to Portal is more than a new form address: the privacy page
  describes Brevo's own form and Brevo's Turnstile, which Portal's contract
  does not have. The privacy text has to be rewritten with that move.

- [x] A: tell the Portal desk the door is parked (part of batch A0's close).
  Told the Portal chat on 8 December 2026.

## 8. Ideas, no owner date yet

- [x] Link hyunokjang.com from the English YouTube channel and the video
  descriptions (owner task of 7 December 2026: every video, description and
  pinned comment). The channel's Links section holds hyunokjang.com since 7
  December 2026. The paste sheet for all 82 uploads is
  [youtube-links.md](youtube-links.md), most viewed first, in eight pieces
  of about 30 minutes. Done 8 December 2026 by a browser session on G's go:
  all 65 videos and 17 Shorts, video 1 description only (a viewer comment
  stays pinned). The 27 lessons whose address had Hangul were renamed to
  Latin letters the same day, with 301s pasted in xCloud.
- [ ] A German version under `/de/` "later" (README). No trigger and no
  owner named.
- [ ] The English course. The home page and the signup consent promise it
  publicly ("my English course", "I am building a course in English"). The
  eLearning roadmap places English after the move (about March to April
  2027), and whether a paid English tier exists is still open in the vault
  eLearning notes.
