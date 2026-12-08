# Pawan & Ruchita | Wedding Invitation

A six-page animated invitation: opening, invitation, events, venue, families, RSVP.
Plain HTML, CSS and JavaScript. No frameworks, no build step.

## Files

| File | What it is |
|---|---|
| `config.js` | **All wedding details.** Names, dates, events, venue, families, RSVP number, music. Edit this file. |
| `index.html` | Page structure and illustrations. Edit only the `<title>` and `og:` tags at the top. |
| `style.css` | Design and animations. |
| `script.js` | Page turns, history, countdown, RSVP, music, petals. |
| `assets/` | Fonts, favicon and `preview.jpg` (the image WhatsApp shows with the link). |

## Before you share the link

1. Open `config.js` and put your WhatsApp number in `rsvp.whatsappNumber`
   (country code + number, digits only, for example `919876543210`).
2. Host the folder (see below).
3. In `index.html`, change `og:image` to the full link of `assets/preview.jpg`
   and `og:url` to the full link of the site. WhatsApp needs full links to show the preview card.

## Hosting on GitHub Pages

1. Copy this folder into your `pawankb13.github.io` repository, for example as `wedding/`.
2. Commit and push. The invitation will be at `https://pawankb13.github.io/wedding/`.
3. Set `og:image` to `https://pawankb13.github.io/wedding/assets/preview.jpg`.

Any static host works the same way (Netlify, Vercel, your own server).

## Personal links for each guest

Add `?to=` and a name to the link. The opening page greets them and the RSVP form fills in their name.

```
https://pawankb13.github.io/wedding/?to=Sharma%20Family
```

Use `%20` for spaces.

## Turning pages

Guests can tap the buttons, or drag a page with a finger (or mouse) like a real booklet:
drag left to turn forward, right to go back. The corner follows the finger, and the page
finishes the turn when let go past about a third of the way. On the invitation page the
corner lifts once by itself as a hint. Devices set to reduce motion get a simple fade instead.

## Music

Off until a guest taps the music button. By default it plays a soft singing-bowl ambience
generated in the browser. To use your own track, put an MP3 in `assets/` and set
`music.src` in `config.js`, for example `"assets/music.mp3"`.

## Direct links to a page

`#invitation`, `#events`, `#venue`, `#families`, `#rsvp`. For example `.../wedding/#venue`.
