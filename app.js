const billAmountInput = document.getElementById("bill-amount");
const customTipInput = document.getElementById("custom-tip");
const peopleCountInput = document.getElementById("people-count");

const tipAmountDisplay = document.getElementById("tip-amount");
const perPersonDisplay = document.getElementById("per-person");
const totalBillDisplay = document.getElementById("total-bill");

const tipButtons = document.querySelectorAll(".tip-btn");
const resetBtn = document.getElementById("reset-btn");

tipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    customTipInput.value = button.dataset.tip;
  });
});

function calculate() {
  const bill = Number(billAmountInput.value) || 0;
  const tipPercent = Number(customTipInput.value) || 0;
  const rawPeople = Number(peopleCountInput.value);
  const people = rawPeople >= 1 ? rawPeople : 1;

  const tip = (bill * tipPercent) / 100;
  const totalBill = bill + tip;
  const perPerson = totalBill / people;

  tipAmountDisplay.textContent = tip.toFixed(2);
  perPersonDisplay.textContent = perPerson.toFixed(2);
  totalBillDisplay.textContent = totalBill.toFixed(2);
}

resetBtn.addEventListener("click", () => {
  billAmountInput.value = "";
  customTipInput.value = "";
  peopleCountInput.value = "1";

  tipAmountDisplay.textContent = "0.00";
  perPersonDisplay.textContent = "0.00";
  totalBillDisplay.textContent = "0.00";
});
