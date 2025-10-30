import { menuArray } from "/data.js";

const itemsSection = document.querySelector(".items-section");
const checkoutSection = document.querySelector(".checkout");
const checkoutHeader = document.getElementById("checkout-header");
const completeCheckout = document.getElementById("complete-checkout");
const modal = document.getElementById("modal");
const userName = document.getElementById("name");
const payBtn = document.getElementById("pay-btn");

let orders = [];
let totalPrice = 0;

function renderMenu() {
  itemsSection.innerHTML = menuArray
    .map(
      (item) => `
    <div class="item container">
      <div class="menu-icon">
        <img src="${item.image}" alt="${item.name}" />
      </div>
      <div class="menu-desc">
        <h2 class="menu-name">${item.name}</h2>
        <p class="ingredients">${item.ingredients.join(", ")}</p>
        <p class="price">$${item.price}</p>
      </div>
      <div class="plus-icon" data-add="${item.id}">
        <i class="fas fa-plus"></i>
      </div>
    </div>
    <hr class="container" />
  `
    )
    .join("");

  attachPlusListeners();
}

function attachPlusListeners() {
  const plusIcons = document.querySelectorAll(".plus-icon");
  plusIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
      const itemId = Number(icon.dataset.add);
      const clickedItem = menuArray.find((item) => item.id === itemId);

      orders.push(clickedItem);
      totalPrice += clickedItem.price;
      renderCheckout();
    });
  });
}

function renderCheckout() {
  if (orders.length > 0) {
    checkoutHeader.classList.remove("hidden");
    checkoutSection.innerHTML = orders
      .map(
        (item, index) => `
    <div class="checkout-item">
      <p class="checkout-item-name">${item.name}</p>
      <p class="checkout-item-cancel" data-index="${index}">remove</p>
      <p class="checkout-price">$${item.price}</p>
    </div>
  `
      )
      .join("");

    completeCheckout.innerHTML = `
    <hr class="checkout-hr" />
    <div class="total-price-section">
      <h2 class="total-price-title">Total Price:</h2>
      <p class="total-price">$${totalPrice}</p>
    </div>
    <button class="checkout-button">Complete order</button>
  `;
    const checkoutBtn = document.querySelector(".checkout-button");
    checkoutBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  } else {
    checkoutHeader.classList.add("hidden");
    checkoutSection.innerHTML = "";
    completeCheckout.innerHTML = "";
    totalPrice = 0;
  }
}

checkoutSection.addEventListener("click", (e) => {
  if (e.target.classList.contains("checkout-item-cancel")) {
    const index = Number(e.target.dataset.index);
    totalPrice -= orders[index].price;
    orders.splice(index, 1);
    renderCheckout();
  }
});

renderMenu();

function closeModal() {
  payBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "none";
    completeCheckout.innerHTML = "";
    checkoutHeader.classList.add("hidden");
    checkoutSection.innerHTML = `
    <p class="checkout-message">Thaks ${userName.value}, yout order is on the way</p>
    `;
  });
}
closeModal();
