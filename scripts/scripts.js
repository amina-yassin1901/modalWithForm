const openModalBtn = document.querySelector(".registrBtn");
const modal = document.querySelector(".modal");
const modalBody = document.querySelector(".modalBody");
const closeIcon = document.querySelector(".material-symbols-outlined");
const cancelBtn = document.querySelector(".cancelBtn");
const form = document.querySelector(".registerForm");
const submitBtn = document.querySelector(".submitBtn");
const apiError = document.getElementById("apiError");

const fields = {
  username: document.getElementById("username"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  confirmPassword: document.getElementById("confirmPassword"),
  firstname: document.getElementById("firstname"),
  lastname: document.getElementById("lastname"),
  age: document.getElementById("age"),
  privacy: document.getElementById("privacy"),
};

const openModal = () => modal.classList.remove("hidden");
const closeModal = () => modal.classList.add("hidden");

openModalBtn.addEventListener("click", openModal);

modal.addEventListener("click", closeModal);

modalBody.addEventListener("click", (e) => e.stopPropagation());

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

closeIcon.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", (e) => {
  e.preventDefault();
  closeModal();
});

function showError(input, message) {
  const errorSpan = input.nextElementSibling;
  errorSpan.textContent = message;
  input.classList.add("invalid");
}

function clearError(input) {
  const errorSpan = input.nextElementSibling;
  errorSpan.textContent = "";
  input.classList.remove("invalid");
}

function validateUsername() {
  if (!fields.username.value.trim()) {
    showError(fields.username, "Username is required");
    return false;
  }
  clearError(fields.username);
  return true;
}

function validateEmail() {
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(fields.email.value)) {
    showError(fields.email, "Invalid email");
    return false;
  }
  clearError(fields.email);
  return true;
}

function validatePassword() {
  if (fields.password.value.length < 6) {
    showError(fields.password, "Minimum 6 characters");
    return false;
  }
  clearError(fields.password);
  return true;
}

function validateConfirmPassword() {
  if (fields.password.value !== fields.confirmPassword.value) {
    showError(fields.confirmPassword, "Passwords do not match");
    return false;
  }
  clearError(fields.confirmPassword);
  return true;
}

function validateName(input) {
  if (!input.value.trim()) {
    showError(input, "Field is required");
    return false;
  }
  clearError(input);
  return true;
}

function validateAge() {
  const age = Number(fields.age.value);
  if (age < 18 || age > 100) {
    showError(fields.age, "Age must be between 18 and 100");
    return false;
  }
  clearError(fields.age);
  return true;
}

function validatePrivacy() {
  const errorSpan = fields.privacy.closest("label").nextElementSibling;
  if (!fields.privacy.checked) {
    errorSpan.textContent = "You must agree";
    return false;
  }

  errorSpan.textContent = "";
  return true;
}
function validateForm() {
  return (
    validateUsername() &
    validateEmail() &
    validatePassword() &
    validateConfirmPassword() &
    validateName(fields.firstname) &
    validateName(fields.lastname) &
    validateAge() &
    validatePrivacy()
  );
}

Object.values(fields).forEach((field) => {
  field.addEventListener("input", validateForm);
  field.addEventListener("change", validateForm);
});
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  apiError.textContent = "";

  if (!validateForm()) return;

  submitBtn.disabled = true;
  submitBtn.value = "Sending...";

  const payload = {
    username: fields.username.value,
    email: fields.email.value,
    password: fields.password.value,
    firstName: fields.firstname.value,
    lastName: fields.lastname.value,
    age: Number(fields.age.value),
  };

  try {
    const response = await fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      apiError.textContent = errorData.message || "Registration error";
      return;
    }

    const data = await response.json();
    console.log("SUCCESS:", data);

    apiError.style.color = "green";
    apiError.textContent = "Registration successful!";

    setTimeout(closeModal, 2000);
  } catch (error) {
    apiError.textContent = "Network error. Try later.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.value = "Submit";
  }
});
