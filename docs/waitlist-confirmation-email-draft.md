# Waitlist confirmation email: what happens today, and a draft

## What happens after someone submits (read from code and config, nothing sent)

1. The form posts JSON to `POST /api/subscribe` (`src/app/api/subscribe/route.ts`) with email, first name, ZIP, industry, language and a source tag. The Field Ready waitlist uses `signup-v01-beyond-ready`, the same tag as `/sign-up?for=beyond-ready`.
2. Honeypot, rate limit (6 per hour per hashed IP) and a moderation screen run first. Each of those returns a fake success so bots learn nothing.
3. The lead is written to the Postgres `subscribers` table before anything else. That table is the system of record. Industry and language have no column, so they are stored inside the `message` column ("Industry: ..., Language: ...").
4. A staff notification email (Resend, `CONTACT_NOTIFY_*` env vars) goes out only for inquiry sources or when the person wrote a message. A waitlist signup has no message, so nobody is emailed.
5. The lead is upserted to the Mailchimp audience as `subscribed` with FNAME, PHONE, SOURCE, SEGMENT, ZIP and COMPANY. Industry and language do not reach Mailchimp.
6. If Mailchimp fails but the database write worked, the visitor still sees success (`pendingSync`) and the row keeps a `sync_error`. Only if both fail does the API return 500.

## Does the person get a confirmation email today?

Not from this code. Nothing in the site sends one to the person who signed up. Mailchimp could send a welcome through an audience automation, but that lives in Mailchimp and cannot be checked from the repo. `src/v01/content/signup.ts` records that the team's systems do not yet send a welcome.

## What the page says today

- Success, in place on the program page: "Thanks for signing up for Field Ready." then "We will be in touch when the January cohort opens. Keep reading, there is more below."
- Error (network failure or non-200): "Something went wrong. Please try again." The form stays on screen with what the person typed.

## Draft email (not built, not sent)

Subject: You're on the Field Ready list

Hi {first name, or "there"},

Thanks for signing up for Field Ready. You're on the list for the January cohort.

Field Ready is eight free weeks. You bring a real task from your work, and you leave having built one thing that makes it better and knowing how to judge what AI hands you.

We'll email you when enrollment opens, with the dates and how to claim your seat. Until then there's nothing you need to do. If you want to look around, the program page has the weekly plan and the questions people ask most.

Beyond Code Collective

(Footer: "You got this because you signed up at wearebcc.org. Unsubscribe any time.")

## What it would take to send it

The site already has Resend (`resend` package, `src/lib/notify.ts`) and a verified sender used for staff notices. Two options:

- Send from `/api/subscribe`, after the Postgres write, for source tags that start with `signup-v01-beyond-`. About 25 lines plus a template. Needs a `from` address for people-facing mail (the current `CONTACT_NOTIFY_FROM` is "BCC Website <noreply@...>") and a reply-to the team reads. Failures must be logged and never change the response, like `notifyInquiry`.
- Or a Mailchimp automation on the SOURCE merge field, with no code. The copy above goes into the automation. This also gives unsubscribe handling for free.

Fonz picks the copy and the route before anything is built.
