# InCaseOfEmergency

A public GitHub Pages emergency site with credit-card-sized print layouts for Rangaraju, Lekhana, and Rangaraju's motorcycle. All displayed profile details and document links are driven by `site/data/emergency.json`.

## Edit contacts and details

Edit `site/data/emergency.json`:

| Person / use | JSON location | Fields to fill |
| --- | --- | --- |
| Rangaraju's card and profile | `profiles[0]` | `phone.display`, `phone.tel`, `emergencyContacts` |
| Lekhana's card and profile | `profiles[1]` | `phone.display`, `phone.tel`, `emergencyContacts` |
| Bike details and bike contacts | `bike` | `makeModel`, `registration`, `phone`, `emergencyContacts` |

Each person and the bike have separate `emergencyContacts` arrays with contacts 1, 2, and 3. Fill each contact's `name`, `relation`, `phone`, and `tel`. Use a full international number in `tel`, such as `+911234567890`. The printable cards show contact 1; the page shows all three. To add contact 4, copy a contact object and change its `number` to `4`.

## Documents and photos

The document entries in the JSON point to copies under `site/documents/`. Replace a file there and update its `file` path in the JSON to add or change a document. Rangaraju's profile photo is `site/media/rangaraju-photo.jpg`; the JSON `photo` field points to it.

**Privacy:** GitHub Pages and this repository are public. The Aadhaar, passport, driving licence, insurance, and motorcycle document files linked here are accessible to anyone with the site URL or QR code. Do not put this link or QR code somewhere if you do not want those documents to be public.

## Print and QR

Open the site and choose **Print Rangaraju card**, **Print Lekhana card**, or **Print bike sticker**. Each is formatted to 85.6 × 53.98 mm (standard ID-1 / credit-card dimensions). The larger, high-contrast QR on every card opens the site home page. Leave clear space around the QR and print at 100% / actual size.

## Publish

The workflow in `.github/workflows/pages.yml` publishes only `site/` on pushes to `master` or `main`, as a static HTML site. The Pages URL is `https://rangaraju29139.github.io/InCaseOfEmergency/`.
