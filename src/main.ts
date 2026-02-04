// @ts-nocheck // Ignore TypeScript errors for this file
import './style.css'

const form = document.getElementById("budget-form");
const list = document.getElementById("budget-list");
const balancE1 = document.getElementById("balance");

let budgetItems = JSON.parse(localStorage.getItem("budgetItems")) || [];

/* =====================
   Lägg till post
===================== */
form.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const description = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;

  const item = {
    id: Date.now(),
    description,
    amount,
    category,
    type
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
      <span>${item.description} (${item.category})
       ${item.type === "expense" ? "-" : "+"}${item.amount} kr
      </span>
      >button onclick="deleteItem(${item.id})">Ta bort</button>
    `;

    list.appendChild(li);
  });

  updateBalance();
}