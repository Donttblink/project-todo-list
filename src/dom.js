import { removeProject, getProjects, addProject } from "./projectManager";
import { Project } from "./project";
import { ToDo, PRIORITIES } from "./todo";
import { saveProjects } from "./storage";

let currentProject = null;
let selectedTodoId = null;
let openTodoId = null;
let editingTodoId = null;

const projectDesk = document.querySelector(".content");
const projectHeader = document.createElement("header");
const questlog = document.createElement("div");
const projectBar = document.createElement("aside");
const projectList = document.createElement("div");
const projectArea = document.createElement("div");
const projectContent = document.createElement("div");
const projectFooter = document.createElement("footer");
const addQuest = document.createElement("button");
const abandonQuest = document.createElement("button");
const addQuestLine = document.createElement("button");
const abandonQuestLine = document.createElement("button");

projectHeader.classList.add("project-header");
projectHeader.textContent = "Quest Log";
questlog.classList.add("quest-log");
projectBar.classList.add("project-bar");
projectList.classList.add("project-list");
projectArea.classList.add("project-area");
projectContent.classList.add("project-content");
projectFooter.classList.add("project-footer");
addQuest.classList.add("project-button", "add-quest");
addQuest.textContent = "Add Quest";
addQuestLine.classList.add("project-button", "add-quest-line");
addQuestLine.textContent = "Add Quest Line";
abandonQuest.classList.add("project-button", "abandon-quest");
abandonQuest.textContent = "Abandon Quest";
abandonQuestLine.classList.add("project-button", "abandon-quest-line");
abandonQuestLine.textContent = "Abandon Quest Line";

projectFooter.appendChild(addQuestLine);
projectFooter.appendChild(abandonQuestLine);
projectFooter.appendChild(addQuest);
projectFooter.appendChild(abandonQuest);

questlog.appendChild(projectBar);
questlog.appendChild(projectArea);
projectBar.appendChild(projectList);
projectDesk.appendChild(projectHeader);
projectDesk.appendChild(questlog);
projectDesk.appendChild(projectFooter);
projectArea.appendChild(projectContent);

const addProjectForm = document.createElement("form");
const projectNameInput = document.createElement("input");
const projectFormLabel = document.createElement("label");
const projectFormBtn = document.createElement("button");

addProjectForm.classList.add("project-add-form");
projectFormLabel.textContent = "New Quest";
projectFormBtn.textContent = "Add Quest";

projectFormLabel.appendChild(projectNameInput);
addProjectForm.appendChild(projectFormLabel);
addProjectForm.appendChild(projectFormBtn);
projectBar.appendChild(addProjectForm);

const addTodoForm = document.createElement("form");
const todoTitleInput = document.createElement("input");
const todoDescriptionInput = document.createElement("textarea");
const todoDueDateInput = document.createElement("input");
const todoPriorityInput = document.createElement("select");
const addTodoBtnRow = document.createElement("div");
const addTodoBtn = document.createElement("button");

addTodoForm.classList.add("todo-form");
todoTitleInput.classList.add("todo-title");
todoDescriptionInput.classList.add("todo-description");
todoDueDateInput.classList.add("todo-duedate");
todoDueDateInput.type = "date";
todoPriorityInput.classList.add("todo-priority");
addTodoBtn.textContent = "Add Todo";
addTodoBtnRow.classList.add("form-row", "form-submit");

for (const priority of PRIORITIES) {
  const option = document.createElement("option");
  option.value = priority;
  option.textContent = priority;
  if (option.value === "medium") {
    option.defaultSelected = true;
  }
  todoPriorityInput.appendChild(option);
}

addTodoBtnRow.appendChild(addTodoBtn);
addTodoForm.appendChild(createFormRow("Name", todoTitleInput));
addTodoForm.appendChild(createFormRow("Description", todoDescriptionInput));
addTodoForm.appendChild(createFormRow("Due", todoDueDateInput));
addTodoForm.appendChild(createFormRow("Priority", todoPriorityInput));

addTodoForm.appendChild(addTodoBtnRow);
projectArea.appendChild(addTodoForm);

addProjectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = projectNameInput.value.trim() || "New Quest";
  const newProject = new Project(name);
  addProject(newProject);
  addProjectForm.reset();
  saveAndRender();
});

addTodoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = todoTitleInput.value.trim() || "New Todo";
  const description = todoDescriptionInput.value;
  const dueDate = todoDueDateInput.value;
  const priority = todoPriorityInput.value;
  const newTodo = new ToDo(title, description, dueDate, priority);
  currentProject.addTodo(newTodo);
  addTodoForm.reset();
  saveAndRender();
});

export function listProjects() {
  projectList.innerHTML = "";
  const projects = getProjects();
  for (const project of projects) {
    const projectSlot = document.createElement("div");
    const projectName = document.createElement("h2");
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Abandon Quest";
    projectSlot.addEventListener("click", () => {
      currentProject = project;
      renderProject();
    });
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      removeProject(project.id);
      if (project === currentProject) {
        currentProject = projects[0];
      }
      saveAndRender();
    });
    projectName.textContent = project.name;
    projectSlot.appendChild(projectName);
    for (const todo of project.todos) {
      projectSlot.appendChild(createSideBarTodo(todo, project));
    }
    if (project !== projects[0]) {
      projectSlot.appendChild(removeBtn);
    }
    projectSlot.classList.add("project-slot");
    projectList.appendChild(projectSlot);
  }
}

