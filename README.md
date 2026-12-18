# Stick & Slay website

Responsive static website for Stick & Slay, ready for GitHub Pages or Vercel.

## Project structure

```text
stick-and-slay/
├── index.html
├── styles.css
├── script.js
├── README.md
└── images/
    ├── products/
    │   ├── README.txt
    │   ├── product-01.jpg
    │   ├── product-02.jpg
    │   └── ... product-11.jpg
    └── marketing/
        └── README.txt
```

## Add or replace product photos — no HTML editing required

1. Open `images/products/`.
2. Add your product photos using these filenames:
   `product-01.jpg` through `product-11.jpg`.
3. The 11 product slots are already referenced in `script.js`.
4. Open `script.js` and edit the product list at the top to change each product's:
   - `name`
   - `subtitle`
   - `category` (`soft`, `bold`, or `classic`)
   - `tag`
   - `description`

The product grid is generated automatically from this list. If a photo is missing, a temporary stock nail image is shown instead.

### Add product number 12 (or more)

Copy one product object in the `products` array in `script.js`, change its details, and set its image path, for example:

```js
{
  id: "set-12",
  name: "Your new set",
  subtitle: "Glossy · Pink",
  category: "soft",
  tag: "NEW ARRIVAL",
  image: "images/products/product-12.jpg",
  description: "Description of the new set."
}
```

Then add `product-12.jpg` to `images/products/`. The product appears automatically.

### Photo recommendations

- Square images around 1000 × 1000 px work well.
- Use bright, sharp photos with the nail set centred.
- Keep image file sizes sensible (ideally below 500 KB each) for faster mobile loading.
- `.jpg`, `.jpeg`, `.png` and `.webp` are supported if you update the filename in `script.js` to match.

## Marketing / stock images

The hero, custom-order and story sections use remote Unsplash stock photos. They are separate from the product catalogue. To use your own campaign photos, add them to `images/marketing/` and replace the relevant Unsplash URL in `index.html` with a local path such as `images/marketing/hero.jpg`.

## Preview locally

Run from this folder:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Deploy

### GitHub Pages
1. Create a GitHub repository and upload the contents of this folder to its root.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

### Vercel
1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Select **Other** as framework preset; leave build command blank and output directory as `.`.
4. Deploy.

## Before launch
- Replace product photos and sample names with real designs.
- Confirm pricing, sizing, availability, delivery and return policies.
- Confirm the Instagram account URL and replace the About copy with the artist's real story.

## Security and privacy
This is a static frontend. It does not collect, transmit or store customer data and does not process payments. No secrets, API keys, accounts or database credentials are included. External Instagram links use `rel="noopener noreferrer"`. GitHub Pages and Vercel provide HTTPS. If adding checkout or customer accounts later, use a reputable payment provider and a properly secured backend; never collect card details directly in this static site.
