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