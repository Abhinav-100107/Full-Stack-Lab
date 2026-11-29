let button = document.getElementById("wishButton");
let message = document.getElementById("message");

button.addEventListener("click", function() {
    message.innerHTML = "🎉 Happy Birthday, Megha Ma'am! May all your wishes come true! 🎉";

    button.innerHTML = "Surprise Unlocked! 💖";
});
