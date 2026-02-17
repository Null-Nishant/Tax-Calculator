const form = document.querySelector("form");
const incomeInput = document.querySelector("#income");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const grossIncome = Number(incomeInput.value);
  const deductions = 100000;
  const taxableIncome = Math.max(0, grossIncome - deductions);

  let tax = 0;

  if (taxableIncome <= 250000) {
    tax = 0;
  } else if (taxableIncome <= 500000) {
    tax = (taxableIncome - 250000) * 0.05;
  } else if (taxableIncome <= 1000000) {
    tax = 250000 * 0.05 + (taxableIncome - 500000) * 0.2;
  } else {
    tax = 250000 * 0.05 + 500000 * 0.2 + (taxableIncome - 1000000) * 0.3;
  }

  const netIncome = grossIncome - tax;
  let output = document.querySelector("#result");

  if (!output) {
    output = document.createElement("h2");
    output.id = "result";
    form.after(output);
  }

  form.reset();
  output.innerText = `Your net income after deducting tax is ${netIncome.toFixed(2)}`;
});
