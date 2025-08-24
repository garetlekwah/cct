// ---------------- Tabs ----------------
const btnConverter = document.getElementById("btnConverter");
const btnStopwatch = document.getElementById("btnStopwatch");
const btnCalculator = document.getElementById("btnCalculator");
const converterSection = document.getElementById("converter");
const stopwatchSection = document.getElementById("stopwatch");
const calculatorSection = document.getElementById("calculator");

function switchTab(button, section) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll("nav button").forEach(btn => btn.classList.remove("active"));
  section.classList.add("active");
  button.classList.add("active");
}

btnConverter.addEventListener("click", () => switchTab(btnConverter, converterSection));
btnStopwatch.addEventListener("click", () => switchTab(btnStopwatch, stopwatchSection));
btnCalculator.addEventListener("click", () => switchTab(btnCalculator, calculatorSection));

// ---------------- Currency Converter ----------------
const currencySelects = [document.getElementById("fromCurrency"), document.getElementById("toCurrency")];
const apiUrl = "https://api.exchangerate.host/latest";

async function loadCurrencies() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  const currencies = Object.keys(data.rates);
  currencies.forEach(cur => {
    currencySelects.forEach(sel => {
      const opt = document.createElement("option");
      opt.value = cur;
      opt.textContent = cur;
      sel.appendChild(opt);
    });
  });
  document.getElementById("fromCurrency").value = "USD";
  document.getElementById("toCurrency").value = "EUR";
}

async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  if (!amount) return;

  const res = await fetch(`${apiUrl}?base=${from}&symbols=${to}`);
  const data = await res.json();
  const rate = data.rates[to];
  const result = (amount * rate).toFixed(2);
  document.getElementById("result").textContent = `${amount} ${from} = ${result} ${to}`;
}

loadCurrencies();

// ---------------- Stopwatch ----------------
let timer;
let seconds = 0;
let running = false;

function updateDisplay() {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  document.getElementById("display").textContent = `${hrs}:${mins}:${secs}`;
}

function startStopwatch() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
}

function pauseStopwatch() {
  running = false;
  clearInterval(timer);
}

function resetStopwatch() {
  running = false;
  clearInterval(timer);
  seconds = 0;
  updateDisplay();
}

updateDisplay();

// ---------------- Calculator ----------------
let calcInput = "";

function press(value) {
  calcInput += value;
  document.getElementById("calc-display").value = calcInput;
}

function calculate() {
  try {
    calcInput = eval(calcInput).toString();
    document.getElementById("calc-display").value = calcInput;
  } catch {
    document.getElementById("calc-display").value = "Error";
    calcInput = "";
  }
}

function clearCalc() {
  calcInput = "";
  document.getElementById("calc-display").value = "";
}
