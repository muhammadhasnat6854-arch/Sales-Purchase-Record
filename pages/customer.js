let customers = JSON.parse(localStorage.getItem("customers")) || [];

    // Handle form submit with preventDefault
    document.getElementById("customerForm").addEventListener("submit", function(e) {
      e.preventDefault();
      addCustomer();
    });
    function filterByDate() {
  const start = new Date(document.getElementById("startDate").value);
  const end = new Date(document.getElementById("endDate").value);

  if (!start || !end || isNaN(start) || isNaN(end)) {
    alert("Please select valid dates");
    return;
  }
  const filtered = customers.filter(c => {
    const d = new Date(c.date);
    return d >= start && d <= end;
  });
  displayFiltered(filtered);
  showBillSummary(filtered, start, end);
}
function clearFilter() {
  displayCustomers();
  document.getElementById("billSummary").innerHTML = "";
  document.getElementById("startDate").value = "";
  document.getElementById("endDate").value = "";
}
function displayFiltered(data) {
  const tbody = document.querySelector("#customerTable tbody");
  tbody.innerHTML = "";
  data.forEach((c, index) => {
    const row = `
      <tr>
        <td>${c.name}</td>
        <td>${c.date}</td>
        <td>${c.duedate}</td>
        <td>${c.orderDetails}</td>
        <td>${c.price}</td>
        <td>${c.quantity}</td>
        <td>${c.delivered}</td>
        <td>${c.received}</td>
        <td>${c.remaining}</td>
        <td><button onclick="deleteCustomer(${index})">Delete</button></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function showBillSummary(data, start, end) {
  let totalDelivered = 0, totalReceived = 0, totalRemaining = 0;

  data.forEach(c => {
    totalDelivered += c.delivered;
    totalReceived += c.received;
    totalRemaining += c.remaining;
  });

  document.getElementById("billSummary").innerHTML = `
    <h3>Bill Summary (${start.toDateString()} to ${end.toDateString()})</h3>
    <p>Total Delivered: <b>${totalDelivered}</b></p>
    <p>Total Received: <b>${totalReceived}</b></p>
    <p>Total Remaining: <b>${totalRemaining}</b></p>
  `;
}


    // function addCustomer() {
    //   const name = document.getElementById("customerName").value.trim();
    //   const date = document.getElementById("date").value;
    //   const orderDetails = document.getElementById("orderDetails").value.trim();
    //   const price = parseFloat(document.getElementById("price").value) || 0;
    //   const quantity = parseInt(document.getElementById("quantity").value) || 0;
    //   const received = parseFloat(document.getElementById("received").value) || 0;

    //   const delivered = price * quantity;
    //   const remaining = delivered - received;

    //   customers.push({ name, date, orderDetails, price, quantity, delivered, received, remaining });
    //   saveAndDisplay();
    //   document.getElementById("customerForm").reset();
    // }
function addCustomer() {
  const name = document.getElementById("customerName").value.trim();
  const date = document.getElementById("date").value;
  const dueDate = document.getElementById("dueDate").value;  // NEW
  const orderDetails = document.getElementById("orderDetails").value.trim();
  const price = parseFloat(document.getElementById("price").value) || 0;
  const quantity = parseInt(document.getElementById("quantity").value) || 0;
  const received = parseFloat(document.getElementById("received").value) || 0;

  const delivered = price * quantity;
  const remaining = delivered - received;

  customers.push({ name, date, dueDate, orderDetails, price, quantity, delivered, received, remaining });
  saveAndDisplay();
  document.getElementById("customerForm").reset();
}




    function deleteCustomer(index) {
      customers.splice(index, 1);
      saveAndDisplay();
    }

    function searchCustomer() {
      const filter = document.getElementById("searchInput").value.toLowerCase();
      const rows = document.querySelectorAll("#customerTable tbody tr");

      rows.forEach(row => {
        const name = row.querySelector("td").textContent.toLowerCase();
        row.style.display = name.includes(filter) ? "" : "none";
      });
    }

    // function displayCustomers() {
    //   const tbody = document.querySelector("#customerTable tbody");
    //   tbody.innerHTML = "";

    //   customers.forEach((c, index) => {
    //     const row = `
    //       <tr>
    //         <td>${c.name}</td>
    //         <td>${c.date}</td>
    //         <td>${c.orderDetails}</td>
    //         <td>${c.price}</td>
    //         <td>${c.quantity}</td>
    //         <td>${c.delivered}</td>
    //         <td>${c.received}</td>
    //         <td>${c.remaining}</td>
    //         <td><button onclick="deleteCustomer(${index})">Delete</button></td>
    //       </tr>
    //     `;
    //     tbody.innerHTML += row;
    //   });
    // }
function displayCustomers() {
  const tbody = document.querySelector("#customerTable tbody");
  tbody.innerHTML = "";

  customers.forEach((c, index) => {
    const today = new Date();
    const due = new Date(c.dueDate);

    // If due date is passed → highlight row
    let overdueClass = due < today ? "style='background:#ffcccc;'" : "";

    const row = `
      <tr ${overdueClass}>
        <td>${c.name}</td>
        <td>${c.date}</td>
        <td>${c.dueDate}</td>
        <td>${c.orderDetails}</td>
        <td>${c.price}</td>
        <td>${c.quantity}</td>
        <td>${c.delivered}</td>
        <td>${c.received}</td>
        <td>${c.remaining}</td>
        <td>
          <button onclick="deleteCustomer(${index})">Delete</button>
          <button onclick="addMore(${index})">Add More</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}



    function saveAndDisplay() {
      localStorage.setItem("customers", JSON.stringify(customers));
      displayCustomers();
    }

    // Export to Excel
    function exportExcel() {
      const ws = XLSX.utils.json_to_sheet(customers);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Customers");
      XLSX.writeFile(wb, "customers.xlsx");
    }

    // Export to PDF
    async function exportPDF() {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      doc.text("Customer Records", 10, 10);

      let y = 20;
      customers.forEach((c, i) => {
        doc.text(
          `${i+1}. ${c.name}, ${c.date}, ${c.orderDetails}, Price: ${c.price}, Qty: ${c.quantity}, Delivered: ${c.delivered}, Received: ${c.received}, Remaining: ${c.remaining}`,
          10, y
        );
        y += 10;
      });

      doc.save("customers.pdf");
    }

    // Load saved data on page load
    displayCustomers();
    function exportFilteredExcel() {
  const start = new Date(document.getElementById("startDate").value);
  const end = new Date(document.getElementById("endDate").value);

  const filtered = customers.filter(c => {
    const d = new Date(c.date);
    return d >= start && d <= end;
  });

  if (filtered.length === 0) {
    alert("No records found for this period.");
    return;
  }

  // Convert to sheet
  const ws = XLSX.utils.json_to_sheet(filtered);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Bill");

  XLSX.writeFile(wb, `Bill_${start.toISOString().slice(0,10)}_to_${end.toISOString().slice(0,10)}.xlsx`);
}

function exportFilteredPDF() {
  const start = new Date(document.getElementById("startDate").value);
  const end = new Date(document.getElementById("endDate").value);

  const filtered = customers.filter(c => {
    const d = new Date(c.date);
    return d >= start && d <= end;
  });

  if (filtered.length === 0) {
    alert("No records found for this period.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text(`Customer Bill (${start.toDateString()} - ${end.toDateString()})`, 10, 10);

  let y = 20;
  filtered.forEach((c, i) => {
    doc.text(
      `${i+1}. ${c.name} | ${c.date} | ${c.orderDetails} | Delivered: ${c.delivered} | Received: ${c.received} | Remaining: ${c.remaining}`,
      10, y
    );
    y += 10;
  });
  let totalDelivered = filtered.reduce((sum, c) => sum + c.delivered, 0);
  let totalReceived = filtered.reduce((sum, c) => sum + c.received, 0);
  let totalRemaining = filtered.reduce((sum, c) => sum + c.remaining, 0);
  y += 10;
  doc.text(`Total Delivered: ${totalDelivered}`, 10, y); y+=10;
  doc.text(`Total Received: ${totalReceived}`, 10, y); y+=10;
  doc.text(`Total Remaining: ${totalRemaining}`, 10, y);

  doc.save(`Bill_${start.toISOString().slice(0,10)}_to_${end.toISOString().slice(0,10)}.pdf`);
}
function addMore(index) {
  const customer = customers[index];
  const today = new Date();
  const due = new Date(customer.dueDate);
  if (today < due) {
    alert("You cannot add more records until the due date is completed.");
    return;
  }
  const extraQty = parseInt(prompt("Enter extra quantity:"), 10) || 0;
  const extraPrice = parseFloat(prompt("Enter price per item:")) || 0;
  const extraDelivered = extraQty * extraPrice;

  if (extraQty > 0) {
    customers.push({
      name: customer.name,
      date: today.toISOString().split("T")[0],
      dueDate: "", 
      orderDetails: "Additional Order",
      price: extraPrice,
      quantity: extraQty,
      delivered: extraDelivered,
      received: 0,
      remaining: extraDelivered
    });

    saveAndDisplay();
  }
}

