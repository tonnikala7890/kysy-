(() => {
  const requestField = document.querySelector("#website-request");
  const sizeOutput = document.querySelector("[data-request-size]");
  const priceOutput = document.querySelector("[data-request-price]");
  const sizeField = document.querySelector("[data-request-size-field]");
  const priceField = document.querySelector("[data-request-price-field]");
  const form = document.querySelector(".request-form");
  const status = document.querySelector("[data-request-status]");

  if (!(requestField instanceof HTMLTextAreaElement)
    || !(sizeOutput instanceof HTMLElement)
    || !(priceOutput instanceof HTMLElement)
    || !(sizeField instanceof HTMLInputElement)
    || !(priceField instanceof HTMLInputElement)
    || !(form instanceof HTMLFormElement)
    || !(status instanceof HTMLElement)) {
    console.error("Verkkosivupyynnön laskentakenttiä ei löytynyt.");
    return;
  }

  const euroFormatter = new Intl.NumberFormat("fi-FI", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const estimateSiteSizeInKb = (description) => {
    const gameLikeSite = /\b(?:peli[a-zåäö]*|pelatt[a-zåäö]*|interaktiiv[a-zåäö]*|seikkail[a-zåäö]*|taistel[a-zåäö]*|moninpeli|faaraon|aarteet)\b/iu.test(description);
    const extraFeaturePatterns = [
      /\b(?:3d|vr|moninpeli|verkkomoninpeli)\b/iu,
      /\b(?:verkkokauppa|kirjautuminen|tietokanta|maksujärjestelmä)\b/iu,
      /\b(?:musiikki|äänet|ääniraita|video|animaatio)\b/iu
    ];
    const referenceSizeInKb = 188;
    const baseSizeInKb = gameLikeSite ? referenceSizeInKb : referenceSizeInKb / 2;
    const extraFeatureCount = extraFeaturePatterns.filter((pattern) => pattern.test(description)).length;

    return baseSizeInKb + extraFeatureCount * 25;
  };

  const updateEstimate = () => {
    const description = requestField.value.trim();
    status.textContent = "";

    if (!description) {
      sizeOutput.textContent = "Kirjoita ensin kuvaus";
      priceOutput.textContent = "—";
      sizeField.value = "";
      priceField.value = "";
      return;
    }

    const estimatedSizeInKb = estimateSiteSizeInKb(description);
    const priceInEuros = estimatedSizeInKb * 0.01;
    const formattedSize = `${estimatedSizeInKb.toLocaleString("fi-FI")} KB`;
    const formattedPrice = euroFormatter.format(priceInEuros);

    sizeOutput.textContent = formattedSize;
    priceOutput.textContent = formattedPrice;
    sizeField.value = formattedSize;
    priceField.value = formattedPrice;
  };

  requestField.addEventListener("input", updateEstimate);
  form.addEventListener("submit", (event) => {
    if (window.location.protocol === "file:") {
      event.preventDefault();
      status.textContent = "Sähköpostin lähetys ei toimi suoraan HTML-tiedostosta. Julkaise sivusto verkkopalvelimelle ja yritä uudelleen.";
    }
  });
  updateEstimate();
})();
