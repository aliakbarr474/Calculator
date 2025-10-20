let display = document.getElementById('display');
let submenu = document.getElementById('submenu');
let menuBtn = document.getElementById('menu');
let extraPanel = document.getElementById('extraPanel');

menuBtn.addEventListener('click', () => {
  submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
});

function append(value) {
  if (display.innerText === '0') display.innerText = '';
  display.innerText += value;
}

function clearDisplay() {
  display.innerText = '0';
}

function backspace() {
  display.innerText = display.innerText.slice(0, -1) || '0';
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = 'Error';
  }
}

document.getElementById('scientific').addEventListener('click', () => {
  submenu.style.display = 'none';
  showScientific();
});

document.getElementById('unit').addEventListener('click', () => {
  submenu.style.display = 'none';
  showUnitConversion();
});

document.getElementById('currency').addEventListener('click', () => {
  submenu.style.display = 'none';
  showCurrencyConversion();
});

function showScientific() {
  extraPanel.style.display = 'block';
  extraPanel.innerHTML = `
    <button onclick="scientificCalc('sqrt')">√</button>
    <button onclick="scientificCalc('pow')">x²</button>
    <button onclick="scientificCalc('sin')">sin</button>
    <button onclick="scientificCalc('cos')">cos</button>
    <button onclick="scientificCalc('tan')">tan</button>
  `;
}

function scientificCalc(func) {
  let val = parseFloat(display.innerText);
  if (isNaN(val)) return;
  switch(func) {
    case 'sqrt': display.innerText = Math.sqrt(val); break;
    case 'pow': display.innerText = Math.pow(val, 2); break;
    case 'sin': display.innerText = Math.sin(val * Math.PI/180).toFixed(4); break;
    case 'cos': display.innerText = Math.cos(val * Math.PI/180).toFixed(4); break;
    case 'tan': display.innerText = Math.tan(val * Math.PI/180).toFixed(4); break;
  }
}

function showUnitConversion() {
  extraPanel.style.display = 'block';
  extraPanel.innerHTML = `
    <h4>Unit Conversion (Meters ↔ Kilometers)</h4>
    <input id="unitInput" type="number" placeholder="Enter value">
    <select id="unitSelect">
      <option value="m_to_km">Meters → Kilometers</option>
      <option value="km_to_m">Kilometers → Meters</option>
    </select>
    <button onclick="convertUnit()">Convert</button>
    <p id="unitResult"></p>
  `;
}

function convertUnit() {
  let val = parseFloat(document.getElementById('unitInput').value);
  let type = document.getElementById('unitSelect').value;
  let result = '';
  if (isNaN(val)) result = 'Enter a valid number';
  else {
    if (type === 'm_to_km') result = (val / 1000) + ' km';
    else result = (val * 1000) + ' m';
  }
  document.getElementById('unitResult').innerText = result;
}

function showCurrencyConversion() {
  extraPanel.style.display = 'block';
  extraPanel.innerHTML = `
    <h4>Currency Conversion (USD ↔ PKR)</h4>
    <input id="currencyInput" type="number" placeholder="Enter amount">
    <select id="currencySelect">
      <option value="usd_to_pkr">USD → PKR</option>
      <option value="pkr_to_usd">PKR → USD</option>
    </select>
    <button onclick="convertCurrency()">Convert</button>
    <p id="currencyResult"></p>
  `;
}

function convertCurrency() {
  let val = parseFloat(document.getElementById('currencyInput').value);
  let type = document.getElementById('currencySelect').value;
  let result = '';
  const rate = 280;
  if (isNaN(val)) result = 'Enter a valid number';
  else {
    if (type === 'usd_to_pkr') result = (val * rate) + ' PKR';
    else result = (val / rate).toFixed(2) + ' USD';
  }
  document.getElementById('currencyResult').innerText = result;
}
