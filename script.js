const dropList = document.querySelectorAll("select");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");
const getButton = document.querySelector("#btn");
const exchangeRateTxt = document.querySelector(".exchange-rate");
const exchangeIcon = document.querySelector(".icon");

// Populate dropdowns
dropList.forEach((select, index) => {
  for (let code in country_list) {
    let selected =
      index === 0 && code === "USD" ||
      index === 1 && code === "NPR"
        ? "selected"
        : "";
    select.insertAdjacentHTML(
      "beforeend",
      `<option value="${code}" ${selected}>${code}</option>`
    );
  }

  select.addEventListener("change", () => loadFlag(select));
});

// Load flag
function loadFlag(element){
  let img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${country_list[element.value]}/flat/64.png`;
}

// Swap
exchangeIcon.addEventListener("click", () => {
  [fromCurrency.value, toCurrency.value] =
  [toCurrency.value, fromCurrency.value];

  loadFlag(fromCurrency);
  loadFlag(toCurrency);
  getExchangeRate();
});

// Button
getButton.addEventListener("click", e => {
  e.preventDefault();
  getExchangeRate();
});

// Fetch API
function getExchangeRate(){
  let amount = document.querySelector(".amount input").value || 1;

  exchangeRateTxt.innerText = "Getting exchange rate...";

  fetch(`https://v6.exchangerate-api.com/v6/8d4405dec175e46a433db1b3/latest/${fromCurrency.value}`)
    .then(res => res.json())
    .then(data => {
      let rate = data.conversion_rates[toCurrency.value];
      exchangeRateTxt.innerText =
        `${amount} ${fromCurrency.value} = ${(amount * rate).toFixed(2)} ${toCurrency.value}`;
    })
    .catch(() => {
      exchangeRateTxt.innerText = "API Error 😢";
    });
}

window.onload = getExchangeRate;
