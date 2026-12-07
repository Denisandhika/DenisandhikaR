const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Pesan portofolio dari " + form.get("nama"));
  const body = encodeURIComponent(
    "Nama: " + form.get("nama") + "\nEmail: " + form.get("email") + "\n\nPesan:\n" + form.get("pesan")
  );
  window.location.href = "mailto:denisandhika@gmail.com?subject=" + subject + "&body=" + body;
});
