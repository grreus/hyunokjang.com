# The worksheet signup in Brevo

The form on the course pages (`src/components/CourseSignup.astro`) posts to a
Brevo subscription form, the same way koreanischkurs.com posts its Lernpfad
form. The site shows no form until `BREVO_FORM_ACTION` and `TURNSTILE_SITEKEY`
in `src/site.ts` are filled in, because a form that cannot deliver would drop
signups silently. Both values are public (they sit in every page's HTML); no
API key or password is involved.

The Brevo clicks are the owner's. Claude fills in the two values, builds,
checks, and after the switch runs one real signup with an address the owner
names.

## Click list for the owner

In Brevo, in the Koreanischkurs account:

1. **Contacts, Lists.** Open the Koreanischkurs English list (create it if it
   does not exist yet: name `Koreanischkurs English`). Nothing to change.
2. **Contacts, Forms, Create a subscription form.** Name it
   `hyunokjang.com worksheets (EN)`.
3. **Build step.** Keep the Email field (required). Add the `FIRSTNAME`
   field, label `First name`, not required. Add an opt-in checkbox with this
   text, word for word:
   > Yes, send me the worksheets and the lesson path, and after that more
   > emails about new lessons, learning material and my English course. I can
   > unsubscribe at any time.
4. **Build step, Captcha.** Switch the captcha on (Brevo uses Cloudflare
   Turnstile).
5. **Settings step.** Form language English. Add the contacts to the
   Koreanischkurs English list only.
6. **Confirmation step.** Choose **Double opt-in**. Sender: Hyunok Jang,
   janghyunok@koreanischkurs.com. Use an English confirmation template
   (Claude drafts the text if you want one). Redirect after confirmation:
   `https://hyunokjang.com/thank-you/`.
7. **Success step.** If Brevo offers a redirect after the form is sent, set it
   to `https://hyunokjang.com/thank-you/` too.
8. **Share step, Embed (HTML code).** Copy two things into the chat:
   - the address in `action="https://....sibforms.com/serve/..."`;
   - the `data-sitekey="0x..."` value of the captcha.
9. **Automations.** One automation: start when a contact is added to the
   Koreanischkurs English list (after confirmation), first email "Your
   worksheets" with the worksheet links. Claude drafts the email text and the
   links; you paste them and switch it on.

## What Claude checks afterwards

- The form appears on `/course/` and on every lesson page, and posts to the
  address from step 8.
- A page nobody touches loads nothing from another host (`npm run check`).
- One real signup with an owned address: the confirmation email arrives, the
  confirmation link lands on `/thank-you/`, the contact appears in the list as
  confirmed, and the worksheet email arrives.
- Unknown until that test: whether Brevo's Turnstile key accepts
  hyunokjang.com as the page's address. If the test fails there, the fix is
  in Brevo's captcha settings, not in the site.
