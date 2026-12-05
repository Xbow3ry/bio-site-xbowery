document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("dragstart", e => e.preventDefault());

(function(){
  const desktop = matchMedia("(min-width:901px)");
  let opened = null;
  let clicked = null;

  function close(){
    if (!opened) return;
    opened.hidden = true;
    opened = null;
  }

  function open(trigger){
    if (!desktop.matches || clicked === trigger || document.hidden) return;
    const preview = trigger.nextElementSibling;
    if (opened === preview) return;
    close();
    preview.hidden = false;
    opened = preview;
  }

  document.querySelectorAll(".links .link").forEach(trigger => {
    trigger.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") open(trigger);
    });
    trigger.addEventListener("pointerleave", () => {
      if (opened === trigger.nextElementSibling) close();
    });
    trigger.addEventListener("focus", () => {
      if (trigger.matches(":focus-visible")) open(trigger);
    });
    trigger.addEventListener("blur", () => {
      if (opened === trigger.nextElementSibling) close();
    });
    trigger.addEventListener("click", () => {
      clicked = trigger;
      close();
    }, true);
  });

  document.addEventListener("pointermove", event => {
    if (clicked && !clicked.contains(event.target)) clicked = null;
  }, { passive: true });
  document.addEventListener("keydown", event => {
    if (event.key === "Tab") clicked = null;
    if (event.key === "Escape") close();
  });
  addEventListener("blur", close);
  desktop.addEventListener("change", close);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) close();
  });
})();

(function(){
  const toggle = document.getElementById("playerToggle");
  const box = toggle.closest(".win-box");
  toggle.addEventListener("click", () => {
    const expanded = box.classList.toggle("expanded");
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "Свернуть плеер" : "Развернуть плеер");
  });
})();

(function(){
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const narrow = matchMedia("(max-width:900px)");
  const items = Array.from(document.querySelectorAll(".fl"));
  const reset = () => items.forEach(el => el.style.transform = "");
  if (narrow.addEventListener) narrow.addEventListener("change", reset);
  addEventListener("pointermove", e => {
    if (narrow.matches || e.pointerType === "touch") return;
    const nx = e.clientX / innerWidth - .5;
    const ny = e.clientY / innerHeight - .5;
    for (const el of items){
      const d = parseFloat(el.dataset.d || "1") * 26;
      el.style.transform = "translate3d(" + (-nx * d).toFixed(1) + "px," + (-ny * d).toFixed(1) + "px,0)";
    }
  });
})();

(function(){
  function openProjects(){
    if (location.hash === "#projects") document.getElementById("projects-list").open = true;
  }

  window.addEventListener("hashchange", openProjects);
  openProjects();
})();
