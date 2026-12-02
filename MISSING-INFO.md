# Missing information: what to fill in, and where

Everything on the site that still says **\[To be confirmed\]**, **\[TBC\]** or similar, plus a few things that are not visible but need a check. When you get the information, find the line here, open the file, change the text, and tick the box.

**How to edit a text:** open `src/messages/en.json` and search for the key (for example `Sections.partner.order`). The key path follows the nesting in the file: `Sections` → `partner` → `order` → `rows`. Numbers like `items[1]` mean "the 2nd item of the list" (counting starts at 0). **Make the same change in** `fr.json`**,** `nl.json` **and** `de.json`**.**

*Last reviewed: 1 December 2026.*

<span style="color: rgb(46, 125, 50);">**Text in green = new information received on 1 December 2026, already put on the site.**</span> ☑ = done.

---

## <span style="color: rgb(198, 40, 40);">Must fix before going live</span>

1. <span style="color: rgb(198, 40, 40);">Allergens (food safety): the table is still a draft copied from the supplier sheets. Every value must be checked against the official recipes. Tiramisu Classique and Nutella Crousti have no confirmed allergens yet.</span>
2. <span style="color: rgb(198, 40, 40);">Storage: the site says "Keep refrigerated", but the supplier sheets say the desserts are stored frozen at −18 °C, then kept for a maximum of 7 days at 2–4 °C after thawing. Someone must confirm the right text.</span>
3. <span style="color: rgb(198, 40, 40);">Phone and email: both are still placeholders, shown in the footer and on the Contact page.</span>
4. <span style="color: rgb(198, 40, 40);">Company details: the legal name, address and company number are missing from the Privacy Policy and the Terms.</span>
5. <span style="color: rgb(198, 40, 40);">Legal texts: a lawyer or the accountant should read them, and you need to decide how long you keep personal data.</span>

## <span style="color: rgb(198, 40, 40);">Should complete</span>

1. <span style="color: rgb(198, 40, 40);">Nutrition: values are missing for Tiramisu Classique, Bueno and Nutella Crousti, and the others need a check.</span>
2. <span style="color: rgb(198, 40, 40);">Become a Partner: minimum order, delivery, payment terms, ordering frequency and wholesale prices still need answers.</span>
3. <span style="color: rgb(198, 40, 40);">Points of sale: the list of places where people can find Momento.</span>
4. <span style="color: rgb(198, 40, 40);">TikTok: check that @momento_desserts is really your page</span>

---

## 1. Company and legal (ask: accountant / company registration)

| ☐ | What is missing | Where it shows | Where to edit |
| --- | --- | --- | --- |
| ☐ | Legal entity name, address, company (registration) number, contact | Privacy Policy §1, Terms §2 | `Sections.legal.privacy.articles[0].body[0]` and `Sections.legal.terms.articles[1].body[0]` |
| ☐ | How long we keep personal data (retention periods) | Privacy §6 | `Sections.legal.privacy.articles[5].body[0]` |
| ☐ | Privacy requests: no `privacy@…` mailbox exists, so the page links to the Contact page instead (4 languages). Someone must read the contact messages: requests need an answer within one month | Privacy §7 | `Sections.legal.privacy.articles[6].body[0]` |
| ☐ | Have the new legal wording read by a lawyer or the accountant: privacy requests, complaints, cookies, orders (B2B), Belgian law and courts | Privacy §8–9, Cookies, Terms §6 and §9 | `Sections.legal` |

If a legal text changes later, also change the "Last updated" date: `Sections.legal.date`.

## 2. Contact details

| ☐ | What is missing | Where it shows | Where to edit |
| --- | --- | --- | --- |
| ☐ | Email for allergen questions | Allergens page (bottom) | `Sections.allergens.contact.text` |
| ☐ | **Real public email and phone.** Today both are placeholders (`contact@momento.com`, `+216 55 55 55 55`, a Tunisian number) | Footer (every page) and Contact page | One place: `COMPANY_EMAIL` and `COMPANY_PHONE` in `src/Data/socialmedia.ts` (empty = hidden everywhere) |
| ☐ | TikTok page link (the TikTok buttons stay hidden until it exists)<br><span style="color: rgb(46, 125, 50);">**New (1 December 2026): Instagram, TikTok and Facebook now always show together, everywhere (footer, side menu, home page, The Momento World, Contact), from one list in**</span> `src/Data/socialmedia.ts`<span style="color: rgb(46, 125, 50);">**. TikTok is now shown everywhere with the address**</span> `https://www.tiktok.com/@momento_desserts` <span style="color: rgb(46, 125, 50);">**(same name as Instagram). Check that this is really the Momento TikTok page; if not, change**</span> `COMPANY_TIKTOK`<span style="color: rgb(46, 125, 50);">**.**</span> | Footer, side menu, home page, The Momento World, Contact | `COMPANY_TIKTOK` in `src/Data/socialmedia.ts` |

