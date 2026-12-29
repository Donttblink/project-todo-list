import { removeProject, getProjects, addProject } from "./projectManager";
import { Project } from "./project";
import { ToDo, PRIORITIES } from "./todo";
import { saveProjects } from "./storage";

let currentProject = null;
let selectedTodoId = null;
let editingTodoId = null;

const projectDesk = document.querySelector(".content");
const projectHeader = document.createElement("header");
const questlog = document.createElement("div");
const projectBar = document.createElement("aside");
const projectList = document.createElement("div");
const projectArea = document.createElement("div");
const projectContent = document.createElement("div");
const projectFooter = document.createElement("footer");
const questLineBtns = document.createElement("div");
const questBtns = document.createElement("div");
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
questLineBtns.appendChild(addQuestLine);
questLineBtns.appendChild(abandonQuestLine);
questLineBtns.classList.add("quest-line-btns");
questBtns.appendChild(addQuest);
questBtns.appendChild(abandonQuest);
questBtns.classList.add("quest-btns");

projectFooter.appendChild(questLineBtns);
projectFooter.appendChild(questBtns);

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
const projectFormCancelBtn = document.createElement("button");

addProjectForm.classList.add("project-add-form");
projectFormLabel.textContent = "New Quest Line";
projectFormBtn.textContent = "Add Quest Line";
projectFormCancelBtn.textContent = "Cancel";
projectFormCancelBtn.type = "button";

projectFormLabel.appendChild(projectNameInput);
addProjectForm.appendChild(projectFormLabel);
addProjectForm.appendChild(projectFormBtn);
addProjectForm.appendChild(projectFormCancelBtn);
const questLineDialog = createDialog(addProjectForm);

const addTodoForm = document.createElement("form");
const todoTitleInput = document.createElement("input");
const todoDescriptionInput = document.createElement("textarea");
const todoDueDateInput = document.createElement("input");
const todoPriorityInput = document.createElement("select");
const questLineHeading = document.createElement("h1");
const addTodoBtnRow = document.createElement("div");
const addTodoBtn = document.createElement("button");
const addTodoCancelBtn = document.createElement("button");

addTodoForm.classList.add("todo-form");
todoTitleInput.classList.add("todo-title");
todoDescriptionInput.classList.add("todo-description");
todoDueDateInput.classList.add("todo-duedate");
todoDueDateInput.type = "date";
todoPriorityInput.classList.add("todo-priority");
addTodoBtn.textContent = "Add Quest";
addTodoBtnRow.classList.add("form-row", "form-submit");
addTodoCancelBtn.textContent = "Cancel";
addTodoCancelBtn.type = "button";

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
addTodoBtnRow.appendChild(addTodoCancelBtn);
addTodoForm.appendChild(questLineHeading);
addTodoForm.appendChild(createFormRow("Name", todoTitleInput));
addTodoForm.appendChild(createFormRow("Description", todoDescriptionInput));
addTodoForm.appendChild(createFormRow("Due", todoDueDateInput));
addTodoForm.appendChild(createFormRow("Priority", todoPriorityInput));

addTodoForm.appendChild(addTodoBtnRow);
const questDialog = createDialog(addTodoForm);

addQuestLine.addEventListener("click", () => {
  questLineDialog.showModal();
});

abandonQuestLine.addEventListener("click", () => {
  if (currentProject.id === getProjects()[0].id) {
    return;
  }
  if (!confirm(`Abandon ${currentProject.name} Quest Line?`)) return;
  removeProject(currentProject.id);
  currentProject = getProjects()[0];
  selectedTodoId = null;
  editingTodoId = null;
  saveAndRender();
});

projectFormCancelBtn.addEventListener("click", () => {
  addProjectForm.reset();
  questLineDialog.close();
});

addQuest.addEventListener("click", () => {
  questLineHeading.textContent = currentProject.name;
  questDialog.showModal();
});

abandonQuest.addEventListener("click", () => {
  const todos = currentProject.todos;
  const activeTodo = todos.find((todo) => todo.id === selectedTodoId);
  if (!activeTodo) return;
  if (!confirm(`Abandon ${activeTodo.title}`)) return;
  currentProject.removeTodo(selectedTodoId);
  editingTodoId = null;
  selectedTodoId = currentProject.todos[0]?.id || null;
  saveAndRender();
});

addTodoCancelBtn.addEventListener("click", () => {
  addTodoForm.reset();
  questDialog.close();
});

addProjectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = projectNameInput.value.trim() || "New Quest Line";
  const newProject = new Project(name);
  addProject(newProject);
  addProjectForm.reset();
  saveAndRender();
  questLineDialog.close();
});

addTodoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = todoTitleInput.value.trim() || "New Quest";
  const description = todoDescriptionInput.value;
  const dueDate = todoDueDateInput.value;
  const priority = todoPriorityInput.value;
  const newTodo = new ToDo(title, description, dueDate, priority);
  currentProject.addTodo(newTodo);
  addTodoForm.reset();
  saveAndRender();
  questDialog.close();
});

export function listProjects() {
  projectList.innerHTML = "";
  const projects = getProjects();
  for (const project of projects) {
    const projectSlot = document.createElement("div");
    const projectName = document.createElement("h2");

    projectSlot.addEventListener("click", () => {
      currentProject = project;
      renderProject();
    });

    projectName.textContent = project.name;
    projectSlot.appendChild(projectName);
    for (const todo of project.todos) {
      projectSlot.appendChild(createSideBarTodo(todo, project));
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

function createFormRow(labelText, input) {
  const label = document.createElement("label");
  label.textContent = labelText;
  label.classList.add("form-row");
  label.appendChild(input);
  return label;
}

function createTodoView(todo) {
  const container = document.createElement("div");
  const title = document.createElement("h2");
  const description = document.createElement("p");
  const dueDate = document.createElement("p");
  const priority = document.createElement("p");
  const editBtn = document.createElement("button");

  container.appendChild(title);
  container.appendChild(description);
  container.appendChild(dueDate);
  container.appendChild(priority);
  container.appendChild(editBtn);

  title.textContent = `${todo.title}`;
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
  if (todo.id === selectedTodoId) {
    todoSlot.classList.add("selected-todo");
  }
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
    listProjects();
    renderProject();
  });
  return todoSlot;
}

function createDialog(form) {
  const formDialog = document.createElement("dialog");
  formDialog.appendChild(form);
  projectDesk.appendChild(formDialog);
  return formDialog;
}
