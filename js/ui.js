document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("dragstart", e => e.preventDefault());

document.querySelectorAll(".links .lw").forEach(wrap => {
  const link = wrap.querySelector(".link");
  const restore = () => wrap.classList.remove("pv-dismissed");
  wrap.addEventListener("pointerleave", restore);
  link.addEventListener("focus", () => { if (link.matches(":focus-visible")) restore(); });
  link.addEventListener("click", () => wrap.classList.add("pv-dismissed"));
});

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
