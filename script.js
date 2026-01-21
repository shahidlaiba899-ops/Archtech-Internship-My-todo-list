// ===== GET ELEMENTS =====
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// ===== ADD TASK FUNCTION =====
function addTask() {
  const taskText = input.value.trim();
  if (!taskText) return; // do nothing if empty

  // Create task item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Create delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.classList.add("delete-btn");
  delBtn.onclick = () => li.remove();

  // Add delete button to li
  li.appendChild(delBtn);

  // Add li to task list
  taskList.appendChild(li);

  // Clear input
  input.value = "";
}

// ===== EVENT LISTENERS =====
addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});
