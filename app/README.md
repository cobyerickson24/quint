# Quint for iPhone

The App Store version of Quint ([Quint: Dice Game](https://apps.apple.com/app/id6846881673)). It runs the same
game as the website (`../index.html`) inside a native iOS app built with [Capacitor 7](https://capacitorjs.com),
plus native Swift code for the parts the web can't do.

## How it works

**Web layer.** [`build.mjs`](build.mjs) turns `../index.html` into the app's copy in `www/`:
- swaps the CDN links for bundled copies of three.js, cannon.js and PeerJS, and the Google Fonts link for the
  fonts in [`fonts/`](fonts), so the app opens instantly and plays offline (online play still needs the internet)
- removes the website-only parts: the desktop "open this on your phone" page, the web manifest and the App Store banner

**Native layer (Swift)**, in [`ios/App/App`](ios/App/App):
- [`GameCenterPlugin.swift`](ios/App/App/GameCenterPlugin.swift): a custom Capacitor plugin that the game calls as
  `Capacitor.Plugins.GameCenter`. It signs the player in, submits scores to the leaderboards, reports achievements
  (showing Apple's banner only the first time one is earned), and opens the Game Center screen.
- [`AppDelegate.swift`](ios/App/App/AppDelegate.swift): the app and scene life cycle. Invite links
  (`quintdice.com/?join=CODE`) open the app through Universal Links and go straight into the game.

**Capacitor plugins** used from the game: Haptics (vibration on throws, holds and scores), Share (the invite
sheet), In-App Review, Status Bar, App (opening invite links), and Preferences (a native backup of stats and
settings, since iOS can clear web storage when a phone is nearly full).

The app is iPhone only and portrait only for now. iPad is planned (see [`ROADMAP.md`](ROADMAP.md)).

## Building

Needs a Mac with Xcode and Node.js.

```sh
cd app
npm install
npm run ios      # builds www/, copies it into the Xcode project and opens Xcode
```

After changing `../index.html`, run `npm run sync` to rebuild and copy it into Xcode. Signing uses the
developer's own Apple team (bundle ID `com.cobyerickson.pips`).

## Other docs

- [`GAMECENTER.md`](GAMECENTER.md): leaderboard and achievement IDs
- [`STORE.md`](STORE.md): App Store listing text
- [`ROADMAP.md`](ROADMAP.md): planned features
