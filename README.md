# InCaseOfEmergency

A public GitHub Pages site with separate emergency ID cards for Rangaraju and Lekhana. Each card has space for a portrait, the person's phone number, two emergency contacts, and a QR code that opens that person's section.

## Privacy

GitHub Pages and this repository are public. Anyone who scans a card or has the link can see the information. Add only the details and photos you are comfortable sharing publicly. Do not add identity documents, full medical records, home address, or account details. The `bike related docs/`, `lekhana/`, and `rangaraju docs/` folders are not published; Pages deploys only `site/`.

## Personalize the cards

Edit `site/index.html` to replace each phone and emergency-contact placeholder. To add a portrait, copy the image into `site/` and replace that person's `div.photo-slot` with an image such as `<img class="photo-slot" src="rangaraju.jpg" alt="Rangaraju">`. The QR images in `site/` point to the matching card anchor on the Pages site. `QR-Code.png` at the repository root points to the site home page.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys only the `site/` folder on pushes to `master` or `main`. In GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The Pages URL is `https://rangaraju29139.github.io/InCaseOfEmergency/`.
