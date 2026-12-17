# The Whole Element — website

Static site for GitHub Pages (no build step).

```
index.html        Home page
menu.html         This week's menu + order basket
data/menu.js      ← THE ONLY FILE YOU EDIT EACH WEEK
css/style.css     Design (colours are at the top)
js/main.js        Behaviour (no need to touch)
assets/           Logo, favicon, hero photo
```

## Deploy
Copy everything into the root of your GitHub Pages repo (replace the old files), commit, push.

## Every week: update the menu (about 5 minutes)
1. On GitHub, open `data/menu.js` and click the pencil (Edit) icon.
2. Update the top block: `weekLabel`, `orderBy`, `cookDay`, `delivery`, `intro`.
3. For each dish, edit: name, category, base, cuisine, description, plants, tags, price.
4. Remove dishes you aren't cooking (delete the whole `{ ... },` block) or copy one to add a new dish.
5. Set `soldOut: true` when something sells out.
6. Commit. The site updates in about a minute.

### How to write a dish
- **name** — the dish name. Keep it short and appetising.
- **category** — one of: "Stews & Curries", "Grains & Bowls", "Soups & Broths", "Sides".
- **base** — "Chicken bone broth", "Fish bone broth", "Vegetable broth (vegan)" or "None (plant-based)".
- **cuisine** — e.g. "Thai-inspired", "Moroccan".
- **description** — 1–2 sentences: main ingredients, how it tastes, how it feels.
- **plants** — every different vegetable, herb, spice, legume, grain, nut or seed. The site counts the unique ones across the whole menu and shows progress to 32 automatically.
- **tags** — e.g. "Vegan", "Gluten-free", "Dairy-free". These power the menu filters. Only tag what's definitely true.
- **price** — a number, no $ sign.

Allergen note: please double-check tags and ingredients each week. Customers rely on them.

## SEO & marketing
SEO tags, structured data, sitemap and robots.txt are already included. Follow `MARKETING-CHECKLIST.md` to set your real web address and get listed on Google.

## Other edits
- Email, phone, location, Instagram: top of `data/menu.js`.
- Colours: `:root` variables at the top of `css/style.css`.
- Orders and enquiries open the customer's email app (works on GitHub Pages with no server). For form submissions straight to your inbox, connect Formspree or Getform later.
