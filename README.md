# AKANKSHA — The Birthday Experience

A single-page cinematic birthday website (black & gold, 8 scenes). Pure HTML, CSS and JavaScript:
**no build step, no backend, no paid service.** Crafted with ❤️ by Aman Kumar.

## Folder map (kaunsi file kahan hai)

```
akanksha-birthday/
├── index.html          ← the page (all 8 scenes)
├── README.md           ← this guide
├── netlify.toml        ← Netlify settings (nothing to change)
├── .gitignore
├── css/
│   ├── style.css       ← colours, fonts, buttons, music player, lightbox
│   ├── scenes.css      ← layout/design of each of the 8 scenes
│   ├── animations.css  ← keyframes, light sweep, reduced-motion support
│   └── responsive.css  ← phone / tablet / desktop / landscape tweaks
├── js/
│   ├── config.js       ← ★ EDIT THIS: names, messages, letter, photos, music
│   ├── main.js         ← connects everything together
│   ├── scenes.js       ← scene transitions and progress dots
│   ├── effects.js      ← golden dust, fireworks, confetti
│   ├── music.js        ← music player + sound effects
│   ├── gallery.js      ← photo gallery + fullscreen lightbox
│   ├── letter.js       ← envelope + typewriter letter
│   ├── cake.js         ← cake, candles, blow-out (button + optional mic)
│   └── gift.js         ← gift box animation
└── assets/
    ├── photos/         ← ★ your photos (photo1.jpg … photo7.jpg)
    ├── music/          ← put birthday.mp3 here (optional)
    ├── sounds/         ← optional extra sounds (effects are built in)
    ├── fonts/          ← optional self-hosted fonts
    ├── og-image.jpg    ← WhatsApp / social preview image
    └── favicon.svg
```

## Run locally

Just double-click `index.html`. For the most accurate result (and for the microphone feature) use a tiny local server:

```
cd akanksha-birthday
python3 -m http.server 8000
```
Open http://localhost:8000

## Change names and messages

Open `js/config.js`. Every piece of text lives there: name, short name, sender, opening lines, letter, wish text, gift message, memories message, final message and button labels. Save and refresh.
`{name}`, `{short}`, `{sender}` (and upper-case `{NAME}`, `{SHORT}`) are replaced automatically.

The birthday date is **not** invented. `birthdayDate` is empty; add it only if you want to use it.

## Replace or add photos

1. Copy your photos into `assets/photos/` (JPG, JPEG, PNG or WebP).
2. In `js/config.js`, edit the `photos` list. One line per photo:
   `{ src: "assets/photos/photo8.jpg", caption: "Your caption", pos: "50% 25%" }`
3. `pos` decides which part stays visible in the portrait crop (`"50% 0%"` = top, `"50% 100%"` = bottom). Put the face area there.
4. Want a placeholder? Add `placeholder: true` — a clearly labelled "PLACEHOLDER" card appears instead of a photo. Missing files also show a labelled placeholder, never a broken image.
5. The list can hold 20+ photos. `memoryPhotos: [1, 4, 6]` picks which three appear in Scene 7 (0 = first photo). `gift.photo` is the photo inside the gift.

Tip: keep photos around 1000–1400 px on the long side and 80–200 KB each (use squoosh.app). They load lazily.

## Replace the music

Put a **royalty-free or properly licensed** instrumental at `assets/music/birthday.mp3` (or change `music:` in `config.js`). If the file is missing, the website plays a soft built-in instrumental instead, so it always works. Music never starts before the first tap on "OPEN YOUR SURPRISE".

## Put it online (GitHub + Netlify)

**GitHub**
1. Create a new repository on github.com (for example `akanksha-birthday`).
2. In the project folder:
   ```
   git init
   git add .
   git commit -m "Birthday website"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/akanksha-birthday.git
   git push -u origin main
   ```

**Netlify (recommended)**
- Easiest: go to app.netlify.com/drop and drag the whole `akanksha-birthday` folder in. You get a public link in seconds.
- Or: Netlify → Add new site → Import from GitHub → choose the repo. Build command: *(empty)*. Publish directory: `.`

**GitHub Pages (alternative)**: repo → Settings → Pages → Deploy from branch → `main` / root.

**Update the live site**: change files, then `git add . && git commit -m "update" && git push` (Netlify/Pages redeploy automatically), or drag the folder to Netlify again.

## WhatsApp preview

After you get your public URL, open `index.html` and change the `og:image` line to the full address, e.g.
`<meta property="og:image" content="https://YOUR-SITE.netlify.app/assets/og-image.jpg">`, and add
`<meta property="og:url" content="https://YOUR-SITE.netlify.app/">`. WhatsApp caches previews, so a new link or a little wait may be needed.

## Notes
- Fonts (Cinzel, Playfair Display, Poppins, Cormorant Garamond) load from Google Fonts. Offline they fall back to elegant system serif/sans fonts.
- The microphone candle-blowing needs HTTPS (Netlify has it) and only asks permission when the button is tapped. The "BLOW THE CANDLES" button always works.
- Animations, fireworks, confetti and 3D-style cake/gift are built with plain canvas + CSS (no GSAP / Three.js / Howler downloads needed), which keeps it fast on mid-range phones and fully offline-safe. `prefers-reduced-motion` is respected.
