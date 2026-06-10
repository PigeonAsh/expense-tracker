const totalBalance = document.getElementById("totalBalance");

const itemName = document.getElementById("itemName");

const amount = document.getElementById("amount");

const category = document.getElementById("category");

const transactionList = document.getElementById("transactionList");

const addItem = document.getElementById("addItem");

const transactionData = [];

function renderTransactions() {
  transactionList.innerHTML = "";
  transactionData.forEach(function (transaction) {
    const li = document.createElement("li");
    li.textContent = `${transaction.name} - ${transaction.amount} - ${transaction.category}`;

    transactionList.appendChild(li);
  });
}

addItem.addEventListener("click", function () {
  const itemData = itemName.value;
  const amountData = amount.value;
  const categoryData = category.value;

  const transaction = {
    name: itemData,
    amount: amountData,
    category: categoryData,
  };

  transactionData.push(transaction);

  renderTransactions();
});
