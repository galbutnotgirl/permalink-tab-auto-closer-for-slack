/* Runs on Slack permalink pages. Slack's own page hands off to the desktop app, so this
   does nothing but wait and then close the leftover tab. A countdown banner lets you
   cancel (same escape hatch as the Zoom auto-closer). */

const DEFAULTS = {
  enabled: true,
  delayMs: 5000,
};

function showCountdown(delayMs, onDone) {
  let cancelled = false;
  let remaining = Math.ceil(delayMs / 1000);

  const mount = () => {
    const bar = document.createElement("div");
    bar.id = "slack-auto-closer-banner";
    bar.setAttribute("role", "status");
    bar.style.cssText = [
      "position:fixed",
      "z-index:2147483647",
      "top:12px",
      "left:50%",
      "transform:translateX(-50%)",
      "display:flex",
      "align-items:center",
      "gap:12px",
      "padding:10px 14px",
      "border-radius:8px",
      "background:#1d1c1d",
      "color:#fff",
      "font:14px/1.3 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif",
      "box-shadow:0 4px 16px rgba(0,0,0,.3)",
    ].join(";");

    const label = document.createElement("span");
    const btn = document.createElement("button");
    btn.textContent = "Keep tab";
    btn.style.cssText = [
      "cursor:pointer",
      "border:1px solid rgba(255,255,255,.4)",
      "background:transparent",
      "color:#fff",
      "border-radius:6px",
      "padding:4px 10px",
      "font:inherit",
    ].join(";");
    btn.addEventListener("click", () => {
      cancelled = true;
      bar.remove();
    });

    bar.append(label, btn);
    document.body.appendChild(bar);

    const tick = () => {
      if (cancelled) return;
      if (remaining <= 0) {
        bar.remove();
        onDone();
        return;
      }
      label.textContent = `Closing this tab in ${remaining}s`;
      remaining -= 1;
      setTimeout(tick, 1000);
    };
    tick();
  };

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
}

chrome.storage.sync.get(DEFAULTS, (stored) => {
  const cfg = { ...DEFAULTS, ...stored };
  if (!cfg.enabled) return;

  showCountdown(cfg.delayMs, () => {
    chrome.runtime.sendMessage({ type: "closeTab" });
  });
});
