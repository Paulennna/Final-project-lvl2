const btnIncrement   = document.getElementById("btnIncrement");
const countValue     = document.getElementById("countValue");

const btnTheme       = document.getElementById("btnTheme");

const taskInput      = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const priorityLabel  = document.getElementById("priorityLabel");
const btnAdd         = document.getElementById("btnAdd");
const taskList       = document.getElementById("taskList");

const hoverCard      = document.getElementById("hoverCard");


function clampInt(n, fallback = 0) {
  const v = parseInt(n, 10);
  return Number.isNaN(v) ? fallback : v;
}


btnIncrement.addEventListener("click", () => {
  const current = clampInt(countValue.textContent, 0);
  countValue.textContent = String(current + 1);
});


btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});


function updateAddDisabled() {
  btnAdd.disabled = taskInput.value.trim().length === 0;
}
updateAddDisabled();

taskInput.addEventListener("input", updateAddDisabled);

function updatePriorityLabel() {
  const val = prioritySelect.value || "low";
  priorityLabel.textContent =
    "Priority: " + (val[0].toUpperCase() + val.slice(1));
}
updatePriorityLabel();

prioritySelect.addEventListener("change", updatePriorityLabel);

taskInput.addEventListener("keydown", (e) => {
  // Enter key adds a task
  if (e.key === "Enter") {
    e.preventDefault();
    addTask();
  }

  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    const prev = prioritySelect.value;
    prioritySelect.value = "high";
    updatePriorityLabel();
    addTask();
    prioritySelect.value = prev;
    updatePriorityLabel();
  }
});

function addTask() {
  const text = taskInput.value.trim();
  const priority = (prioritySelect.value || "low").toLowerCase();

  if (!text) {
    taskInput.focus();
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = priority[0].toUpperCase() + priority.slice(1);

  const del = document.createElement("button");
  del.textContent = "Delete";
  del.setAttribute("data-action", "delete");

  li.append(" ", badge, " ", del);
  taskList.appendChild(li);

  taskInput.value = "";
  updateAddDisabled();
  taskInput.focus();
}

btnAdd.addEventListener("click", addTask);


taskList.addEventListener("click", (e) => {
  const target = e.target;
  if (target && target.getAttribute("data-action") === "delete") {
    const li = target.closest("li");
    if (li) li.remove();
  }
});

hoverCard.addEventListener("mouseover", () => {
  hoverCard.classList.add("highlight");
});
hoverCard.addEventListener("mouseout", () => {
  hoverCard.classList.remove("highlight");
});