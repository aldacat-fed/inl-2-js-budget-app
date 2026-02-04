// @ts-nocheck // Ignore TypeScript errors for this file
import './style.css'

const form = document.getElementById("budget-form");
const list = document.getElementById("budget-list");
const balanceE1 = document.getElementById("balance");
const categorySelect = document.getElementById("category");

/* =====================
   State + Local Storage
===================== */
let budgetItems = JSON.parse(localStorage.getItem("budget")) || [];

/* =====================
   Hämta kategorier från JSON
===================== */
fetch("categories.json")
  .then(function (response) {
    console.log("FETCH STATUS:", response.status);
    return response.json();
  })
  .then(function (categories) {
    console.log("KATEGORIER:", categories);
    categories.forEach(function (category) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });
  })
  .catch(function (error) {
    console.error("Fel vid hämtning av kategorier:", error);
    
  });

/* =====================
   Lägg till post
===================== */
form.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const description = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);
  const category = categorySelect.value;
  const type = document.getElementById("type").value;

  const item = {
    id: Date.now(),
    description: description,
    amount: amount,
    category: category,
    type: type,
  }

  budgetItems.push(item);
  saveLocalStorage();
  render();
  form.reset();
});

/* =====================
   Rendera lista
===================== */
function render() {
  list.innerHTML = "";

  budgetItems.forEach(function (item){
    const li = document.createElement("li");
    li.className = "budget-item";

    li.innerHTML = `
      <span>
       ${item.description} (${item.category})
       ${item.type === "expense" ? "-" : "+"}${item.amount} kr
      </span>
      <button onclick="removeItem(${item.id})">Ta bort</button>
    `;

    list.appendChild(li);
  });

  updateBalance();
}

/* =====================
   Radera post
===================== */
function removeItem(id) {
  budgetItems = budgetItems.filter(function(item) {
    return item.id !== id;
  });

  saveLocalStorage();
  render();
}

window.removeItem = removeItem;

/* =====================
   Beräkna balans
===================== */
function updateBalance() {
  let balance = 0;

  budgetItems.forEach(function(item) {
    balance += item.type === "income" ? item.amount : -item.amount;
  });

  balanceE1.textContent = balance + " kr";
  balanceE1.className = balance >= 0 ? "positive" : "negative";
}

/* =====================
   Spara i localStorage
===================== */
function saveLocalStorage() {
  localStorage.setItem("budget", JSON.stringify(budgetItems));
}

/* =====================
   Init (vid sidladdning)
===================== */
render();