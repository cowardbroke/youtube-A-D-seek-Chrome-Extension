const SMALL_STEP = 5;   // seconds for A / D
const BIG_STEP = 10;    // seconds for Shift+A / Shift+D

document.addEventListener(
  "keydown",
  (e) => {
    if (e.code !== "KeyA" && e.code !== "KeyD") return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    // Don't hijack typing in search box, comments, etc.
    const t = e.target;
    if (
      t.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)
    ) return;

    const video = document.querySelector("video");
    if (!video) return;

    const step = e.shiftKey ? BIG_STEP : SMALL_STEP;
    video.currentTime += e.code === "KeyD" ? step : -step;

    e.preventDefault();
    e.stopPropagation();
  },
  true // capture phase, so it runs before YouTube's own handlers
);