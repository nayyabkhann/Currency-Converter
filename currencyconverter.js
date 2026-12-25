
const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const FALLBACK_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Adding currencies to dropdowns
for (const select of dropdowns) {
  for (const currCode in countryList) {
    let newOption = document.createElement("option");

    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode === "PKR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Updating country flags
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];

  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// Getting exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = Number(amount.value);

  if (!Number.isFinite(amtVal) || amtVal <= 0) {
    msg.innerText = "Please enter a valid amount";
    return;
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();

  const URL = `${BASE_URL}/${from}.json`;
  const fallbackURL = `${FALLBACK_URL}/${from}.json`;

  try {
    let response = await fetch(URL);

    if (!response.ok) {
      response = await fetch(fallbackURL);
    }

    if (!response.ok) {
      throw new Error("Exchange rate not available");
    }

    let data = await response.json();
    let rate = data[from][to];

    if (typeof rate !== "number") {
      throw new Error("Invalid currency rate");
    }

    let finalAmount = amtVal * rate;

    msg.innerText =
      `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

  } catch (error) {
    msg.innerText = "Unable to get exchange rate. Please try again.";
    console.error(error);
  }
};

// Button click event
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Updating exchange rate when page loads
window.addEventListener("load", () => {
  updateExchangeRate();
});
