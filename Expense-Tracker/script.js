let activeType = 'income';
let totalIncomeAmount = 0;
let totalExpenseAmount = 0;

const incomeBtn = document.getElementById("btn-income");
const expenseBtn = document.getElementById("btn-expense");
const addBtn = document.getElementById("add-btn");
const balance = document.getElementById("netBalance");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");


function selectType(type) {
    activeType = type;

    if (type === 'income') {
        incomeBtn.classList.add('active-income');
        expenseBtn.classList.remove('active-expense');
        addBtn.textContent = '+ Add Income';
        addBtn.classList.remove('add-btn-expense');
        addBtn.classList.add('add-btn-income');
    } else {
        expenseBtn.classList.add('active-expense');
        incomeBtn.classList.remove('active-income');
        addBtn.textContent = '+ Add Expense';
        addBtn.classList.remove('add-btn-income');
        addBtn.classList.add('add-btn-expense');
    }
}

function addTransaction() {
    const amount = parseFloat(document.getElementById("amount").value);
    const description = document.getElementById("description").value;

    if (!amount || !description) {
        alert("Please fill in all the fields.");
        return;
    }

    if (amount <= 0) {
        alert("Amount must be greater than 0.");
        return;
    }

    if (activeType === 'income') {
        totalIncomeAmount += amount;
    } else {
        totalExpenseAmount += amount;
    }

    const netBalance = totalIncomeAmount - totalExpenseAmount;

    totalIncomeEl.textContent = 'Rs. ' + totalIncomeAmount.toFixed(2);
    totalExpenseEl.textContent = 'Rs. ' + totalExpenseAmount.toFixed(2);
    balance.textContent = 'Rs. ' + netBalance.toFixed(2);

    // input box clear
    document.getElementById("amount").value = '';
    document.getElementById("description").value = '';
}