## 3. Products (ask: production / supplier spec sheets)

| ☐ | What is missing | Where it shows | Where to edit |
| --- | --- | --- | --- |
| ☐ | **Storage: frozen or refrigerated?** task.md says "Keep refrigerated", but the supplier spec sheets say *stored frozen (−18 °C), keep max. 7 days at 2–4 °C after thawing, do not refreeze*. Choose the right wording | Every product page, Become a Partner (order details), Questions | `Sections.creations.product.storageValue`, `Sections.partner.order.rows[2].value`, `Sections.questions.groups.creations.items[1].a[0]` |
| ☐ | Shelf life (the spec sheets give 282 to 365 days frozen, depending on the product) | Every product page | `Sections.creations.product.storageValue` |
| ☑ | Size of the pot for Tiramisu Classique and Nutella Crousti (the others show the weight from their spec sheet: 100 g, 110 g, 115 g or 120 g; check those too)<br><span style="color: rgb(46, 125, 50);">**✔ Answer: show exactly what is in each product's .txt file, nothing more. Weights checked (100 / 110 / 115 / 120 g). Classique and Nutella Crousti have no weight in their .txt, so their page now says "Individual pot" only (no "\[to be confirmed\]").**</span> | Their product pages, nutrition table | `weight` in `src/Data/MomentoProducts.ts` (empty = "\[to be confirmed\]") |
| ☑ | **Cookies is not a pot.** Its photos show a 480 g bag of 6 frozen cookie-dough balls "to bake at home". Decide: is it part of the creations? If yes, it needs its own one-line description, description, format ("Bag of 6, 480 g"?) and quote<br><span style="color: rgb(46, 125, 50);">**✔ Decision: Cookies is hidden from the site for now (no card, no page, not in the allergen and nutrition tables). To show it again: remove**</span> `hidden: true` <span style="color: rgb(46, 125, 50);">**on its line in**</span> `src/Data/creations.ts`<span style="color: rgb(46, 125, 50);">**.**</span> | Our Creations, Cookies page | `Sections.creations.products.cookies` (short, description, quote) |
| ☑ | Which creations are **seasonal**? Today all 14 are "Everyday range", so the "Seasonal specials" filter shows "No creations found" | Our Creations (filter + seasonal section), product pages | `type` of each line in `src/Data/creations.ts` (`"everyday"` or `"seasonal"`)<br><span style="color: rgb(46, 125, 50);">**✔ Answer: none. All creations are always available, so all stay "Everyday range".**</span> |
| ☑ | Which creations are the **newest**? "Newest first" uses the order of the list in `creations.ts` (the last line = newest) | Our Creations (sort) | order of the lines in `src/Data/creations.ts`<br><span style="color: rgb(46, 125, 50);">**✔ Answer: no newest creations. The list order stays as it is.**</span> |

### Allergens: must be checked before the site goes live

<span style="color: rgb(46, 125, 50);">**New (1 December 2026): each product page now shows its own allergens and nutrition values ("What is inside"), from the same data as the Allergens & Nutrition page. Correcting a value once updates both places.**</span>

| ☐ | What is missing | Where to edit |
| --- | --- | --- |
| ☐ | **The whole allergen table is a draft**, copied from the supplier spec sheets ("Contient…" / "Peut contenir des traces de…"). Every value must be checked against the official recipes. Note: most tiramisus list **fish** (gelatine) | `ALLERGEN_TABLE` in `src/Data/allergens.ts` |
| ☐ | Allergens of Tiramisu Classique, Nutella Crousti, Cookies (no spec sheet yet: all "\[TBC\]")<br><span style="color: rgb(46, 125, 50);">**✔ Cookies is hidden: only Classique and Nutella Crousti are still needed.**</span> | same file |
| ☐ | When everything is verified: remove the red-flag sentence above the table (beloong to zakariya this part) | `Sections.allergens.table.draft` |

### Nutrition (per 100 g)

| ☐ | What is missing | Where to edit |
| --- | --- | --- |
| ☐ | Nutrition values of Tiramisu Classique, Bueno, Nutella Crousti, Cookies | `nutrition` in `src/Data/MomentoProducts.ts` (Cookies has no line yet: add one, or ask me)<br><span style="color: rgb(46, 125, 50);">**✔ Cookies is hidden: no longer needed.**</span> |
| ☐ | Check the other values (copied from spec sheets; some sheets were incomplete) and remove "\[All values to be completed…\]" | `Sections.allergens.nutrition.note` |

## 4. For businesses (B2B) (ask: sales)

