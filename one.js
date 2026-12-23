const startButton = document.querySelector("#start-button");
const buttonMessage = document.querySelector("#button-message");

startButton.addEventListener("click", () => {
    buttonMessage.textContent = "Your brighter workday starts here. Thanks for stopping by!";
    startButton.textContent = "Thanks for visiting";
    startButton.disabled = true;
});