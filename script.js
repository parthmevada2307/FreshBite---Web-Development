function incrementPizza() {
  let quantity = document.getElementById('pizzaquantity');
  quantity.value = parseInt(quantity.value) + 1;
}
function decrementPizza() {
  let quantity = document.getElementById('pizzaquantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('toggle');
  if (sidebar.style.left === '0px') {
    sidebar.style.left = '-320px';
  } else {
    sidebar.style.left = '0px';
  }
}
function incrementBurger() {
  let quantity = document.getElementById('burgerquantity');
  quantity.value = parseInt(quantity.value) + 1;
}
function decrementBurger() {
  let quantity = document.getElementById('burgerquantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function incrementPasta() {
  let quantity = document.getElementById('pastaquantity');
  quantity.value = parseInt(quantity.value) + 1;
}
function decrementPasta() {
  let quantity = document.getElementById('pastaquantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function incrementChoco() {
  let quantity = document.getElementById('chocoquantity');
  quantity.value = parseInt(quantity.value) + 1;
}
function decrementChoco() {
  let quantity = document.getElementById('chocoquantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function incrementCake() {
  let quantity = document.getElementById('cakequantity');
  quantity.value = parseInt(quantity.value) + 1;
}
function decrementCake() {
  let quantity = document.getElementById('cakequantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function incrementNoodles() {
  let quantity = document.getElementById('noodlesquantity');
  quantity.value = parseInt(quantity.value) + 1;
}

function decrementNoodles() {
  let quantity = document.getElementById('noodlesquantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function incrementSalad() {
  let quantity = document.getElementById('saladquantity');
  quantity.value = parseInt(quantity.value) + 1;
}
function decrementSalad() {
  let quantity = document.getElementById('saladquantity');
  if (parseInt(quantity.value) > 1) {
    quantity.value = parseInt(quantity.value) - 1;
  }
}
function addToCart(name, price, item, quantity) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let exist = cart.find((item) => item.name === name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    cart.push({
      name: name,
      price: price,
      item: item,
      quantity: quantity,
    });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to Cart');
}
function increaseQuantity(name) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let item = cart.find((item) => item.name === name);
  if (item) {
    item.quantity = item.quantity + 1;
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}
function decreaseQuantity(name) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let item = cart.find((item) => item.name === name);
  if (item && item.quantity > 1) {
    item.quantity = item.quantity - 1;
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}
function remove(name) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart = cart.filter((item) => item.name !== name);
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload();
}
function loadCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let table = document.getElementById('cartTable');
  let grandTotal = 0;
  // Clear old rows except header
  table.innerHTML = `
    <tr>
        <th>Item</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>Total</th>
        <th>Remove</th>
    </tr>
  `;
  cart.forEach((item) => {
    let row = table.insertRow();
    row.insertCell(0).innerHTML = item.name;
    row.insertCell(1).innerHTML = '₹' + item.price;
    row.insertCell(2).innerHTML = `
        <button onclick="decreaseQuantity('${item.name}')">
        -</button>
        <span style="padding:10px;">
        ${item.quantity}
        </span>
        <button onclick="increaseQuantity('${item.name}')">
        +</button>
        `;
    row.insertCell(3).innerHTML = '₹' + item.price * item.quantity;
    row.insertCell(4).innerHTML =
      `<button onclick="remove('${item.name}')" style="background-color:#FF6B35;color:#2D1B12;border:none;padding:15px 20px; align-items: center; text-align: right; font-size:14px;margin:3px;font-weight:bold;border-radius:8px;cursor:pointer;display:flex; justify-content:flex-end;gap:15px;">
        Remove Item
        </button>`;
    grandTotal += item.price * item.quantity;
  });
  document.getElementById('grandTotal').innerHTML =
    'Grand Total : ₹' + grandTotal;
}
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = 0;
for (let i = 0; i < cart.length; i++) {
  total += cart[i].price * cart[i].quantity;
}
if (document.getElementById('summary')) {
  for (let i = 0; i < cart.length; i++) {
    document.getElementById('summary').innerHTML +=
      cart[i].name +
      ' x ' +
      cart[i].quantity +
      ' - ₹' +
      cart[i].price * cart[i].quantity +
      '<br>';
  }
}

if (document.getElementById('total')) {
  document.getElementById('total').innerHTML = 'Total : ₹' + total;
}

document.getElementById('total').innerHTML = 'Total : ₹' + total;
function placeOrder() {
  var address = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    pincode: document.getElementById("pincode").value
  };
  if (
    address.name == "" ||
    address.phone == "" ||
    address.address == "" ||
    address.city == "" ||
    address.pincode == ""
  ) {
    alert("Fill all details");
    return;
  }
  localStorage.setItem("address", JSON.stringify(address));
  var cart = JSON.parse(localStorage.getItem("cart")) || [];

  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }
  var order = {
    date: new Date().toLocaleString(),
    items: cart,
    total: total
  };
  var orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");
  alert("Order Placed Successfully!");
  window.location.href = "user.html";

}
