var sidenav = document.querySelector(".side-navbar");

function showNavbar() {
  sidenav.style.left = "0";
}

function closeNavbar() {
  sidenav.style.left = "-60%";
}

function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

function openModal(type) {
  document.getElementById("authModal").style.display = "block";

  if (type === "login") {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("signupForm").style.display = "none";
  } else {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
  }
}

function closeModal() {
  document.getElementById("authModal").style.display = "none";
}

function switchForm(form) {
  if (form === "login") {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("signupForm").style.display = "none";
  } else {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
  }
}

/* Close when clicking outside */
window.onclick = function (event) {
  let modal = document.getElementById("authModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
