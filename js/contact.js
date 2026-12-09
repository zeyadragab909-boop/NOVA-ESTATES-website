
initShared("contact");

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("contactNote").style.display = "block";
  e.target.reset();
});
