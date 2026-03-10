// Redesigned script for new UI and features
const form = document.getElementById('converter-form');
const tempInput = document.getElementById('temperature');
const unitFrom = document.getElementById('unit-from');
const unitTo = document.getElementById('unit-to');
const inputPreview = document.getElementById('input-preview');
const outputPreview = document.getElementById('output-preview');
const historyList = document.getElementById('history-list');
const clearBtn = document.getElementById('clear-history');

let conversions = [];

function convertTemperature(value, from, to) {
    let celsius;
    if (from === 'celsius') celsius = value;
    else if (from === 'fahrenheit') celsius = (value - 32) * 5/9;
    else if (from === 'kelvin') celsius = value - 273.15;
    let result;
    if (to === 'celsius') result = celsius;
    else if (to === 'fahrenheit') result = (celsius * 9/5) + 32;
    else if (to === 'kelvin') result = celsius + 273.15;
    return Math.round(result * 100) / 100;
}

function getUnitSymbol(unit) {
    if (unit === 'celsius') return '°C';
    if (unit === 'fahrenheit') return '°F';
    if (unit === 'kelvin') return 'K';
    return '';
}

function updateResult(input, from, output, to) {
    inputPreview.textContent = `${input} ${getUnitSymbol(from)}`;
    outputPreview.textContent = `${output} ${getUnitSymbol(to)}`;
}

function addToHistory(input, from, output, to) {
    const entry = {
        input, from, output, to, time: new Date().toLocaleTimeString()
    };
    conversions.unshift(entry);
    if (conversions.length > 8) conversions.pop();
    renderHistory();
    saveHistory();
}

function renderHistory() {
    historyList.innerHTML = '';
    if (conversions.length === 0) {
        const li = document.createElement('li');
        li.className = 'empty';
        li.textContent = 'No conversions yet.';
        historyList.appendChild(li);
        return;
    }
    conversions.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.input} ${getUnitSymbol(item.from)} → ${item.output} ${getUnitSymbol(item.to)} (${item.time})`;
        historyList.appendChild(li);
    });
}

function saveHistory() {
    localStorage.setItem('tempx_history', JSON.stringify(conversions));
}

function loadHistory() {
    const data = localStorage.getItem('tempx_history');
    if (data) {
        conversions = JSON.parse(data);
        renderHistory();
    }
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const value = tempInput.value.trim();
    if (value === '' || isNaN(value)) {
        updateResult('-', unitFrom.value, '-', unitTo.value);
        return;
    }
    const inputVal = parseFloat(value);
    const from = unitFrom.value;
    const to = unitTo.value;
    if (from === to) {
        updateResult(inputVal, from, inputVal, to);
        addToHistory(inputVal, from, inputVal, to);
        return;
    }
    const result = convertTemperature(inputVal, from, to);
    updateResult(inputVal, from, result, to);
    addToHistory(inputVal, from, result, to);
});

clearBtn.addEventListener('click', function() {
    conversions = [];
    renderHistory();
    saveHistory();
});

window.addEventListener('DOMContentLoaded', () => {
    loadHistory();
    updateResult('-', unitFrom.value, '-', unitTo.value);
});
