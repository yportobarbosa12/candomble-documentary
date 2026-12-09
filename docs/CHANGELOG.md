# Changelog

Newest entries at the top. Dates use the Pacific time zone.

## v2.3 (interactive pass)
- Hero photo removed so a video can take its place. Add assets/video/hero.mp4 and it plays automatically.
- New "Roots in time" section: five clickable eras with archive images (arrow keys work).
- Two full-width photo bands with gentle parallax (offering basket, cowrie headdress).
- Lightbox now has previous and next arrows, captions and arrow-key navigation, and works on every photo.
- Film section now shows an early photograph of filhas de santo.
- Edit-suite photos moved to "Behind the scenes".
- Gallery rebuilt with larger tiles. Images are larger across the site.

## v2.2 (first photo batch)
- Added 19 photos: hero poster, home slots, a 14-image filterable gallery, and a "history in images" archive on the Learn page.
- Roles for Miguel Rosas and Júnior Silva added from the edit graphics.
- Edit-suite screenshots cropped and added as behind-the-scenes images. Image inventory in docs/10.

## v2.1 (assignment pass)
- Added favicon set and a 404 page.
- Accessibility upgrades: skip link, focus styles, contrast fixes, video pause button, keyboard tabs and gallery, modal focus handling, aria-controls. axe-core reports 0 violations.
- Forms can send in place through FormSubmit when FORM_EMAIL is set in js/config.js, with mailto as the fallback.
- Tablet testing added. See docs/08 and docs/09.

## v2.0, December 6, 2026

Marketing and education pages adapted from the Website and Communication Plan sections of the Thesis Plan.

- New page `team.html`: people in the film and the director
- New page `learn.html`: what Candomblé is, interactive glossary, the two places, religious freedom, background PDF (adapted from "The science" page of the thesis plan)
- New page `educators.html`: discussion guide, background guide, questions in an accordion, private link request form
- New page `toolkit.html`: partner toolkit with trailer, poster, captions for Instagram, LinkedIn and newsletters, and a UTM link builder
- New PDFs in `assets/downloads/`: `discussion-guide.pdf` and `background-guide.pdf`
- Home page: navigation now links to all pages, poster figure next to the film still, screenings section rewritten with the festival notice (only the trailer is public), link to the full team page
- New `js/config.js` holds the contact email, trailer link, analytics ID, form address and campaign name
- `js/main.js` rewritten so it works on every page; added opt-in Google Analytics with a consent notice, event tracking, copy buttons, the UTM builder, the accordion and the educator request form
- `css/style.css`: styles for inner pages, accordion, resources, toolkit, link builder and the consent notice
- Added `docs/07-marketing-plan.md` and v2 screenshots

## v1.1, November 19, 2026

- Added the `docs/` folder with the full project documentation and screenshots of version 1
- Created a matching organized folder on Yasmin's laptop (Documents / Candomble-Roots-of-Fate)

## v1.0, November 19, 2026

- Built the first version of the website: hero with video area, facts counters, synopsis, four themes, interactive Salvador and São Paulo tabs, people, filterable gallery with lightbox, behind the scenes clips, director's statement, screenings, press, credits and contact form
- Added `README.md` with instructions for adding media and reusing the site
- Pushed to GitHub (`main` branch)
- Turned on GitHub Pages: https://yportobarbosa12.github.io/candomble-documentary/

## Setup, November 18 and 19, 2026

- Connected GitHub to Claude
- Created the public repository `candomble-documentary`
- Installed the Claude GitHub App on that repository only
- Reviewed three inspiration sites: The Biggest Little Farm, The Social Dilemma, One Billion Acres
- Collected the film information: title, synopsis, runtime, year, locations, people, colors
- Wrote the tagline "Two terreiros. One faith. Roots that refuse to be erased."

## v2.4 (poster)
- Added assets/images/poster.jpg (1600 px wide, resized from the 4961x7016 original). Shown in the film section and the toolkit.
- Restored the "Download the poster" button in toolkit.html.
- Alt text now describes the poster as it reads. Title standardized to "Roots of Faith" across the site. Director credit stays "Yasmin Barbosa"; the poster image still reads "Yasmin Dianni".

## v2.5 (title)
- Renamed "Roots of Fate" to "Roots of Faith" in every page, script, stylesheet header, favicon label, docs and the analytics campaign name (now roots-of-faith-launch). Repo and folder names unchanged.

