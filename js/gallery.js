(function(){
  const slots = Array.from(document.querySelectorAll(".scatter .ph-in"));
  const visible = new Set();
  const showing = new Set();
  const pending = new Set();
  const effects = ["soft", "soft", "rise"];
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  let order = [];

  function nextIndex(){
    if (!order.length){
      order = PHOTOS.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    }
    const position = order.findIndex(i => !showing.has(i));
    if (position !== -1) return order.splice(position, 1)[0];
    if (showing.size < PHOTOS.length){
      order = [];
      return nextIndex();
    }
    return -1;
  }

  function clearOld(slot, keep){
    slot.querySelectorAll("img").forEach(img => {
      if (img === keep) return;
      showing.delete(Number(img.dataset.index));
      img.remove();
    });
  }

  function show(slot){
    if (!visible.has(slot) || pending.has(slot) || document.hidden) return;
    const i = nextIndex();
    if (i < 0) return;

    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.dataset.index = i;
    pending.add(slot);
    showing.add(i);

    img.onload = () => {
      pending.delete(slot);
      if (!visible.has(slot)){
        showing.delete(i);
        return;
      }
      const first = !slot.querySelector("img");
      const effect = first ? "fade" : effects[Math.floor(Math.random() * effects.length)];
      img.className = "fx-" + effect;
      slot.appendChild(img);
      if (!first) setTimeout(() => { if (img.parentElement === slot) clearOld(slot, img); }, 1700);
    };
    img.onerror = () => {
      pending.delete(slot);
      showing.delete(i);
    };
    img.src = PHOTOS[i];
  }

  function fillVisible(){
    visible.forEach(slot => {
      if (!slot.querySelector("img")) show(slot);
    });
  }

  function start(){
    if ("IntersectionObserver" in window){
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries){
          if (entry.isIntersecting && entry.target.offsetParent !== null) visible.add(entry.target);
          else visible.delete(entry.target);
          if (entry.target.offsetParent === null) clearOld(entry.target, null);
        }
        fillVisible();
      }, { rootMargin: "140px" });
      slots.forEach(slot => observer.observe(slot));
    } else {
      const refresh = () => {
        visible.clear();
        slots.forEach(slot => {
          if (slot.offsetParent !== null) visible.add(slot);
          else clearOld(slot, null);
        });
        fillVisible();
      };
      addEventListener("resize", refresh);
      refresh();
    }

    document.addEventListener("visibilitychange", fillVisible);
    slots.forEach((slot, i) => {
      const rotate = () => {
        if (!calm.matches && !slot.closest(".ph").matches(":hover")) show(slot);
        setTimeout(rotate, 7000 + Math.random() * 8000);
      };
      setTimeout(rotate, 8500 + i * 600);
    });
  }

  const entry = document.getElementById("enter");
  if (entry) entry.addEventListener("click", start, { once: true });
  else start();
})();
