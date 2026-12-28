// Entrance reveals, 3D tilt and parallax. Does nothing if the visitor prefers reduced motion.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const all = s => [...document.querySelectorAll(s)];
  if ("IntersectionObserver" in window && Element.prototype.animate) {
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
      io.unobserve(e.target); e.target.style.opacity = "";
      e.target.animate([{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }],
        { duration: 650, delay: i * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
    }), { threshold: .08 });
    all("section h2, .item, .rows > div, .read ol li, .box, .card").forEach(el => { el.style.opacity = 0; io.observe(el); });
  }
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const track = (el, move, leave) => {
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); move((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); });
      el.addEventListener("pointerleave", leave);
    };
    all(".item, .cards .card").forEach(c => track(c,
      (x, y) => c.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`,
      () => c.style.transform = ""));
    const hero = document.querySelector(".top.hero"), img = hero && hero.querySelector("img");
    if (img) track(hero, (x, y) => img.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 30}deg`, () => img.style.rotate = "");
  }
  const layers = [[".top h1", .18], [".top p", .1], [".hero img", .28], ["header.hero .arch", .2]]
    .flatMap(([s, k]) => all(s).filter(el => !el.closest(".finder")).map(el => [el, k]));
  let busy;
  addEventListener("scroll", () => {
    if (busy) return;
    busy = requestAnimationFrame(() => { busy = 0; layers.forEach(([el, k]) => el.style.translate = `0 ${Math.min(scrollY, 500) * k}px`); });
  }, { passive: true });
})();
