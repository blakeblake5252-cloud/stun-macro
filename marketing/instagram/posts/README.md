# First Instagram posts, ready to upload

Made Dec 9, 2026 for @builtbyblakec. Every slide is 1080×1350, Instagram's tallest feed size; the Reel cover is 1080×1920. Cameron gave the OK to use their name, quote and app screenshot.

**Before the first post:** change the bio to the one in `../README.md`. Right now it still describes a real-estate video business.

## Post in this order, then pin posts 2, 3 and 1

Instagram shows newest first. Posting in this order puts the app redesign at the top of your grid.

### Post 1: Reel "What I do" (`post-1-reel/`)
You film this one: 20–30 seconds, phone held vertically, near a window. The script is in `../../instagram-launch-plan.md` (Post 1). Use `post-1-reel/cover.png` as the Reel's cover (Edit cover → Add from camera roll).

If you'd rather not film yet, skip it and post 4 first. Come back to the Reel when you're ready.

**Caption:**
```
Your program deserves to look as elite as your athletes. 🏀⚽🏈

I'm Blake. I build websites, athlete apps and highlight videos for youth basketball, football and soccer programs.

How it works:
→ I build you a free demo first
→ You see your program's new look before paying anything
→ If you love it, the full version is ready in about 4 days

Coaches and program directors, DM me "DEMO" and I'll put one together for you.

#YouthSports #YouthBasketball #YouthSoccer #YouthFootball
```

### Post 2: Carousel, the athlete app redesign (`post-2-app-redesign/`, 7 slides)
Upload 01 to 07 in order. Pin it.

**Caption:**
```
My first paid project: a full UI redesign of an athlete performance app.

Cameron Brooks, the founder, came in with a rough idea. I built a free demo first so Cameron could see the direction. Cameron said yes, and I redesigned the whole interface in Figma, using Mobbin for research and AI tools to move fast.

Turnaround: 2 days.

It's not a youth program site, but it's the same process I use for every program: demo first, then build fast and sweat the details.

Swipe to see it. Want to see what this could look like for your program? DM me "DEMO."

#AppDesign #WebDesign #UIDesign #YouthSports
```
Tag Cameron's account on slide 1 if they have one and are OK with it.

### Post 3: Cameron's testimonial (`post-3-testimonial/`, 2 slides)
The full quote, word for word, split across 2 slides. Pin it.

**Caption:**
```
This is the message that made me start this business for real. 🙏

Cameron Brooks, founder of an athlete performance app, after I redesigned their app's interface.

Every program I work with gets the same thing: a free demo first, then real time and effort in every detail.

Thank you, Cameron.

#SmallBusiness #AppDesign #WebDesign
```

### Post 4: Carousel "6 things every youth program website needs" (`post-4-six-things/`, 8 slides)
The phone mockups show a made-up program, "Northside Soccer", so no real program is used as an example.

**Caption:**
```
Your website is the first impression for every new family. Here's what I look for on every youth program site:

1. Registration in one tap
2. Tryout and season dates right on the home page
3. Built for phones first
4. Teams and age groups, clearly laid out
5. A contact option someone actually checks
6. Highlights that show your culture (shared with permission)

Save this for your next site update. Or DM me "DEMO" and I'll show you what it could look like for your program.

#YouthSports #YouthBasketball #YouthSoccer #WebDesign
```

## After posting
- Pin posts 2, 3 and 1 (··· → Pin to profile).
- Tell Claude "posts are up". The daily emails then add "Instagram: @builtbyblakec" to the signature.
- Posts 5–12 are planned in `../../instagram-launch-plan.md`: 2 a week.

## Editing a slide
The slides come from `source/posts.html`. Edit the text there, then from the `source/` folder run `node render-posts.js <output folder>`. It needs Playwright and an internet connection for the fonts (Barlow Condensed and Figtree).
