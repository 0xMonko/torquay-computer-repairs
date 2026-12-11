// Business mobile (international format, no +) that form messages go to.
const BUSINESS_MOBILE = "447599212525";

// Mobile menu
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";
  })
);

// Play the diagnostics console when it scrolls into view
const consoleEl = document.querySelector(".console");
if (consoleEl && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  consoleEl.classList.add("is-waiting");
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) {
      consoleEl.classList.replace("is-waiting", "is-running");
      obs.disconnect();
    }
  }, { threshold: 0.4 }).observe(consoleEl);
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Repair form: no server needed. It opens WhatsApp or the visitor's messages
// app with their details filled in, addressed to the business mobile.
const form = document.getElementById("repair-form");
const note = form.querySelector(".form__note");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const missing = ["name", "contact", "problem"].filter((k) => !String(data.get(k)).trim());
  if (missing.length) {
    note.textContent = "Please fill in your name, phone number and the problem.";
    form.querySelector(`[name="${missing[0]}"]`).focus();
    return;
  }
  const text =
    `Repair request\n` +
    `Name: ${data.get("name")}\n` +
    `Phone: ${data.get("contact")}\n` +
    `Device: ${data.get("device")}\n` +
    `Problem: ${data.get("problem")}`;
  const via = e.submitter && e.submitter.value === "sms" ? "sms" : "whatsapp";
  if (via === "sms") {
    window.location.href = `sms:+${BUSINESS_MOBILE}?&body=${encodeURIComponent(text)}`;
    note.textContent = "Opening your messages app. Just press send.";
  } else {
    window.open(`https://wa.me/${BUSINESS_MOBILE}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    note.textContent = "Opening WhatsApp. Just press send.";
  }
});
