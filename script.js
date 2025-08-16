class RegistrationForm {
  constructor() {
    this.form = document.getElementById("registrationForm");
    this.initializeElements();
    this.bindEvents();
    this.loadStoredData();
  }

  initializeElements() {
    this.password = document.getElementById("password");
    this.confirmPassword = document.getElementById("confirmPassword");
    this.dob = document.getElementById("dob");

    this.passwordError = document.getElementById("passwordError");
    this.confirmPasswordError = document.getElementById("confirmPasswordError");
    this.dobError = document.getElementById("dobError");

    this.passwordStrength = document.getElementById("passwordStrength");
    this.storedDataDisplay = document.getElementById("storedDataDisplay");
  }

  bindEvents() {
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));

    this.password.addEventListener("input", () => this.validatePassword());
    this.confirmPassword.addEventListener("input", () =>
      this.validateConfirmPassword()
    );
    this.dob.addEventListener("input", () => this.validateDOB());

    // Password strength indicator
    this.password.addEventListener("input", () => this.checkPasswordStrength());
  }

  validateDOB() {
    const value = this.dob.value;
    const error = this.dobError;

    if (!value) {
      this.showError(error, "Date of birth is required");
      return false;
    } else {
      this.hideError(error);
      return true;
    }
  }

  validatePassword() {
    const value = this.password.value;
    const error = this.passwordError;

    if (value.length === 0) {
      this.showError(error, "Password is required");
      return false;
    } else if (value.length < 8) {
      this.showError(error, "Password must be at least 8 characters");
      return false;
    } else if (!/(?=.*[a-z])/.test(value)) {
      this.showError(
        error,
        "Password must contain at least one lowercase letter"
      );
      return false;
    } else if (!/(?=.*[A-Z])/.test(value)) {
      this.showError(
        error,
        "Password must contain at least one uppercase letter"
      );
      return false;
    } else if (!/(?=.*\d)/.test(value)) {
      this.showError(error, "Password must contain at least one number");
      return false;
    } else if (!/(?=.*[@$!%*?&])/.test(value)) {
      this.showError(
        error,
        "Password must contain at least one special character (@$!%*?&)"
      );
      return false;
    } else {
      this.hideError(error);
      this.validateConfirmPassword(); // Re-validate confirm password
      return true;
    }
  }

  validateConfirmPassword() {
    const value = this.confirmPassword.value;
    const passwordValue = this.password.value;
    const error = this.confirmPasswordError;

    if (value.length === 0) {
      this.showError(error, "Please confirm your password");
      return false;
    } else if (value !== passwordValue) {
      this.showError(error, "Passwords do not match");
      return false;
    } else {
      this.hideError(error);
      return true;
    }
  }

  checkPasswordStrength() {
    const password = this.password.value;
    const strengthIndicator = this.passwordStrength;

    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;

    strengthIndicator.className = "password-strength";

    if (password.length > 0) {
      if (strength < 3) {
        strengthIndicator.classList.add("weak");
        strengthIndicator.textContent = "Weak";
      } else if (strength < 5) {
        strengthIndicator.classList.add("medium");
        strengthIndicator.textContent = "Medium";
      } else {
        strengthIndicator.classList.add("strong");
        strengthIndicator.textContent = "Strong";
      }
    } else {
      strengthIndicator.textContent = "";
    }
  }

  showError(element, message) {
    element.textContent = message;
    element.style.display = "block";
    element.previousElementSibling?.classList.add("error");
  }

  hideError(element) {
    element.style.display = "none";
    element.previousElementSibling?.classList.remove("error");
  }

  handleSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const isPasswordValid = this.validatePassword();
    const isConfirmPasswordValid = this.validateConfirmPassword();
    const isDOBValid = this.validateDOB();

    const isFormValid = isPasswordValid && isConfirmPasswordValid && isDOBValid;

    if (isFormValid) {
      this.saveFormData();
      this.showSuccessMessage();
    }
  }

  saveFormData() {
    const formData = {
      firstName: this.firstName.value.trim(),
      lastName: this.lastName.value.trim(),
      email: this.email.value.trim(),
      password: this.password.value, // In real apps, don't store passwords in plain text
      dob: this.dob.value,
      registrationDate: new Date().toISOString(),
    };

    // Get existing data or initialize new array
    let existingData =
      JSON.parse(localStorage.getItem("registrationData")) || [];

    // Add new registration
    existingData.push(formData);

    // Save back to localStorage
    localStorage.setItem("registrationData", JSON.stringify(existingData));

    console.log("Registration data saved:", formData);
  }

  loadStoredData() {
    const data = localStorage.getItem("registrationData");
    if (data) {
      console.log("Found stored registration data:", JSON.parse(data));
    }
  }

  showSuccessMessage() {
    alert("Registration successful! Your data has been saved.");
    this.form.reset();
    this.clearPasswordStrength();
  }

  clearPasswordStrength() {
    this.passwordStrength.className = "password-strength";
    this.passwordStrength.textContent = "";
  }
}

// Utility functions for data management
function showStoredData() {
  const data = localStorage.getItem("registrationData");
  const display = document.getElementById("storedDataDisplay");

  if (!data || JSON.parse(data).length === 0) {
    display.innerHTML =
      '<p style="color: #6c757d;">No registration data found.</p>';
    return;
  }

  const registrations = JSON.parse(data);
  let html = "<h4>Registered Users:</h4>";

  registrations.forEach((user, index) => {
    html += `
            <div style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                <strong>User ${index + 1}:</strong><br>
                Name: ${user.firstName} ${user.lastName}<br>
                Email: ${user.email}<br>
                Registered: ${new Date(
                  user.registrationDate
                ).toLocaleDateString()}
            </div>
        `;
  });

  display.innerHTML = html;
}

function clearStoredData() {
  if (confirm("Are you sure you want to clear all stored registration data?")) {
    localStorage.removeItem("registrationData");
    document.getElementById("storedDataDisplay").innerHTML =
      '<p style="color: #28a745;">All data cleared successfully.</p>';
  }
}

function clearForm() {
  document.getElementById("registrationForm").reset();

  // Clear all error messages
  document.querySelectorAll(".error-message").forEach((error) => {
    error.style.display = "none";
  });

  // Clear password strength indicator
  document.getElementById("passwordStrength").className = "password-strength";
  document.getElementById("passwordStrength").textContent = "";
}

const eyeOpenSVG = `
<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
</svg>`;

const eyeClosedSVG = `
<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.79 21.79 0 0 1 5.06-6.94"/>
    <path d="M1 1l22 22"/>
    <path d="M9.53 9.53a3 3 0 0 0 4.24 4.24"/>
</svg>`;

function togglePassword(fieldId) {
  const field = document.getElementById(fieldId);
  const toggleBtn = field.nextElementSibling;

  if (field.type === "password") {
    field.type = "text";
    toggleBtn.innerHTML = eyeClosedSVG;
  } else {
    field.type = "password";
    toggleBtn.innerHTML = eyeOpenSVG;
  }
}

// Initialize the registration form
document.addEventListener("DOMContentLoaded", () => {
  new RegistrationForm();
});
