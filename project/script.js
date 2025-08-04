// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Alert on button click
const orderBtn = document.querySelector('.btn');
if (orderBtn) {
  orderBtn.addEventListener('click', () => {
    alert("Get ready to taste RibSarap's signature fall-off-the-bone ribs!");
  });
}
