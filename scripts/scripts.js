const openModalBtn = document.querySelector(".registrBtn");
const modal = document.querySelector(".modal");
const modalBody = document.querySelector(".modalBody");
const icon = document.querySelector(".material-symbols-outlined ");
const cancelBtn = document.querySelector(".cancelBtn");
const submitBtn = document.querySelector(".submitBtn");

const toggleModalWindow = () => {
  modal.classList.toggle("hidden");
};

openModalBtn.addEventListener("click", toggleModalWindow);
modal.addEventListener("click", toggleModalWindow);
modalBody.addEventListener("click", (e) => e.stopPropagation());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.add("modalHidden");
  }
});

icon.addEventListener("click", () => {
  modal.classList.add("hidden");
});

cancelBtn.addEventListener("click", (event) => {
  event.preventDefault();
  modal.classList.add("hidden");
});

submitBtn.addEventListener("click", (event) => {
  event.preventDefault();
});
