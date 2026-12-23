const messages = [
  "Hello! Thanks for visiting my portfolio.",
  "Good to see you here. Check out my projects below!",
  "Howzat! You found the button."
];

let count = 0;

document.getElementById("greetBtn").addEventListener("click", function () {
  document.getElementById("greetMsg").textContent = messages[count % messages.length];
  count++;
});
