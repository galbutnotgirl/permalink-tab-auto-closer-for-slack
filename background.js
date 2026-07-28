/* Tracks the previously-active tab per window so that closing the Slack hand-off tab
   returns you where you were, rather than to whatever tab happens to sit next to it.
   State lives in chrome.storage.session because an MV3 service worker gets suspended
   and would lose in-memory state between the click and the close. */

const key = (windowId) => `win:${windowId}`;

async function recordActivation(tabId, windowId) {
  const k = key(windowId);
  const { [k]: rec = {} } = await chrome.storage.session.get(k);
  if (rec.current !== undefined && rec.current !== tabId) rec.prev = rec.current;
  rec.current = tabId;
  await chrome.storage.session.set({ [k]: rec });
}

chrome.tabs.onActivated.addListener(({ tabId, windowId }) => {
  recordActivation(tabId, windowId);
});

// A tab opened from another app (Claude, Mail, Calendar) becomes active without an
// onActivated in some cases; onCreated+active keeps the chain accurate.
chrome.tabs.onCreated.addListener((tab) => {
  if (tab.active && tab.id !== undefined && tab.windowId !== undefined) {
    recordActivation(tab.id, tab.windowId);
  }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type !== "closeTab" || !sender.tab) return;

  const tabId = sender.tab.id;
  const windowId = sender.tab.windowId;

  (async () => {
    const k = key(windowId);
    const { [k]: rec = {} } = await chrome.storage.session.get(k);

    try {
      await chrome.tabs.remove(tabId);
    } catch (e) {
      // Tab already gone (user closed it during the countdown) — nothing to do.
      sendResponse({ closed: false, reason: e.message });
      return;
    }

    // Restore focus, but never to the tab we just closed.
    if (rec.prev !== undefined && rec.prev !== tabId) {
      try {
        await chrome.tabs.update(rec.prev, { active: true });
      } catch (e) {
        // Previous tab is gone too; Chrome's default activation stands.
      }
    }
    sendResponse({ closed: true });
  })();

  return true; // async sendResponse
});
