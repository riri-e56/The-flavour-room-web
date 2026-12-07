
if (window.location.pathname.endsWith("/") ||
    window.location.pathname.endsWith("index.html")) {

    alert("Welcome to The Flavour Room!");
    alert("Let's explore some delicious recipes!");
}



document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("showRecipe");
    const tips = document.getElementById("cookingTips");

    if (button && tips) {
        button.onclick = function () {
            if (tips.style.display === "none" || tips.hidden) {
                tips.hidden = false;
                tips.style.display = "block";
                button.textContent = "Hide Cooking Tips";
            } else {
                tips.style.display = "none";
                tips.hidden = true;
                button.textContent = "Show Cooking Tips";
            }
        };
    }
});
