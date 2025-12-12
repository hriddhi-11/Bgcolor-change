// grab buttons
const Redbutton   = document.getElementById("Red");
const BlueButton  = document.getElementById("Blue");
const GreenButton = document.getElementById("Green");

// reset all buttons back to their original colors (and text color)
function resetButtons() {
    Redbutton.style.backgroundColor   = "red";
    Redbutton.style.color             = "white";

    BlueButton.style.backgroundColor  = "blue";
    BlueButton.style.color            = "white";

    GreenButton.style.backgroundColor = "green";
    GreenButton.style.color           = "white";
}

// attach handlers
Redbutton.addEventListener("click", () => {
    resetButtons();
    document.body.style.backgroundColor = "red";
    Redbutton.style.backgroundColor = "white";
    Redbutton.style.color = "black";
});

BlueButton.addEventListener("click", () => {
    resetButtons();
    document.body.style.backgroundColor = "blue";
    BlueButton.style.backgroundColor = "white";
    BlueButton.style.color = "black";
});

GreenButton.addEventListener("click", () => {
    resetButtons();
    document.body.style.backgroundColor = "green";
    GreenButton.style.backgroundColor = "white";
    GreenButton.style.color = "black";
});

