console.log("JavaScript is working!");

// Interactive Greeting Alert on Title Click
const mainTitle = document.querySelector("h1");
if (mainTitle) {
    mainTitle.addEventListener("click", () => {
        alert("Welcome to Imran's Portfolio! Built with passion & code.");
    });
}