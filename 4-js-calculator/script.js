function calculate(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const result = document.getElementById("result");

  result.classList.remove("error");

  if (isNaN(num1) || isNaN(num2)) {
    result.classList.add("error");
    result.textContent = "Please enter both numbers.";
    return;
  }

  let answer;

  if (operation === "add") {
    answer = num1 + num2;
  } else if (operation === "subtract") {
    answer = num1 - num2;
  } else if (operation === "multiply") {
    answer = num1 * num2;
  } else if (operation === "divide") {
    if (num2 === 0) {
      result.classList.add("error");
      result.textContent = "Cannot divide by zero.";
      return;
    }
    answer = num1 / num2;
  }

  result.textContent = "Result: " + answer;
}
