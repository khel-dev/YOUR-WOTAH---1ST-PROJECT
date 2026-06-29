// Reports page specific functionality

// Sample data for reports
const myReports = [
  {
    id: 1,
    title: "Leaking Pipe Connection",
    date: "May 22, 2025",
    location: "Kangleon St. Pump",
    status: "in-progress",
    description:
      "The connection between the main pipe and the pump is leaking water. The area around the pump is getting muddy.",
    updates: [
      {
        date: "May 22, 2025",
        time: "10:30 AM",
        text: "Report submitted",
      },
      {
        date: "May 22, 2025",
        time: "2:45 PM",
        text: "Report reviewed by Barangay Health Worker",
      },
      {
        date: "May 23, 2025",
        time: "9:15 AM",
        text: "Maintenance team scheduled for inspection",
      },
    ],
  },
  {
    id: 2,
    title: "Low Water Pressure",
    date: "May 15, 2025",
    location: "Kangleon St. Pump",
    status: "resolved",
    description: "The water pressure has been very low for the past two days. It takes a long time to fill a bucket.",
    updates: [
      {
        date: "May 15, 2025",
        time: "8:20 AM",
        text: "Report submitted",
      },
      {
        date: "May 15, 2025",
        time: "11:30 AM",
        text: "Report reviewed by Barangay Health Worker",
      },
      {
        date: "May 16, 2025",
        time: "10:00 AM",
        text: "Maintenance team inspected the pump",
      },
      {
        date: "May 17, 2025",
        time: "3:45 PM",
        text: "Issue resolved - Cleaned filter and adjusted pressure valve",
      },
    ],
  },
]

const communityReports = [
  {
    id: 3,
    title: "Rusty Water",
    date: "May 23, 2025",
    location: "Rizal St. Pump",
    status: "pending",
    description: "The water from the pump has a rusty color and metallic taste. Not safe for drinking.",
    updates: [
      {
        date: "May 23, 2025",
        time: "9:45 AM",
        text: "Report submitted",
      },
    ],
  },
  {
    id: 4,
    title: "Broken Handle",
    date: "May 21, 2025",
    location: "Mabini St. Pump",
    status: "in-progress",
    description: "The pump handle is broken and difficult to use. Needs immediate repair.",
    updates: [
      {
        date: "May 21, 2025",
        time: "2:30 PM",
        text: "Report submitted",
      },
      {
        date: "May 22, 2025",
        time: "10:15 AM",
        text: "Report reviewed by Barangay Health Worker",
      },
      {
        date: "May 23, 2025",
        time: "8:30 AM",
        text: "Replacement parts ordered",
      },
    ],
  },
  {
    id: 5,
    title: "Clogged Drain",
    date: "May 20, 2025",
    location: "Bonifacio St. Pump",
    status: "resolved",
    description: "The drainage around the pump is clogged, causing water to pool and create a slipping hazard.",
    updates: [
      {
        date: "May 20, 2025",
        time: "7:50 AM",
        text: "Report submitted",
      },
      {
        date: "May 20, 2025",
        time: "1:15 PM",
        text: "Report reviewed by Barangay Health Worker",
      },
      {
        date: "May 21, 2025",
        time: "9:30 AM",
        text: "Maintenance team cleared the drain",
      },
      {
        date: "May 21, 2025",
        time: "10:45 AM",
        text: "Issue resolved - Drain unclogged and area cleaned",
      },
    ],
  },
]

// Initialize reports page
document.addEventListener("DOMContentLoaded", () => {
  loadReports()

  // Set active tab based on URL hash or default to my-reports
  const hash = window.location.hash.substring(1)
  if (hash === "community") {
    showReportsTab("community")
  } else {
    showReportsTab("my-reports")
  }
})

// Load reports data
function loadReports() {
  const myReportsContainer = document.getElementById("my-reports-container")
  const communityReportsContainer = document.getElementById("community-reports-container")
  const noReportsMessage = document.getElementById("no-reports-message")

  // Clear containers
  myReportsContainer.innerHTML = ""
  communityReportsContainer.innerHTML = ""

  // Check if user has reports
  if (myReports.length === 0) {
    noReportsMessage.classList.remove("hidden")
  } else {
    noReportsMessage.classList.add("hidden")

    // Load my reports
    myReports.forEach((report) => {
      const reportCard = createReportCard(report)
      myReportsContainer.appendChild(reportCard)
    })
  }

  // Load community reports
  communityReports.forEach((report) => {
    const reportCard = createReportCard(report)
    communityReportsContainer.appendChild(reportCard)
  })
}

// Create report card element
function createReportCard(report) {
  const reportCard = document.createElement("div")
  reportCard.className = "report-card"
  reportCard.dataset.id = report.id

  // Get status class and text
  const statusClass = getStatusClass(report.status)
  const statusText = getStatusText(report.status)

  reportCard.innerHTML = `
        <div class="report-header">
            <h3>${report.title}</h3>
            <span class="status-badge ${statusClass}">${statusText}</span>
        </div>
        <p class="report-date-location">${report.date} • ${report.location}</p>
        <p class="report-description">${report.description}</p>
    `

  // Add click event to open details modal
  reportCard.addEventListener("click", () => {
    openReportDetails(report)
  })

  return reportCard
}

// Get CSS class for status
function getStatusClass(status) {
  switch (status) {
    case "pending":
      return "status-pending"
    case "in-progress":
      return "status-progress"
    case "resolved":
      return "status-resolved"
    default:
      return ""
  }
}

