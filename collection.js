var productContainer = document.getElementById("products");
var search = document.getElementById("search");
var productlist = productContainer.querySelectorAll("div");

search.addEventListener("keyup", function () {
  var enteredValue = event.target.value.toUpperCase();

  for (count = 0; count < productlist.length; count = count + 1) {
    var productname = productlist[count].querySelector("p").textContent;

    if (productname.toUpperCase().indexOf(enteredValue) < 0) {
      productlist[count].style.display = "none";
    } else {
      productlist[count].style.display = "block";
    }
  }
});

function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    productName: name,
    productPrice: price,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to Cart Successfully!");
}

let count = 0;

function addToCart() {
  count++;
  document.getElementById("cart-count").innerText = count;
}
