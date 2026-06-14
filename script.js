const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => {
    if (b === 0) {
      throw new Error('Cannot divide by zero.');
    }
    return a / b;
  },
};

const value1Input = document.getElementById('value1');
const value2Input = document.getElementById('value2');
const operationSelect = document.getElementById('operation');
const calculateBtn = document.getElementById('calculateBtn');
const clearBtn = document.getElementById('clearBtn');
const resultOutput = document.getElementById('result');

function formatResult(value) {
  return Number.isFinite(value) ? value.toLocaleString(undefined, { maximumFractionDigits: 10 }) : 'NaN';
}

function showResult(value) {
  resultOutput.textContent = formatResult(value);
  resultOutput.style.color = '#102a43';
}

function showError(message) {
  resultOutput.textContent = message;
  resultOutput.style.color = '#c62828';
}

function calculate() {
  const value1 = Number(value1Input.value);
  const value2 = Number(value2Input.value);
  const operation = operationSelect.value;

  if (value1Input.value === '' || value2Input.value === '') {
    showError('Please enter both values.');
    return;
  }

  if (Number.isNaN(value1) || Number.isNaN(value2)) {
    showError('Please enter valid numbers.');
    return;
  }

  try {
    const result = operations[operation](value1, value2);
    showResult(result);
  } catch (error) {
    showError(error.message);
  }
}

function clearForm() {
  value1Input.value = '';
  value2Input.value = '';
  operationSelect.value = 'add';
  resultOutput.textContent = '—';
  resultOutput.style.color = '#102a43';
}

calculateBtn.addEventListener('click', calculate);
clearBtn.addEventListener('click', clearForm);

[value1Input, value2Input].forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      calculate();
    }
  });
});

window.addEventListener('DOMContentLoaded', () => {
  clearForm();
});
