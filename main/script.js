const themeToggle = document.querySelector("#theme-toggle");
const darkIcon = document.querySelector(".header__theme-switch-dark-icon");
const lightIcon = document.querySelector(".header__theme-switch-light-icon");

lightIcon.style.display = "none";

themeToggle.addEventListener("change", () => {
   darkIcon.style.display = themeToggle.checked ? "none" : "flex";
   lightIcon.style.display = themeToggle.checked ? "flex" : "none";
});