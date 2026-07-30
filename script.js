console.log("JavaScript is working!");

// Interactive Greeting Alert on Title Click using ID
const mainTitle = document.getElementById("main-title");
if (mainTitle) {
    mainTitle.addEventListener("click", () => {
        alert("Welcome to Imran's Portfolio! Built with passion & code.");
    });
}