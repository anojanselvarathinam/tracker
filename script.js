const income = document.getElementById("totalIncome");
const expense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const incomebtn = ocument.getElementById("btn-income");


function addExpense() {
    const Amount = document.getElementById("amount").value;
    const disc = document.getElementById("description").value;
    if (Amount === "" || disc === "") {
        alert("Please fill in all the fields.");
        return;
    }

    else if (Amount < 0) {
        alert("Amount cannot be negative.");
        return;
    }

    else if (Amount && disc) {
        if(incomebtn){
            income += income;
            income.textContent = Amount;
        }


        alert("Expense added successfully!");
        income.textContent = Amount;
    }


    console.log(Amount);
    console.log(disc);
}