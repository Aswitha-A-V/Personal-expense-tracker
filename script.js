// Load expenses from localStorage or empty array
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Category colors for chart
const categoryColors = {
    Food: "#FF6384",
    Travel: "#36A2EB",
    Shopping: "#FFCE56",
    Bills: "#9b59b6",
    Other: "#2ecc71"
};

// Add expense
function addExpense() {
    const desc = document.getElementById("desc").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const month = document.getElementById("expenseMonth").value;

    if (!desc || isNaN(amount) || amount <= 0 || !month) {
        alert("Please enter valid details including month!");
        return;
    }

    const expense = {desc, amount, category, month};
    expenses.push(expense);
    saveExpenses();

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("expenseMonth").value = "";

    updateExpenses();
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index,1);
    saveExpenses();
    updateExpenses();
}

// Save expenses to localStorage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Update expenses based on selected month
function updateExpenses() {
    const selectedMonth = document.getElementById("monthSelect").value;
    const filteredExpenses = selectedMonth ? expenses.filter(e => e.month === selectedMonth) : expenses;

    let totalSpent = 0;
    let listHTML = "";

    filteredExpenses.forEach((e,i) => {
        totalSpent += e.amount;
        listHTML += `<li>${e.desc} (${e.category}) - ₹${e.amount.toFixed(2)} 
            <button class="delete-btn" onclick="deleteExpense(${expenses.indexOf(e)})">X</button>
        </li>`;
    });

    document.getElementById("expenseList").innerHTML = listHTML;
    document.getElementById("totalAmount").innerText = `₹${totalSpent.toFixed(2)}`;
    document.getElementById("expenseCount").innerText = filteredExpenses.length;
    document.getElementById("averageSpent").innerText = filteredExpenses.length ? `₹${(totalSpent/filteredExpenses.length).toFixed(2)}` : "₹0";

    drawChart(filteredExpenses);
}

// Draw category chart
function drawChart(expenseData) {
    const ctx = document.getElementById('categoryChart').getContext('2d');
    const categoryData = {};

    expenseData.forEach(e => {
        if (!categoryData[e.category]) categoryData[e.category] = 0;
        categoryData[e.category] += e.amount;
    });

    const chartData = {
        labels: Object.keys(categoryData),
        datasets: [{
            data: Object.values(categoryData),
            backgroundColor: Object.keys(categoryData).map(c => categoryColors[c])
        }]
    };

    if (window.myChart) window.myChart.destroy();
    window.myChart = new Chart(ctx, {
        type: 'doughnut',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: "#fff" }
                }
            }
        }
    });
}

// Filter by month when dropdown changes
document.getElementById("monthSelect").addEventListener("change", updateExpenses);

// Initialize on page load
updateExpenses();
