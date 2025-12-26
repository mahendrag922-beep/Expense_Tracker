let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const expenseList = document.getElementById("expenseList");
const totalEl = document.getElementById("total");

const editModal = document.getElementById("editModal");
const editTitle = document.getElementById("editTitle");
const editAmount = document.getElementById("editAmount");

let currentEditIndex = null;

// Render Expenses
function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const div = document.createElement("div");

    span.innerText = `${exp.title} - ₹${exp.amount}`;

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "btn btn-sm btn-warning me-2";
    editBtn.onclick = () => openEdit(index);

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.onclick = () => deleteExpense(index);

    div.append(editBtn, delBtn);
    li.append(span, div);
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    expenseList.appendChild(li);
  });

  totalEl.innerText = total;
}


// Add Expense
document.getElementById("addBtn").addEventListener("click", () => {
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);

  if (!title || amount <= 0) {
    alert("Enter valid data");
    return;
  }

  expenses.push({ title, amount });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  titleInput.value = "";
  amountInput.value = "";

  renderExpenses();
});

// Delete Expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

// Open Edit Modal (manual)
function openEdit(index) {
  currentEditIndex = index;
  editTitle.value = expenses[index].title;
  editAmount.value = expenses[index].amount;

  editModal.classList.remove("d-none");
}

// Cancel Edit
document.getElementById("cancelEdit").addEventListener("click", () => {
  editModal.classList.add("d-none");
});

// Save Edit
document.getElementById("saveEdit").addEventListener("click", () => {
  const title = editTitle.value.trim();
  const amount = Number(editAmount.value);

  if (!title || amount <= 0) {
    alert("Invalid data");
    return;
  }

  expenses[currentEditIndex] = { title, amount };
  localStorage.setItem("expenses", JSON.stringify(expenses));

currentEditIndex = null;
editTitle.value = "";
editAmount.value = "";
editModal.classList.add("d-none");

  renderExpenses();
});

// Initial Render
renderExpenses();
