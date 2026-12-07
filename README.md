# Browser Astrology Tool

A free chart tracker. Enter birth data once and get two charts for each person: a True Sidereal chart (13 signs including Ophiuchus, equal houses) and a Tropical chart (Placidus houses). Then search everyone you've entered by sign, house, or aspect, compare charts side by side, and tap any placement to read what it means.

## Using it

Open the page in any browser. Tap the **?** button at the top for the full guide.

**On a phone:** open the link, then install it like an app.
- iPhone (Safari): Share button, then "Add to Home Screen".
- Android (Chrome): browser menu, then "Install app" or "Add to Home Screen".

After the first visit it also opens without an internet connection.

## Your data

There are no accounts, ads, or tracking. Everything you enter is saved in your own browser on that device and is never sent anywhere. That means:

- A different phone, computer or browser starts empty.
- Clearing your browser's site data erases what's saved.

So use **Tools › Download backup (.json)** now and then. To move people to another device, download a backup there and open it on the other device with **Import / restore…**, choosing **Merge**.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.json`, `icon-*.png`, `apple-touch-icon.png` | Let phones install it with its own icon |
| `sw.js` | Lets the installed app open offline. Change `VERSION` in it whenever `index.html` changes |
| `lib/` | Two open-source libraries the app uses, with their licenses |

## Credits

- Sidereal sign boundaries follow the True Sidereal Midpoint Method as taught by Mastering the Zodiac (masteringthezodiac.com).
- Planet positions: [astronomy-engine](https://github.com/cosinekitty/astronomy) by Don Cross (MIT License, see `lib/LICENSE-astronomy-engine.txt`).
- Time zone lookup: [tz-lookup](https://github.com/darkskyapp/tz-lookup) (CC0, see `lib/LICENSE-tz-lookup.txt`).
- Interpretation text is original writing for this app.

Made by Jen Marin, Old Growth Healing Arts, Olympia, Washington.

## Updating

This copy is built from Jen's own version of the app, which lives in Claude. To update it, ask Claude to rebuild the public copy, then upload the new files over the old ones.
