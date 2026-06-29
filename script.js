// Global variables
let currentUser = null

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  checkAuthStatus()
  loadUserData()
})

// Check if user is authenticated
function checkAuthStatus() {
  const isLoggedIn = localStorage.getItem("isLoggedIn")
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  if (!isLoggedIn && !["login.html", "register.html"].includes(currentPage)) {
    window.location.href = "login.html"
    return
  }

  if (isLoggedIn && ["login.html", "register.html"].includes(currentPage)) {
    window.location.href = "index.html"
    return
  }
}

// Load user data
function loadUserData() {
  const userData = localStorage.getItem("user")
  if (userData) {
    currentUser = JSON.parse(userData)
    updateUserInterface()
  }
}

// Update user interface with user data
function updateUserInterface() {
  if (!currentUser) return

  const userNameElement = document.getElementById("userName")
  const userEmailElement = document.getElementById("userEmail")

  if (userNameElement) userNameElement.textContent = currentUser.name
  if (userEmailElement) userEmailElement.textContent = currentUser.email
}

// Navigation functions
function navigateToHome() {
  window.location.href = "index.html"
}

function navigateToGuidelines() {
  window.location.href = "guidelines.html"
}

function navigateToReports() {
  window.location.href = "reports.html"
}

function navigateToProfile() {
  window.location.href = "profile.html"
}

// Update active navigation button
function updateActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navButtons = document.querySelectorAll(".nav-btn")

  navButtons.forEach((btn) => btn.classList.remove("active"))

  if (currentPage === "index.html") {
    navButtons[0]?.classList.add("active")
  } else if (currentPage === "guidelines.html") {
    navButtons[1]?.classList.add("active")
  } else if (currentPage === "reports.html") {
    navButtons[2]?.classList.add("active")
  } else if (currentPage === "profile.html") {
    navButtons[3]?.classList.add("active")
  }
}

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.add("show")
    document.body.style.overflow = "hidden"
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("show")
    document.body.style.overflow = "auto"

    // Reset forms when closing modals
    const form = modal.querySelector("form")
    if (form) form.reset()
  }
}

// Modal event handlers
function openReportModal() {
  openModal("reportModal")
}

function openAlertModal() {
  openModal("alertModal")
}

function openChatModal() {
  openModal("chatModal")
}

// Close modal when clicking outside
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    const modalId = e.target.id
    closeModal(modalId)
  }
})

// Water pump info
function showWaterInfo() {
  showToast(
    "Water Quality Information: This water pump was tested and approved by local health officials today at 11:00 AM.",
    "success",
  )
}

// Report submission
function submitReport(event) {
  event.preventDefault()

  const submitBtn = document.querySelector("#reportForm .submit-btn")
  const originalText = submitBtn.textContent

  submitBtn.textContent = "Submitting..."
  submitBtn.disabled = true

  // Simulate API call
  setTimeout(() => {
    showToast("Your issue has been reported to the Barangay Health Worker.", "success")
    closeModal("reportModal")

    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }, 1500)
}

// Alert settings
function saveAlertSettings() {
  showToast("Notification preferences saved. You'll receive alerts based on your selected preferences.", "success")
  closeModal("alertModal")
}

// Chat functionality
function sendMessage(event) {
  event.preventDefault()

  const input = document.getElementById("chatInput")
  const message = input.value.trim()

  if (!message) return

  // Add user message
  addChatMessage(message, "user")
  input.value = ""

  // Simulate BHW response
  setTimeout(() => {
    const responses = [
      "I'll check on that right away and get back to you.",
      "Thank you for reporting this issue. We'll send someone to inspect the pump soon.",
      "The water quality was tested this morning and is safe for use.",
      "I've noted your concern. Is there anything else you'd like to report?",
      "The maintenance team will visit tomorrow between 9 AM and 12 PM.",
    ]

    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    addChatMessage(randomResponse, "bhw")
  }, 1500)
}

function addChatMessage(text, sender) {
  const messagesContainer = document.getElementById("chatMessages")
  const messageDiv = document.createElement("div")
  const now = new Date()
  const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

  messageDiv.className = `message ${sender}-message`
  messageDiv.innerHTML = `
        <div class="message-content">
            <p>${text}</p>
            <span class="message-time">${timeString}</span>
        </div>
    `

  messagesContainer.appendChild(messageDiv)
  messagesContainer.scrollTop = messagesContainer.scrollHeight
}

// Toast notification system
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

// Initialize page-specific functionality
document.addEventListener("DOMContentLoaded", () => {
  updateActiveNav()

  // Auto-hide toast after 5 seconds
  const toast = document.getElementById("toast")
  if (toast && toast.classList.contains("show")) {
    setTimeout(() => {
      toast.classList.remove("show")
    }, 5000)
  }
})

// Utility functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments
    
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Error handling
window.addEventListener("error", (e) => {
  console.error("Application error:", e.error)
  showToast("An unexpected error occurred. Please try again.", "error")
})

// Service worker registration (for offline functionality)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("ServiceWorker registration successful")
      })
      .catch((err) => {
        console.log("ServiceWorker registration failed")
      })
  })
}
