# Demo starter kits

Three ready-made demo websites, one per sport. When a coach replies "yes, show me", copy the right kit, change one block of settings at the top of the file, and send the link. Aim for 30 minutes.

| Kit | File | Look |
|---|---|---|
| Soccer club (rec + travel) | `soccer-club/index.html` | Club crest, kit stripes, a season timeline, an age-group finder and a game list you can filter by team |
| Youth football + cheer | `football-cheer/index.html` | Night-field hero, a scoreboard countdown, football and cheer as equal halves, game-day kickoff times |
| AAU / travel basketball | `basketball-club/index.html` | Clean and sharp, with court lines, a tryout countdown clock, a Boys/Girls team switch, an event schedule and a sample player profile card for recruiting |

Each kit is one HTML file. It has no photos, no libraries and no setup. Fonts come from Google Fonts, and the page falls back to built-in fonts if they don't load.

---

## Coach said yes: demo sent in 30 minutes

### Minutes 0 to 10: look up the program

Use only the program's **public** pages: its website, its registration page and its official social accounts. Write down:

- [ ] **Exact program name**, the short name people use, and initials for the logo (for example "RSC")
- [ ] **Two team colors.** Take them from the logo or uniforms: screenshot the logo, then use any color-picker tool to get the hex codes (like `#0A4F6E`)
- [ ] **The registration link they already use** and the platform it runs on (TeamSnap, LeagueApps, SportsEngine, a Google Form...). Copy the exact URL
- [ ] **Key dates:** registration open and close, tryouts, first practice, opening day, season end
- [ ] **Age groups or teams, and fees**, if they're posted
- [ ] **Where they play** (field or gym name and address)
- [ ] **Public contact email and phone**, only the program's official ones (rule 9 in the outreach kit: never personal numbers or emails)
- [ ] **Coach or board names**, only if the program lists them publicly. Otherwise keep the sample names

If you can't find something, leave the sample value. The sample notice at the top of the page tells the coach those parts are placeholders.

### Minutes 10 to 22: copy the kit and edit the settings

1. Make a copy of the kit folder and name it after the program, for example `Demos/oak-hill-fc/index.html` in your own documents folder (keep program-specific copies out of this repo). Never edit the original kit.
2. Open the copy in a text editor (VS Code is free). At the very top is a block that starts with `const PROGRAM = {`. **That block is the only part you change.** Everything on the page is built from it.
3. Change these fields, in this order:

| Field | What to put | Kits |
|---|---|---|
| `name`, `shortName`, `initials` | Program name, short name, 1 to 4 letters for the logo | all |
| `primaryColor`, `accentColor` | The two hex codes. Text colors adjust automatically so they stay readable | all |
| `registrationUrl`, `registrationPlatform` | Their **existing** sign-up link and the platform name | all |
| `registerLabel`, `season` | For example "Register for Fall 2027" and "Fall 2027" | all |
| `registrationDeadline` / `firstGame` / `countdownTo` | The date the countdown counts to | soccer / football / basketball |
| `city`, `state`, `tagline` | One sentence on what the program is about, in their words if you can | all |
| `email`, `phone`, `social` | Official program contacts only | all |
| `dates` | Key dates as `"YYYY-MM-DD"` | soccer, football |
| `rec.groups`, `travel.groups` | Age groups with birth months (`"2016-08"`), format, practice, fee. The age-group finder reads these | soccer |
| `football.divisions`, `cheer.squads`, `cheer.competition` | Divisions, squads, fees, tryout date | football |
| `tryouts`, `teams`, `events` | Tryout sessions, teams by grade, weekend events | basketball |
| `fixtures` / `games` | Upcoming games, if they're posted | soccer / football |
| `coaches`, `board`, `footballStaff`, `cheerStaff` | Names and roles if public. Otherwise keep the samples | all |
| `faq` | Swap in anything their parents clearly ask about | all |
| `sampleNotice` | Keep it on. Edit the name in it | all |

