# Permalink Tab Auto Closer for Slack

Chrome extension. Click a Slack link anywhere — Claude, Gmail, Calendar, a doc — Slack's page
hands off to the **Slack desktop app** as it already does, and this closes the leftover
browser tab 5 seconds later, returning focus to the tab you were on.

Same shape as [Meetings Page Auto Closer](https://chromewebstore.google.com/detail/meetings-page-auto-closer/pbgidoglkjhfgjhalbbiiahdlokjcplb)
for Zoom, pointed at Slack: let the site do the app hand-off, then get rid of the tab, with a
cancelable countdown so you can keep it when you actually wanted the browser.

It does **not** rewrite URLs or build `slack://` deep links — Slack already opens the app on
its own. That keeps it workspace-agnostic (no team ID to configure) and means there's nothing
to break if Slack changes its URL scheme.

## Install

Once the Chrome Web Store listing is live, install from there in one click. Until then — or if
you'd rather run it from source — use developer mode.

### Install from source (developer mode)

**1. Get the files**

Either clone the repo:

```bash
git clone https://github.com/galbutnotgirl/permalink-tab-auto-closer-for-slack.git
```

Or download a ZIP: **Code** → **Download ZIP** on the repo page, then unzip it. Remember where
it landed — you'll point Chrome at that folder, and **the folder has to stay there**. Chrome
loads an unpacked extension from its path, so moving or deleting it breaks the extension.

**2. Open the extensions page**

Paste `chrome://extensions` into the address bar. (Links to `chrome://` pages don't work — it
has to be typed or pasted.) Or: **⋮** menu → **Extensions** → **Manage Extensions**.

**3. Turn on Developer mode**

Toggle in the **top right** of that page. Without it, the **Load unpacked** button doesn't
appear.

**4. Load unpacked**

Button appears at the **top left** once developer mode is on. Click it and select the folder
containing `manifest.json` — the folder itself, not the file, and not a parent folder.

On macOS, ⇧⌘G in the file dialog lets you paste a path instead of clicking through Finder.

**5. Confirm it loaded**

A card titled **Permalink Tab Auto Closer for Slack** appears with no errors. If you see a red
**Errors** button, open it and file an issue with what it says.

**6. First Slack link**

Chrome asks *"Open Slack?"* the first time a link hands off. Tick **Always allow…** and
confirm, and it won't ask again. That prompt comes from Slack's page triggering the desktop
app, not from this extension.

### Notes on developer-mode installs

- **Chrome may warn about developer-mode extensions** on some restarts, and can disable them
  until you re-enable. Normal for unpacked installs; the store version won't do this.
- **Updates are manual.** `git pull`, then hit the reload ↻ icon on the extension's card.
- **Code changes need that reload** too — editing files doesn't hot-reload.
- **Packing as a `.crx` doesn't avoid any of this.** Chrome blocks `.crx` installs that don't
  come from the Web Store.

No analytics, no network calls, no `tabs` permission. The only permission requested is
`storage`, for the two settings below.

## Where it runs

- `*.slack.com/archives/*` — channel and message permalinks
- `*.slack.com/team/*` — profile links

Deliberately **not** `app.slack.com/client/*` — that's the Slack web client itself, and
auto-closing it would kill the tab of anyone actually using Slack in the browser.

## Settings

Right-click the extension → **Options**, or `chrome://extensions` → Details → Extension options.

- **Enabled** — master switch, without uninstalling.
- **Close delay** — default 5 seconds. The banner shows the countdown and offers **Keep tab**.

## Known limits

- **Unpacked means a dev-mode nag.** Chrome may warn about developer-mode extensions on some
  restarts. Packing it as a `.crx` doesn't help — Chrome blocks non-Web-Store `.crx` installs
  outright, so load-unpacked is the only route short of publishing it.
- **The first hand-off still shows Chrome's "Open Slack?" prompt.** That's Slack's page
  triggering the external protocol, not this extension, and it's the same prompt you get
  today. Tick **Always allow** once and it stops appearing.
- **The delay is a fixed wait, not a signal.** The extension can't detect whether Slack actually
  came to the front, so it closes on a timer regardless. If a hand-off ever fails you'd lose
  the tab — hit **Keep tab** in that window.

## Publishing to the Chrome Web Store

Everything needed is prepared in `store-assets/`:

- [`STORE-LISTING.md`](store-assets/STORE-LISTING.md) — paste-ready name, summary,
  description, category, single-purpose statement, permission justifications, disclaimer
- `store-icon-128.png` — store icon (96×96 artwork on a 128×128 canvas, as the store
  requires; the full-bleed `icons/icon128.png` is for the toolbar and is rejected here)
- `promo-small-440x280.png` — small promo tile
- `screenshot-1-countdown.png`, `screenshot-2-options.png` — 1280×800

Build the upload ZIP with:

```bash
zip -r -X permalink-tab-auto-closer-for-slack.zip manifest.json background.js content.js options.html options.js icons
```

**Screenshot caveat:** both were rendered from `demo-banner.html` / `demo-options.html`,
which reuse the shipped CSS but are not captures of the extension running live. The options
one is a faithful render of the real settings UI. The countdown one shows the real notice on
a neutral stand-in page rather than an actual Slack permalink page — deliberately, so the
listing doesn't reproduce Slack's interface. Retaking the countdown shot from a live tab
after install would be more honest to a reviewer; the demo files exist so either path works.

## Trademark

Not affiliated with, authorized by, endorsed by, or produced by Slack Technologies, LLC or
Salesforce, Inc. "Slack" is a trademark of Slack Technologies, LLC. The name puts "for
Slack" as a trailing descriptor for this reason — see the naming notes in
[`STORE-LISTING.md`](store-assets/STORE-LISTING.md).

## Files

- `manifest.json` — MV3, `storage` permission only
- `content.js` — countdown banner, then asks the worker to close the tab
- `background.js` — previous-active-tab tracking, tab close + focus restore
- `options.html` / `options.js` — settings
