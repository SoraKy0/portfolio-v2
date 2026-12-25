// Behaviour shared by every version: links, mute button, slime, and the project view.
(() => {
  const { projects, skills } = window.SITE;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const list = (items) => items.map((i) => `<li>${i}</li>`).join("");

  // Fill in the shared text
  $$("[data-text]").forEach((el) => (el.textContent = SITE[el.dataset.text]));
  $$("[data-about]").forEach((el) => {
    const words = el.dataset.about === "shelf" ? [...SITE.about, SITE.aboutShelf] : SITE.about;
    el.innerHTML = words.map((p) => `<p>${p}</p>`).join("");
  });
  $$("[data-skills]").forEach((el) => {
    el.innerHTML = Object.entries(skills)
      .map(([name, items]) => `<div class="skill-group"><h3>${name}</h3><ul>${list(items)}</ul></div>`).join("");
  });
  $$("[data-links]").forEach((el) => {
    const linkedin = SITE.linkedin
      ? `<a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`
      : `<a aria-disabled="true" title="Waiting for the LinkedIn address">LinkedIn</a>`;
    el.innerHTML = `<a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>${linkedin}`;
    el.addEventListener("click", (e) => e.target.closest("a[href]") && Sound.play("tap"));
  });

  // Mute button
  $$("[data-mute]").forEach((b) => {
    const show = () => { b.textContent = Sound.muted ? "Sound off" : "Sound on"; b.setAttribute("aria-pressed", !Sound.muted); };
    b.addEventListener("click", () => { Sound.toggle(); show(); });
    show();
  });

  // Slime: eyes follow the pointer, and it squashes when clicked
  const slimes = $$("[data-slime]");
  slimes.forEach((s) => {
    s.innerHTML = SLIME;
    s.addEventListener("click", () => { Sound.play("boing"); squash(s); });
  });
  function squash(s) {
    if (calm.matches) return;
    $("svg", s).animate(
      [{ transform: "none" }, { transform: "scale(1.2,.7)" }, { transform: "translateY(-32%) scale(.86,1.16)" }, { transform: "scale(1.14,.82)" }, { transform: "scale(.96,1.05)" }, { transform: "none" }],
      { duration: 720, easing: "ease-out" });
  }
  addEventListener("pointermove", (e) => {
    slimes.forEach((s) => {
      const r = s.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height * 0.6);
      const d = Math.hypot(x, y) || 1, reach = Math.min(1, d / 120) * 6;
      $(".s-pupils", s).style.transform = `translate(${(x / d) * reach}px, ${(y / d) * reach}px)`;
    });
  }, { passive: true });

  // Project view. Its size is fixed in base.css, so every project fills the same box.
  const view = document.createElement("dialog");
  view.className = "project";
  view.setAttribute("aria-labelledby", "p-title");
  view.innerHTML = `<div class="p-card"><div class="p-art"></div>
    <div class="p-body" tabindex="-1"><h2 id="p-title"></h2><p class="p-kind"></p><div class="p-text"></div><ul class="p-facts"></ul><h3>Built with</h3><ul class="p-stack"></ul></div>
    <div class="p-nav"><button type="button" data-shut>${document.body.dataset.closeLabel || "Close"}</button><button type="button" data-next></button></div></div>`;
  document.body.append(view);
  const art = $(".p-art", view), body = $(".p-body", view);
  const hooks = {}; // a page can add its own `next` and `close` effects
  let current = 0, source = null, closing = false;

  const at = (i) => projects[(i + projects.length) % projects.length];
  function fill(id) {
    current = projects.findIndex((p) => p.id === id);
    const p = projects[current];
    view.style.setProperty("--item", p.color);
    view.style.setProperty("--gel", p.gel);
    art.innerHTML = ART[p.id];
    $("#p-title").textContent = p.name;
    $(".p-kind", view).textContent = p.kind;
    $(".p-text", view).innerHTML = p.text.map((t) => `<p>${t}</p>`).join("");
    $(".p-facts", view).innerHTML = list(p.facts);
    $(".p-stack", view).innerHTML = list(p.stack);
    $("[data-next]", view).textContent = `Next: ${at(current + 1).name}`;
    body.scrollTop = 0;
    history.replaceState(null, "", `#${id}`);
  }

  // Runs a change with the item's picture gliding between its two places
  function glide(from, to, change) {
    if (!from || !to || !document.startViewTransition || calm.matches) return change();
    from.style.viewTransitionName = "item";
    const t = document.startViewTransition(() => {
      from.style.viewTransitionName = "";
      change();
      to.style.viewTransitionName = "item";
    });
    t.finished.finally(() => (to.style.viewTransitionName = ""));
  }

  function open(id, from) {
    source = from ? $(".art", from) : null;
    glide(source, art, () => { fill(id); view.showModal(); });
  }
  async function close() {
    if (closing) return;
    closing = true;
    Sound.play("putBack");
    if (hooks.close && !calm.matches) await hooks.close();
    glide(art, source, () => view.close());
    closing = false;
  }
  // Moves along the shelf: the old item slides off one side, the new one comes in from the other
  function step(by, point) {
    const p = at(current + by), slide = !calm.matches;
    Sound.play("pick");
    source = null;
    hooks.next?.(p, point);
    const old = slide && art.firstElementChild.cloneNode(true);
    fill(p.id);
    if (!slide) return;
    old.classList.add("leaving");
    art.append(old);
    const timing = { duration: 380, easing: "cubic-bezier(.3,1.25,.5,1)" };
    art.firstElementChild.animate([{ transform: `translateX(${by * 130}%) rotate(${by * 14}deg)` }, { transform: "none" }], timing);
    old.animate([{ transform: "none" }, { transform: `translateX(${by * -130}%) rotate(${by * -14}deg)` }], { ...timing, easing: "ease-in", duration: 240, fill: "forwards" }).finished.then(() => old.remove());
  }

  view.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
  view.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  view.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  view.addEventListener("click", (e) => {
    if (e.target === view || e.target.closest("[data-shut]")) close();
    else if (e.target.closest("[data-next]")) step(1, { x: e.clientX, y: e.clientY });
  });

  window.UI = { $, $$, calm, open, close, squash, view, hooks };
  addEventListener("DOMContentLoaded", () => {
    const id = location.hash.slice(1);
    if (projects.some((p) => p.id === id)) open(id);
  });
})();
