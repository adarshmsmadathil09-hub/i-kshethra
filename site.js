// Opening animation (every page) and the semicircle menu
(() => {
  const root = document.documentElement, logo = document.getElementById("logo"), nav = document.querySelector("header nav");

  if (root.classList.contains("gliding")) {
    const veil = document.body.appendChild(document.createElement("div"));
    veil.id = "veil";
    const reveal = () => root.classList.remove("gliding");
    const start = () => {
      if (!logo.animate) return reveal();
      const r = logo.getBoundingClientRect();
      const x = innerWidth / 2 - (r.left + r.width / 2), y = innerHeight / 2 - (r.top + r.height / 2);
      const big = Math.min(2.2, (innerWidth - 32) / r.width);
      const centre = `translate(${x}px,${y}px) scale(${big})`;
      const glide = logo.animate([
        { transform: `translate(${x}px,${y}px) scale(${big * .64})`, opacity: 0 },
        { transform: centre, opacity: 1, offset: .35 },
        { transform: centre, opacity: 1, offset: .6 },
        { transform: "none", opacity: 1 }
      ], { duration: 2600, easing: "ease-in-out" });
      const timer = setTimeout(reveal, 1700);
      veil.onclick = () => { clearTimeout(timer); glide.finish(); reveal(); };  // tap to skip
    };
    const img = logo.querySelector("img");
    (img.decode ? img.decode() : Promise.resolve()).then(start, start);
  }

  const ARC = '<path pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="M180 10A170 170 0 0 0 180 350"/>';
  nav.insertAdjacentHTML("beforeend", '<svg class="dial-arc" viewBox="0 0 180 360" preserveAspectRatio="none" aria-hidden="true">' + ARC + '</svg>');
  const button = document.createElement("button");
  button.className = "dial-btn";
  nav.after(button);
  const set = open => {
    nav.classList.toggle("open", open);
    button.textContent = open ? "\u2715" : "\u2630";
    button.setAttribute("aria-expanded", open);
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  set(false);
  button.onclick = () => set(!nav.classList.contains("open"));
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  addEventListener("click", e => { if (!nav.contains(e.target) && e.target !== button) set(false); });

  // The arc fills as the page is scrolled; the mobile tab steps aside while scrolling.
  let idle;
  const progress = () => {
    const max = root.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    const path = nav.querySelector(".dial-arc path");
    path.style.strokeDashoffset = 100 - p * 100;
    path.style.opacity = p ? 1 : 0;
  };
  addEventListener("scroll", () => {
    progress(); set(false); button.classList.add("moving");
    clearTimeout(idle); idle = setTimeout(() => button.classList.remove("moving"), 500);
  }, { passive: true });
  addEventListener("resize", progress);
  progress();
})();
