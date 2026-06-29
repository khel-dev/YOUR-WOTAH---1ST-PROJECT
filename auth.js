// Authentication handling

// Handle login form submission
function handleLogin(event) {
  event.preventDefault()

  const form = event.target
  const formData = new FormData(form)
  const email = formData.get("email")
  const password = formData.get("password")
  const rememberMe = formData.get("rememberMe")

  const loginBtn = document.getElementById("loginBtn")
  const btnText = loginBtn.querySelector(".btn-text")
  const spinner = loginBtn.querySelector(".loading-spinner")

  // Show loading state
  loginBtn.classList.add("loading")
  loginBtn.disabled = true
  btnText.style.display = "none"
  spinner.style.display = "block"

  // Simulate API call
  setTimeout(() => {
    try {
      // Store login state
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Queljayver Bustamante",
          email: email,
          role: "Water Pump User",
        }),
      )

      if (rememberMe) {
        localStorage.setItem("rememberMe", "true")
      }

      showToast("Login successful! Welcome back to Your Wotah!", "success")

      // Redirect to home page
      setTimeout(() => {
        window.location.href = "index.html"
      }, 1000)
    } catch (error) {
      showToast("Login failed. Please check your credentials and try again.", "error")

      // Reset button state
      loginBtn.classList.remove("loading")
      loginBtn.disabled = false
      btnText.style.display = "block"
      spinner.style.display = "none"
    }
  }, 1500)
}

// Handle registration form submission
function handleRegister(event) {
  event.preventDefault()

  const form = event.target
  const formData = new FormData(form)

  // Clear previous errors
  clearErrors()

  // Validate form
  if (!validateRegistrationForm(formData)) {
    return
  }

  const registerBtn = document.getElementById("registerBtn")
  const btnText = registerBtn.querySelector(".btn-text")
  const spinner = registerBtn.querySelector(".loading-spinner")

  // Show loading state
  registerBtn.classList.add("loading")
  registerBtn.disabled = true
  btnText.style.display = "none"
  spinner.style.display = "block"

  // Simulate API call
  setTimeout(() => {
    try {
      const firstName = formData.get("firstName")
      const lastName = formData.get("lastName")
      const email = formData.get("email")

      // Store user data
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: `${firstName} ${lastName}`,
          email: email,
          role: "Water Pump User",
        }),
      )

      showToast("Registration successful! Your account has been created.", "success")

      // Redirect to home page
      setTimeout(() => {
        window.location.href = "index.html"
      }, 1000)
    } catch (error) {
      showToast("Registration failed. There was an error creating your account.", "error")

      // Reset button state
      registerBtn.classList.remove("loading")
      registerBtn.disabled = false
      btnText.style.display = "block"
      spinner.style.display = "none"
    }
  }, 1500)
}

// Validate registration form
function validateRegistrationForm(formData) {
  let isValid = true

  const firstName = formData.get("firstName").trim()
  const lastName = formData.get("lastName").trim()
  const email = formData.get("email").trim()
  const password = formData.get("password")
  const confirmPassword = formData.get("confirmPassword")
  const agreeTerms = formData.get("agreeTerms")

  // Validate first name
  if (!firstName) {
    showError("firstNameError", "First name is required")
    isValid = false
  }

  // Validate last name
  if (!lastName) {
    showError("lastNameError", "Last name is required")
    isValid = false
  }

  // Validate email
  if (!email) {
    showError("emailError", "Email is required")
    isValid = false
  } else if (!isValidEmail(email)) {
    showError("emailError", "Please enter a valid email address")
    isValid = false
  }

  // Validate password
  if (!password) {
    showError("passwordError", "Password is required")
    isValid = false
  } else if (password.length < 6) {
    showError("passwordError", "Password must be at least 6 characters long")
    isValid = false
  }

  // Validate confirm password
  if (password !== confirmPassword) {
    showError("confirmPasswordError", "Passwords do not match")
    isValid = false
  }

  // Validate terms agreement
  if (!agreeTerms) {
    showError("agreeTermsError", "You must agree to the terms and conditions")
    isValid = false
  }

  return isValid
}

// Show error message
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId)
  if (errorElement) {
    errorElement.textContent = message
    errorElement.style.display = "block"
  }
}

// Clear all error messages
function clearErrors() {
  const errorElements = document.querySelectorAll(".error-message")
  errorElements.forEach((element) => {
    element.textContent = ""
    element.style.display = "none"
  })
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Clear errors when user types
document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll("input")
  inputs.forEach((input) => {
    input.addEventListener("input", function () {
      const errorId = this.name + "Error"
      const errorElement = document.getElementById(errorId)
      if (errorElement) {
        errorElement.textContent = ""
        errorElement.style.display = "none"
      }
    })
  })

  // Clear terms error when checkbox is checked
  const agreeTermsCheckbox = document.getElementById("agreeTerms")
  if (agreeTermsCheckbox) {
    agreeTermsCheckbox.addEventListener("change", function () {
      const errorElement = document.getElementById("agreeTermsError")
      if (errorElement && this.checked) {
        errorElement.textContent = ""
        errorElement.style.display = "none"
      }
    })
  }
})

// Toast notification function for auth pages
function showToast(message, type = "info") {
  const toast = document.getElementById("toast")
  if (!toast) return

  toast.textContent = message
  toast.className = `toast ${type}`
  toast.classList.add("show")

  setTimeout(() => {
    toast.classList.remove("show")
  }, 5000)
}

// Auto-fill demo credentials (for testing)
function fillDemoCredentials() {
  const emailInput = document.getElementById("email")
  const passwordInput = document.getElementById("password")

  if (emailInput && passwordInput) {
    emailInput.value = "demo@yourwotah.com"
    passwordInput.value = "demo123"
  }
}

// Add demo button for testing (remove in production)
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("login.html")) {
    const form = document.querySelector("form")
    if (form) {
      const demoBtn = document.createElement("button")
      demoBtn.type = "button"
      demoBtn.textContent = "Fill Demo Credentials"
      demoBtn.className = "login-btn"
      demoBtn.style.backgroundColor = "#6b7280"
      demoBtn.style.marginBottom = "0.5rem"
      demoBtn.onclick = fillDemoCredentials

      form.insertBefore(demoBtn, form.querySelector(".login-btn"))
    }
  }
})
