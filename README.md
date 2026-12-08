# Candomblé, Roots of Faith

Documentary website built with plain HTML, CSS and JavaScript. It is hosted with GitHub Pages.

## Folder structure

```
index.html          all the text and sections of the site
css/style.css       colors, fonts and layout (colors live at the top, in :root)
js/config.js        settings: email, trailer link, analytics ID, form address
js/main.js          interactions on every page
team.html           people in the film
learn.html          background on Candomblé
educators.html      guides and private link request form
toolkit.html        partner toolkit and link builder
assets/
  images/           hero-poster.jpg, film-still.jpg, miguel-rosas.jpg, junior.jpg,
                    community.jpg, director.jpg, bahia-terreiro.jpg, saopaulo-terreiro.jpg
    gallery/        01.jpg to 08.jpg
  video/            hero.mp4 (short, silent loop)
  downloads/        discussion-guide.pdf and background-guide.pdf
```

If a photo file is missing, the site shows a colored placeholder with a label, so nothing breaks while the media is being collected.

## How to add media

- **Hero video:** save a short silent loop as `assets/video/hero.mp4`. Keep it under 20 MB.
- **Trailer and clips:** upload to YouTube or Vimeo and paste the embed link in `TRAILER_URL` (in `js/config.js`) or in the `data-video` attribute of each clip in `index.html`.
- **Photos:** use the file names above, or change the `src` in `index.html`.

## Reusing the site for another film

1. Change the colors in `:root` at the top of `css/style.css`.
2. Replace the text in `index.html` (search for each section comment).
3. Swap the files in `assets/`.
4. Update the values in `js/config.js`.

## Documentation

Every step of the build is documented in the [docs](docs/) folder, including the setup, design decisions, a code walkthrough, a media checklist, a thesis reuse guide and a changelog.
