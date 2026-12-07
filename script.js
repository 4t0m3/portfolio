const header = document.getElementById("header");
const menu = document.getElementById("menu");
const button = document.querySelector(".menu-btn");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
}
button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const links = menu.querySelectorAll("a");
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  let current = "";
  document.querySelectorAll("section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top <= 120) current = s.id;
  });
  links.forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });

// Reveal once, with a short stagger between siblings
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = i * 70 + "ms";
      e.target.classList.add("visible");
      observer.unobserve(e.target);
      setTimeout(() => (e.target.style.transitionDelay = ""), 900);
    });
  });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
