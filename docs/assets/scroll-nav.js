const masthead = document.querySelector(".masthead");
const scrollThreshold = 12;
let mastheadHeight = 0;
let previousPosition = getScrollPosition();
let direction = 0;
let distance = 0;
let frame = 0;

function getScrollPosition() {
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(window.scrollY, limit));
}

function measureMasthead() {
  mastheadHeight = masthead.offsetHeight;
  document.documentElement.style.setProperty("--masthead-height", `${mastheadHeight}px`);
}

function revealMasthead() {
  previousPosition = getScrollPosition();
  direction = 0;
  distance = 0;
  masthead.classList.remove("is-hidden");
}

function updateMasthead() {
  frame = 0;
  const position = getScrollPosition();
  if (position <= mastheadHeight || masthead.contains(document.activeElement)) {
    revealMasthead();
    return;
  }

  const delta = position - Math.max(previousPosition, mastheadHeight);
  previousPosition = position;
  if (delta === 0) return;

  const nextDirection = Math.sign(delta);
  if (nextDirection !== direction) {
    direction = nextDirection;
    distance = 0;
  }
  distance += Math.abs(delta);

  if (distance >= scrollThreshold) {
    masthead.classList.toggle("is-hidden", direction > 0);
    distance = 0;
  }
}

measureMasthead();
if ("ResizeObserver" in window) {
  new ResizeObserver(measureMasthead).observe(masthead);
}
window.addEventListener("scroll", () => {
  if (!frame) frame = window.requestAnimationFrame(updateMasthead);
}, { passive: true });
window.addEventListener("hashchange", revealMasthead);
window.addEventListener("pageshow", revealMasthead);
masthead.addEventListener("focusin", revealMasthead);
