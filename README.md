# Triplebliss website

## Before publishing
1. In `script.js`, set `WHATSAPP` (e.g. 2348012345678). Ordering stays off until you do.
2. Add your own photos to `images/`: hero.jpg, cakes.jpg, cupcakes.jpg, brownies.jpg, pastries.jpg, gallery1.jpg, gallery2.jpg, gallery3.jpg (names are case-sensitive).
3. Confirm the products, services and About text with the client.

## Hostinger
hPanel > File Manager > public_html > upload the zip > Extract into public_html (index.html must sit directly inside).

## GitHub
Unzip, open a terminal in the folder, create an empty repo, then:

    git init
    git add .
    git commit -m "Triplebliss website"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
    git push -u origin main
