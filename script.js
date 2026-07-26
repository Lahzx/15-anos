// Interações opcionais: contagem regressiva e cópia da chave PIX.
const eventDate = new Date(2027, 3, 24);
const countdown = document.querySelector("[data-countdown]");
const countdownLabel = document.querySelector("[data-countdown-label]");

if (countdown && countdownLabel) {
  const days = Math.max(
    0,
    Math.ceil((eventDate.getTime() - Date.now()) / 86_400_000)
  );
  countdown.textContent = String(days);
  countdownLabel.textContent = days === 1 ? "dia para a celebração" : "dias para a celebração";
}

document.querySelectorAll("[data-copy-pix]").forEach((button) => {
  button.addEventListener("click", async () => {
    const pix = button.dataset.pix || "15988168827";
    const original = button.innerHTML;

    try {
      await navigator.clipboard.writeText(pix);
      button.textContent = "Chave copiada!";
    } catch {
      window.prompt("Copie a chave PIX:", pix);
      button.textContent = "Pronto para copiar";
    }

    window.setTimeout(() => {
      button.innerHTML = original;
    }, 2200);
  });
});
