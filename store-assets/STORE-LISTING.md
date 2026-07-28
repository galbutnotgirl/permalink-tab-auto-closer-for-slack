# Chrome Web Store listing copy

Paste-ready. Field names match the Developer Dashboard.

---

## Name (max 45 chars)

```
Permalink Tab Auto Closer for Slack
```
35 characters. Trademark trails the descriptive name — see **Naming** below.

---

## Summary / short description (max 132 chars)

```
Closes the leftover browser tab after a Slack link opens the desktop app, and restores focus to the tab you were on.
```
115 characters.

---

## Detailed description

```
Click a Slack link in your email, calendar, notes, or chat and Slack opens in the desktop app — but the browser tab it came through stays behind. Over a day that adds up to a row of dead tabs.

This extension closes that tab for you, a few seconds after the hand-off, and returns focus to the tab you were on before the link opened.

HOW IT WORKS

Slack's own page already hands off to the desktop app. This extension does not change that, does not rewrite URLs, and does not build slack:// links. It waits, then closes the tab. Because it stays out of the hand-off, there is nothing to break if Slack changes how its links work, and no workspace ID to configure.

A small countdown notice appears while it waits. Click "Keep tab" if you wanted the browser this time, and the tab stays open.

WHERE IT RUNS

- Slack channel and message permalinks (*.slack.com/archives/...)
- Slack profile links (*.slack.com/team/...)

It deliberately does NOT run on app.slack.com — that is the Slack web client itself, and closing it would shut a tab you are actively working in.

SETTINGS

- On/off switch, so you can pause it without uninstalling.
- Close delay, in seconds. Default is 5.

PRIVACY

- No data collected. No analytics, no telemetry, no network requests at all.
- No third-party libraries or dependencies.
- One permission: "storage", used only to remember your two settings.
- The "tabs" permission is NOT requested, so the extension cannot read the URLs or titles of your other tabs.

NOT AFFILIATED WITH SLACK

This extension is not affiliated with, authorized by, endorsed by, or produced by Slack Technologies, LLC or Salesforce, Inc. "Slack" is a trademark of Slack Technologies, LLC.
```

---

## Category

`Workflow & Planning` (alternative: `Productivity`)

## Language

English (United States)

---

## Privacy practices tab

**Single purpose description:**

```
This extension has one purpose: to close the browser tab that remains open after a Slack permalink hands off to the Slack desktop app, and to restore focus to the previously active tab.
```

**Permission justification — `storage`:**

```
Stores the user's two settings: whether auto-closing is enabled, and the delay in seconds before a tab closes. No other data is written and nothing is transmitted.
```

**Host permission justification** (if the dashboard asks about the content-script match patterns):

```
The content script must run on Slack permalink pages (*.slack.com/archives/* and *.slack.com/team/*) because those are the pages left behind after a link opens the Slack desktop app. It displays a countdown notice on that page and requests that its own tab be closed. It does not read page content.
```

**Remote code:** select **No, I am not using remote code**. If the dashboard still demands a
justification field, paste:

```
No remote code is used. All JavaScript is contained in the extension package. There are no external scripts, no eval or new Function, no remotely hosted modules, and no network requests of any kind.
```

**Data usage certifications:** Declare no collection for every category. Then check the
three certification boxes:
- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL:** required only if you declare any data collection. Since nothing is
collected, this is optional — but supplying one helps review. Host `PRIVACY_POLICY.md` in a
public repo and link the raw file.

---

## Naming — why this title

The comparable Zoom extension is titled "Meetings Page Auto Closer for Zoom": descriptive
name first, trademark as a trailing "for X" descriptor, plus an explicit disclaimer in the
description. A sibling listing that led with the trademark ("Zoom Meetings Page Auto
Closer") was removed from the store in March 2022 for a policy violation — the stated
reason was not specific, so the naming link is suggestive rather than proven.

Slack's brand guidance follows the same convention: "for Slack" as a trailing descriptor is
acceptable; "Slack" as part of the product name is not. Keep the disclaimer paragraph in the
description regardless — it is cheap and directly addresses the affiliation question a
reviewer will have.

---

## Assets checklist

| Asset | Requirement | File |
|---|---|---|
| Store icon | 128×128 PNG, **96×96 artwork + 16px transparent padding per side** | `store-icon-128.png` ✅ |
| Screenshot | ≥1 (max 5), exactly 1280×800 or 640×400, full bleed | `screenshot-1-countdown.png`, `screenshot-2-options.png` ✅ |
| Small promo tile | 440×280 — listings without one rank lower in search | `promo-small-440x280.png` ✅ |
| Marquee promo tile | 1400×560, optional | not created |

**Do not upload `../icons/icon128.png` as the store icon.** The manifest icons are
full-bleed, which is right for the toolbar and wrong for the listing — the store requires the
transparent margin. `store-icon-128.png` is the padded version.

## Settings page (separate from the listing)

Two publish blockers live under **Account / Settings**, not the item:

1. **Contact email** — enter it.
2. **Verify** that email — Google sends a link; publishing stays blocked until you click it.
