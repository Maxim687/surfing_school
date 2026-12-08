const menuBtn = document.querySelector(".menu__btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("menu--open");
});

const sr = ScrollReveal({
  origin: "bottom",
  distance: "100px",
  duration: 1500,
  delay: 200,
  reset: false,
  viewFactor: 0.25,
});

if (window.matchMedia("(min-width: 992px)").matches) {
  sr.reveal(".menu__list", { delay: 150, origin: "left" });
}

sr.reveal(".header__phone", { delay: 150, origin: "right" });
sr.reveal(".title-img", { delay: 150, origin: "top" });
sr.reveal(".title-text", { delay: 150, origin: "top" });
sr.reveal(".header__info", { delay: 300, origin: "left" });
sr.reveal(".header__news", { delay: 300, origin: "right" });
sr.reveal(".text", { delay: 300, origin: "left" });
sr.reveal(".about__subtitle", { delay: 300, origin: "left" });
sr.reveal(".about__title", { delay: 300, origin: "left" });
sr.reveal(".about__item", { delay: 300, interval: 300, origin: "bottom" });
sr.reveal(".about__text", { delay: 300, origin: "left" });
sr.reveal(".about__img", { delay: 300, origin: "right" });
sr.reveal(".activities__subtitle", { delay: 300, origin: "left" });
sr.reveal(".activities__title", { delay: 300, origin: "left" });
sr.reveal(".activities__text", { delay: 300, origin: "right" });
sr.reveal(".activities__item", { delay: 300, interval: 300, origin: "top" });
sr.reveal(".reviews__top", { delay: 300, origin: "top" });
sr.reveal(".reviews__item", { delay: 300, interval: 300, origin: "bottom" });
sr.reveal(".footer__title", { delay: 300, origin: "top" });
sr.reveal(".footer__logo", { delay: 300, origin: "bottom" });
sr.reveal(".footer__info-item", { delay: 300, interval: 300, origin: "left" });
sr.reveal(".social-list", { delay: 300, origin: "left" });
sr.reveal(".footer__nav", { delay: 300, origin: "right" });

const refreshReveal = () => window.dispatchEvent(new Event("resize"));
window.addEventListener("load", refreshReveal);
if ("ResizeObserver" in window) {
  let lastHeight = document.body.offsetHeight;
  new ResizeObserver(() => {
    const h = document.body.offsetHeight;
    if (Math.abs(h - lastHeight) > 1) {
      lastHeight = h;
      refreshReveal();
    }
  }).observe(document.body);
}
