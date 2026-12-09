# Good morning, Blake. Here's what happened overnight.

Everything is saved in your project on the branch `claude/high-ticket-offer-discovery-cd9i9c`. **No emails were sent.** They're all written and waiting for you.

## Do these first (about 45 minutes)

1. **Change the password you pasted in chat** (Google account settings). It's saved in the chat history.
2. ~~Send Day 1~~ **Done Dec 8:** emails 1–5 went out from BlakeCriscuolo52@gmail.com and are logged in `outreach/tracker.csv`. **Next:** Day 2 (emails 6–10) on Wednesday, Dec 9, between 8 and 10am, with a mailing address on the last line (Day 1 had none). Open each email's "Check" links first; the research tools couldn't load program websites overnight. Follow up on Day 1 on **Fri, Dec 11**, and again on **Thu, Dec 17** if there's still no reply (templates in `outreach-kit.md`, section 4). Ask me to make each day's emails into Gmail drafts.
3. **Email the Tennessee State Soccer Association** about attending their annual meeting, by Dec 10. Search results say registration closes **Dec 17**; confirm it on their site. The draft is at the bottom of `first-emails.md`.
4. **Set up Instagram** (`marketing/instagram/README.md`). Use the green profile picture, then post the first 3 posts from `marketing/instagram-launch-plan.md`. Coaches will tap your profile when your emails land.
5. ~~Message Cameron~~ **Done Dec 9:** Cameron said it's fine to use their name, quote and app screenshots. Keep a screenshot of that message in your records. The app posts in the Instagram plan are now OK to post.

## What's ready for you

| What | Where |
|---|---|
| **21 personal first emails + 3 Instagram DMs**, in send order (5 a day over 5 weekdays), plus 1 email and 1 DM on hold until those programs confirm a 2026–27 season. A second pass checked every email against its sources and fixed it (`email-review.md` lists what changed and why). | `outreach/overnight/first-emails.md` |
| Verified contacts for your first 20 programs (12 published emails, each with a source link) | `outreach/overnight/contacts-existing.md` |
| 25 new programs (Clarksville, Gallatin, Lebanon, Smyrna, Spring Hill, Franklin and more) | `prospects/new-prospects-2026-12.md` |
| Contacts for the new programs, plus 6 more basketball leads | `prospects/new-prospects-contacts.md` |
| Tracker with all 51 programs, channels and priorities | `outreach/tracker.csv` |
| When to pitch each sport, competitors, events, referral partners, add-on ideas, 30-day plan | `research/market-and-timing.md` |
| Business setup: license, payments, taxes, what a parent signs | `business/setup-checklist.md` |
| Instagram name, bio, profile picture, first 12 posts | `marketing/instagram/`, `marketing/instagram-launch-plan.md` |
| Case study of the app redesign | `marketing/case-study-athlete-app.md` |
| Follow-up, closing, referral and testimonial scripts | `marketing/referral-and-followup-scripts.md` |
| Sample recruiting profile page (made-up player, labeled as a sample) | https://claude.ai/artifact/KXQazUvwUhsdEZTVumKwdi · source in `samples/recruiting-profile/` |
| Sample spring registration page for a made-up rec soccer league: deadline countdown, age-group finder for the new Aug–Jul groups, season dates, fees. Show it to rec leagues (Stones River, One Goal, Gallatin) as "yours in 4 days" | https://claude.ai/artifact/8AkzAPGqcqh7anG1UJHerX · source in `samples/spring-registration/` |
| Your site as plain HTML, ready for your own domain | `site-static/` (instructions in its README) |

## Changes to your website
- Your email is on every button.
- The app screenshot is in Recent work.
- **New FAQ:** "Questions coaches ask" (7 questions: TeamSnap/LeagueApps, the free demo, what you need from them, payment, ownership, kids' photos, changes later).
- The Monthly Plan now says exactly what it includes (highlight videos, seasonal tryout and registration pages, updates, support).
- Removed the broken "@[YOUR INSTAGRAM]" link. Send me your handle and I'll add it back.

## Things I found that you should know
- **Many "no website" programs have one now.** Gallatin SC, Mt. Juliet Bears, Blackman, Stewarts Creek, BRIGADE, Stones River and Donelson Hermitage all moved to their own domains. Their emails pitch highlight videos or an app instead of a new site.
- **Not confirmed active for 2026:** Rockvale, Bordeaux Eagles, Clarksville Kings 7v7 and Smyrna. Check before contacting them.
- **What the email review changed:** each email now has your mailing-address line, says "only with families' permission" wherever kids' video is mentioned, and avoids lines like "I've been working with programs in your town" that would suggest past clients you don't have. Out-of-date details were removed or turned into a "check first" note (the Tempo merger date, BRIGADE's 2025 tryout dates, Blackman's sign-ups, Franklin's camp). The openings vary, so no two emails read like the same template.
- **Timing:** rec soccer and flag football registration is open right now. Basketball tryouts start in late January. Youth tackle football registration opens around Feb 1. Club soccer tryouts are in May. Pitch in that order.
- **Your best line against TeamSnap and similar tools:** "Keep your registration where it is. Every button on my site points to it." Coaches don't want to switch systems.
- **Business license:** under $3,000 a year you likely don't need one. From $3,000 you need a $15–$30 license from the Davidson County Clerk. Your second Founding client crosses that line. The email to ask the Clerk is in the setup checklist.
- **Payments (decided: Stripe, PayPal, Venmo and Cash App):** each one needs a parent as the account owner. Stripe lets you sign up at 13, but a parent takes over before you can get paid. Venmo and Cash App must be business accounts, not personal ones. Setup steps and a "How to pay" block for invoices are in `business/setup-checklist.md`, section 1.5.
- **Ask an accountant:** Tennessee may charge sales tax on custom software (the app part). Website design is not taxed. Also ask whose income it is for taxes if the payment account is in a parent's name.
- **Fixed:** the launch checklist said to ask for testimonials "only if things went well." That conflicts with your founding deal and FTC rules, so it now says to ask every client.
- **Hold off on a Google Business Profile.** Google wants businesses that meet customers in person. Details are in `marketing/google-business-profile.md`.

## Decisions for you
1. **Mailing address: decided Dec 9.** It's stored only in the scheduled task (the repo is public, so it isn't written here) and goes on every automated email.
2. ~~Which payment setup~~ **Decided:** Stripe, PayPal, Venmo and Cash App, all owned by a parent, all paying out to one business account. Set them up with a parent before your first invoice.
3. **Own domain:** about $10–$20 a year for blakecriscuolo.com or similar. With it, your emails can link to a real site instead of a private Claude page.

## Notes
- Both sample pages are private until you share them from their page on claude.ai (Share button). Share them before you put the links in emails.
- No pull request was opened.
- **Day 1 is sent** (Dec 8, confirmed in Gmail Sent; the mailing-address line was deleted, not filled in). Ask me each morning to turn that day's emails into drafts in BlakeCriscuolo52@gmail.com.


## Automation (set up Dec 9)
A scheduled task sends the outreach emails every weekday at 9:40am Central: replies are checked first, then follow-ups, then 5 new first emails. Once the written list runs out, it finds new programs. It never answers a coach for you; you get a push notification instead. Weekends and Dec 24–Jan 1 are skipped. How it works: `outreach/automation/DAILY-RUN.md`. To stop it, tell Claude "stop the daily emails".
