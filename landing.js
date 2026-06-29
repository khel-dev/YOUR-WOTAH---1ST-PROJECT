// Landing page functionality

// Navigation functions
function showLanding() {
  window.location.href = "landing.html"
}

function showFeatures() {
  window.location.href = "features.html"
}

function goToLanding() {
  window.location.href = "landing.html"
}

function goToSignUp() {
  window.location.href = "register.html"
}

// Update the existing goToLogin function to ensure it works from landing page
function goToLogin() {
  window.location.href = "login.html"
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  // Add smooth animations
  const elements = document.querySelectorAll(".feature-item, .logo-container, .app-title")

  elements.forEach((element, index) => {
    element.style.opacity = "0"
    element.style.transform = "translateY(20px)"

    setTimeout(() => {
      element.style.transition = "all 0.6s ease-out"
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
    }, index * 150)
  })

  // Add click animations to buttons
  const buttons = document.querySelectorAll("button")
  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = ""
      }, 150)
    })
  })

  // Add keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const focusedElement = document.activeElement
      if (focusedElement.tagName === "BUTTON") {
        focusedElement.click()
      }
    }
  })
})

// Add touch feedback for mobile
document.addEventListener("touchstart", (e) => {
  if (e.target.tagName === "BUTTON") {
    e.target.style.opacity = "0.8"
  }
})

document.addEventListener("touchend", (e) => {
  if (e.target.tagName === "BUTTON") {
    setTimeout(() => {
      e.target.style.opacity = ""
    }, 150)
  }
})

// Preload next page for better performance
function preloadPage(url) {
  const link = document.createElement("link")
  link.rel = "prefetch"
  link.href = url
  document.head.appendChild(link)
}

// Preload login and register pages for better performance
if (window.location.pathname.includes("landing.html")) {
  preloadPage("login.html")
  preloadPage("register.html")
}

// Add swipe gestures for mobile navigation
let startX = 0
let startY = 0

document.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX
  startY = e.touches[0].clientY
})

document.addEventListener("touchend", (e) => {
  if (!startX || !startY) return

  const endX = e.changedTouches[0].clientX
  const endY = e.changedTouches[0].clientY

  const diffX = startX - endX
  const diffY = startY - endY

  // Only trigger if horizontal swipe is more significant than vertical
  if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
    if (diffX > 0) {
      // Swipe left - go to next page
      if (window.location.pathname.includes("landing.html")) {
        showFeatures()
      } else if (window.location.pathname.includes("features.html")) {
        goToLogin()
      }
    } else {
      // Swipe right - go to previous page
      if (window.location.pathname.includes("features.html")) {
        goToLanding()
      }
    }
  }

  startX = 0
  startY = 0
})

// Add page visibility API for better performance
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // Page is hidden, pause animations
    const animatedElements = document.querySelectorAll(".app-logo")
    animatedElements.forEach((element) => {
      element.style.animationPlayState = "paused"
    })
  } else {
    // Page is visible, resume animations
    const animatedElements = document.querySelectorAll(".app-logo")
    animatedElements.forEach((element) => {
      element.style.animationPlayState = "running"
    })
  }
})

// Error handling
window.addEventListener("error", (e) => {
  console.error("Landing page error:", e.error)
})

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = "smooth"
