import "./style.scss";
import type { IBudgetItem, BudgetList } from "./models";

const form = document.getElementById("budget-form") as HTMLFormElement;
const list = document.getElementById("budget-list") as HTMLUListElement;
const balanceE1 = document.getElementById("balance") as HTMLParagraphElement;
const categorySelect = document.getElementById("category") as HTMLSelectElement;
const emptyMessage = document.getElementById(
  "empty-message",
) as HTMLParagraphElement;

const descriptionInput = document.getElementById(
  "description",
) as HTMLInputElement;
const amountInput = document.getElementById("amount") as HTMLInputElement;
const typeSelect = document.getElementById("type") as HTMLSelectElement;

/* =====================
   State + Local Storage
===================== */
let budgetItems: BudgetList = JSON.parse(
  localStorage.getItem("budget") || "[]",
);

/* =====================
   Hämta kategorier från JSON
===================== */
fetch("categories.json")
  .then(function (response) {
    return response.json();
  })
  .then((categories: string[]) => {
    categories.forEach(function (category: string) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });
  })
  .catch((error) => {
    console.error("Fel vid hämtning av kategorier:", error);
  });

/* =====================
   Lägg till post
===================== */
form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();

  const item: IBudgetItem = {
    id: Date.now(),
    description: descriptionInput.value,
    amount: Number(amountInput.value),
    category: categorySelect.value,
    type: typeSelect.value as "income" | "expense",
  };

  budgetItems.push(item);
  saveLocalStorage();
  render();
  form.reset();
});

/* =====================
   Rendera lista
===================== */
function render(): void {
  list.innerHTML = "";

  budgetItems.forEach((item: IBudgetItem) => {
    const li = document.createElement("li");
    li.className = "budget-item";

    const span = document.createElement("span");
    span.textContent = `${item.description} (${item.category}) ${item.type === "expense" ? "-" : "+"}${item.amount} kr`;

    const button = document.createElement("button");
    button.textContent = "Ta bort";
    button.addEventListener("click", () => removeItem(item.id));

    li.appendChild(span);
    li.appendChild(button);
    list.appendChild(li);
  });

  emptyMessage.style.display = budgetItems.length === 0 ? "block" : "none";

  updateBalance();
}

/* =====================
   Radera post
===================== */
function removeItem(id: number): void {
  budgetItems = budgetItems.filter(function (item) {
    return item.id !== id;
  });

  saveLocalStorage();
  render();
}

/* =====================
   Beräkna balans
===================== */
function updateBalance(): void {
  let balance: number = 0;

  budgetItems.forEach((item: IBudgetItem) => {
    balance += item.type === "income" ? item.amount : -item.amount;
  });

  balanceE1.textContent = balance + " kr";
  balanceE1.className = balance >= 0 ? "positive" : "negative";
}

/* =====================
   Spara i localStorage
===================== */
function saveLocalStorage(): void {
  localStorage.setItem("budget", JSON.stringify(budgetItems));
}

/* =====================
   Init (vid sidladdning)
===================== */
render();
