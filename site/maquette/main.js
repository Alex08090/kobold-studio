/* studio.kohbolt — maquette éditoriale v0
   Mouvement : GSAP (ScrollTrigger, SplitText) + Lenis. Tout est désactivé si
   l'utilisateur a demandé de réduire les animations. */

(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  if (reduce || !window.gsap) return;

  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* --- Défilement fluide --- */
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();
        lenis.scrollTo(id, { offset: -40, duration: 1.4 });
      }
    });
  });

  /* --- Hero : les lignes montent, les autocollants arrivent --- */
  gsap.from(".hero .line__in", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.1 });
  gsap.from(".hero .sticker", { scale: 0, rotation: -40, duration: 1.2, ease: "back.out(1.6)", stagger: 0.12, delay: 0.5 });
  gsap.from(".hero__foot > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.6 });

  // Parallaxe des autocollants au défilement
  gsap.utils.toArray(".sticker").forEach((el, i) => {
    gsap.to(el, {
      yPercent: -60 - i * 25, rotation: i % 2 ? -35 : 30, ease: "none",
      scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: true },
    });
  });
  // Léger flottement permanent
  gsap.to(".hero .sticker", { y: "+=12", duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4 });

  /* --- Titres : révélés ligne par ligne --- */
  document.fonts.ready.then(() => {
    document.querySelectorAll("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines", mask: "lines", autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%" },
        }),
      });
    });
    ScrollTrigger.refresh();
  });

  /* --- Apparitions simples --- */
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    if (el.closest(".hero")) return;
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  // Lignes des listes qui se dessinent
  gsap.utils.toArray(".needs__list li, .work__list li").forEach((el) => {
    gsap.from(el, { opacity: 0, y: 30, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } });
  });

  /* --- Compteurs --- */
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || "0", 10);
    const obj = { v: 0 };
    el.textContent = "0";
    gsap.to(obj, {
      v: end, duration: 1.8, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
      onUpdate: () => { el.textContent = obj.v.toFixed(dec).replace(".", ","); },
    });
  });

  /* --- Forfaits : la section claire monte par-dessus --- */
  gsap.from(".plans", {
    borderRadius: "6rem 6rem 0 0", scale: 0.94, ease: "none",
    scrollTrigger: { trigger: ".plans", start: "top bottom", end: "top 20%", scrub: true },
  });

  /* --- Processus : défilement horizontal sur grand écran --- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    const track = document.querySelector(".process__track");
    const pin = document.querySelector(".process__pin");
    const view = document.querySelector(".process__viewport");
    const dist = () => track.scrollWidth - view.clientWidth;
    gsap.to(track, {
      x: () => -Math.max(0, dist()), ease: "none",
      scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + Math.max(1, dist()), pin: true, scrub: 1, invalidateOnRefresh: true },
    });
  });

  /* --- Équipe : légère parallaxe --- */
  gsap.utils.toArray(".member__photo").forEach((el, i) => {
    gsap.fromTo(el, { yPercent: 6 + i * 4 }, { yPercent: -6 - i * 4, ease: "none", scrollTrigger: { trigger: el, scrub: true } });
  });

  /* --- Pied de page : le mot-marque monte --- */
  gsap.from(".footer__mark", { yPercent: 60, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });

  if (!fine) return;

  /* --- Curseur personnalisé --- */
  const cursor = document.querySelector(".cursor");
  const label = cursor.querySelector(".cursor__label");
  const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
  const cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
  window.addEventListener("pointermove", (e) => { cx(e.clientX); cy(e.clientY); });
  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("pointerenter", () => { label.textContent = el.dataset.cursor; cursor.classList.add("is-big"); });
    el.addEventListener("pointerleave", () => cursor.classList.remove("is-big"));
  });

  /* --- Travaux : l'image suit la souris --- */
  const preview = document.querySelector(".work__preview");
  const imgs = preview.querySelectorAll(".work__img");
  const px = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
  const py = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
  const list = document.querySelector(".work__list");
  list.addEventListener("pointermove", (e) => { px(e.clientX); py(e.clientY); });
  list.addEventListener("pointerenter", () => gsap.to(preview, { opacity: 1, scale: 1, duration: 0.5, ease: "expo.out" }));
  list.addEventListener("pointerleave", () => gsap.to(preview, { opacity: 0, scale: 0.6, duration: 0.4, ease: "expo.out" }));
  document.querySelectorAll(".project").forEach((p) => {
    p.addEventListener("pointerenter", () => {
      imgs.forEach((im) => im.classList.toggle("is-on", im.dataset.i === p.dataset.img));
      gsap.fromTo(preview, { rotation: -4 }, { rotation: 3, duration: 0.8, ease: "expo.out" });
    });
  });
  gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0.6 });

  /* --- Bouton magnétique --- */
  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    const mx = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1, .4)" });
    const my = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1, .4)" });
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * 0.35);
      my((e.clientY - r.top - r.height / 2) * 0.35);
    });
    btn.addEventListener("pointerleave", () => { mx(0); my(0); });
  });
})();
