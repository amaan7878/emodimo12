/**
 * Adsterra 9-Slot Configuration for emodimo12
 * Paste your 9 Adsterra HTML/script snippets into the corresponding slots below.
 * Leave empty string "" to keep the placeholder visible until your ad codes are ready.
 */
const ADSTERRA_SLOTS = {
  1: "", // Top Leaderboard (728x90)
  2: "", // Hero Medium Rectangle (300x250)
  3: "", // Mid-Page Native Banner
  4: "", // Game Modal Top Banner (468x60)
  5: "", // Game Modal Bottom Banner (728x90)
  6: "", // Left Skyscraper (160x600)
  7: "", // Right Skyscraper (160x600)
  8: "", // Footer Leaderboard (728x90)
  9: ""  // Social Bar / Popunder script
};

(function injectAdsterraAds() {
  Object.entries(ADSTERRA_SLOTS).forEach(([slotId, html]) => {
    if (!html || !html.trim()) return;
    const container = document.getElementById(`ad-slot-${slotId}`);
    if (!container) return;
    container.innerHTML = "";
    const range = document.createRange();
    range.selectNode(container);
    const fragment = range.createContextualFragment(html);
    container.appendChild(fragment);
  });
})();