## v2.6 (7 Dec) Content pass
- Hero: removed eyebrow and tagline. The Film: poster first and fully visible, longer plain text, archive photo and man-from-behind photo removed.
- Roots in Time: 7 chapters with simple text, "Did you know?" notes and APA citations. Four ways into the story expanded (dance and incorporation, búzios, community, intolerance). New Offerings and Adornment explainer sections. References list on index and learn.
- Terreiros: São Paulo editing photo replaced by a placeholder. Gallery: forest-leaves removed from index (kept on learn for Oxóssi). Behind the scenes: whole photos (.photo-full). Director statement: quotation mark instead of vertical line.
- learn.html: photo cards, nations, roles, 8 orixá cards with syncretism note, ceremony, archive with lightbox, extended glossary, stats, references.
- educators.html: brown notice replaced by dark "Private links only" card.

## v2.7 (7 Dec) Hero video
- Added assets/video/hero.mp4 from Video_editado_sem_tela.mp4 (audio removed, 1280 wide, 30 fps, H.264, about 9 MB, 53 s loop. Re-encoded the same day at higher quality (CRF 25, slow preset, about 15 MB)). New hero-poster.jpg taken from the video.

## v2.8 (7 Dec) Water accents
- New blue tokens (--water, --water-deep, --water-soft). Wave line under centered titles, wave edge at the bottom of the hero, blue top border on cards and stats, blue in the progress bar, timeline bar, eyebrow drops, orixá cards and highlight boxes.

## v2.9 (7 Dec) New photos
- 14 photos from the filmmaker placed once each: themes (fire bowl, búzios, community circle), Offerings pair, Adornment pair, Roots 1976, learn (orixá cards Iemanjá and Omolu, roles, ceremony row, archive). Orixá cards without a real photo use a color gradient. Added Omolu card. Removed forest-leaves from the orixá cards.

## v2.10 (7 Dec) People
- Added junior.jpg (Júnior Silva portrait) and community.jpg (followers with a flower basket at the sea). Both show on the home page and on team.html. Alt text written. Miguel Rosas portrait still pending.

## v2.11 (7 Dec)
- Búzios theme photo replaced by the candle frame (buzios-candle.jpg). Removed buzios-ritual-candles.jpg.

## v2.12 (7 Dec)
- community.jpg replaced by a frame from the film (video player bar cropped out). Previous community photo (beach flowers) is no longer used on the site.

## v2.47 (Google Analytics on)
- Created a new Google Analytics 4 account ("Candomble Roots of Faith"), property and web data stream for the GitHub Pages URL, separate from the other property in Yasmin's login. Measurement ID `G-BW21D9C70W` is now in `js/config.js` (`GA_ID`). Analytics still loads only after the visitor accepts the consent notice. Data sharing with Google was left off. Reports can take 24 to 48 hours; Realtime is immediate.

## v2.46 (two more Behind the scenes items)
- Added the beach filming video (IMG_7208, converted to H.264 720x1280, 6.6 MB, no autoplay) and the photo of the poster on the easel at the screening to Behind the scenes. The video sits before "On the camera screen". The poster photo closes the section, so it does not sit next to the other poster photo. The section now has 13 items.

## v2.45 (Iansã photo)
- Added the copper crown and burgundy headwrap photo to the Iansã card on the Learn page (`orixa-iansa-copper-crown.jpg`), replacing the blank gradient. Only Exu is still without a photo. The image is small (336x595); source and license are unconfirmed.

## v2.44 (São Paulo photo)
- The Itaquera, East Zone panel now uses the favela photo Yasmin sent (`sao-paulo-favela.jpg`, 1200x675, no watermark). New alt text. The old watermarked Adobe Stock preview was deleted from the site. Credit and license of the new photo are still unconfirmed (noted in `10-image-credits.md`).

## v2.43 (offering photos horizontal)
- The two photos under the offerings (Gifts for Iemanjá, Flowers on the way to the sea) went back to the original horizontal 4:3 frame and size. Only these two changed; the other photo pair keeps its portrait frame. Crops are positioned to keep the ornament, the sea and the woman's face in view.

## v2.42 (island name)
- The island where the first terreiro was filmed is now named Ilha da Barra do Gil. Changed in the home page intro, the Two Terreiros panel title (was "An island in Salvador") and the Learn page comparison text. The panel tag now reads "Near Salvador, Bahia". I read "Ilhada da Barra do Gil" as "Ilha da Barra do Gil"; she should confirm the spelling. A web search places Barra do Gil on Itaparica Island, in the municipality of Vera Cruz, across the bay from Salvador, which is why the text says "across the bay from Salvador".

