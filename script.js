// IMPORTANT: Replace this with your WhatsApp number in international format, digits only.
const WHATSAPP_NUMBER = "919619576609";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
document.querySelectorAll(".floating-wa, .wa-number").forEach(link => link.href = whatsappUrl);

document.getElementById("enquiryForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const data = new FormData(this);
  const message = [
    "Hello, I would like to enquire about your engineering services.",
    `Name: ${data.get("name")}`,
    `Company: ${data.get("company") || "Not provided"}`,
    `Email: ${data.get("email")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Project details: ${data.get("message")}`
  ].join("\\n");
  if (WHATSAPP_NUMBER.includes("X")) {
    document.getElementById("formStatus").textContent =
      "Setup needed: add your WhatsApp number in script.js (WHATSAPP_NUMBER) before using the enquiry form.";
    return;
  }
  window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
