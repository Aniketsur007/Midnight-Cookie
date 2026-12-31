# 🥠 Midnight Cookie

A warm little New Year 2027 web page: a live countdown to midnight, tap-to-launch fireworks, and fortune cookies with funny predictions to share with friends.

Built with plain **HTML, CSS and JavaScript**. No framework, no build step, no dependencies to install.

![Home screen with countdown and fortune cookie](screenshots/01-home.png)

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Customising](#customising)
- [Deployment](#deployment)
- [Author](#author)

## Features

| Feature | What it does |
|---|---|
| ⏳ **Countdown** | Days, hours, minutes and seconds to 1 January 2027, in the visitor's local time |
| 🎆 **Fireworks** | Click or tap empty space to launch one; small ones also appear on their own |
| 🥠 **Fortune cookie** | Cracks open with an animation and shows one of 40 predictions |
| 📤 **Sharing** | Uses the device's share sheet, or copies to the clipboard |
| 🎉 **Midnight celebration** | A greeting banner, confetti and continuous fireworks |
| 🔊 **Sound** | Effects generated in the browser, with a mute button and no audio files |
| 📱 **Responsive** | Adapts from small phones to desktops |

## Screenshots

### Crack a fortune cookie

The two halves swing apart, a paper slip peeks out and the prediction appears below.

![Cracked cookie showing a fortune](screenshots/02-fortune.png)

### Launch fireworks

Tap anywhere that isn't a button or link.

![Fireworks bursting around the countdown](screenshots/03-fireworks.png)

### Midnight

The countdown is replaced by the New Year banner.

![Happy New Year 2027 banner with confetti](screenshots/04-midnight.png)

### Mobile

<table>
  <tr>
    <th>Home</th>
    <th>Fortune</th>
  </tr>
  <tr>
    <td valign="top"><img src="screenshots/05-mobile-home.png" alt="Mobile home screen" width="300"></td>
    <td valign="top"><img src="screenshots/06-mobile-fortune.png" alt="Mobile fortune screen" width="300"></td>
  </tr>
</table>

## Getting started

```bash
git clone https://github.com/Aniketsur007/Midnight-Cookie.git
cd Midnight-Cookie
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You can also just double-click `index.html`.

An internet connection is needed for the Google Fonts (Fredoka and Plus Jakarta Sans). Without it the page falls back to other fonts.

### Preview the midnight celebration

Add `?preview=1` to the address to start a 10-second countdown instead of waiting for New Year:

```
http://localhost:8000/?preview=1
```

## How it works

All the logic is in `script.js`, wrapped in a single function so nothing leaks into the global scope.

### Countdown

`updateCountdown()` runs every 200 ms and compares the current time with `new Date(2027, 0, 1)`. Because that date is built in local time, each visitor celebrates at their own midnight. When the difference reaches zero, `triggerMidnight()` runs once. Anyone opening the page after that moment sees the celebration straight away.

### Fortunes without quick repeats

The 40 predictions are copied into a "deck" and shuffled with the Fisher–Yates algorithm. Each crack takes one card, so **all 40 appear before any repeats**. When the deck is refilled, a swap prevents the last fortune from appearing twice in a row. The deck is held in memory, so reloading the page starts a new one.

### Fireworks and confetti

A full-screen `<canvas>` sits behind the page content and is redrawn with `requestAnimationFrame`.

1. A **rocket** rises from the bottom along a slightly curved path, leaving a short trail.
2. On arrival it bursts in one of three sizes: small, medium or big. Some big bursts fall slowly, like a willow.
3. **Sparks** slow down with drag, fall with gravity, fade and sometimes twinkle.

To keep it smooth, there are at most 8 rockets and 340 sparks at a time, and the canvas pixel ratio is capped at 2.

### Sound

Every effect is synthesised with the **Web Audio API** from oscillators and filtered random noise: the rocket whoosh, bursts, crackles, cookie snap, clock tick and button sounds. Fireworks are panned left or right to match where they are on screen.

Browsers block audio until the visitor interacts with the page, so it stays silent until the first click or tap.

### Sharing

The **Share my fortune** button calls `navigator.share()` where available. Otherwise it copies the fortune and page link to the clipboard and shows "Copied!".

### Accessibility

- Buttons and links have visible keyboard focus and descriptive labels.
- The countdown and fortune areas are marked as live regions for screen readers.
- With **reduced motion** turned on, CSS animations are effectively disabled and the occasional pre-midnight fireworks stop. Fireworks you launch yourself, and the midnight celebration, still animate.

## Project structure

```
Midnight-Cookie/
├── index.html      # Page markup and inline SVG artwork
├── style.css       # Colours, layout, animations, responsive rules
├── script.js       # Countdown, fortunes, fireworks, sound, sharing
├── screenshots/    # Images used in this README
└── README.md
```

## Customising

| To change | Edit |
|---|---|
| Fortunes | `PREDICTIONS` in `script.js` |
| Firework and confetti colours | `FIREWORK_COLORS` and `CONFETTI_COLORS` in `script.js` |
| Theme colours and fonts | CSS variables under `:root` in `style.css` |
| Target year | `targetTime` in `script.js`, plus the "2027" text in `index.html` and `script.js` |
| Footer links | `<footer>` in `index.html` |

## Deployment

This is a static site, so any static host works. For **GitHub Pages**:

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. Save, and wait for the site link to appear.

## Author

**Aniket Sur**

[GitHub](https://github.com/Aniketsur007) · [X](https://x.com/aniket_sur_dev) · [LinkedIn](https://www.linkedin.com/in/aniket-sur) · [Portfolio](https://aniketsur.netlify.app/) · [Buy me a coffee](https://buymeacoffee.com/aniketsur)
