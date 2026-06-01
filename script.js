function login() {
  const username = document.getElementById("username")?.value;

  const role = document.getElementById("role")?.value;

  if (username === "") {
    alert("Please enter username");
    return;
  }

  localStorage.setItem("username", username);

  localStorage.setItem("role", role);

  window.location.href = "index.html";
}

function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert(name + " added to cart!");
}
