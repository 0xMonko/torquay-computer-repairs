// Koastal Cyber repairs: small, dependency-free site script. Nothing here sends data to a server.
(function () {
  "use strict";
  var BUSINESS_MOBILE = "447599212525"; // international format, no +
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (!reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("shown"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 5) * 70 + "ms";
      io.observe(el);
    });
  }

  // Repair form: opens WhatsApp or the visitor's messages app with the details filled in.
  var form = document.getElementById("repair-form");
  if (!form) return;
  var msg = document.getElementById("form-msg");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    var missing = ["name", "contact", "problem"].filter(function (k) { return !String(data.get(k) || "").trim(); });
    ["name", "contact", "problem"].forEach(function (k) {
      form.querySelector('[name="' + k + '"]').setAttribute("aria-invalid", missing.indexOf(k) > -1 ? "true" : "false");
    });
    if (missing.length) {
      msg.textContent = "Please fill in your name, phone number and the problem.";
      form.querySelector('[name="' + missing[0] + '"]').focus();
      return;
    }
    var text = "Repair request\n" +
      "Name: " + data.get("name") + "\n" +
      "Phone: " + data.get("contact") + "\n" +
      "Device: " + data.get("device") + "\n" +
      "Problem: " + data.get("problem");
    var viaSms = ev.submitter && ev.submitter.value === "sms";
    if (viaSms) {
      window.location.href = "sms:+" + BUSINESS_MOBILE + "?&body=" + encodeURIComponent(text);
      msg.textContent = "Opening your messages app. Just press send.";
    } else {
      window.open("https://wa.me/" + BUSINESS_MOBILE + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      msg.textContent = "Opening WhatsApp. Just press send.";
    }
  });
})();
