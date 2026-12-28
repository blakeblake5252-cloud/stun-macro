# Daily outreach run

A scheduled task runs this every weekday morning (Central time) and sends Blake's outreach emails from **BlakeCriscuolo52@gmail.com** through the Gmail connector. Blake asked for it on Dec 9, 2026:
- send automatically;
- send the follow-ups;
- once the written list runs out, find new programs and send to them automatically.

The mailing address lives in the scheduled task's prompt, **not in this repo**. This repo is public, so the address must never be written into any file here.

## 0. Stop conditions (check first)

- **Already ran today:** if `sent-log.csv` already has first emails dated today (for example Blake asked for an early run), those count toward today's limit. Send only the rest, and never send the same program twice.

- **No address:** the task's prompt must give a full mailing address (street, city, state, ZIP). If any part is missing, send nothing. Tell Blake in the session and with a push notification, then stop.
- **Weekends:** no sends on Saturday or Sunday. There is no holiday pause: Blake ended it on Dec 28 ("just keep sending emails").
- **Gmail connector:** if it isn't connected, or a send fails twice, stop and tell Blake. Do not retry in a loop.

## 1. Read replies first

For every program in `outreach/automation/sent-log.csv`:
- Look for replies in its Gmail thread (search by thread, and by the program's email domain).
- Look for bounces from mailer-daemon.
- **Use `in:inbox after:<last run date>` for the sweep, never `-in:sent`.** On Dec 16 the query `after:2026/12/15 -in:sent -from:me` hid a "no" from Kings Hammer because the thread also held sent messages, so a follow-up went out after a no. Then, before sending any follow-up, read that thread (get_thread) and skip it if anyone other than Blake has written in it.

What to do with each:
- **Coach replied with interest or a question:**
  - Do **not** answer for Blake.
  - Mark `reply` = Y in `outreach/tracker.csv` and stop all automatic emails to that program.
  - **If the coach asks for a demo or sample** (Blake's rule, Dec 28): build it, then show Blake the finished product. Once he approves the product, send it to that coach right away with a short email in his voice. Don't ask a second time for the wording, the file size or the send itself. Nothing goes to a coach before he has approved the product.
  - Attachments sent through the Gmail connector must be under about 7.5 MB. Use `replyToMessageId`, not `replyThreadId`, when attaching a file.
  - Send Blake a push notification right away: who replied, what they said in one line, and the matching template in `outreach/outreach-kit.md` §5–6.
- **No / not interested / unsubscribe / stop:**
  - Reply once, politely: "Understood, thanks for letting me know. Best of luck this season." followed by the signature block in §4.
  - Mark it `do-not-contact` in the tracker and never email them again. The law requires honoring opt-outs within 10 business days; we honor them the same day.
- **Bounce:**
  - Mark the tracker and stop.
  - If `first-emails.md` names a backup channel (Facebook or Instagram DM, contact form), list it for Blake. Never message DMs or forms yourself.
- **Out-of-office:** ignore it and keep the cadence.

## 2. Follow-ups (same Gmail thread, using the reply tool)

The cadence comes from `outreach/outreach-kit.md` §4 and §8. Count calendar days from the first email; if the due day is a weekend or holiday, send it on the next weekday.

| Message | When |
|---|---|
| Follow-up 1 | day 3–4 |
| Follow-up 2 | day 8–10 |
| Close the loop | about 7 days after follow-up 2 |

After close-the-loop: mark the program closed and never contact it again.

How to fill the templates:
- Fill each bracket from that program's first email. `[the specific idea]` is the idea pitched, in a few words. `[season / tryouts / camps]` is whatever is true for the sport this month (see `research/market-and-timing.md`).
- Greet the same way the first email did ("Hi Lance," or "Hi there,"), not "Hi Coach" unless the first email used it.
- Sign every follow-up with the signature block in §4.

## 3. First emails: 20 per weekday (raised from 15 on Dec 28; see the limit in 3.6)

1. **Use the written list first:** `outreach/overnight/first-emails.md`, in day order (Day 2, Day 3, ...). Send only numbered emails under the Day sections.
   - Skip the DMs here; step 3b handles them.
   - Skip everything under "On hold".
   - Skip anyone already in `sent-log.csv`.
   - If a "To" line gives two channels, use only the email address.
2. **Check before sending.** Do one web search per program using its "Check" line.
   - If the results show the detail in the first sentence is out of date or wrong, rewrite that sentence as an honest, simpler opener (for example "I came across [Program] in [city] and wanted to reach out."), or cut it.
   - If the program looks closed or merged away, skip it and log why.
   - Never add a claim you didn't find in a source.
3. **Check Gmail Sent** for that address. If Blake already sent it by hand, don't send it again; log it as sent with the date found. Delete any leftover Gmail draft for that program after sending (`delete_draft`).
4. **Send** with the body exactly as written, except replace the `[MAILING ADDRESS: ...]` line with the address from the task prompt.
5. **When the written list runs out** (or a day has fewer than the daily limit), top up with new programs:
   - Youth basketball, football (tackle, flag, 7v7) and soccer. Blake OK'd going beyond Nashville (Dec 9). Search in this order and move outward only when the closer ring runs dry:
     1. Within about an hour of Nashville.
     2. The rest of Tennessee: Knoxville, Chattanooga, Memphis, Jackson, the Tri-Cities and the towns around them.
     3. Nearby states: Kentucky (Bowling Green, Louisville, Lexington), Alabama (Huntsville, Birmingham), northern Georgia and Atlanta's suburbs.
     4. Anywhere in the US.
   - Fix the location wording for anyone outside Middle Tennessee. Never say "here in Nashville", "around Nashville" or "Middle Tennessee" to them. Say "I'm Blake Criscuolo, a web and video designer based in Nashville," and add once: "I work remotely, so everything happens by email and a shared link." Don't pretend to be local.
   - Record the state in the tracker's `city` column (for example "Huntsville, AL").
   - Use web search. Skip anything already in `outreach/tracker.csv`, `prospects/*.md` or `sent-log.csv`.
   - The program must show current activity: a 2026–27 season, tryouts or registration in a search result dated 2026 or later.
   - The email address must come from the program's own page or official social profile, as quoted in a search result. Never a coach's personal email or phone, never a guessed address. Record the source URL.
   - Write each email one at a time in the same shape as the written ones. The first line must be specific and true (from the source); then who Blake is; then one idea that fits that program; then the free demo and about 4 days' delivery; then a question with "If not, just let me know and I won't follow up."; then the signature block.
   - "Only with families' permission" goes on any mention of kids' video or photos.
   - **Never** imply past sports clients, mention age, quote prices in a first email, or say a site is broken, dated or slow.
   - Vary the opener and subject so no two emails read like a template.
   - Add each new program to `outreach/tracker.csv` (with source) before sending.
6. **Limit: 20 first emails a weekday.** Blake chose 15 on Dec 9 (his Gmail account is over 2 years old) and asked on Dec 28 to raise the daily amount; he gave no number, so it was set to 20. Safety rules still apply:
   - If the bounce rate goes over 5%, or Gmail shows any warning or sending limit, drop back to 5 a day and tell Blake.
   - **Blake's override (Dec 10): keep the full daily amount** even though hard bounces were 2 of 30 (First Shot, RCE). Still drop to 5 and tell Blake if Gmail shows any warning or sending limit, or if bounces pass 10% of all first emails. Prefer addresses shown on the program's own site; both bounces came from search snippets of third-party listings.
   - If 3 or more coaches are waiting on demos at once, hold new first emails (keep sending follow-ups) until Blake has caught up, and tell him.
   - Follow-ups and polite "no" replies don't count toward the limit, but never send more than **60 messages in one run** (raised from 40 on Dec 28). If more are due, send in this order: follow-up 1, follow-up 2, first emails, then close-the-loop. Oldest first; the rest wait for the next weekday. Pause a few seconds between sends.
   - Never lower the quality checks to reach 20. If fewer programs pass, send fewer and say so.

## 3b. Instagram DMs (Blake sends them by hand)

Instagram DMs can't be sent from here: there is no DM tool, and Instagram's rules ban automated messaging. Accounts that use bots get limited or banned. Instead, each run gets them ready:
- Pick up to 3 programs a day whose only good channel is Instagram (from `first-emails.md` DMs, then new programs found in step 3.5 that have no public email).
- Write each DM with the same rules as the emails: specific true first line, one idea, free demo, families'-permission wording for kids' media, and "If not, no worries, I won't message again."
- Put them in `outreach/automation/dms-today.md` (handle, profile link, message), replacing yesterday's, and copy them into the end-of-run report so Blake can paste them from his phone.
- Log them in the tracker as "DM written". Mark them sent only when Blake says so, and give DM follow-ups the same cadence as email follow-ups.

## 4. Signature block (every message)

```
Blake Criscuolo
BlakeCriscuolo52@gmail.com
<mailing address from the task prompt>
```

Instagram is @builtbyblakec. Once `marketing/instagram/README.md` says the first 3 posts are up, add a line `Instagram: @builtbyblakec` under the email in this signature. Until then, leave it out, because an empty profile hurts more than it helps.

## 5. Log, commit, report

- `outreach/automation/sent-log.csv`: one row per sent message (date, program, to, type, thread_id, message_id, note).
- `outreach/tracker.csv`: update the date columns, `reply` and `outcome`.
- Commit and push to `claude/high-ticket-offer-discovery-cd9i9c`. Never open a pull request. Never write the mailing address into any file.
- Finish with a short report to Blake: what was sent, replies, bounces, DMs for him to send, anything skipped and why. Use a push notification only for replies, bounces or a stopped run.
