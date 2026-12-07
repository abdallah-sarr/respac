/**
 * Mouvement du site, piloté par GSAP et ScrollTrigger. Rien ne bouge si le visiteur réduit les
 * mouvements : BaseLayout ne pose alors pas la classe « motion », et ce script ne tourne pas.
 *  - Les illustrations au trait se dessinent quand elles entrent dans la fenêtre, puis leurs aplats apparaissent.
 *  - Les fils pointillés entre les chapitres se tracent à leur tour.
 *  - Les blocs (data-reveal) glissent doucement ; les listes (data-stagger) apparaissent une à une.
 *  - Les chiffres clés (data-count) comptent jusqu'à leur valeur.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

const root = document.documentElement;

if (root.classList.contains("motion")) {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /** Déclenchement unique, quand l'élément arrive dans le bas de la fenêtre. */
  const when = (trigger: Element, start = "top 88%") => ({ trigger, start, once: true });
  /** Point de départ du glissement selon le côté. */
  const shift = (side?: string) =>
    side === "left" ? { x: -44, y: 0 } : side === "right" ? { x: 44, y: 0 } : { x: 0, y: 28 };
  /** Une fois joué, on rend la main à la feuille de style (survol, impression). */
  const settle = "opacity,transform";

  // Blocs qui glissent doucement. Les enfants d'une liste data-stagger suivent la liste.
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (el.dataset.reveal === "draw" || el.parentElement?.closest("[data-stagger]")) return;
    gsap.from(el, {
      opacity: 0,
      ...shift(el.dataset.reveal),
      duration: 0.6,
      clearProps: settle,
      scrollTrigger: when(el),
    });
  });

  // Listes : chaque élément apparaît à son tour (huit au plus décalés, pour ne pas attendre longtemps)
  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((list) => {
    const items = Array.from(list.children);
    if (items.length === 0) return;
    gsap.from(items, {
      opacity: 0,
      ...shift(list.dataset.stagger),
      duration: 0.55,
      stagger: (i: number) => Math.min(i, 8) * 0.05,
      clearProps: settle,
      scrollTrigger: when(list),
    });
  });

  // Illustrations : le trait se dessine, puis les aplats et les pastilles apparaissent.
  // Les traits pointillés (trajectoires, perforations) n'ont pas de tracé à dessiner : ils apparaissent en fondu.
  const FILLS = ".bg, .p, .rf, .gf, .yf, .beam, .dots";
  const SHAPES = "path, line, polyline, polygon, circle, rect, ellipse";
  document.querySelectorAll<SVGSVGElement>("svg.illu").forEach((svg) => {
    const fills = Array.from(svg.querySelectorAll(FILLS));
    const shapes = Array.from(svg.querySelectorAll<SVGGeometryElement>(SHAPES)).filter((el) => !el.matches(`${FILLS}, .holes`));
    const dotted = shapes.filter((el) => getComputedStyle(el).strokeDasharray !== "none");
    const lines = shapes.filter((el) => !dotted.includes(el));
    const fades = [...Array.from(svg.querySelectorAll(".holes")), ...dotted];
    gsap.set(fills, { opacity: 0 });
    gsap.set(fades, { opacity: 0 });
    gsap.set(lines, { drawSVG: "0%" });
    gsap
      .timeline({ scrollTrigger: when(svg, "top 82%") })
      .to(fills, { opacity: 1, duration: 0.4, stagger: 0.02, ease: "power1.out" }, 0)
      .to(
        lines,
        {
          drawSVG: "100%",
          duration: 0.75,
          stagger: 0.03,
          ease: "power2.inOut",
          // Tracé terminé : on rend le trait à la feuille de style (DrawSVG laisse son motif inline)
          onComplete: () =>
            lines.forEach((el) => {
              el.style.removeProperty("stroke-dasharray");
              el.style.removeProperty("stroke-dashoffset");
            }),
        },
        0.05,
      )
      .to(fades, { opacity: 1, duration: 0.3, ease: "power1.out" }, 0.35);
  });

  // Fils pointillés : sur ordinateur, le trait se trace à travers le masque ; sur mobile, la ligne descend
  const desktop = matchMedia("(min-width: 900px)").matches;
  document.querySelectorAll<HTMLElement>(".thread").forEach((thread) => {
    const mask = thread.querySelector(".mask-path");
    const line = thread.querySelector(".line");
    const [start, end] = Array.from(thread.querySelectorAll(".dot"));
    const tl = gsap.timeline({ scrollTrigger: when(thread) });
    if (desktop && mask) tl.from(mask, { drawSVG: "0%", duration: 0.8, ease: "power2.inOut" }, 0);
    if (!desktop && line) {
      tl.fromTo(line, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "power2.inOut" }, 0);
    }
    if (desktop && start) tl.from(start, { scale: 0, opacity: 0, duration: 0.3, ease: "back.out(2)" }, 0.05);
    if (desktop && end) tl.from(end, { scale: 0, opacity: 0, duration: 0.3, ease: "back.out(2)" }, 0.7);
  });

  // Chiffres clés : ils comptent jusqu'à leur valeur (les petits nombres restent tels quels)
  const nf = new Intl.NumberFormat("fr-FR");
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isInteger(target) || target < 3) return;
    const counter = { value: 0 };
    el.textContent = nf.format(0);
    gsap.to(counter, {
      value: target,
      duration: 1,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = nf.format(Math.round(counter.value));
      },
      scrollTrigger: when(el, "top 92%"),
    });
  });

  // Les points de déclenchement se recalent une fois la page chargée et les polices posées
  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts.ready.then(() => ScrollTrigger.refresh());

  root.classList.add("ready");
}
