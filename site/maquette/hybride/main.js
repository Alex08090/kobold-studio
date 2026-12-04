/* studio.kohbolt — maquette hybride (typo Ouam × interface Adveris)
   GSAP (ScrollTrigger, SplitText) + Lenis. Les menus marchent toujours ;
   le mouvement est coupé si le visiteur a demandé de réduire les animations. */

(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const header = document.getElementById("header");

  /* ---------- Menus (sans dépendance au mouvement) ---------- */
  const drop = document.querySelector(".nav__drop");
  const mega = document.getElementById("mega");
  const setMega = (open) => {
    drop.setAttribute("aria-expanded", String(open));
    if (open) { mega.hidden = false; requestAnimationFrame(() => mega.classList.add("is-open")); }
    else { mega.classList.remove("is-open"); setTimeout(() => { if (!mega.classList.contains("is-open")) mega.hidden = true; }, 600); }
  };
  drop.addEventListener("click", () => setMega(drop.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setMega(false); setMobile(false); } });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setMega(false); });

  const burger = document.querySelector(".burger");
  const mobile = document.getElementById("mobile-menu");
  const setMobile = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    mobile.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMobile(burger.getAttribute("aria-expanded") !== "true"));
  mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMobile(false)));

  /* ---------- En-tête : se cache en descendant, revient en remontant ---------- */
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    const down = y > lastY && y > 160;
    header.classList.toggle("is-hidden", down && drop.getAttribute("aria-expanded") !== "true");
    header.classList.toggle("is-solid", y > 40 && !down);
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  if (reduce || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---------- Défilement fluide ---------- */
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -100, duration: 1.4 }); }
    });
  });

  const IO = "power3.inOut"; // proche de cubic-bezier(.6, 0, .3, 1)

  /* ---------- Accroche ---------- */
  // Mots qui montent avec une légère rotation (Ouam), puis mot tournant (Adveris)
  const words = gsap.utils.toArray(".hero [data-word], .hero .inline-sticker");
  gsap.set(".hero__line--grey", { overflow: "hidden", paddingBottom: ".08em" });
  gsap.from(words, { yPercent: 115, rotation: 7, transformOrigin: "0% 100%", duration: 1.1, ease: "expo.out", stagger: 0.1, delay: 0.15 });
  gsap.from(".hero__rotator .is-on", { yPercent: 115, duration: 1.1, ease: "expo.out", delay: 0.45 });
  gsap.from(".hero__sub", { y: 24, opacity: 0, duration: 1, ease: "expo.out", delay: 0.8 });

  const rot = gsap.utils.toArray(".rot__word");
  let cur = 0;
  rot.forEach((w, i) => { w.classList.remove("is-on"); gsap.set(w, { position: "absolute", opacity: 1, yPercent: i ? 110 : 0 }); });
  gsap.set(".hero__rotator", { width: () => Math.max(...rot.map((w) => w.offsetWidth)) });
  const turn = () => {
    const out = rot[cur]; cur = (cur + 1) % rot.length; const inn = rot[cur];
    gsap.to(out, { yPercent: -110, duration: 1.2, ease: IO });
    gsap.fromTo(inn, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: IO });
  };
  gsap.delayedCall(3.6, function loop() { turn(); gsap.delayedCall(4.8, loop); });

  // Bobine : arrive réduite, puis grandit jusqu'aux bords de l'écran au défilement
  const reel = document.querySelector("[data-reel]");
  gsap.from(".reel__inner", { scale: 0.72, duration: 1.4, ease: IO, delay: 0.35, transformOrigin: "50% 100%" });
  gsap.to(reel, {
    scale: () => window.innerWidth / reel.offsetWidth, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "+=520", scrub: 0.75, invalidateOnRefresh: true },
  });
  gsap.to(".reel__sticker", { yPercent: -40, rotation: 6, ease: "none", scrollTrigger: { trigger: reel, start: "top bottom", end: "bottom top", scrub: true } });

  /* ---------- Titres de section : mot par mot ---------- */
  document.fonts.ready.then(() => {
    document.querySelectorAll(".h-section, .intro__title, .cta__title").forEach((el) => {
      SplitText.create(el, {
        type: "words", mask: "words", autoSplit: true,
        onSplit: (self) => gsap.from(self.words, {
          yPercent: 110, rotation: 5, transformOrigin: "0% 100%", duration: 1, ease: "expo.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
        }),
      });
    });
    ScrollTrigger.refresh();
  });

  /* ---------- Portfolio : révélation de bas en haut + parallaxe ---------- */
  ScrollTrigger.batch(".shot", {
    start: "top 97%",
    onEnter: (els) => gsap.fromTo(els, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: IO, stagger: 0.12 }),
  });
  gsap.set(".shot", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.utils.toArray(".shot__img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- Services : rangées et pastilles qui arrivent ---------- */
  gsap.utils.toArray(".srv").forEach((row) => {
    gsap.from(row.querySelectorAll(".srv__title, .pills li"), {
      y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.05,
      scrollTrigger: { trigger: row, start: "top 80%", toggleActions: "play none none reverse" },
    });
  });

  /* ---------- Chiffres : compteurs ---------- */
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || "0", 10);
    const from = end > 1000 ? end - 40 : 0;
    const obj = { v: from };
    gsap.to(obj, {
      v: end, duration: 1.6, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
      onStart: () => { el.textContent = from.toFixed(dec).replace(".", ","); },
      onUpdate: () => { el.textContent = obj.v.toFixed(dec).replace(".", ","); },
    });
  });

  /* ---------- Clients : le mur s'allume case par case ---------- */
  gsap.from(".lg", { opacity: 0, duration: 0.6, ease: "power1.out", stagger: { each: 0.04, from: "start" }, scrollTrigger: { trigger: ".clients__wall", start: "top 80%" } });

  /* ---------- Approche : parallaxe différenciée ---------- */
  gsap.utils.toArray(".acard").forEach((card, i) => {
    const amp = i === 1 ? 2 : 10;
    gsap.fromTo(card, { yPercent: amp }, { yPercent: -amp, ease: "none", scrollTrigger: { trigger: ".approach", start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.from(".pin", { scale: 0, rotation: -60, duration: 1, ease: "back.out(1.7)", stagger: 0.12, scrollTrigger: { trigger: ".approach", start: "top 70%" } });

  /* ---------- Pied de page : la marque monte ---------- */
  gsap.from(".footer__mark", { yPercent: 70, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });

  if (!fine) return;

  /* ---------- Pastille-curseur sur la bobine ---------- */
  const pill = document.querySelector(".reel-cursor");
  const px = gsap.quickTo(pill, "x", { duration: 0.4, ease: "power3" });
  const py = gsap.quickTo(pill, "y", { duration: 0.4, ease: "power3" });
  const inner = document.querySelector(".reel__inner");
  inner.addEventListener("pointermove", (e) => { px(e.clientX); py(e.clientY); });
  inner.addEventListener("pointerenter", (e) => { gsap.set(pill, { x: e.clientX, y: e.clientY }); pill.classList.add("is-on"); });
  inner.addEventListener("pointerleave", () => pill.classList.remove("is-on"));
})();
