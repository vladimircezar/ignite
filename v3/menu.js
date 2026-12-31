const menu = document.querySelector(".nav-toggle");
const nav = document.querySelector("#main-nav");
function show(open) {
  menu.setAttribute("aria-expanded", open);
  nav.classList.toggle("open", open);
  menu.textContent = open ? "Close" : "Menu";
}
menu.onclick = () => show(!nav.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    show(false);
    menu.focus();
  }
});
