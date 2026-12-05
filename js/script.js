/* Siqueira Guinchos — configuração e interatividade

   Telefone da empresa: (11) 96638-6692. Os links de ligação e WhatsApp
   de toda a página são montados com esse número. */
(function () {
  "use strict";

  const CONFIG = {
    phoneDisplay: "(11) 96638-6692",
    phoneIntl: "5511966386692", // DDI + DDD + número, só dígitos
    defaultMessage: "Olá, preciso de um guincho. Vocês podem me atender?"
  };

  const waLink = (message) =>
    "https://wa.me/" + CONFIG.phoneIntl + "?text=" + encodeURIComponent(message.trim());

  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.textContent = CONFIG.phoneDisplay;
  });

  document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
    el.href = "tel:+" + CONFIG.phoneIntl;
  });

  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = waLink(el.dataset.message || CONFIG.defaultMessage);
    if (el.tagName === "A") {
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  });

  /* Menu mobile */
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav");

  function closeMenu() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* Dúvidas: mantém uma aberta por vez */
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      document.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  /* Formulário de orçamento */
  const form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      form.querySelectorAll("input[required]").forEach((field) => {
        const empty = !field.value.trim();
        field.classList.toggle("invalid", empty);
        field.setAttribute("aria-invalid", String(empty));
        if (empty && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const value = (id) => form.elements[id].value.trim();
      const message = [
        "Olá, preciso de guincho.",
        "",
        "Onde está o carro: " + value("origem"),
        "Veículo: " + value("veiculo"),
        "Destino: " + (value("destino") || "A combinar"),
        "",
        "Pode me falar o valor e quando chega?"
      ].join("\n");

      const link = document.createElement("a");
      link.href = waLink(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    });

    form.querySelectorAll("input").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("invalid");
        field.setAttribute("aria-invalid", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
