# Quint

A five-dice scoring game (Yahtzee-style) with real 3D physics dice. Free, with no ads, on iPhone and the web.

- **iPhone:** [Quint: Dice Game on the App Store](https://apps.apple.com/app/id6846881673)
- **Web:** [quintdice.com](https://quintdice.com/)

## Features

- **3D physics dice.** Dice tumble and settle in a wooden tray (three.js for rendering, cannon.js for physics). Tap a die to move it to the hold shelf.
- **Play a friend online.** One player shares a 5-letter code or invite link, and the two devices connect directly over WebRTC (PeerJS is only used to find each other). Both keep a copy of the game and reconnect on their own if one drops off Wi-Fi or closes the app. Invite links open the iPhone app when it's installed.
- **Computer opponent** with three levels. It weighs each scoring box against its expected value and uses the same physics dice as you.
- **Solo and pass-and-play** for up to 4 players on one device.
- **Stats** for best scores, averages, Quints, and your record against each computer level.
- **Game Center** (iPhone): leaderboards and achievements.
- **Accessibility:** VoiceOver labels and Reduce Motion support.

## Rules in brief

Thirteen rounds, up to three throws a turn. Hold any dice between throws, then score the result in one empty box.

- **Upper section:** Ones through Sixes score the sum of that number. 63 or more earns a +35 bonus.
- **Lower section:** 3 and 4 of a kind (sum of all dice), Full house 25, Small straight 30, Large straight 40, Quint (five of a kind) 50, Chance (any sum).
- **Extra Quints** score +100 each once the Quint box holds 50, and act as a joker.

## How it's built

One codebase runs both the website and the iPhone app.

**The game** is a single file, [`index.html`](index.html): plain HTML, CSS and JavaScript. The website is served from this repo by GitHub Pages, loads its libraries from a CDN, and installs to the home screen with a service worker ([`sw.js`](sw.js)) and a web manifest.

**The iPhone app** ([`app/`](app)) wraps the same `index.html` in a native iOS app with [Capacitor](https://capacitorjs.com):

- A build script ([`app/build.mjs`](app/build.mjs)) makes the app's copy of the game, with the libraries and fonts bundled so it opens instantly and plays offline.
- Native Swift code ([`app/ios/App/App`](app/ios/App/App)):
  - [`GameCenterPlugin.swift`](app/ios/App/App/GameCenterPlugin.swift), a custom Capacitor plugin for Game Center sign-in, leaderboards, achievements and the Game Center screen.
  - [`AppDelegate.swift`](app/ios/App/App/AppDelegate.swift), the app and scene life cycle, including invite links that open the app.
- Capacitor plugins for haptics, the share sheet, App Store review prompts, the status bar, and native storage (a backup of stats and settings that iOS won't clear).

More in [`app/README.md`](app/README.md).

## Repo layout

| Path | What it is |
| --- | --- |
| `index.html` | The whole game |
| `sw.js`, `manifest.webmanifest` | Offline support and home-screen install for the website |
| `privacy.html`, `support.html` | Privacy policy and support pages |
| `.well-known/` | Lets invite links open the iPhone app |
| `app/` | The iPhone app (Capacitor + Swift) |
| `app/ROADMAP.md` | What's next |

## Running it locally

Website: serve the folder with any static server (for example `python3 -m http.server`) and open `http://localhost:8000`.

iPhone app: see [`app/README.md`](app/README.md).
