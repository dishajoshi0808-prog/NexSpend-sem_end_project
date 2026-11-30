
// =====================================
// NEXSPEND - EXPENSE FORM FUNCTIONALITY
// =====================================

// Selecting HTML elements
console.log("NexSpend JavaScript is working!");

// const addExpenseBtn = document.getElementById("add-expense-btn");

// const expenseModal = document.getElementById("expense-modal");

// const closeModalBtn = document.getElementById("close-modal");

// const expenseForm = document.getElementById("expense-form");
const addExpenseBtn = document.getElementById("add-expense-btn");
const expenseModal = document.getElementById("expense-modal");
const closeModalBtn = document.getElementById("close-modal");
const expenseForm = document.getElementById("expense-form");

console.log("Add button:", addExpenseBtn);
console.log("Expense modal:", expenseModal);
console.log("Close button:", closeModalBtn);
console.log("Expense form:", expenseForm);


// =====================================
// LOAD SAVED EXPENSES
// =====================================

let expenses = JSON.parse(localStorage.getItem("nexspend-expenses")) || [];

// =====================================
// DISPLAY EXPENSES ON DASHBOARD
// =====================================

function renderTransactions() {

    const transactionList = document.getElementById("transaction-list");

    // Clear previous content
    transactionList.innerHTML = "";

    // Show message if there are no expenses
    if (expenses.length === 0) {
        transactionList.innerHTML =
            '<p class="empty-message">No expenses added yet.</p>';
        return;
    }
    // =====================================
// UPDATE TOTAL EXPENSES
// =====================================

function updateDashboard() {

    const startingExpenses = 7550;

    const newExpenses = expenses.reduce(function(total, expense) {
        return total + expense.amount;
    }, 0);

    const total = startingExpenses + newExpenses;

    document.getElementById("total-expenses").textContent =
        "₹" + total.toLocaleString("en-IN");
}

    // Display every saved expense
    expenses.slice().reverse().forEach(function(expense) {

        const transaction = document.createElement("div");
        transaction.className = "transaction";

        const details = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = expense.title;

        const date = document.createElement("p");
        date.textContent = expense.category + " · " + expense.date;

        const amount = document.createElement("strong");
        amount.textContent = "- ₹" + expense.amount;

        details.appendChild(title);
        details.appendChild(date);

        transaction.appendChild(details);
        transaction.appendChild(amount);

        transactionList.appendChild(transaction);
    });
}


// =====================================
// OPEN MODAL
// =====================================

addExpenseBtn.addEventListener("click", function() {

    expenseModal.style.display = "flex";

});


// =====================================
// CLOSE MODAL
// =====================================

closeModalBtn.addEventListener("click", function() {

    expenseModal.style.display = "none";

});


// Close modal when clicking outside it

expenseModal.addEventListener("click", function(event) {

    if (event.target === expenseModal) {

        expenseModal.style.display = "none";

    }

});


// =====================================
// HANDLE EXPENSE FORM
// =====================================

expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("expense-title").value.trim();

    const amount = Number(document.getElementById("expense-amount").value);

    const category = document.getElementById("expense-category").value;

    const date = document.getElementById("expense-date").value;

    const note = document.getElementById("expense-note").value.trim();


    // Validate amount

    if (!Number.isFinite(amount) || amount <= 0) {

        alert("Please enter a valid expense amount.");

        return;

    }


    // Create expense object

    const expense = {

        title: title,
        amount: amount,
        category: category,
        date: date,
        note: note

    };


    // Save expense in our array
expenses.push(expense);

// Store expenses in browser
localStorage.setItem("nexspend-expenses", JSON.stringify(expenses));
renderTransactions();

console.log("New Expense:", expense);

alert("Expense added successfully!");

    expenseForm.reset();

    expenseModal.style.display = "none";

});
renderTransactions();