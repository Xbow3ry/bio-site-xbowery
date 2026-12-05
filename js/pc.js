(function(){
  const html = document.documentElement;
  const behind = Array.from(document.querySelectorAll("main,.fl.win,.scatter"));
  const calm = matchMedia("(prefers-reduced-motion:reduce)");

  function setupTerminal(root, trigger, onOpen, onClose){
    const closeBtn = root.querySelector(".pc-x");
    const open = () => {
      if (!root.hidden || html.classList.contains("pc-lock") || html.classList.contains("locked")) return;
      root.hidden = false;
      html.classList.add("pc-lock");
      behind.forEach(node => node.inert = true);
      onOpen();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!root.hidden && !root.classList.contains("hide")) root.classList.add("show");
      }));
      closeBtn.focus({ preventScroll: true });
    };
    const close = () => {
      if (root.hidden || root.classList.contains("hide")) return;
      onClose?.();
      root.classList.add("hide");
      root.classList.remove("show");
      setTimeout(() => {
        root.hidden = true;
        root.classList.remove("hide", "run", "done");
        behind.forEach(node => node.inert = false);
        html.classList.remove("pc-lock");
        trigger.focus({ preventScroll: true });
      }, calm.matches ? 0 : 320);
    };
    trigger.addEventListener("click", open);
    root.addEventListener("click", event => {
      if (event.target.closest("[data-close]")) close();
    });
    root.addEventListener("keydown", event => {
      if (event.key === "Escape"){
        event.preventDefault();
        close();
      } else if (event.key === "Tab"){
        const items = root.querySelectorAll(".pc-x, summary, details[open] a[href]");
        const edge = event.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === edge){
          event.preventDefault();
          (event.shiftKey ? items[items.length - 1] : items[0]).focus();
        }
      }
    });
    return open;
  }

  const projects = document.getElementById("projects");
  const projectsOpen = document.getElementById("projectsOpen");
  const openProjects = setupTerminal(projects, projectsOpen, () => {
    projects.querySelectorAll("details[open]").forEach(project => project.open = false);
    projects.querySelector(".pc-body").scrollTop = 0;
  });
  const openLinkedProjects = () => {
    if (location.hash === "#projects") openProjects();
  };
  addEventListener("hashchange", openLinkedProjects);
  document.getElementById("enter")?.addEventListener("click", () => requestAnimationFrame(openLinkedProjects));
  document.addEventListener("DOMContentLoaded", openLinkedProjects);

  const openBtn = document.getElementById("pcOpen");
  const root = document.getElementById("pc");
  if (!openBtn || !root || typeof PC === "undefined") return;

  const body = document.getElementById("pcBody");
  const typed = document.getElementById("pcTyped");
  const caret = document.getElementById("pcCaret");
  const info = document.getElementById("pcInfo");
  const ph = document.getElementById("pcPh");
  const end = document.getElementById("pcEnd");
  const CMD = "neofetch";

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const lines = [];
  const add = n => { n.classList.add("ln"); info.appendChild(n); lines.push(n); return n; };

  const head = el("div", "pc-head");
  head.append(el("b", null, "Xbow3ry"), el("span", "pc-at", "@"), el("b", null, "pc"));
  add(head);
  add(el("div", "pc-rule", "-".repeat(10)));

  const argb = (node, text) => {
    text.split(/(ARGB)/).forEach(part => {
      if (!part) return;
      node.appendChild(part === "ARGB" ? el("span", "pc-argb", part) : document.createTextNode(part));
    });
  };

  PC.forEach(item => {
    if (!item){ add(el("div", "pc-gap")); return; }
    const [key, val, subs] = item;
    const row = el("div", "pc-kv");
    row.appendChild(el("span", "pc-k", key));
    const v = el("span", "pc-v");
    argb(v, val);
    (subs || []).forEach(s => { const d = el("span", "pc-sub"); argb(d, s); v.appendChild(d); });
    row.appendChild(v);
    add(row);
  });

  function loadPhotos(){
    if (ph.children.length) return;
    PC_PHOTOS.forEach((src, i) => {
      const fig = el("figure", "pc-fig");
      fig.style.setProperty("--r", (i % 2 ? 1.4 : -1.6) + "deg");
      const img = new Image();
      img.alt = "";
      img.draggable = false;
      img.decoding = "async";
      img.addEventListener("load", () => { fig.classList.add("ok"); ph.classList.toggle("solo", ph.querySelectorAll(".ok").length === 1); });
      img.addEventListener("error", () => { fig.remove(); ph.classList.toggle("solo", ph.querySelectorAll(".ok").length === 1); });
      img.src = src;
      fig.appendChild(img);
      ph.appendChild(fig);
    });
  }

  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stop = () => { timers.forEach(clearTimeout); timers = []; };

  const showAll = () => {
    typed.textContent = CMD;
    caret.hidden = true;
    root.classList.add("run", "done");
    lines.forEach(n => n.classList.add("on"));
  };

  const play = () => {
    stop();
    typed.textContent = "";
    caret.hidden = false;
    root.classList.remove("run", "done");
    lines.forEach(n => n.classList.remove("on"));
    body.scrollTop = 0;
    if (calm.matches) return showAll();
    let t = 380;
    for (let i = 1; i <= CMD.length; i++){
      later(() => { typed.textContent = CMD.slice(0, i); }, t);
      t += 55 + Math.random() * 45;
    }
    t += 260;
    later(() => { caret.hidden = true; root.classList.add("run"); }, t);
    t += 140;
    lines.forEach((n, i) => later(() => n.classList.add("on"), t + i * 48));
    t += lines.length * 48 + 120;
    later(() => root.classList.add("done"), t);
  };

  setupTerminal(root, openBtn, () => {
    loadPhotos();
    play();
  }, stop);
  end.addEventListener("click", play);
})();