| ☐ | What is missing | Where it shows | Where to edit |
| --- | --- | --- | --- |
| ☐ | Other business types we work with (or delete the line) | Become a Partner, "Who it's for" | `Sections.partner.who.items[5]` |
| ☐ | Wholesale prices: what can we say? | "What you get" | `Sections.partner.offer.items[1]` |
| ☐ | Regular and/or one-off orders? | "What you get" | `Sections.partner.offer.items[2]` |
| ☐ | Brand visuals and display materials: do we give them? | "What you get" | `Sections.partner.offer.items[3]` |
| ☐ | A dedicated contact for orders? | "What you get" | `Sections.partner.offer.items[4]` |
| ☐ | Delivery or collection? | "How it works", step 05 | `Sections.partner.steps.items[4]` |
| ☐ | Minimum order | "Order details" + Questions | `Sections.partner.order.rows[0].value` and `Sections.questions.groups.business.items[0].a[0]` |
| ☐ | Ordering frequency | "Order details" | `Sections.partner.order.rows[1].value` |
| ☐ | Delivery: area, days, cost | "Order details" + Questions | `Sections.partner.order.rows[3].value` and `Sections.questions.groups.business.items[3].a[0]` |
| ☐ | Payment terms | "Order details" | `Sections.partner.order.rows[4].value` |
| ☐ | Can a client choose the flavours? | Questions | `Sections.questions.groups.business.items[1].a[0]` |
| ☑ | Can a client order seasonal creations?<br><span style="color: rgb(46, 125, 50);">**✔ Answer: there are no seasonal creations, everything is available all year.**</span> | Questions | `Sections.questions.groups.business.items[2].a[0]` |
| ☐ | Where to find Momento: list of partners / points of sale in Belgium | Questions | `Sections.questions.groups.momento.items[3].a[0]` |

## 5. Franchise: removed

<span style="color: rgb(46, 125, 50);">**✔ Decision (1 December 2026): Momento only offers "Become a partner" (businesses that sell or serve Momento). Everything about franchise was removed from the site: the franchise part of Become a Partner, the "Open a Momento" button, the franchise questions, the "Franchise" subject of the contact form, and the franchise lines of the Privacy Policy (now "partner enquiries"). Nothing to ask management any more. The old franchise code is kept, not used, in**</span> `v1/` <span style="color: rgb(46, 125, 50);">**folders (see**</span> `src/app/[locale]/become-a-partner/v1/`<span style="color: rgb(46, 125, 50);">**).**</span>

## 6. Marcelo & Milo (ask: brand / content team)

| ☐ | What is missing | Where it shows | Where to edit |
| --- | --- | --- | --- |
| ☑ | Marcelo's signature line (a short sentence he always says) | Meet Marcelo & Milo | `Sections.characters.marcelo.quote`<br><span style="color: rgb(46, 125, 50);">**✔ « Just enough. Never a drop more. » (set in the 4 languages)**</span> |
| ☑ | Milo's signature line | Meet Marcelo & Milo | `Sections.characters.milo.quote`<br><span style="color: rgb(46, 125, 50);">**✔ « One spoon? Why not three! » (set in the 4 languages)**</span> |
| ☑ | <span style="color: rgb(46, 125, 50);">**✔ New: the story title and description of the 13 creations (e.g. Classique, "Where It All Began"). Set in English and translated into French, Dutch and German. The title shows above the description on each product page.**</span> | Each product page | `Sections.creations.products.<product>.tagline` and `.description` |
| ☐ | The product quotes were written by me (one per creation, Marcelo or Milo): read them and change any you don't like | Each product page | `Sections.creations.products.<product>.quote` (who speaks: `voice` in `src/Data/creations.ts`) |
| ☐ | Links to the videos of the 4 episodes (until then, each shows a blurred picture and "Coming soon") | Home page, The Momento World | `video` of each line in `src/Data/episodes.ts` |

## 7. Not built (on purpose, for now)

- **Cookie banner**: not needed today. The only cookie is the essential one that remembers the language, and the audience statistics (Vercel Analytics) use no cookies. If analytics or marketing cookies are added later: build the banner (it has to really switch them on and off), and update the Cookies page text and table (`Sections.legal.cookies`).

---

- **Red list:** added at the top of [MISSING-INFO.md](http://MISSING-INFO.md).
- **Allergens:** yes, for 11 of the 13 visible creations, and the site matches the files. Tiramisu Classique and Nutella Crousti are empty. Seven sheets are incomplete, so the business must still confirm them.
- **Storage:** only partly. Some sheets say frozen at −18 °C, some say max 7 days at 2–4 °C after thawing, and 6 creations say nothing.
- **Bonus:** the files also have a company address, company number, phone and email.

**I need 3 answers:**

1. Are these correct? Momento Desserts, Heistraat 300, 2610 Wilrijk, BE 0684.781.693, 0488/92 68 93, [hello@momento-desserts.be](mailto:hello@momento-desserts.be)
2. Is "Tiramisu boudoir" the same product as Tiramisu Classique?
3. Are the pots sold frozen or already thawed?