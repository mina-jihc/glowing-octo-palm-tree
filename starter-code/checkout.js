document.addEventListener("DOMContentLoaded", () => {
  const summary = document.querySelector(".summary-products");
  const saved = localStorage.getItem("cartItem");

  if (saved && summary) {
    const item = JSON.parse(saved);

    summary.innerHTML = `
            <div class="summary-product-item">
                <div class="product-info">
                    <img src="${item.image}" alt="${item.name}" style="width: 64px; border-radius: 8px;">
                    <div class="prod-details">
                        <p class="prod-name" style="font-weight: bold;">${item.name}</p>
                        <p class="prod-price" style="opacity: 0.5;">$ ${item.price.toLocaleString()}</p>
                    </div>
                </div>
                <span class="prod-quantity" style="font-weight: bold; opacity: 0.5;">x${item.quantity}</span>
            </div>
        `;

    const totalElement = document.querySelector(".val");
    const grand = document.querySelector(".val-grand");

    if (item) {
      const total = item.price * item.quantity;

      const shipping = 50;

      const grandTotal = total + shipping;

      if (totalElement) {
        totalElement.textContent = `$ ${total.toLocaleString()}`;
      }

      if (grand) {
        grand.textContent = `$ ${grandTotal.toLocaleString()}`;
      }
    }
    const resultBtn = document.querySelector(".btn-checkout");

    resultBtn.addEventListener("click", function() {
        alert("You successfully bought an item!")
    })
  }
});
