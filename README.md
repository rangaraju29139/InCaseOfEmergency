# InCaseOfEmergency

A public GitHub Pages emergency site with credit-card-sized print layouts for Rangaraju, Lekhana, and Rangaraju's motorcycle. All displayed profile details and document links are driven by `site/data/emergency.json`.

## Edit contacts and details

Edit `site/data/emergency.json`. To add Rangaraju's phone number, update `profiles[0].phone.display` (the first profile object, for Rangaraju). Enter a readable number such as `+91…`; `phone.tel` can contain its international dialing form or stay empty so it is generated from `display`.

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

Open the site and choose **Save card image** to download a high-resolution, 300 DPI portrait PNG, or choose **Print** for a direct print dialog. Cards are portrait ID-1 / credit-card size (53.98 × 85.6 mm) with a prominent QR code. For print shops, ask them to print at actual size / 100% without cropping. The bike card displays `bike.makeModel`, `bike.registration`, and up to three numbered bike emergency contacts without the owner's personal name or photo.

## Publish

The workflow in `.github/workflows/pages.yml` publishes only `site/` on pushes to `master` or `main`, as a static HTML site. The Pages URL is `https://rangaraju29139.github.io/InCaseOfEmergency/`.
