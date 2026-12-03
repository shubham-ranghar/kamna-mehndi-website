# Kamna Ranghar - Mehndi Artist website

A simple, fast, phone-friendly website for Kamna Ranghar's bridal and engagement mehndi.
Visitors book through **WhatsApp or a phone call**. There is no online payment and no
database. The website is just a set of files you can host for free.

You only ever need to edit **one file**: `src/config.js`.

---

## 1. One-time setup on your computer

1. **Install Node.js** (the free program that builds the website):
   - Go to <https://nodejs.org> and download the **LTS** version.
   - Open the installer and click "Next" until it's finished (the default options are fine).
2. **Open a terminal in the website folder**:
   - **Windows:** open the website folder in File Explorer, click the address bar,
     type `cmd` and press Enter.
   - **Mac:** open the Terminal app, type `cd ` (with a space), drag the website folder
     into the Terminal window and press Enter.
3. **Download the website's building blocks** (only needed once). Type this and press Enter:

   ```
   npm install
   ```

## 2. See the website on your computer

In the terminal, type:

```
npm run dev
```

It will show an address like `http://localhost:5173`. Open it in your browser.
Leave the terminal open: every time you save a change, the page updates by itself.
Press `Ctrl + C` in the terminal to stop it.

> Tip: to see the phone layout on a computer, press `F12` in Chrome or Edge and
> click the small phone/tablet icon at the top of the panel that opens.

## 3. Changing text, phone number, prices and reviews

