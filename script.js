let cart = [];
let total = 0;

// Add food to cart
function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  updateCart();
}

// Update cart display
function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  cartList.innerHTML = "";
  cart.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.item} - ${c.price.toLocaleString()} FCFA`;
    cartList.appendChild(li);
  });

  totalDisplay.textContent = `Total: ${total.toLocaleString()} FCFA`;
}

// Checkout / Place Order
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(`Order placed successfully! Your total is ${total.toLocaleString()} FCFA.`);
  cart = [];
  total = 0;
  updateCart();
}

// Search function
function searchFood() {
  const input = document.getElementById("searchBar").value.toLowerCase();
  const items = document.querySelectorAll(".menu-item");

  items.forEach(item => {
    let foodName = item.getAttribute("data-name").toLowerCase();
    if (foodName.includes(input)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}
