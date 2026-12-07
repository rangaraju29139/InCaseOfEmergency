# InCaseOfEmergency

Three public emergency cards: Rangaraju, Lekhana, and a motorcycle sticker that directs people to Rangaraju and his emergency contacts. Each card has its own QR code and a print button.

## Where to enter details

Edit `site/index.html` in a text editor. Search for the `EDIT HERE` comments to jump to each section.

- Rangaraju's photo placeholder is at line 27 and phone number at line 28. His emergency contacts 1, 2, and 3 are at lines 32–37.
- Lekhana's photo placeholder is at line 48 and phone number at line 49. Her emergency contacts 1, 2, and 3 are at lines 53–58.
- The bike model or registration and Rangaraju's phone are at lines 70–71. Bike emergency contacts 1, 2, and 3 are at lines 75–80.

For each contact, replace `[Name]`, `[Relationship]`, and `[Phone]`. Also put the same number in the empty `href="tel:"` so it can be tapped to call, for example `href="tel:+911234567890"`. To add a fourth contact, copy one `<div class="contact">…</div>` row, change its number to `04`, and place it after contact 3.

To add a photo, put the image file in `site/` and replace that person's `div.photo-slot` with `<img class="photo-slot" src="rangaraju.jpg" alt="Rangaraju">` (use `lekhana.jpg` for Lekhana).

## Privacy

GitHub Pages and this repository are public. Anyone who scans a card or has the link can see its information. Add only details and photos you are comfortable sharing publicly. Do not add identity documents, full medical records, home address, or account details. The `bike related docs/`, `lekhana/`, and `rangaraju docs/` folders are not published; Pages deploys only `site/`.

## Print

Open the page and select **Print Rangaraju's card**, **Print Lekhana's card**, or **Print bike sticker**. Each button prints only that card at a compact label size. The bike QR opens the motorcycle card section; the other QR codes open each person's card.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys only `site/` on pushes to `master` or `main`. In GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The site URL is `https://rangaraju29139.github.io/InCaseOfEmergency/`.
