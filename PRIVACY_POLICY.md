# Privacy Policy — Permalink Tab Auto Closer for Slack

Last updated: 2026-07-27

## Short version

This extension collects nothing, sends nothing, and stores nothing beyond your two
settings on your own device.

## What data is collected

None. Specifically, the extension does not collect, transmit, sell, or share:

- personally identifiable information
- health, financial, or payment information
- authentication information, passwords, or credentials
- personal communications, message content, or channel names
- location data
- web history or browsing activity
- user activity, clicks, or analytics of any kind

## What the extension stores

Two values, in Chrome's `storage.sync` area:

- `enabled` — whether auto-closing is on
- `delayMs` — how long to wait before closing the tab

These are your settings. They live in your Chrome profile and sync between your own
Chrome installations via your Google account, as any Chrome setting does. They are never
transmitted to the developer or any third party.

## Network activity

The extension makes no network requests. It contains no analytics, no telemetry, no
tracking pixels, no remote code, and no third-party libraries or dependencies.

## What the extension can see

A content script runs on `*.slack.com/archives/*` and `*.slack.com/team/*` pages. It does
not read page content, message text, channel names, or the URL beyond what the browser
provides to any script on the page. Its only actions are to display a countdown notice and
to request that its own tab be closed.

The extension does not request the `tabs` permission, so it cannot read the URLs or titles
of your other tabs. It tracks only which tab was active immediately before the current one
— by tab ID, not by URL — so focus can be restored after a tab closes. That value is held
in session storage and is discarded when Chrome quits.

## Permissions and why

- `storage` — to save the two settings above.

No host permissions are requested beyond the two content-script match patterns listed above.

## Changes

Material changes to this policy will be reflected in the "Last updated" date above and in
the extension's store listing.

## Contact

Questions or issues: open an issue on the extension's repository, or use the support
contact listed on the Chrome Web Store listing.
