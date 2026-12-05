# Athenian Room website concept

A concept redesign for Athenian Room, 807 W. Webster Ave, Chicago. Built by Jason Kemp to show what a new site could do. It is not the restaurant's live site (that is athenianroom.net). Nothing here takes an order, books a table or charges anyone.

Every page shows a concept note, and the page is marked `noindex` so search engines skip it.

## What the concept shows

- A carryout ticket. Customers tap menu items, the ticket adds them up (including the 50 cent carryout charge on Athenian Dinners), and they send it or read it over the phone. The phone stays the way orders are confirmed.
- Phone number, cash only and today's hours on the first screen, with a call bar fixed to the bottom on phones.
- A menu with section buttons instead of one long scroll.
- A demo staff inbox at `#/admin` where tickets and questions land.

## Folder map

```
index.html      All pages. Each <section data-route="..."> is one page.
css/site.css    All styles. Colors and fonts are the variables at the top.
js/site.js      Hours, menu, ticket, forms, inbox and page switching.
img/            Photos and the two "before" screenshots, as webp.
.nojekyll       Empty file you add in the repo. Tells GitHub Pages to serve the folder as is.
README.md       This file.
```

Pages use hash links (`#/menu`, `#/order`, `#/story`, `#/visit`, `#/admin`), so there is nothing to configure on the server. All paths are relative, so the site runs from a GitHub Pages project URL.

## How to edit

- **Hours:** `HOURS` at the top of `js/site.js`. Times are minutes after midnight (4:00 pm is 960). The open or closed line, the hours tables and the pickup times all read from it.
- **Menu and prices:** `MENU` in `js/site.js`. Prices are in cents. `fee: true` adds the carryout charge. `dineIn: true` shows "Dine in only" with no Add button.
- **Carryout charge:** `CARRYOUT_FEE` in `js/site.js`.
- **Phone, address, directions link:** search `index.html` for `7733485155`, `807 W. Webster` and `google.com/maps`.
- **Colors and fonts:** the `:root` block at the top of `css/site.css`.

## Where the facts came from (checked December 3, 2026)

- Address, phone, hours, cash only, "since 1972", menu items and prices: athenianroom.net (home, menu, contact and about pages).
- Address, phone, hours, open status, 4.5 stars and 1,202 reviews: the Google Maps listing.
- The two quotes on the Story page: The Infatuation review (updated November 5, 2025) and WTTW Check, Please! (episode premiered January 24, 2014). Both are linked on the page.
- Cross streets and CTA stations: Live Lincoln Park neighborhood guide.

Changes made to the menu text: fixed "sandwhich" and "Feta Cheese Cheese", and listed pita bread and tzatziki once (the current site lists them under both Starters and Salads).

Left off because the restaurant has not confirmed it: drinks from Glascott's next door, sidewalk seating, delivery, catering, sales tax, and the owner's name and family story.

## Photos to replace before launch

All five photos were taken from the restaurant's own public site for this preview. Replace each with an owner-supplied photo before launch.

| File | Shows | Note |
| --- | --- | --- |
| `img/chicken-kalamata.webp` | Chicken Kalamata Style | replace with owner-supplied photo before launch |
| `img/shish-kebob.webp` | Shish kebob on pita | replace with owner-supplied photo before launch. Low resolution. Caption says chicken breast; confirm. |
| `img/skirt-steak.webp` | Steak with Greek fries | replace with owner-supplied photo before launch. Very low resolution. Caption says Skirt Steak Alexandros Style; confirm. |
| `img/storefront.webp` | Sign and sidewalk on Webster | replace with owner-supplied photo before launch |
| `img/dining-room.webp` | Dining room with brick arches | replace with owner-supplied photo before launch |
| `img/before-home-phone.webp` | Screenshot of the current home page | concept panel only. Delete at launch. |
| `img/before-menu-phone.webp` | Screenshot of the current menu page | concept panel only. Delete at launch. |

There is no logo file. The name is set in type.

## Put it on GitHub Pages

1. Create a new public repo, for example `athenian-room`.
2. Push these files to the `main` branch, with `index.html` at the top level.
3. In the repo, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Add an empty file named `.nojekyll` at the top level (`touch .nojekyll`). It may not come along when the files are copied out of the preview.
5. The site appears at `https://<account>.github.io/athenian-room/` in a minute or two.

## Launch checklist

- [ ] Owner confirms every price, the hours and the menu wording.
- [ ] Replace all photos with owner-supplied ones. Delete the two "before" screenshots.
- [ ] Remove the concept strip, the footer concept note and the "About this concept" panel.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Add LocalBusiness (Restaurant) schema with the name, address, phone, hours and "cash only".
- [ ] Swap the demo forms for a real backend. Decide where tickets land (tablet, text or printer) and who confirms them.
- [ ] Put the staff inbox behind a real login. The demo has none and stores entries in the visitor's own browser. Jason has used Supabase auth for this on other sites.
- [ ] Decide how tax is shown on the ticket.
- [ ] Point athenianroom.net at the new site and update the website link on the Google Business Profile.
- [ ] Test on a phone: call button, directions, a full ticket from menu to inbox.
