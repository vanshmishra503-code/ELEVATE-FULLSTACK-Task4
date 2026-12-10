// request.js - the "Request Certificate" form

const requestForm = document.getElementById("request-form");
const stateSelect = document.getElementById("state");
const successBox = document.getElementById("success");

// fill the state dropdown
STATES.forEach(function (state) {
  const option = document.createElement("option");
  option.value = state;
  option.textContent = state;
  stateSelect.appendChild(option);
});

requestForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearFieldErrors(requestForm);

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.replace(/[\s-]/g, "");
  const genderChoice = requestForm.querySelector("input[name='gender']:checked");
  const city = document.getElementById("city").value.trim();
  const state = stateSelect.value;

  if (!name) showFieldError("fullName", "Enter your full name.");

  if (!phone) {
    showFieldError("phone", "Enter your phone number.");
  } else if (!/^\d{10}$/.test(phone)) {
    showFieldError("phone", "Phone number should have 10 digits.");
  }

  if (!genderChoice) {
    document.getElementById("gender-error").textContent = "Choose one option.";
  }

  if (!city) showFieldError("city", "Enter your city.");
  if (!state) showFieldError("state", "Select your state.");

  // stop here if anything above failed
  const hasErrors =
    requestForm.querySelector("[aria-invalid='true']") ||
    document.getElementById("gender-error").textContent;
  if (hasErrors) {
    focusFirstError(requestForm);
    return;
  }

  const application = addApplication({
    name: name,
    phone: phone,
    gender: genderChoice.value,
    city: city,
    state: state
  });

  document.getElementById("new-application-id").textContent = application.id;
  requestForm.hidden = true;
  successBox.hidden = false;
  successBox.focus();
});

document.getElementById("another").addEventListener("click", function () {
  requestForm.reset();
  clearFieldErrors(requestForm);
  document.getElementById("gender-error").textContent = "";
  successBox.hidden = true;
  requestForm.hidden = false;
  document.getElementById("fullName").focus();
});
