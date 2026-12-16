const button = document.querySelector("button");
const message = document.querySelector("#message");
const heart = document.querySelector("#heart");
const photos = document.querySelector("#photos");

heart.addEventListener("click", function() {
    photos.classList.add("show");
});

document.addEventListener("DOMContentLoaded", function() {

    const loveButton = document.querySelector("#loveButton");
    const loveMessage = document.querySelector("#loveMessage");

    loveButton.addEventListener("click", function() {
        loveMessage.textContent = "Ты моё самое большое счастье ❤️";
        loveMessage.style.display = "block";
    });

});