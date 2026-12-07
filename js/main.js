// Change this message to whatever you want to say.
const MESSAGE = "Happy Birthday!\nThese flowers are for you 🌸";

window.addEventListener("DOMContentLoaded", () => {
  // Stars
  const night = document.querySelector(".night");
  for (let i = 0; i < 90; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = Math.random() * 2.2 + 0.8;
    s.style.cssText =
      `left:${Math.random() * 100}%;top:${Math.random() * 70}%;` +
      `width:${size}px;height:${size}px;` +
      `--t:${2 + Math.random() * 4}s;animation-delay:${Math.random() * 4}s`;
    night.appendChild(s);
  }

  // Start the animations shortly after load
  setTimeout(() => document.body.classList.remove("not-loaded"), 800);

  // Typewriter title, starts once the flowers have bloomed
  const el = document.getElementById("title");
  let i = 0;
  setTimeout(function type() {
    el.textContent = MESSAGE.slice(0, ++i);
    if (i < MESSAGE.length) setTimeout(type, 110);
    else el.classList.add("done");
  }, 6500);
});
