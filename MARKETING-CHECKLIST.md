# Launch & marketing checklist — The Whole Element

## 1. Set your real web address (5 min, do this first)
Every file below contains the placeholder `https://www.yourdomain.com`. Use find-and-replace to swap it for your real address
(e.g. `https://yourname.github.io/reponame` or your custom domain) in:
`index.html`, `menu.html`, `sitemap.xml`, `robots.txt`.
Also update the email, phone and Instagram in `data/menu.js` and in the JSON-LD block at the top of `index.html`.
Note: if the site lives at `username.github.io/repo/` (not the root), change `/` in `site.webmanifest`, `404.html` and `robots.txt` links to match.

## 2. Get found on Google (free, biggest win)
1. **Google Search Console** (search.google.com/search-console): add your site, paste the verification tag into the commented line in `index.html`, then submit `sitemap.xml`.
2. **Google Business Profile** (business.google.com): create a profile for The Whole Element, category "Caterer" or "Meal preparation service", set Sydney as your service area, add your logo, food photos, the website link and weekly post updates. This is what shows you on Google Maps and "meal prep near me" searches.
3. **Bing Webmaster Tools**: import your site from Search Console in one click.
4. Ask early customers for a Google review. Reviews strongly affect local ranking.

## 3. Weekly habit (10 min)
- Update `data/menu.js` (menu, dates, plant list). The menu structured data for Google is rebuilt automatically.
- Post the new menu on Instagram with the site link in your bio and a "Order by Thursday 6pm" call to action.
- Email or message your regulars the same day.

## 4. Photos (the biggest conversion lift)
- Add real photos of each dish and sauce jar. Name files descriptively, e.g. `chicken-lemongrass-curry.jpg`, and always write alt text.
- Keep images under ~200 KB (use squoosh.app).

## 5. Tracking (optional)
- Google Analytics 4: uncomment and fill in the snippet near the bottom of `<head>` in `index.html` and `menu.html`.
- Use UTM links in Instagram/email campaigns, e.g. `...menu.html?utm_source=instagram&utm_medium=bio`.

## 6. Other marketing ideas
- Instagram Reels of the broth being made and plated; show the 32-plants counter each week.
- Local partnerships: yoga studios, gyms, physios, naturopaths, retreat organisers (link to your Catering section).
- QR code on packaging and flyers that links to `menu.html`.
- A "first order" offer or referral code, collected via the order email.
- Email list: start with a simple Mailchimp or Substack form link in the footer once you have regulars.

## 7. Check your work
- search.google.com/test/rich-results: paste your URL to confirm the structured data is valid.
- pagespeed.web.dev: check mobile speed.
- search "site:yourdomain.com" a few days after submitting to see which pages Google has indexed.
