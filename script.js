const viewBtn = document.getElementById("viewDetailsBtn");
const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close");

viewBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
