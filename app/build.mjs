// Builds app/www (what the iPhone app shows) from the website's index.html:
// the same game, with the 3D/physics/online libraries and fonts bundled in the app instead of
// downloaded from the internet, so it opens offline and instantly.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, '..');
const www = path.join(here, 'www');
const nm = path.join(here, 'node_modules');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'vendor'), { recursive: true });

let html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
const swap = (from, to) => {
  if (!html.includes(from)) throw new Error('build: expected to find ' + from);
  html = html.split(from).join(to);
};
// Google Fonts -> fonts bundled in the app
html = html.replace(/<link rel="preconnect" href="https:\/\/fonts\.g[^>]*>\n?/g, '');
html = html.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">');
// libraries from the CDN -> bundled copies (same versions)
swap('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'vendor/three.min.js');
swap('https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js', 'vendor/cannon.min.js');
swap("add('https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js').catch(() => add('https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'))", "add('vendor/peerjs.min.js')");
// website-only pieces: the Home Screen manifest
html = html.replace(/<!-- desk-gate:[\s\S]*?<!-- \/desk-gate -->\n?/, ''); // phones only; the app never shows the laptop page
html = html.replace(/<link rel="manifest"[^>]*>\n?/, '');
html = html.replace(/<!-- Smart App Banner[^\n]*\n<meta name="apple-itunes-app"[^>]*>\n?/, ''); // the App Store banner is for Safari, not the app itself
if (/https:\/\/(cdnjs|unpkg|fonts\.g)/.test(html)) throw new Error('build: an internet link is left in the page');
fs.writeFileSync(path.join(www, 'index.html'), html);

const copy = (from, to) => fs.cpSync(from, path.join(www, to), { recursive: true });
copy(path.join(nm, 'three/build/three.min.js'), 'vendor/three.min.js');
copy(path.join(nm, 'cannon/build/cannon.min.js'), 'vendor/cannon.min.js');
copy(path.join(nm, 'peerjs/dist/peerjs.min.js'), 'vendor/peerjs.min.js');
copy(path.join(site, 'sounds'), 'sounds');
copy(path.join(here, 'fonts'), 'fonts');
for (const f of ['icon-180.png', 'icon-192.png', 'apple-touch-icon.png', 'quint-icon-180.png', 'quint-icon-192.png', 'quint-die-180.png', 'quint-die-192.png']) copy(path.join(site, f), f);
console.log('built app/www');
