// Lesson 1: Changing CSS with classList
const themeBtn = document.querySelector("#theme-btn")

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light";
    } else {
        themeBtn.textContent = "Dark";
    }
});