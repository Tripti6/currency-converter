// API endpoint
const BASE_URL = "https://api.exchangerate-api.com/v4/latest/USD";

// Selecting elements
const amountInput = document.querySelector(".searchBox");
const convertBtn = document.querySelector(".convert");
const fromSelect = document.querySelector(".from");
const toSelect = document.querySelector(".to");
const outputValue = document.querySelector(".finalValue");
const outputBox = document.getElementById("finalAmount");

// Variables to store values
let fromCurrency = "";
let toCurrency = "";
let amount = 0;

// Capture "from" currency
fromSelect.addEventListener("change", function (e) {
    fromCurrency = e.target.value;
});

// Capture "to" currency
toSelect.addEventListener("change", function (e) {
    toCurrency = e.target.value;
});

// Capture amount
amountInput.addEventListener("input", function (e) {
    amount = e.target.value;
});

// Convert button click
convertBtn.addEventListener("click", function () {
    if (fromCurrency && toCurrency && amount) {
        fetchRates();
    }
});

// Fetch exchange rates
function fetchRates() {
    fetch(BASE_URL)
        .then(response => response.json())
        .then(data => calculateResult(data))
        .catch(error => console.log("Error:", error));
}

// Calculate and display result
function calculateResult(data) {
    const baseRate = data.rates[fromCurrency];
    const targetRate = data.rates[toCurrency];

    const convertedAmount = (targetRate / baseRate) * amount;
    outputValue.textContent = convertedAmount.toFixed(2);
    outputBox.style.display = "block";
}

// Reset function
function resetConverter() {
    outputValue.textContent = "";
    outputBox.style.display = "none";
    amountInput.value = "";
    fromSelect.value = "";
    toSelect.value = "";
}
