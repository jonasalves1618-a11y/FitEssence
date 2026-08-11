/*
  CONFIGURAÇÃO RÁPIDA DO FITESSENCE

  1. Mantenha ou altere o preço abaixo.
  2. Cole entre as aspas o link completo do checkout do seu produto.
     Exemplo: https://seu-checkout.com/fitessence
*/
window.FITESSENCE_CONFIG = {
  price: "R$ 19,90",
  checkoutUrl: "COLE_AQUI_O_LINK_DO_CHECKOUT"
};

(function configureFitEssence() {
  const config = window.FITESSENCE_CONFIG || {};
  const price = String(config.price || "R$ 19,90").trim();
  const checkoutUrl = String(config.checkoutUrl || "").trim();
  const hasValidCheckout = /^https:\/\//i.test(checkoutUrl);

  document.querySelectorAll("[data-fit-price]").forEach((element) => {
    element.textContent = price;
  });

  [
    { id: "checkoutBtn", label: `QUERO O FITESSENCE — ${price} ↗` },
    { id: "mobileCheckoutBtn", label: "Quero o guia" }
  ].forEach(({ id, label }) => {
    const button = document.getElementById(id);
    if (!button) return;

    button.textContent = label;

    if (hasValidCheckout) {
      button.href = checkoutUrl;
      button.target = "_blank";
      button.rel = "noopener noreferrer";
      button.removeAttribute("aria-disabled");
      return;
    }

    button.href = "#produto";
    button.setAttribute("aria-disabled", "true");
    button.addEventListener("click", (event) => {
      event.preventDefault();
      window.alert("Antes de publicar, adicione o link real do checkout no arquivo config.js.");
    });
  });
})();
