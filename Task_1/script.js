// Dark / Light theme toggle
var btn = document.getElementById("themeBtn");
btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        btn.innerHTML = "Light Mode";
    } else {
        btn.innerHTML = "Dark Mode";
    }
});

 // Greeting message based on the current time
var hour = new Date().getHours();
var greeting = "Good Evening";
if (hour < 12) {
    greeting = "Good Morning";
} else if (hour < 17) {
    greeting = "Good Afternoon";
}
document.getElementById("msg").innerHTML =
    greeting + "! Thanks for visiting my portfolio.";