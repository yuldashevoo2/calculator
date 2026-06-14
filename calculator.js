#!/usr/bin/env node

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

function calculate(operation, a, b) {
  const op = operations[operation.toLowerCase()];
  if (!op) {
    throw new Error(`Unsupported operation: ${operation}`);
  }
  return op(a, b);
}

function parseNumber(value) {
  const number = Number(value);
  if (Number.isNaN(number)) {
    throw new Error(`Invalid number: ${value}`);
  }
  return number;
}

function printUsage() {
  console.log('Usage: node calculator.js <operation> <value1> <value2>');
  console.log('Supported operations: add, subtract, multiply, divide');
  console.log('Example: node calculator.js add 5 3');
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length !== 3) {
    printUsage();
    process.exit(1);
  }

  const [operation, first, second] = args;

  try {
    const a = parseNumber(first);
    const b = parseNumber(second);
    const result = calculate(operation, a, b);
    console.log(result);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

module.exports = {
  add: operations.add,
  subtract: operations.subtract,
  multiply: operations.multiply,
  divide: operations.divide,
  calculate,
};
