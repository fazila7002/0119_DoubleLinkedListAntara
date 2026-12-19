# Ninetofine Studio

International creative studio selling interactive business tools and websites. Prices in USD, all content in English. Launch target: before Christmas 2026.

## Folders

| Folder | What it is | Status |
|---|---|---|
| `demos/clinic` | Halden Dental: clinic website, 4-step booking, staff mode (timeline, queue, TV screen) | Ready, static site |
| `demos/pos` | Blaze POS: restaurant till with photo menu, kitchen, orders, shift report | Ready, static site |
| `demos/estimator` | Plinth Estimates: interior estimate generator, 5 steps, proposal invoice | Ready, static site |
| `demos/loyalty` | Crumb Club: bakery loyalty program (member phone, cashier, owner, campaigns) | Ready, static site |
| `demos/company-profile` | Arkwell Builders: company profile with house plan, projects, quote form | Ready, static site |
| `homepage` | Ninetofine homepage, Christmas edition (design canvas file) | Design approved, must be converted to a real web page before deploy |

Each demo is one `index.html` plus an `img/` folder (where it has photos). No build step, no server: open `index.html` or deploy the folder as a static site. Data is saved in the browser (localStorage). Every demo is credited "Built by Ninetofine Studio".

## Live previews (Claude artifacts)

- Homepage design: https://claude.ai/artifact/F8xBVQXyibyAtuC8Lt7T65
- Halden Dental: https://claude.ai/artifact/GuQ4WJqrUoP5AY132QpNVU
- Blaze POS: https://claude.ai/artifact/5JdMAugbq7iKZqahSrMZ86
- Plinth Estimates: https://claude.ai/artifact/G8vMMmgVCWeMvTy91QZbRt
- Crumb Club: https://claude.ai/artifact/PFRC6pFwvUFwL4swnDv739
- Arkwell Builders: https://claude.ai/artifact/Fy5CZ9chSjEVqfhLy9xzTh

When the demos are deployed, replace these links in the homepage (`href` values in the demo list) with the real URLs.

## Homepage

`homepage/Main.dc.html` is a Claude Design canvas file, not a normal web page. It holds the approved layout, copy, animations and logic:

- Intro: Nine Cells logo builds cell by cell, zooms through the top-left cell, the Christmas tree builds square by square, then NINETOFIVE turns into NINETOFINE. Skip button. About 12 seconds.
- Hero: real wordmark extruded in 3D, fairy lights draped across it, falling snow. After Christmas it switches to the normal hero (small logo top-left).
- 3D Nine Cells logo: six glass cubes, each showing a demo inside (front) and two more screens on its sides. Click opens a popup with a "Visit the demo" link. Sixth cube is "Your project here". Three small cells are baubles linking to Pricing, Why us, Contact.
- Countdown ribbon: full-width ribbon, counts down to December 25, 2026, 23:59:59 visitor time. After that, sale prices and Christmas styling turn off by themselves.
- Pricing, Why us (3 photo cards), Contact form, footer.

`homepage/ASSETS.md` maps every `/_blob/...` image in the file to its file in `homepage/assets/`.

## Brand

- Logo: Nine Cells. The F is 3 cells on the top row, 2 in the middle, 1 at the bottom; ghost cells at (row 1, col 2), (row 2, col 1), (row 2, col 2). The logo philosophy is internal only, not shown on the site.
- Palette (whole site, no black): Evergreen `#1F3B2E`, Cranberry `#7A1F2B`, Vanilla Cream `#F2E4D1`, Cinnamon `#8B4E2F`. Footer uses a darker evergreen `#183126`.
- Font: Jost (closest Google font to the logo letters). The logo itself is always the real wordmark image, never typed text.
- Copy: straight to the point, marketing, English.

## Prices (custom builds, starting from)

| Package | Normal | Christmas (until Dec 25) |
|---|---|---|
| Custom website | $500 | $400 |
| Website + system | $1,700 | $1,100 |
| Business system | $1,000 | $750 |

## Still to do

- Convert `homepage/Main.dc.html` into a real web page (plain HTML/CSS/JS) for deploy.
- Mobile layout of the homepage.
- Testimonials section ("Kisah nyata") once real quotes from Tasuba and Drumah Dekor are in.
- Contact form: connect to a real email or form service, and put the real email address in place of `[YOUR EMAIL]`.
- Final bug test of all 5 demos and the homepage.
- GitHub (new Ninetofine account), Vercel, domain.

## Photo credits

All photos are from Unsplash (free for commercial use, no attribution required). Demo screenshots in `homepage/assets/demo-shots` are taken from the demos themselves.