Open **`src/config.js`** in any text editor (Notepad works, but the free
[VS Code](https://code.visualstudio.com) is much nicer). Everything is labelled with notes.

| What you want to change | Where in `config.js` |
| --- | --- |
| Phone number, WhatsApp number, Instagram, service area | Section **1. BASIC DETAILS** |
| How the link looks when shared on WhatsApp / Google | Section **2. SEO** |
| Menu links | Section **4** |
| Top banner text and the 3 trust points | Section **5. HERO** |
| About text | Section **6. ABOUT** |
| Mehndi types (one photo each), and hiding a type | Section **7. MY MEHNDI DESIGNS** |
| Reviews / testimonials, and showing or hiding them (`showReviews`) | Section **8. BRIDAL FEEDBACK** |
| Prices, "Starting from" text, which designs get the big cards | Section **9. PRICING** |
| "100+ Happy Customers" numbers and the photo wall | Section **10** |
| Frequently asked questions | Section **11. FAQ** |
| Booking section text | Section **12** |

**Service area (`serviceArea`, section 1):** this is set to `'Rishikesh & Dehradun'`.
That one line is used everywhere: the top strip ("Home Service in …"), the About text,
the FAQ answer about home service, "Serving …" in the booking section and footer, the
WhatsApp messages, the Google listing, and the **Location** choices in the booking form.
To add a place, separate it with ` & `, for example `'Rishikesh & Dehradun & Haridwar'`.
Each place becomes its own choice in the form, and "Other" is always added at the end.

**Important rules when editing:**

- Change only the text **inside the quotes** `'like this'`. Keep the quotes and the commas.
- WhatsApp number format: `91` followed by the 10-digit number, with no `+` and no spaces,
  e.g. `'916396171022'`.
- Prices are plain numbers, with no ₹ sign and no commas, e.g. `price: 3100,`
  The price under each photo and the price range Google shows update by themselves.
- Look for the words **PLACEHOLDER** and **SAMPLE**. They mark details that are made up
  and must be replaced before you share the site.

**Reviews are hidden for now:** `showReviews` in section 8 is `false`, so the Reviews section and the
"Reviews" menu link do not show. Once the reviews are real, change it to `true`.

**Replacing the sample reviews:** each sample review has the line `sample: true,`.
Change the name, date, photo and quote to a real customer's, then **delete the line
`sample: true,`**. The "Sample review - replace with real one" note will disappear.
To remove a review completely, delete everything from its `{` to its matching `},`.

If the page goes blank after an edit, you most likely deleted a quote or a comma.
The terminal running `npm run dev` will show the line number of the mistake.

## 4. Replacing the photos

Most photos live in **`public/images/`**, in these folders. The mehndi type photos and the
happy customer photos live in **`src/assets/`** instead, so the site can make small copies of
them for phones automatically (see below).

| Folder | Used for |
| --- | --- |
| `hero` | Kamna's photo at the top (`kamna-hero.jpg` plus two WebP sizes; portrait 4:5) and the WhatsApp preview picture `kamna-og.jpg` |
| `about` | Optional photo for the About section (portrait 4:5). Until you add one, About shows the Indian Traditional photo (`src/assets/types/real/indian-traditional.webp`). Change it in `config.js` section 6 (`aboutImage`) |
| `testimonials` | Small round photos next to each review (square, about 200 × 200 px) |

| Folder in `src/assets/` | Used for |
| --- | --- |
| `customers` | Photo wall of happy customers (portrait 4:5, at least 640 × 800, named by what they show, e.g. `bridal-feet-elephant.webp`). Add one by saving it here and copying a line in `config.js` section 10 |
| `types/real` | One photo per mehndi type (see below) |

Photos in `src/assets/` are resized automatically when the site is built: each one is saved in
three widths as WebP, and every phone or computer downloads only the size it needs. So you can
save a normal good-quality photo there; it does not need shrinking first.

**Photo tips:**

- Use **JPG or WebP** files, about **1200 px wide** (the photos of Kamna can be portrait, 4:5), and
  **under 200 KB each** so the site stays fast on mobile data. Free tool to shrink photos:
  <https://squoosh.app>.
- Mehndi type photos look best in **portrait shape (4:5)**, e.g. 1200 × 1500 px.

**Two ways to replace a photo:**

1. **Easiest:** put your photo in the right folder, then in `config.js` change the `src`
   to its file name. For example, change `'src/assets/customers/full-hand-mehndi.webp'` to
   `'src/assets/customers/bridal-hands-december.jpg'`. Use short names that say what the
   photo shows (lowercase, words joined with `-`), not camera names like `IMG_2041.jpg`.
2. Or give your photo **exactly the same name** as the placeholder (including the ending,
   e.g. `.svg`). This only works if your file really is that type, so option 1 is better
   for normal photos.

Also update the photo's **`alt`** text (a short description, read aloud to blind visitors
and used by Google), and its **`width`** and **`height`** if you know them.
(Right-click the photo, then Properties, then Details on Windows; or Get Info on a Mac.)

### Photos for the mehndi types (My Mehndi Designs section)

Each of the 8 mehndi types shows **one photo**. The site picks it by itself from the file name
(it must be exactly the type's name below, in small letters), so there's nothing to type in
`config.js`:

1. **Kamna's own photo:** `src/assets/types/real/<name>.webp` (or `.jpg`, `.jpeg`, `.png`).
   If this file exists, it is always used.
2. Otherwise, a **temporary stock photo:** `src/assets/types/stock/<name>.webp`
   (sources and licenses are listed in `CREDITS.md`).
3. Otherwise, a drawn **"photo coming soon"** picture with the type's own name and design.

Resize photos to about **1000–1200 px wide**, save them as **WebP or JPG**, and keep each one
**under 200 KB** (<https://squoosh.app> does all three). Portrait (4:5) looks best; other
shapes are neatly cropped to fit the card. The big photo view shows the whole photo.

#### Checklist: replace these 8 stock photos with Kamna's own photos before sharing the site widely

Save each of Kamna's photos with **exactly** this name in **`src/assets/types/real/`**, then
delete the matching file from `src/assets/types/stock/` and its row in `CREDITS.md`:

- [x] Bridal: `src/assets/types/real/bridal.webp` (done: Kamna's own photo is in place)
- [x] Full Hand: `src/assets/types/real/full-hand.webp` (done: Kamna's own photo is in place)
- [x] Indian Traditional: `src/assets/types/real/indian-traditional.webp` (done: Kamna's own photo is in place)
- [x] Rajasthani: `src/assets/types/real/rajasthani.webp` (done: Kamna's own photo is in place)
- [x] Arabic: `src/assets/types/real/arabic.webp` (done: Kamna's own photo is in place)
- [x] Mandala: `src/assets/types/real/mandala.webp` (done: Kamna's own photo is in place)
- [x] Modern Contemporary: `src/assets/types/real/modern-contemporary.webp` (done: Kamna's own photo is in place)
- [x] Minimal & Simple: `src/assets/types/real/minimal-simple.webp` (done: Kamna's own photo is in place)

`.jpg`, `.jpeg` or `.png` work too, e.g. `src/assets/types/real/bridal.jpg`. After adding
photos, run `npm run build` again and upload the new `dist` folder.

**WhatsApp preview picture:** `public/images/hero/kamna-og.jpg` (1200 × 630 px, under 300 KB) is
the picture shown when someone shares the website link. To use a different picture, save it
at the same size and change `ogImage` in section 2 of `config.js`.

## 5. Building the final website

When you're happy with your changes, type:

```
npm run build
```

This creates a folder called **`dist`**. That folder is your complete finished website.

> Before you publish for the first time, set `url` in section 1 of `config.js` to your
> real website address (for example `https://kamna-mehndi.netlify.app`) and run
> `npm run build` again. This makes WhatsApp link previews show the right picture.

## 6. Putting the website online for free (Netlify, drag and drop)

1. Go to <https://app.netlify.com/drop> and create a free account (you can sign in with Google).
2. **Drag the `dist` folder** from your computer onto the page.
3. After a few seconds you'll get a link like `https://random-name-123.netlify.app`.
   Your website is live!
4. To choose a nicer name: in Netlify go to **Site configuration → Change site name**.
   Then put that address in `config.js` (`url`), run `npm run build` again and drag the
   new `dist` folder onto your site's **Deploys** page.

**To update the website later:** edit `config.js` or photos, run `npm run build`, open
your site in Netlify, go to **Deploys**, and drag the new `dist` folder onto that page.

*Other free options:* Vercel and GitHub Pages also work. Upload the `dist` folder
in the same way.

## 7. Checking everything is up to date (optional)

```
npm outdated   # lists anything with a newer version (no output = all up to date)
npm audit      # checks for known security problems (should say "found 0 vulnerabilities")
```

---

### For developers

- React 19 + Vite, JavaScript, Tailwind CSS v4 via `@tailwindcss/vite`. No router, no UI library.
- Colours and fonts are theme tokens in `src/index.css` (`@theme`): `bg-maroon`, `text-cocoa`,
  `font-heading`, `font-script`, and so on.
- All content comes from `src/config.js`. A small plugin in `vite.config.js` fills the
  `{{placeholders}}` in `index.html` (SEO, Open Graph, JSON-LD) from the same file at build
  time, so link previews work without JavaScript.
- Components are in `src/components/`, shared UI pieces in `src/components/ui/`, and hooks in `src/hooks/`.
- `npm run lint` runs oxlint.
