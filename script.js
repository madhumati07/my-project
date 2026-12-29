// Welcome message
alert("Welcome to Madhumati's Portfolio!");

// Button interaction
let button = document.querySelector(".btn");

button.addEventListener("click", function() {
    alert("Thank you for exploring my portfolio!");
});

// Console message
console.log("Portfolio website loaded successfully!");
let text = [
    "Aspiring Software Developer",
    "Engineering Student",
    "Tech Enthusiast"
];

let index = 0;

setInterval(function() {
    document.querySelector(".hero-text h2").innerText =
        text[index];

    index = (index + 1) % text.length;

}, 2000);