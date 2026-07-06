// ЗАМЕНИТЕ эти данные на реальные перед публикацией сайта.
const DRIVER_PROFILE = {
  name: "Ильдар",
  subtitle: "Комфортные поездки по городу",
  phoneDisplay: "+7 909 345-21-27",
  phoneHref: "+79093452127"
};

// ЗАМЕНИТЕ номера карт и имя получателя на реальные реквизиты.
const PAYMENT_DETAILS = [
  {
    bank: "Сбербанк",
    logo: "assets/sber.png",
    cardNumber: "0000 0000 0000 0000",
    recipient: "Ильдар Р.И.",
    glow: "rgba(72, 211, 132, 0.22)"
  },
  {
    bank: "Т-Банк",
    logo: "assets/tbank.png",
    cardNumber: "1111 1111 1111 1111",
    recipient: "Ильдар Р.И.",
    glow: "rgba(255, 221, 84, 0.22)"
  },
  {
    bank: "Альфа-Банк",
    logo: "assets/alfa.png",
    cardNumber: "2222 2222 2222 2222",
    recipient: "Ильдар Р.И.",
    glow: "rgba(239, 49, 36, 0.2)"
  }
];

const copyToast = document.querySelector("#toast");
let toastTimer;

document.addEventListener("DOMContentLoaded", () => {
  applyDriverProfile();
  renderPaymentCards();
  setupCopyActions();
  setupRevealAnimation();
  setupHeroGlow();
});

function applyDriverProfile() {
  const phoneText = document.querySelector("[data-phone-text]");
  const phoneCopyButton = document.querySelector("[data-phone-copy]");

  document.querySelector("[data-driver-name]").textContent = DRIVER_PROFILE.name;
  document.querySelector("[data-driver-subtitle]").textContent = DRIVER_PROFILE.subtitle;

  phoneText.textContent = DRIVER_PROFILE.phoneDisplay;
  phoneText.href = `tel:${DRIVER_PROFILE.phoneHref}`;
  phoneCopyButton.dataset.copy = DRIVER_PROFILE.phoneDisplay;
}

function renderPaymentCards() {
  const paymentCards = document.querySelector("#paymentCards");

  paymentCards.innerHTML = PAYMENT_DETAILS.map((item) => `
    <article class="payment-card" style="--bank-glow: ${escapeAttribute(item.glow)}">
      <div class="payment-card__head">
        <div class="bank-brand">
          <span class="bank-logo">
            <img src="${escapeAttribute(item.logo)}" alt="${escapeAttribute(item.bank)}">
          </span>
          <div>
            <div class="bank-name">${escapeHtml(item.bank)}</div>
            <div class="bank-label">Перевод по карте</div>
          </div>
        </div>
      </div>

      ${createRequisiteRow("Номер карты", item.cardNumber)}
      ${createRequisiteRow("Получатель", item.recipient)}
    </article>
  `).join("");
}

function createRequisiteRow(label, value) {
  return `
    <div class="requisite-row">
      <div class="requisite-meta">
        <span class="requisite-label">${escapeHtml(label)}</span>
        <span class="requisite-value">${escapeHtml(value)}</span>
      </div>
      <button class="copy-button" type="button" data-copy="${escapeAttribute(value)}">Скопировать</button>
    </div>
  `;
}

function setupCopyActions() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-copy]");

    if (!button) {
      return;
    }

    copyToClipboard(button.dataset.copy);
    button.classList.remove("is-copied");
    requestAnimationFrame(() => button.classList.add("is-copied"));
    showToast("Скопировано");
  });
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch (error) {
    // Если браузер отказал Clipboard API, используем запасной способ ниже.
  }

  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);
}

function showToast(message) {
  copyToast.textContent = message;
  copyToast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    copyToast.classList.remove("is-visible");
  }, 1800);
}

function setupRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.16
  });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 80}ms`;
    observer.observe(item);
  });
}

function setupHeroGlow() {
  const heroCard = document.querySelector(".hero-card");

  heroCard.addEventListener("pointermove", (event) => {
    const rect = heroCard.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    heroCard.style.setProperty("--spot-x", `${x}%`);
    heroCard.style.setProperty("--spot-y", `${y}%`);
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}
