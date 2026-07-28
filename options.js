/* The UI is in seconds; storage stays in milliseconds so content.js keeps a single unit. */

const DEFAULTS = {
  enabled: true,
  delayMs: 5000,
};

const $ = (id) => document.getElementById(id);

chrome.storage.sync.get(DEFAULTS, (cfg) => {
  $("enabled").checked = cfg.enabled;
  $("delaySeconds").value = Math.round(cfg.delayMs / 1000);
});

$("save").addEventListener("click", () => {
  const seconds = Number.parseFloat($("delaySeconds").value);
  const delayMs =
    Number.isFinite(seconds) && seconds >= 0 ? Math.round(seconds * 1000) : DEFAULTS.delayMs;

  chrome.storage.sync.set(
    {
      enabled: $("enabled").checked,
      delayMs,
    },
    () => {
      $("status").textContent = "Saved";
      setTimeout(() => ($("status").textContent = ""), 1500);
    }
  );
});
