# Standalone version of the portfolio site

`index.html` + `athlete-app-redesign.png` are a plain-HTML copy of the live portfolio page. They work on any web host, without Claude. Use this when you want the site on your own domain (for example blakecriscuolo.com), which looks more professional in emails than a claude.ai link.

## Putting it online (free hosting, about 10 minutes)
1. Make a free account on a static host such as Netlify, Cloudflare Pages or Vercel. Check each one's age rules in its terms; if it needs you to be 18, have a parent own the account.
2. On Netlify, open "Add new site → Deploy manually" and drag this whole `site-static` folder in. You get a free address right away.
3. Optional: buy a domain (usually about $10–$20 a year) and connect it in the host's domain settings.

## Keeping it in sync
The live Claude page is the main copy. After editing it, ask Claude to regenerate this folder from `site-source/`.

Notes:
- Fonts load from Google Fonts, so the page needs internet to look right.
- The demo buttons open an email to BlakeCriscuolo52@gmail.com.