// Get display text for status
function getStatusText(status) {
  switch (status) {
    case "pending":
      return "Pending"
    case "in-progress":
      return "In Progress"
    case "resolved":
      return "Resolved"
    default:
      return status.charAt(0).toUpperCase() + status.slice(1)
  }
}

// Show reports tab
function showReportsTab(tabName) {
  // Update URL hash
  window.location.hash = tabName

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
  const clickedButton = document.querySelector(`.tab-btn[onclick="showReportsTab('${tabName}')"]`)
  if (clickedButton) {
    clickedButton.classList.add("active")
  }
}

// Open report details modal
function openReportDetails(report) {
  // Set report details in modal
  document.getElementById("report-detail-title").textContent = report.title
  document.getElementById("report-date-location").textContent = `${report.date} • ${report.location}`
  document.getElementById("report-description").textContent = report.description

  // Set status banner
  const statusBanner = document.getElementById("report-status-banner")
  const statusText = document.getElementById("report-status-text")

  statusBanner.className = "report-status-banner"
  statusBanner.classList.add(getStatusClass(report.status))
  statusText.textContent = getStatusText(report.status)

  // Load updates
  const updateTimeline = document.getElementById("update-timeline")
  updateTimeline.innerHTML = ""

  report.updates.forEach((update) => {
    const updateItem = document.createElement("div")
    updateItem.className = "update-item"
    updateItem.innerHTML = `
            <div class="update-time">${update.date}, ${update.time}</div>
            <div class="update-text">${update.text}</div>
        `
    updateTimeline.appendChild(updateItem)
  })

  // Open modal
  const openModal = (modalId) => {
    const modal = document.getElementById(modalId)
    if (modal) {
      modal.style.display = "block"
    }
  }
  openModal("reportDetailsModal")
}

// Follow up on report
function followUpReport() {
  const showToast = (message, type = "info") => {
    const toast = document.getElementById("toast")
    if (!toast) return

    toast.textContent = message
    toast.className = `toast ${type}`
    toast.classList.add("show")

    setTimeout(() => {
      toast.classList.remove("show")
    }, 5000)
  }
  showToast("Your follow-up request has been sent to the Barangay Health Worker.", "success")

  const closeModal = (modalId) => {
    const modal = document.getElementById(modalId)
    if (modal) {
      modal.style.display = "none"
    }
  }
  closeModal("reportDetailsModal")
}

// Add CSS to the existing styles.css file
document.addEventListener("DOMContentLoaded", () => {
  // Add the CSS for reports page if it doesn't exist
  const style = document.createElement("style")
  style.textContent = `
        /* Reports Page Styles */
        .reports-content {
            flex: 1;
            padding: 0 1rem 1rem;
        }
        
        .reports-container {
            margin-top: 1rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .report-card {
            background-color: white;
            border-radius: 0.5rem;
            padding: 1rem;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .report-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        
        .report-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 0.5rem;
        }
        
        .report-header h3 {
            color: #184f85;
            font-size: 1.125rem;
            font-weight: bold;
            margin: 0;
        }
        
        .status-badge {
            padding: 0.25rem 0.5rem;
            border-radius: 1rem;
            font-size: 0.75rem;
            font-weight: 500;
        }
        
        .status-pending {
            background-color: #fef3c7;
            color: #92400e;
        }
        
        .status-progress {
            background-color: #dbeafe;
            color: #1e40af;
        }
        
        .status-resolved {
            background-color: #d1fae5;
            color: #065f46;
        }
        
        .report-date-location {
            color: #6b7280;
            font-size: 0.875rem;
            margin-bottom: 0.5rem;
        }
        
        .report-description {
            color: #374151;
            font-size: 0.9375rem;
            line-height: 1.5;
            margin: 0;
        }
        
        .no-reports {
            background-color: white;
            border-radius: 0.5rem;
            padding: 1.5rem;
            text-align: center;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .no-reports p {
            color: #6b7280;
            margin-bottom: 1rem;
        }
        
        .report-now-btn {
            background-color: #184f85;
            color: white;
            border: none;
            border-radius: 0.375rem;
            padding: 0.75rem 1.5rem;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        
        .report-now-btn:hover {
            background-color: #0d3b68;
        }
        
        /* Report Details Modal Styles */
        .report-status-banner {
            padding: 0.75rem;
            text-align: center;
            font-weight: 500;
            margin-bottom: 1rem;
            border-radius: 0.375rem;
        }
        
        .report-details-content {
            padding: 1.5rem;
        }
        
        .report-info {
            margin-bottom: 1.5rem;
        }
        
        .report-updates h3 {
            color: #184f85;
            font-size: 1.125rem;
            margin-bottom: 1rem;
        }
        
        .update-timeline {
            border-left: 2px solid #e5e7eb;
            padding-left: 1.25rem;
            margin-left: 0.5rem;
        }
        
        .update-item {
            position: relative;
            margin-bottom: 1.25rem;
        }
        
        .update-item:before {
            content: '';
            position: absolute;
            width: 0.75rem;
            height: 0.75rem;
            background-color: #184f85;
            border-radius: 50%;
            left: -1.625rem;
            top: 0.25rem;
        }
        
        .update-time {
            color: #6b7280;
            font-size: 0.75rem;
            margin-bottom: 0.25rem;
        }
        
        .update-text {
            color: #374151;
            font-size: 0.9375rem;
        }
        
        .hidden {
            display: none;
        }
    `
  document.head.appendChild(style)
})
