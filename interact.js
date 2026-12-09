alert("Welcome to my portfolio!");
document.addEventListener("DOMContentLoaded", function() {
    let button = document.getElementById("projectbtn");
    button.addEventListener("click", function() {
        alert("Welcome to my projects!");
        location.href = "#project";
    });
});