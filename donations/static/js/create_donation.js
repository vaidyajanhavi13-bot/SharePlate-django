const donationForm = document.querySelector("form");
const publishButton = document.getElementById("publish-btn");

donationForm.addEventListener("submit", function (event) {
    if (publishButton.disabled) {
        event.preventDefault();
        return;
        }
        publishButton.disabled = true;
        publishButton.textContent = "Publishing...";
    });