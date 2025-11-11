  const heroTitle = document.querySelector(".hero-content h1");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";

    let i = 0;
    const typeEffect = setInterval(() => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeEffect);
      }
    }, 100);
  }
// function openCustomer() {
//     window.location.href = "/pages/customer.html";
//   }

//   function openSupplier() {
//     window.location.href = "/pages/supplier.html";
//   }