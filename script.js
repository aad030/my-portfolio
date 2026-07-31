console.log("JavaScript is working!");

// Interactive Greeting Alert on Title Click using ID
const mainTitle = document.getElementById("main-title");
if (mainTitle) {
    mainTitle.addEventListener("click", () => {
        alert("Welcome to Imran's Portfolio! Built with passion & code.");
    });
}

// Dark/Light Mode Toggle
const themeToggleButton = document.getElementById("theme-toggle");

if (themeToggleButton) {
    themeToggleButton.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        
        // Button text change karne ke liye
        if (document.body.classList.contains("light-mode")) {
            themeToggleButton.textContent = "Dark Mode";
        } else {
            themeToggleButton.textContent = "Toggle Theme";
        }
    });
}

// Project / Skill Filter Functionality
const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        skillCards.forEach(card => {
            if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close-btn");

// Function to open modal with dynamic content
function openModal(title, description) {
    modalTitle.innerText = title;
    modalDesc.innerText = description;
    modal.style.display = "block";
}

// Close modal when clicking on 'X'
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close modal when clicking outside the modal box
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});