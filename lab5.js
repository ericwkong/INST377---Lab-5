function populateCurrencies() {
  console.log("Attempting to Populate Currency Dropdowns");

  const fromCurrencySelect = document.getElementById("fromCurrency");
  const toCurrencySelect = document.getElementById("toCurrency");

  fetch("https://api.frankfurter.dev/v2/currencies")
    .then((result) => result.json())
    .then((resultJson) => {
      console.log(resultJson);

      resultJson.forEach((currency) => {
        console.log(`Currency: ${JSON.stringify(currency)}`);

        const fromOption = document.createElement("option");
        fromOption.innerHTML = `${currency["iso_code"]} - ${currency["name"]}`;
        fromOption.value = currency["iso_code"];
        fromCurrencySelect.appendChild(fromOption);

        const toOption = document.createElement("option");
        toOption.innerHTML = `${currency["iso_code"]} - ${currency["name"]}`;
        toOption.value = currency["iso_code"];
        toCurrencySelect.appendChild(toOption);
      });
    });
}

function convertCurrency() {
  console.log("Attempting to Convert Currency");

  const fromCurrency = document.getElementById("fromCurrency").value;
  const toCurrency = document.getElementById("toCurrency").value;
  const amount = document.getElementById("amount").value;

  if (fromCurrency === toCurrency) {
    alert("You cannot convert the same values");
    return;
  }

  fetch(`https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`)
    .then((result) => result.json())
    .then((resultJson) => {
      console.log(resultJson);

      const convertedAmount = amount * resultJson["rate"];

      document.getElementById("result").innerHTML =
        `${amount} ${fromCurrency} is equal to ${convertedAmount.toFixed(0)} ${toCurrency}`;
    });
}

window.onload = function () {
  populateCurrencies();
};
