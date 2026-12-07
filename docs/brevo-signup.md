# The lesson path signup in Brevo

The form on hyunokjang.com (`src/components/CourseSignup.astro`) posts to a
Brevo subscription form, the same way koreanischkurs.com posts its German
Lernpfad form. Brevo holds everything behind it: the list, the form, the
confirmation email and the automation that sends the seven lesson path
emails. The site never sends an email itself.

The site shows no form while `BREVO_FORM_ACTION` and `TURNSTILE_SITEKEY` in
`src/site.ts` are empty, because a form that cannot deliver would drop
signups silently. Both values are public (they sit in every page's HTML); no
API key or password is involved. They were filled in on 7 December 2026 from
the embed code of the form the owner built.

**The form as built (7 December 2026):** named `Lernpfad EN` in Brevo (the
click list below proposed `hyunokjang.com lesson path (EN)`). Fields
`FIRSTNAME` (not required), `EMAIL` (required), `OPT_IN` (required, value 1),
the honeypot `email_address_check`, Cloudflare Turnstile with Brevo's key
`0x4AAAAAADvAd3pNTcgJKI1A` (the same as koreanischkurs.com's). Lists
`Lernpfad EN` and `Koreanischkurs EN`. Double opt-in with the active template
`EN double opt-in`, its button on Brevo's double opt-in link; after the
confirmation click Brevo goes to `https://hyunokjang.com/thank-you/`. No
redirect after sending: the site's script goes to `/thank-you/` itself.
Brevo's embed carries `locale=de` and German messages, because the account is
German; the site sends `locale=en` and shows its own English messages.

What the signup offers (owner ruling of 5 December 2026): the English lesson
path by email, then news about lessons and the English course. The English
worksheets are not behind the signup: they are on the lesson pages, free
and open (44 lessons, with answer keys), and the emails point to them.

How the lists work (owner ruling of 5 December 2026, mirroring the German
Lernpfad and the one-list doctrine of 27 November 2026):

- `Lernpfad EN` is only the **trigger**: joining it starts the seven
  emails, and the automation removes the contact at the end. It is never an
  audience.
- `Koreanischkurs EN` is the **permanent** list of everyone who agreed to
  English mails. News about lessons and the English course goes to it. It is
  separate from the German "Koreanischkurs" (ruling of 2 December 2026), so
  German news never reaches English learners.
- Labels, not lists: `SOURCE = hyunokjang` (set once, never overwritten) and
  `LANGUAGE = en`. The automation sets them, as the German Lernpfad's
  automation sets `SOURCE = lernpfad`; the form carries no hidden fields.
  `SOURCE` is a category attribute in this account, so `hyunokjang` must
  be one of its values; `LANGUAGE` is text.
- Your 15 November ruling routes every signup through Portal. Portal has no
  English door yet, so this Brevo form is the bridge; when the door exists,
  only `BREVO_FORM_ACTION` changes to Portal's address and the pages stay.
  **Corrected 6 December 2026:** not "only". The privacy page describes
  Brevo's own form and Brevo's own spam check (Turnstile, whose key belongs
  to Brevo). Portal's proposed contract has no Turnstile, so a move to Portal
  also needs the privacy text changed, together with the form address. The
  Portal door is parked since the owner chose "Brevo form now" on 5
  December; its facts are in `docs/open-after-launch.md`, section 7.

The texts to paste are in `docs/lesson-path-emails.md`.

## Click list for the owner (Brevo, Koreanischkurs account)

**A. The lists and labels**

1. **Contacts → Lists → Create a list** twice: `Lernpfad EN` (the
   trigger) and `Koreanischkurs EN` (the permanent list). If either
   exists already, use it.
2. **Contacts → Settings → Contact attributes:** open `SOURCE` (type
   category) and add the value `hyunokjang`. `LANGUAGE` (text) exists.
2a. (Added 6 December 2026) **The sender:** check that
   janghyunok@koreanischkurs.com is a verified sender in Brevo.
   Every English mail below is sent from it, and
   no chat has confirmed it. If it is not verified, verify it before step 3.

**B. The confirmation email**

3. **Campaigns → Templates → Create a template**, name
   `EN double opt-in`. Paste the "Confirmation email" from
   `lesson-path-emails.md`. The button must use Brevo's confirmation link
   (in the editor: button link → **Double opt-in confirmation link**). Sender
   Hyunok Jang, janghyunok@koreanischkurs.com. Save it, then tick it as a
   **double opt-in template** if Brevo asks (the template needs the tag
   `optin` in its settings to show up in the form).

**C. The form**

4. **Contacts → Forms → Create a subscription form.** Name:
   `hyunokjang.com lesson path (EN)` (built as `Lernpfad EN`).
5. **Build step.** Keep the Email field (required). Add the field
   `FIRSTNAME`, label `First name`, not required. Add the opt-in checkbox
   with this text, word for word:
   > Yes, send me the lesson path by email, and after that more emails about
   > new lessons, learning material and my English course. I can unsubscribe
   > at any time.
   No hidden fields: the automation sets the labels.
6. **Build step, Captcha:** switch it on.
7. **Settings step:** form language English; add contacts to **both**
   `Lernpfad EN` and `Koreanischkurs EN`.
8. **Confirmation step: Double opt-in.** Template: `EN double opt-in`.
   Redirect after confirmation: `https://hyunokjang.com/thank-you/`.
9. **Success step:** if Brevo offers a redirect after the form is sent, set
   `https://hyunokjang.com/thank-you/` too.
10. **Share step → Embed (HTML code).** Copy two values into the chat:
   - the address in `action="https://....sibforms.com/serve/..."`;
   - the `data-sitekey="0x..."` value of the captcha.

**D. The seven emails and the automation**

11. **Campaigns → Templates:** create seven templates, `EN path E1` to
    `EN path E7`, each with the subject, preview text and body from
    `lesson-path-emails.md`. Sender Hyunok Jang,
    janghyunok@koreanischkurs.com. Buttons as written there.
12. **Automations → Create an automation → Custom**, name
    `EN lesson path`. Entry: **Contact added to a list** → `Lernpfad EN`.
    First: **if** `SOURCE` is empty → **update contact** `SOURCE` =
    `hyunokjang`; then **update contact** `LANGUAGE` = `en`.
    Then: send E1 → wait 3 days → E2 → wait 2 days → E3 → wait 3 days → E4
    → wait 3 days → E5 → wait 4 days → E6 → wait 3 days → E7 → **remove the
    contact from `Lernpfad EN`** → end. (They stay on
    `Koreanischkurs EN`.)
13. Leave the automation **paused** until Claude has switched the form on and
    the test signup below has run; then activate it.

## What happens afterwards

- Done 7 December 2026: the two values from step 10 are in `src/site.ts`;
  build and check are green; the form shows on `/`, `/join/`, `/course/` and
  every lesson (64 pages); a page nobody touches loads nothing from another
  host. Not pushed yet: the push is on the owner's yes, because it deploys.
- After the push, the owner signs up once with his own test address (the
  captcha needs a person): the confirmation email arrives, its button lands
  on `/thank-you/`, the contact appears in `Lernpfad EN` and
  `Koreanischkurs EN` as confirmed, and E1 arrives once the automation is
  active.
- Unknown until that test: whether Brevo's captcha key accepts hyunokjang.com
  as the page's address. If it fails there, the fix is in Brevo's captcha
  settings, not in the site.
