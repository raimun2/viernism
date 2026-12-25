# Viernism Manifesto 📅

**We embrace the Friday.**

<audio src="viernism_manifesto.mp3" controls></audio>

The standard calendar is industrial-era propaganda. It forces a Monday start to align your spirit with corporate productivity cycles. 

Viernism is a way of life. It is the fundamental belief that your week should start on the best possible day: Friday. Whether you were born on a Friday (the original Viernistas) or you simply choose to reclaim your time, this is for you. We don't care about your "native" calendar privileges. 

Start the week with the right frequency.

## The Viernista View
Native Google Calendar settings only allow for Saturday, Sunday, or Monday as the start of the week. Friday remains technically marginalised. To bypass this architectural bias without breaking the interface, you must force a custom view:

1. Open **Google Calendar** > **Settings**.
2. Scroll to **View options**.
3. Under **Set custom view**, select **7 days**.

![Viernism in action](viernism.png)

## Strava
On the Strava training log (`strava.com/athletes/<id>/training/log`), the extension reorders the columns so each week reads Friday to Thursday. No settings needed.

## Installation (Developer Mode)
1. Download [viernism.zip](https://viernism.raimundos.cl/viernism.zip) and unzip it.
2. Navigate to `chrome://extensions/` in your browser.
3. Toggle **Developer mode** on (top right).
4. Click **Load unpacked** and select the `viernism` folder.
5. Refresh Google Calendar. Your week now begins on Friday.

## Contributing
The core logic is currently hardcoded for Friday (the Viernista baseline). While we believe Friday is the objective peak of the week, the framework is technically expandable. PRs are welcome if you can justify why another day deserves a start point, but good luck convincing a Viernista.

## Publication
For whoever maintains this repo.

- Static artefact of raimundos.cl, served at https://viernism.raimundos.cl. Rules: `PRACTICAS.md` in `raimun2/raimundos.cl` (type "estático": no login, no data, no database). The page only calls the hub when someone taps "Take it home".
- Cloudflare Worker of static assets with Workers Builds, declared in `wrangler.jsonc` (`custom_domain: true`). No build step; deploy command `npx wrangler deploy`.
- Every push to `main` publishes. Branches are not used to publish.
- Only `public/` is served. The extension files and everything else in the root are not published (`/manifest.json` gives 404).
- `public/viernism.zip` is the extension as users download it: a `viernism/` folder with `manifest.json`, `content.js` and `strava.js`. If any of those three changes, rebuild the zip in the same commit, from the repo root:
  `rm -f public/viernism.zip && mkdir -p /tmp/vz/viernism && cp manifest.json content.js strava.js /tmp/vz/viernism/ && (cd /tmp/vz && zip -rX - viernism) > public/viernism.zip && rm -rf /tmp/vz`
- `public/viernism_manifesto.mp3` and `public/viernism.png` are copies of the root files, which this README uses. If one changes, update both.

### Take it home
A discreet button after the manifesto opens the sheet of raimundos.cl (`https://www.raimundos.cl/js/takehome.js`), where the piece can be bought as a file or a print, or its video saved. What is sold, and for how much, lives in that shop.

- **The piece** (`public/takehome-piece.js`, loaded on the tap) is this week: seven days from the most recent Friday by the visitor's clock, the same rule as `content.js`. Every day has the weight it deserves; Monday is a hairline in fourth place. If either script fails, a short message by the button and nothing else changes.
- Up close, the letters are printed with the manifesto: the exact words of `public/index.html`. If they change there, change them in the piece.
- **The video** is an ordinary week, Monday first, that Friday reorders. It is made in the browser.
- No fonts: the letters are drawn in the file. No app interface, logo or screenshot in the piece.
- `node --test test/*.test.js` checks the dates (leap years included) and the words.
- The extension and its zip do not know about any of this.

## License
MIT. Reclaim your Friday.
