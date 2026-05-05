const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");


form.addEventListener("submit", function(e) {
  e.preventDefault();

  const taskText = input.value;

  const li = document.createElement("li");


  const span = document.createElement("span");
  span.textContent = taskText;


  span.addEventListener("click", function() {
    span.classList.toggle("completed");
  });


  const delBtn = document.createElement("button");
  delBtn.textContent = "X";

  delBtn.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(delBtn);

  list.appendChild(li);

  input.value = "";
});