Typing tips:
- Keep every quote mark `"` and comma. Apostrophes inside text are fine (`"Can't wait"`).
- Dates are always `"YYYY-MM-DD"`. A past date is handled for you: the countdown switches to the "closed" message.
- Lists can be longer or shorter. Copy a whole `{ ... },` line to add an item, or delete one to remove it.
- **Page went blank?** A quote or comma is missing in the settings block. Open the browser console (F12 on a computer) to see the line number.

### Minutes 22 to 27: check it on a phone

- **Quick check on your computer:** open the file in Chrome, press F12, then Ctrl+Shift+M (Cmd+Shift+M on a Mac) and pick a phone size around 390 wide. Scroll the whole page.
- **On your real phone:** upload it privately (next step) and open the private link on your phone. Or, with the computer and phone on the same Wi-Fi, run `python3 -m http.server 8000` in the folder and open `http://<your computer's IP>:8000` on the phone.
- Check: the name fits, the colors look like theirs, **the Register button opens their real registration page**, the countdown makes sense, and there are no leftover sample names you meant to replace.

### Minutes 27 to 30: share it

Pick one:

- **Claude artifact:** ask Claude to publish the file as an artifact. Artifacts start private, only visible to you. Share the link only when you send the message to the coach.
- **Netlify Drop:** sign in to a free Netlify account first (so the site doesn't expire), go to app.netlify.com/drop and drag the program's folder onto the page. You get a link like `random-name.netlify.app`. Anyone with that link can open it, so don't post it anywhere. Rename the site to something plain like `oak-hill-fc-demo`.

**Keep the demo private until you send the link**, and send it only to the coach who asked. Don't post it on your own social accounts or portfolio unless the program says yes in writing. If they say no thanks, take the site down.

Your message can be short: "Here's the demo for [Program]: [link]. Your registration stays exactly where it is. The Register button goes straight to your [platform] page. Dates and fees marked as samples are placeholders until you send me the real ones."

---

## Rules for every demo

1. **Sample stays obviously sample.** Anything you didn't confirm (names, fees, dates, games, stats) keeps the sample notice at the top until the coach gives you the real information. Never present made-up details as the program's real ones.
2. **Never pull kids' photos or clips from the internet**, not even from the program's own public pages. Photos and video stay as placeholders ("Your team photo", "Your highlight video") until the program sends media and confirms in writing that it holds parent permission for every athlete in it. See `client-kit/kids-media-and-data-guide.md`, Part A.
3. **The basketball player card stays "Sample Player"** in a demo. A real player profile needs the program's written confirmation of a parent's OK. Even then, use first name and last initial, never put school, town and age together, and never show a player's personal contact details. College coaches contact the club, never the player.
4. **Use the program's real registration link.** The selling point is "keep your registration where it is". Never build a new sign-up form or collect payments or family information in a demo.
5. **Highlight video:** `youtubeId` stays `""` in a demo, which shows the placeholder. Only fill it in with a video the program sent you and has permission to post.
6. **Official contacts only.** Use the program's public email and phone, never a coach's personal ones.
7. **Keep the "Demo for [Program] · built by Blake Criscuolo" line** in the footer. It's small on purpose.

---

## What's in each kit

All three have a sticky header with a Register button, a hero with one big registration or tryouts button, a countdown, upcoming dates, programs or teams with ages and fees, a schedule, a highlight-video slot, coaches or staff, FAQ, contact and a footer.

- **Soccer:** an age-group finder (parent picks birth month and year and sees the rec group and the travel group with fees), rec and travel side by side, and a game list you can filter by team.
- **Football + cheer:** a "Football or cheer" split near the top. Cheer has its own section with squads matched to football divisions, a competition squad with its tryout date, what the fee covers and stunting safety. Game days show kickoff times by division, and cheer competitions appear in the schedule.
- **Basketball:** tryout sessions laid out like tickets, a Boys/Girls switch for teams, an event schedule that flags events college coaches attend, and a sample player profile card (number, measurables, stats, privacy note, and a "Contact the club director" button).

Colors: the page works out readable text colors from any two colors you pick. It was tested with yellow and navy, and with white and light gray. Very long names shrink to fit. Pages were checked at 390 px (phone) and 1440 px (desktop) wide.
