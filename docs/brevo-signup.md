# The lesson path signup in Brevo

The form on hyunokjang.com (`src/components/CourseSignup.astro`) posts to a
Brevo subscription form, the same way koreanischkurs.com posts its German
Lernpfad form. Brevo holds everything behind it: the list, the form, the
confirmation email and the automation that sends the seven lesson path
emails. The site never sends an email itself.

The site shows no form until `BREVO_FORM_ACTION` and `TURNSTILE_SITEKEY` in
`src/site.ts` are filled in, because a form that cannot deliver would drop
signups silently. Both values are public (they sit in every page's HTML); no
API key or password is involved.

What the signup offers (owner ruling of 5 December 2026): the English lesson
path by email, then news about lessons and the English course. The English
worksheets are not behind the signup: they are on the lesson pages, free
and open (44 lessons, with answer keys), and the emails point to them.

The texts to paste are in `docs/lesson-path-emails.md`.

## Click list for the owner (Brevo, Koreanischkurs account)

**A. The list**

1. **Contacts → Lists → Create a list.** Name: `Koreanischkurs English`.
   (If it exists already, use it.) This is the one English list, shared later
   by koreanischkurs.com's English pages (owner ruling of 2 December 2026).

**B. The confirmation email**

2. **Campaigns → Templates → Create a template**, name
   `EN double opt-in`. Paste the "Confirmation email" from
   `lesson-path-emails.md`. The button must use Brevo's confirmation link
   (in the editor: button link → **Double opt-in confirmation link**). Sender
   Hyunok Jang, janghyunok@koreanischkurs.com. Save it, then tick it as a
   **double opt-in template** if Brevo asks (the template needs the tag
   `optin` in its settings to show up in the form).

**C. The form**

3. **Contacts → Forms → Create a subscription form.** Name:
   `hyunokjang.com lesson path (EN)`.
4. **Build step.** Keep the Email field (required). Add the field
   `FIRSTNAME`, label `First name`, not required. Add the opt-in checkbox
   with this text, word for word:
   > Yes, send me the lesson path by email, and after that more emails about
   > new lessons, learning material and my English course. I can unsubscribe
   > at any time.
5. **Build step, Captcha:** switch it on.
6. **Settings step:** form language English; add contacts to
   `Koreanischkurs English` only.
7. **Confirmation step: Double opt-in.** Template: `EN double opt-in`.
   Redirect after confirmation: `https://hyunokjang.com/thank-you/`.
8. **Success step:** if Brevo offers a redirect after the form is sent, set
   `https://hyunokjang.com/thank-you/` too.
9. **Share step → Embed (HTML code).** Copy two values into the chat:
   - the address in `action="https://....sibforms.com/serve/..."`;
   - the `data-sitekey="0x..."` value of the captcha.

**D. The seven emails and the automation**

10. **Campaigns → Templates:** create seven templates, `EN path E1` to
    `EN path E7`, each with the subject, preview text and body from
    `lesson-path-emails.md`. Sender Hyunok Jang,
    janghyunok@koreanischkurs.com. Buttons as written there.
11. **Automations → Create an automation → Custom**, name
    `EN lesson path`. Entry: **Contact added to a list** →
    `Koreanischkurs English`. Then: send E1 → wait 3 days → E2 → wait 2 days
    → E3 → wait 3 days → E4 → wait 3 days → E5 → wait 4 days → E6 → wait
    3 days → E7 → end.
12. Leave the automation **paused** until Claude has switched the form on and
    the test signup below has run; then activate it.

## What Claude does afterwards

- Puts the two values from step 9 into `src/site.ts`, builds, checks, pushes
  (on the owner's yes, because a push deploys).
- Checks that the form appears on `/`, `/join/`, `/course/` and every lesson,
  and that a page nobody touches still loads nothing from another host.
- Runs one real signup with an address the owner names: the confirmation
  email arrives, its button lands on `/thank-you/`, the contact appears in
  `Koreanischkurs English` as confirmed, and E1 arrives once the automation
  is active.
- Unknown until that test: whether Brevo's captcha key accepts hyunokjang.com
  as the page's address. If it fails there, the fix is in Brevo's captcha
  settings, not in the site.
