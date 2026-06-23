const totalBalance = document.getElementById("totalBalance");

const itemName = document.getElementById("itemName");

const amount = document.getElementById("amount");

const category = document.getElementById("category");

const transactionList = document.getElementById("transactionList");

const addItem = document.getElementById("addItem");

const visualChart = document.getElementById("visualChart");

let transactionData = [];

let chartInstance = null;

//Bikin list setelah submit
function renderTransactions() {
  transactionList.innerHTML = ""; //ngosongin list supaya ga dobel

  const totalAmount = transactionData.reduce(function (acc, curr) {
    return acc + Number(curr.amount);
  }, 0);

  totalBalance.textContent = `Rp.${totalAmount}`;

  transactionData.forEach(function (transaction) {
    const li = document.createElement("li");

    li.innerHTML = `${transaction.name} - ${transaction.amount} - ${transaction.category} <button>Delete</button>`;

    const deleteBtn = li.querySelector("button"); //tankep tombol delete di li tadi
    deleteBtn.addEventListener("click", function () {
      transactionData = transactionData.filter(function (item) {
        return item.id !== transaction.id;
      });

      //JSON.stringify ubah array ke string
      localStorage.setItem("transaction", JSON.stringify(transactionData)); //simpan data di browser

      renderTransactions();
    });

    transactionList.appendChild(li);
  });

  renderChart();
}

//visual chart
function renderChart() {
  const categoryTotal = {};

  transactionData.forEach(function (transaction) {
    if (categoryTotal[transaction.category] === undefined) {
      categoryTotal[transaction.category] = 0;
    }
    categoryTotal[transaction.category] += Number(transaction.amount);
  });

  const labels = Object.keys(categoryTotal);
  const data = Object.values(categoryTotal);

  if (chartInstance !== null) {
    chartInstance.destroy();
  } //ngehapus chart lama supaya ga numpuk dan bisa auto update

  chartInstance = new Chart(visualChart, {
    type: "pie",
    data: {
      labels: labels,
      datasets: [
        {
          data: data,
          backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
        },
      ],
    },
  });
}

//Setelah pencet submit, data dikirim ke renderTransactions
addItem.addEventListener("click", function (event) {
  event.preventDefault(); //cegah perilaku default(resfresh)
  const itemData = itemName.value;
  const amountData = amount.value;
  const categoryData = category.value;

  if (itemData === "" || amountData === "" || categoryData === "") {
    alert("Data tidak boleh kosong!");
    return;
  }

  const transaction = {
    name: itemData,
    amount: amountData,
    category: categoryData,
    id: Date.now(), //dipakai supaya setiap transaksi punya id unik
  };

  transactionData.push(transaction);

  //JSON.stringify ubah array ke string
  localStorage.setItem("transaction", JSON.stringify(transactionData)); //simpan data di browser

  renderTransactions();

  itemName.value = "";
  amount.value = "";
  category.value = "";
});

transactionData = JSON.parse(localStorage.getItem("transaction")) || [];

renderTransactions();

renderChart();
