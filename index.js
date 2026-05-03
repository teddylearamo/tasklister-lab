// select elements
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// listen for form submit
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page refresh

  // get input value
  const task = input.value;

  // create new list item
  const li = document.createElement("li");
  li.textContent = task;

  // add to list
  list.appendChild(li);

  // clear input
  input.value = "";
});