## v2.41 (director bio, marketing background)
- Team page: a third paragraph in the director bio covers her marketing background: PR and marketing at Snoonu (Qatar), internal communications at Unilever with a focus on AI, marketing with the Office of the Provost at UNR, and the strategic communication and PR track of her M.A. All facts came from her. She should check the wording.

## v2.40 (no empty placeholders on Team and Press)
- Team page: Miguel Rosas and Júnior Silva now have a short bio each. Both use only facts already on the site: who they are, which terreiro they lead, that they appear in the film and speak about their faith with the followers of their house. No dates, places or life details were invented. Their own words and history can replace these when they approve them.
- Home page: the empty "What people are saying" block is now "Tell us what you thought", with a note that the film was first shown at Northwestern University and a button to the contact form. I did not write review quotes, because they would be invented voices. Real quotes go here only when an audience member agrees to be quoted.

## v2.39 (accessibility fix and rubric check)
- The archive photo cards added in v2.38 used a button role on a figure element, which the accessibility test flags as a minor issue. They are now plain boxes with a caption paragraph. The test is clean again on every page.
- docs/12-rubric-check.md rewritten with the current status of each criterion, the open items and the two deliverables still to do.

## v2.38 (archive photos)
- Learn page, "From the archive" is now "Old photographs": eight new black and white photos added to the raffia dancer already there, nine in all. They sit in a three column layout (two on tablets, one on phones) and every photo is shown whole, never cropped, with an enlarge view and a short caption.
- The scans of the first two photos had a frame and a color strip around them, so I trimmed those edges. Nothing inside the pictures was changed.
- Three of the photos are very small (320 x 320, 211 x 221, and 469 x 654 for the portrait), so they look soft when enlarged. The two smallest are shown at their natural size.
- The "Bahia, 1962" caption comes from the original file name of that photo and should be confirmed.

## v2.37 (orixá photos confirmed)
- She confirmed the orixás. The dancer in the green crown and raffia costume now belongs to Ogum (moved from Oxóssi). The dancer in the cowrie and animal skin hat, yellow lace and turquoise beads is now on Oxóssi. The file for the green photo was renamed to orixa-ogum-green-crown.jpg. The hat photo (552 x 362) carries a photographer mark in the corner ("Adeloya Oju Egba"), so its credit and license still need checking.

## v2.36 (Xangô photo)
- Learn page, Orixás: black and white archive photo of a dancer in a crown added to Xangô (she confirmed the orixá). Low resolution (450 x 470) and from an unknown source, so credit and license still need checking.

## v2.35 (orixá photos)
- Learn page, Orixás: photo added to Oxalá (dancer in white with a shell headdress and a white and silver staff) and to Oxóssi (dancer in a crown and green headband, raffia and dark green costume). I matched them by costume color, so she should confirm which orixá each photo shows. Both are small portrait files (335 x 597), framed on the head in the card and shown whole in the enlarge view.
- Two more photos she sent (a black and white archive dancer and a dancer in yellow lace with a cowrie hat) are waiting for her to say which orixá they belong to.

## v2.34 (cleaner look and photo framing)
- Removed the decorative extras: the wave under centered section titles, the small drop-shaped dots before section labels, and the three icons on the offering cards (What is an offering?, Why the water?, When and where). The wave edge at the bottom of the home banner stays.
- Educators page: "Private links only" is now a bold heading with its text underneath, with no lock icon and no green box.
- The people of the terreiro: the community photo is framed on the followers, so their faces show.
- Adornment photos (cowries and raffia dancers): tiles are now portrait (3:4) and start from the top, so the dancers show whole, with their faces.
- Sea, palms and sky: the photo now fills the full width of the page with no green side bars, framed toward the beach and sand.
- Stylesheet and script version tag moved to 2.34.

## v2.33 (cache fix)
- Added a version tag to the stylesheet and script links on every page, so browsers load the newest files instead of an older saved copy. This is why an earlier change (the whole-photo Palms and sea band) could still look zoomed in after publishing.

## v2.32 (Palms and sea photo shown whole)
- The Bahia photo band ("Sea, palms and sky") no longer crops and zooms the photo. It now shows the whole picture with the beach, in the 3:2 shape of the original, and the scroll zoom is off for this band. Replaced the file with the full-resolution original (2576 x 1717) instead of the earlier 2000 px copy, for sharper detail.

## v2.31 (two beach photos in the Gallery)
- Added two photos of the Bahia shore to the Gallery, filed under Water: "The shore in Bahia" (waves on the sand, palms, Salvador skyline) and "Boats across the bay". They sit as a full row just before the cowrie headdress photo, which stays centered. Both were resized to 1800 px wide.