export function renderProject() {
  if (currentProject === null) {
    currentProject = getProjects()[0];
  }
  projectContent.innerHTML = "";
  const todos = currentProject.todos;
  const activeTodo = todos.find((todo) => todo.id === selectedTodoId);

  if (activeTodo === undefined) {
    const noTodo = document.createElement("h2");
    noTodo.textContent = "Select a Quest and start your journey";
    projectContent.appendChild(noTodo);
    return;
  }
  if (activeTodo.id === editingTodoId) {
    projectContent.appendChild(createTodoForm(activeTodo));
  } else {
    projectContent.appendChild(createTodoView(activeTodo));
  }
}

function createTodoItem(todo) {
  const checkbox = document.createElement("input");
  const item = document.createElement("li");
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  const title = document.createElement("span");

  item.classList.add("todo-item");
  title.textContent = todo.title;
  summary.appendChild(title);
  details.appendChild(summary);
  if (editingTodoId === todo.id) {
    details.appendChild(createTodoForm(todo));
  } else {
    details.appendChild(createTodoView(todo));
  }
  details.addEventListener("toggle", () => {
    openTodoId = details.open ? todo.id : null;
  });
  details.open = openTodoId === todo.id;
  item.appendChild(details);
  checkbox.classList.add("checkbox-status");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  if (todo.completed === true) {
    title.classList.add("completed");
  }
  summary.appendChild(checkbox);
  checkbox.addEventListener("change", (e) => {
    todo.toggleComplete();
    saveAndRender();
  });
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "x";
  summary.appendChild(deleteBtn);
  deleteBtn.addEventListener("click", () => {
    currentProject.removeTodo(todo.id);
    saveAndRender();
  });
  return item;
}

function createFormRow(labelText, input) {
  const label = document.createElement("label");
  label.textContent = labelText;
  label.classList.add("form-row");
  label.appendChild(input);
  return label;
}

function createTodoView(todo) {
  const container = document.createElement("div");
  const description = document.createElement("p");
  const dueDate = document.createElement("p");
  const priority = document.createElement("p");
  const editBtn = document.createElement("button");

  container.appendChild(description);
  container.appendChild(dueDate);
  container.appendChild(priority);
  container.appendChild(editBtn);

  description.textContent = `Task: ${todo.description}`;
  dueDate.textContent = `Due: ${todo.dueDate}`;
  priority.textContent = `Priority: ${todo.priority}`;
  editBtn.textContent = "Edit";

  editBtn.addEventListener("click", () => {
    editingTodoId = todo.id;
    renderProject();
  });
  return container;
}

function createTodoForm(todo) {
  const form = document.createElement("form");
  const titleEdit = document.createElement("input");
  const descriptionEdit = document.createElement("textarea");
  const dueDateEdit = document.createElement("input");
  const priorityEdit = document.createElement("select");
  const saveBtn = document.createElement("button");
  const cancelBtn = document.createElement("button");

  form.appendChild(createFormRow("Name", titleEdit));
  form.appendChild(createFormRow("Description", descriptionEdit));
  form.appendChild(createFormRow("Due", dueDateEdit));
  form.appendChild(createFormRow("Priority", priorityEdit));
  form.appendChild(saveBtn);
  form.appendChild(cancelBtn);

  dueDateEdit.type = "date";
  titleEdit.value = todo.title;
  descriptionEdit.value = todo.description;
  dueDateEdit.value = todo.dueDate;
  saveBtn.textContent = "Save";
  cancelBtn.textContent = "Cancel";
  cancelBtn.type = "button";

  for (const priority of PRIORITIES) {
    const option = document.createElement("option");
    option.value = priority;
    option.textContent = priority;
    priorityEdit.appendChild(option);
  }
  priorityEdit.value = todo.priority;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    todo.update({
      title: titleEdit.value.trim() || todo.title,
      description: descriptionEdit.value,
      dueDate: dueDateEdit.value,
      priority: priorityEdit.value,
    });
    editingTodoId = null;
    saveAndRender();
  });

  cancelBtn.addEventListener("click", (e) => {
    e.preventDefault();
    editingTodoId = null;
    renderProject();
  });

  return form;
}

function saveAndRender() {
  saveProjects();
  listProjects();
  renderProject();
}

function createSideBarTodo(todo, project) {
  const todoSlot = document.createElement("div");
  const todoName = document.createElement("span");
  const todoChecked = document.createElement("input");

  todoName.textContent = todo.title;
  todoChecked.type = "checkbox";
  todoChecked.checked = todo.completed;
  todoSlot.appendChild(todoName);
  todoSlot.appendChild(todoChecked);
  todoSlot.classList.add(`priority-${todo.priority}`);
  if (todo.completed) {
    todoName.classList.add("completed");
  }

  todoChecked.addEventListener("click", (e) => {
    e.stopPropagation();
    todo.toggleComplete();
    saveAndRender();
  });

  todoSlot.addEventListener("click", (e) => {
    e.stopPropagation();
    currentProject = project;
    selectedTodoId = todo.id;
    renderProject();
  });
  return todoSlot;
}
