// let suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];

// document.getElementById("supplierForm").addEventListener("submit", function(e) {
//   e.preventDefault();

//   const name = document.getElementById("supplierName").value.trim();
//   const date = document.getElementById("date").value;
//   const material = document.getElementById("materialDetails").value.trim();
//   const price = parseFloat(document.getElementById("price").value) || 0;
//   const quantity = parseInt(document.getElementById("quantity").value) || 0;
//   const paid = parseFloat(document.getElementById("paid").value) || 0;

//   const total = price * quantity;
//   const remaining = total - paid;

//   suppliers.push({ name, date, material, price, quantity, total, paid, remaining });

//   localStorage.setItem("suppliers", JSON.stringify(suppliers));
//   displaySuppliers();

//   document.getElementById("supplierForm").reset();
// });

// function displaySuppliers() {
//   const tbody = document.querySelector("#supplierTable tbody");
//   tbody.innerHTML = "";

//   suppliers.forEach((s, index) => {
//     tbody.innerHTML += `
//       <tr>
//         <td>${s.name}</td>
//         <td>${s.date}</td>
//         <td>${s.material}</td>
//         <td>${s.price}</td>
//         <td>${s.quantity}</td>
//         <td>${s.total}</td>
//         <td>${s.paid}</td>
//         <td>${s.remaining}</td>
//         <td><button onclick="deleteSupplier(${index})">Delete</button></td>
//       </tr>
//     `;
//   });
// }

// function deleteSupplier(index) {
//   suppliers.splice(index, 1);
//   localStorage.setItem("suppliers", JSON.stringify(suppliers));
//   displaySuppliers();
// }

// // Initial display
// displaySuppliers();

// // Export Excel
// function exportSupplierExcel() {
//   const ws = XLSX.utils.json_to_sheet(suppliers);
//   const wb = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(wb, ws, "Suppliers");
//   XLSX.writeFile(wb, "suppliers.xlsx");
// }

// // Export PDF
// function exportSupplierPDF() {
//   const { jsPDF } = window.jspdf;
//   const doc = new jsPDF();

//   doc.text("Supplier Records", 14, 16);
//   const rows = suppliers.map(s => [
//     s.name, s.date, s.material, s.price, s.quantity, s.total, s.paid, s.remaining
//   ]);

//   doc.autoTable({
//     head: [["Supplier","Date","Material","Price/Item","Qty","Total","Paid","Remaining"]],
//     body: rows,
//   });

//   doc.save("suppliers.pdf");
// }
// // Export to Excel
// function exportExcel() {
//   const table = document.getElementById("supplierTable");
//   const wb = XLSX.utils.table_to_book(table, { sheet: "Suppliers" });
//   XLSX.writeFile(wb, "suppliers.xlsx");
// }

// // Export to PDF
// function exportPDF() {
//   const { jsPDF } = window.jspdf;
//   const doc = new jsPDF();

//   doc.text("Supplier Records", 14, 16);
//   doc.autoTable({ html: "#supplierTable" });
//   doc.save("suppliers.pdf");
// }
  let purchases = JSON.parse(localStorage.getItem("purchases")) || [];

    document.getElementById("supplierForm").addEventListener("submit", function(e) {
      e.preventDefault();
      addPurchase();
    });

    function addPurchase() {
      const supplierName = document.getElementById("supplierName").value.trim();
      const date = document.getElementById("date").value;
      const item = document.getElementById("item").value.trim();
      const quantity = parseInt(document.getElementById("quantity").value);
      const price = parseFloat(document.getElementById("price").value);
      const delivered = parseFloat(document.getElementById("delivered").value);

      const total = quantity * price;
      const remaining = total - delivered;

      const purchase = { supplierName, date, item, quantity, price, total, delivered, remaining };
      purchases.push(purchase);
      localStorage.setItem("purchases", JSON.stringify(purchases));

      displayPurchases();
      document.getElementById("supplierForm").reset();
    }
    function deletePurchase(index) {
      purchases.splice(index, 1);
      localStorage.setItem("purchases", JSON.stringify(purchases));
      displayPurchases();
    }
    function displayPurchases() {
      const tbody = document.getElementById("supplierTableBody");
      tbody.innerHTML = "";
      purchases.forEach((p, index) => {
        const row = `<tr>
          <td>${p.supplierName}</td>
          <td>${p.date}</td>
          <td>${p.item}</td>
          <td>${p.quantity}</td>
          <td>${p.price}</td>
          <td>${p.total}</td>
          <td>${p.delivered}</td>
          <td>${p.remaining}</td>
          <td><button class="delete-btn" onclick="deletePurchase(${index})">Delete</button></td>
        </tr>`;
        tbody.innerHTML += row;
      });
    }

function exportToExcel() {
  if (purchases.length === 0) {
    alert("No records available to export!");
    return;
  }
  const ws = XLSX.utils.json_to_sheet(purchases);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Purchases");
  XLSX.writeFile(wb, "Supplier_Purchases.xlsx");
}


    displayPurchases();