// Profile page specific functionality

// Declare showToast function
function showToast(message, type) {
  console.log(`Toast: ${message} (${type})`)
}

// Toggle notification settings
function toggleNotification(type, checkbox) {
  const isEnabled = checkbox.checked
  const message = isEnabled
    ? `${type.charAt(0).toUpperCase() + type.slice(1)} notifications enabled`
    : `${type.charAt(0).toUpperCase() + type.slice(1)} notifications disabled`

  showToast(message, "success")

  // Save to localStorage
  const settings = JSON.parse(localStorage.getItem("notificationSettings") || "{}")
  settings[type] = isEnabled
  localStorage.setItem("notificationSettings", JSON.stringify(settings))
}

// Handle logout
function handleLogout() {
  // Show confirmation dialog
  if (confirm("Are you sure you want to logout?")) {
    // Clear localStorage
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("user")
    localStorage.removeItem("notificationSettings")
    localStorage.removeItem("rememberMe")

    showToast("You have been successfully logged out.", "success")

    // Redirect to login page after a short delay
    setTimeout(() => {
      window.location.href = "login.html"
    }, 1000)
  }
}

// Load notification settings
function loadNotificationSettings() {
  const settings = JSON.parse(localStorage.getItem("notificationSettings") || "{}")

  // Set default values if not found
  const defaults = {
    app: true,
    email: false,
    sms: true,
  }

  Object.keys(defaults).forEach((key) => {
    const checkbox = document.querySelector(`input[onchange*="${key}"]`)
    if (checkbox) {
      checkbox.checked = settings[key] !== undefined ? settings[key] : defaults[key]
    }
  })
}

// Initialize profile page
document.addEventListener("DOMContentLoaded", () => {
  loadNotificationSettings()

  // Load user avatar and info
  const userData = localStorage.getItem("user")
  if (userData) {
    const user = JSON.parse(userData)

    // Update user name and email
    const userNameElement = document.getElementById("userName")
    const userEmailElement = document.getElementById("userEmail")

    if (userNameElement) userNameElement.textContent = user.name
    if (userEmailElement) userEmailElement.textContent = user.email

    // Update avatar fallback
    const avatarImg = document.getElementById("userAvatar")
    if (avatarImg) {
      avatarImg.onerror = function () {
        // If image fails to load, show initials
        const initials = user.name
          .split(" ")
          .map((n) => n[0])
          .join("")
        const canvas = document.createElement("canvas")
        canvas.width = 80
        canvas.height = 80
        const ctx = canvas.getContext("2d")

        // Draw background
        ctx.fillStyle = "#184f85"
        ctx.fillRect(0, 0, 80, 80)

        // Draw initials
        ctx.fillStyle = "white"
        ctx.font = "bold 24px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(initials, 40, 40)

        this.src = canvas.toDataURL()
      }
    }
  }
})

// Edit profile functionality
function editProfile() {
  showToast("Edit profile feature coming soon!", "info")
}

// Account settings functionality
function openAccountSettings() {
  showToast("Account settings feature coming soon!", "info")
}

// Privacy settings functionality
function openPrivacySettings() {
  showToast("Privacy settings feature coming soon!", "info")
}

// Add click handlers for menu items
document.addEventListener("DOMContentLoaded", () => {
  const editProfileBtn = document.querySelector(".edit-profile-btn")
  if (editProfileBtn) {
    editProfileBtn.addEventListener("click", editProfile)
  }

  const menuItems = document.querySelectorAll(".menu-item:not(.logout)")
  menuItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      if (index === 0) openAccountSettings()
      if (index === 1) openPrivacySettings()
    })
  })
})
