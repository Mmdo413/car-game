
alert("JAVASCRIPT WORKS!");

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-page]").forEach(function (button) {
        button.onclick = function () {
            alert("BUTTON WORKS!");
        };
    });
});