## v2.30 (Learn page fix)
- Fixed a broken spot in "What happens in a ceremony" on the Learn page: stray characters (\1\n and \n) were showing on screen and the three photos below the cards had collapsed into small thumbnails. The photos are back to full size and the three cards now fill the row.

## v2.29 (gallery)
- "Inside the terreiro" photo removed from the Gallery (it stays in Roots in Time, where it is also used).
- With nine photos left, the last one (cowrie headdress) is centered on its row when "All" is selected, so the grid has no empty corner.

## v2.28 (second photo band and gallery)
- The full-width band before Adornment now shows the palms and sea photo (IMG_4214_editada). Its caption changed from "Shells, beads and sky" to "Sea, palms and sky", since the new photo has no shells. The Cowrie shells card no longer says "as in the photo above".
- The cowrie headdress photo that was in the band moved to the Gallery (Adornment filter).

## v2.27 (Deep roots in Bahia)
- Beach walk photo (IMG_4196_editada) now illustrates "Deep roots in Bahia" on the Learn page. It replaces the earlier street photo there, which keeps its place in the Gallery if it was used.

## v2.26 (São Paulo photo, temporary)
- Hillside photo added to the São Paulo tab of Two terreiros. It is a watermarked Adobe Stock preview (1000 x 660), so it works as a placeholder only. It needs a license or a replacement before the site is made public.

## v2.25 (Salvador photo)
- New photo of the Salvador coast (IMG_4199_editada) replaces the earlier street photo in the Salvador, Bahia tab of Two terreiros. The earlier photo was not confirmed to be from the terreiro, so it was taken out.

## v2.24 (búzios frame)
- Film frame of the búzios board (cowries, die, beads, candle) now illustrates theme 02, Búzios. It comes from a screenshot of the film, so I cropped out the black bars, the player controls and the subtitle. The earlier candle photo (buzios-candle.jpg) is no longer used on the page and stays in the gallery folder.

## v2.23 (intolerance photo)
- Photo of a ritual by candlelight added to the Intolerance theme (04), replacing the placeholder. The frame is wide (16:10) for this one so the three people are not cropped apart.

## v2.22 (poster photo brightness)
- Photo next to the film poster now uses the original photo as the phone rendered it (taken from the preview stored inside the DNG file) instead of my own conversion, which came out too dark. Same 3:4 shape, so it fits the tile whole.

## v2.21 (behind the scenes alignment)
- All 11 items in Moments from the making (10 photos and 1 video) now share one tile size (3:4), four per row, with the last row centered. Tiles show the main subject of each photo; the full photo opens in the enlarge view. Two columns on tablets, one on phones.

## v2.20 (edit suite video)
- Phone video of the edit suite timeline added to Behind the scenes, next to the edit photos (portrait, 720 x 1280, about 31 seconds, with sound, loads only when played). This is the only video in the section; the empty clip placeholders stay removed.

## v2.19 (two more behind-the-scenes photos)
- Added the camera screen shot and the interview setup shot (IMG_6692, IMG_6700) after the water's edge photo. Behind the scenes now has 10 photos.

## v2.18 (poster photo)
- Photo of the director next to the film poster added to Behind the scenes as the second photo (from the DNG original, brightened slightly because the room was dark).

## v2.17 (director bio)
- Short biography added under "Behind the camera" on the Team page: more than five documentaries, CNN Brasil, FIFA World Cup broadcast in Qatar, Northwestern, M.A. at the Reynolds School. Based on facts she gave; she should check the wording.

## v2.16 (director photo)
- Director portrait added (assets/images/director.jpg), cropped to a 4:5 portrait around the face. Used in the Director's statement on the home page and on the Team page.

## v2.15 (first screening)
- Screenings section now opens with the first screening at Northwestern University, Illinois, with a phone video filmed from the audience (portrait, 720 x 1280, about 6 MB, with sound, loads only when played) and a poster frame.

## v2.14 (behind the scenes)
- Five phone photos added to Behind the scenes: interview setup in the garden, filming at the water's edge, and three market shots (beads and raffia, cowries and saints, street stall).
- Video clip placeholders removed from this section, since no videos will be shown there.
- Photos are shown whole, in rows of three, with captions and the enlarge view.

## v2.13 (7 Dec)
- miguel-rosas.jpg added (film frame of a person in white lace seen from behind in the forest, arms open). Used on the home page and team.html.
