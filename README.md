# InCaseOfEmergency

A small GitHub Pages site for emergency contacts and carefully selected information that may help someone assist you.

## Privacy

GitHub Pages is public. Anyone who scans the QR code or has the link can view this page. Treat the page and this repository as public: do not add identity documents, full medical records, home address, account details, or anything you would not want exposed. The `bike related docs/` folder stays outside the published site; the Pages workflow publishes only `site/`.

## Personalize the page

Edit `site/index.html`. Replace the contact placeholders and add only emergency details you are comfortable sharing publicly. Check phone links and spelling on a phone before sharing the QR code.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the `site/` folder when changes are pushed to `master` or `main`. In the GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. After the first successful workflow run, the site URL will be `https://rangaraju29139.github.io/InCaseOfEmergency/`.

The QR code in `QR-Code.png` points to that Pages URL. It will work once Pages is enabled and the deployment succeeds.
