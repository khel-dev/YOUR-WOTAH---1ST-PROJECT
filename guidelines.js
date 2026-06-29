// Guidelines page specific functionality

// Tab switching functionality
function showTab(tabName) {
  // Hide all tab contents
  const tabContents = document.querySelectorAll(".tab-content")
  tabContents.forEach((content) => {
    content.classList.remove("active")
  })

  // Remove active class from all tab buttons
  const tabButtons = document.querySelectorAll(".tab-btn")
  tabButtons.forEach((btn) => {
    btn.classList.remove("active")
  })

  // Show selected tab content
  const selectedTab = document.getElementById(tabName)
  if (selectedTab) {
    selectedTab.classList.add("active")
  }

  // Add active class to clicked button
  const clickedButton = event.target
  clickedButton.classList.add("active")

  // Save selected tab to localStorage
  localStorage.setItem("selectedGuidelineTab", tabName)
}

// Load previously selected tab
function loadSelectedTab() {
  const savedTab = localStorage.getItem("selectedGuidelineTab") || "sanitation"

  // Hide all tabs first
  const tabContents = document.querySelectorAll(".tab-content")
  tabContents.forEach((content) => {
    content.classList.remove("active")
  })

  const tabButtons = document.querySelectorAll(".tab-btn")
  tabButtons.forEach((btn) => {
    btn.classList.remove("active")
  })

  // Show saved tab
  const savedTabContent = document.getElementById(savedTab)
  if (savedTabContent) {
    savedTabContent.classList.add("active")
  }

  // Activate corresponding button
  const savedTabButton = document.querySelector(`[onclick="showTab('${savedTab}')"]`)
  if (savedTabButton) {
    savedTabButton.classList.add("active")
  }
}

// Initialize guidelines page
document.addEventListener("DOMContentLoaded", () => {
  loadSelectedTab()

  // Add smooth scrolling for better UX
  const guidelineItems = document.querySelectorAll(".guideline-item")
  guidelineItems.forEach((item) => {
    item.addEventListener("click", function () {
      this.style.backgroundColor = "#f0f9ff"
      setTimeout(() => {
        this.style.backgroundColor = ""
      }, 1000)
    })
  })
})

// Search functionality for guidelines
function searchGuidelines(query) {
  const guidelineItems = document.querySelectorAll(".guideline-item")
  const searchQuery = query.toLowerCase()

  guidelineItems.forEach((item) => {
    const title = item.querySelector("h3").textContent.toLowerCase()
    const content = item.querySelector("p").textContent.toLowerCase()

    if (title.includes(searchQuery) || content.includes(searchQuery)) {
      item.style.display = "block"
      // Highlight matching text
      if (searchQuery) {
        item.style.backgroundColor = "#fef3c7"
      } else {
        item.style.backgroundColor = ""
      }
    } else {
      item.style.display = searchQuery ? "none" : "block"
    }
  })
}

// Add search functionality (if search input exists)
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("guidelineSearch")
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchGuidelines(this.value)
    })
  }
})

// Print guidelines functionality
function printGuidelines() {
  window.print()
}

// Share guidelines functionality
function shareGuidelines() {
  if (navigator.share) {
    navigator
      .share({
        title: "Water Safety Guidelines - Your Wotah",
        text: "Check out these important water safety guidelines",
        url: window.location.href,
      })
      .catch((err) => {
        console.log("Error sharing:", err)
        fallbackShare()
      })
  } else {
    fallbackShare()
  }
}

// Fallback share function
function fallbackShare() {
  const url = window.location.href
  navigator.clipboard
    .writeText(url)
    .then(() => {
      showToast("Guidelines link copied to clipboard!", "success")
    })
    .catch(() => {
      showToast("Unable to copy link. Please copy manually: " + url, "info")
    })
}

// Bookmark guidelines
function bookmarkGuidelines() {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarkedGuidelines") || "[]")
  const currentTab = document.querySelector(".tab-content.active").id

  if (!bookmarks.includes(currentTab)) {
    bookmarks.push(currentTab)
    localStorage.setItem("bookmarkedGuidelines", JSON.stringify(bookmarks))
    showToast("Guidelines bookmarked!", "success")
  } else {
    showToast("Guidelines already bookmarked!", "info")
  }
}

// Load bookmarked guidelines
function loadBookmarks() {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarkedGuidelines") || "[]")
  return bookmarks
}

// Add keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey) {
    switch (e.key) {
      case "1":
        e.preventDefault()
        showTab("sanitation")
        break
      case "2":
        e.preventDefault()
        showTab("storage")
        break
      case "3":
        e.preventDefault()
        showTab("treatment")
        break
      case "p":
        e.preventDefault()
        printGuidelines()
        break
      case "s":
        e.preventDefault()
        shareGuidelines()
        break
    }
  }
})

// Declare showToast function
function showToast(message, type) {
  console.log(`Toast: ${message} (${type})`)
}
