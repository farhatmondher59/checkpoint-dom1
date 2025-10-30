// Select total price element
const totalPriceEl = document.querySelector(".total");

// Select all product cards
const productCards = document.querySelectorAll(".card-body");

function updateTotal() {
  let total = 0;
  productCards.forEach(card => {
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    const priceText = card.querySelector(".unit-price").textContent;
    const price = parseFloat(priceText.replace(" $", ""));
    total += quantity * price;
  });
  totalPriceEl.textContent = total + " $";
}

productCards.forEach(card => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const quantityEl = card.querySelector(".quantity");
  const deleteBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantityEl.textContent);
    if (currentQty > 0) {
      quantityEl.textContent = currentQty - 1;
      updateTotal();
    }
  });

  // Delete item
  deleteBtn.addEventListener("click", () => {
    card.parentElement.remove(); // remove the .card-body container
    updateTotal();
  });

  // Toggle heart
  heartBtn.addEventListener("click", () => {
    heartBtn.style.color = heartBtn.style.color === "red" ? "black" : "red";
  });
});

// Initialize total
updateTotal();
