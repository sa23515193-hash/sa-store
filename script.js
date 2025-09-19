// SA Store - Demo JavaScript
// Ye script sirf frontend interactions ke liye hai (backend nahi hai)

// Smooth scroll for "Shop Now" button
document.addEventListener("DOMContentLoaded", () => {
  const shopBtn = document.querySelector(".shop-btn");
  if (shopBtn) {
    shopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: document.querySelector(".categories").offsetTop,
        behavior: "smooth",
      });
    });
  }

  // Demo Add to Cart buttons (future expansion)
  const cartButtons = document.querySelectorAll(".add-to-cart");
  cartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("🛒 This is a demo site — no real cart functionality yet!");
    });
  });

  // Navbar logo click → go back to homepage
  const logo = document.querySelector(".logo h1");
  if (logo) {
    logo.style.cursor = "pointer";
    logo.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }
});