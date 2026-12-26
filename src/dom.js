import { defaultProject, getProjects, addProject } from "./projectManager";
import { Project } from "./project";
import { ToDo, PRIORITIES } from "./todo";

const projectDesk = document.querySelector(".content");
const projectBar = document.createElement("aside");
const projectList = document.createElement("div");
const addProjectForm = document.createElement("form");
const projectArea = document.createElement("div");
const projectContent = document.createElement("div");
const projectNameInput = document.createElement("input");
const projectFormLabel = document.createElement("label");
const projectFormBtn = document.createElement("button");

projectBar.classList.add("project-bar");
projectContent.classList.add("project-content");
projectList.classList.add("project-list");
addProjectForm.classList.add("project-add-form");
projectArea.classList.add("project-area");
projectDesk.appendChild(projectBar);
projectBar.appendChild(projectList);
projectBar.appendChild(addProjectForm);
projectFormLabel.textContent = "New Quest";
projectFormBtn.textContent = "Add Quest";
projectFormLabel.appendChild(projectNameInput);
addProjectForm.appendChild(projectFormLabel);
addProjectForm.appendChild(projectFormBtn);
projectArea.appendChild(projectContent);
projectDesk.appendChild(projectArea);

addProjectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = projectNameInput.value.trim() || "New Quest";
  const newProject = new Project(name);
  addProject(newProject);
  addProjectForm.reset();
  listProjects();
});

export function listProjects() {
  projectList.innerHTML = "";
  let projects = getProjects();
  for (const project of projects) {
    let projectSlot = document.createElement("div");
    let projectName = document.createElement("h2");
    projectSlot.addEventListener("click", () => {
      currentProject = project;
      renderProject();
    });
    projectName.textContent = project.name;
    projectSlot.appendChild(projectName);
    projectSlot.classList.add("project-slot");
    projectList.appendChild(projectSlot);
  }
}

let currentProject = defaultProject;

export function renderProject() {
  projectContent.innerHTML = "";
  let todos = currentProject.todos;
  let todoListTitle = document.createElement("h1");
  let todoList = document.createElement("ul");
  todoList.classList.add("todo-list");

  todoListTitle.textContent = currentProject.name;
  projectContent.appendChild(todoListTitle);
  projectContent.appendChild(todoList);
  for (const todo of todos) {
    let todoListItem = document.createElement("li");
    todoListItem.classList.add("todo-item");
    todoListItem.textContent = todo.title;
    todoList.appendChild(todoListItem);
    const checkbox = document.createElement("input");
    checkbox.classList.add("checkbox-status");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    if (todo.completed === true) {
      todoListItem.classList.add("completed");
    }
    todoListItem.appendChild(checkbox);
    checkbox.addEventListener("change", (e) => {
      todo.toggleComplete();
      renderProject();
    });
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "x";
    todoListItem.appendChild(deleteBtn);
    deleteBtn.addEventListener("click", () => {
      currentProject.removeTodo(todo.id);
      renderProject();
    });
  }
}

const addTodoForm = document.createElement("form");
addTodoForm.classList.add("todo-form");
const todoTitleLabel = document.createElement("label");
const todoTitle = document.createElement("input");
const todoDescriptionLabel = document.createElement("label");
const todoDescription = document.createElement("textarea");
const todoDueDateLabel = document.createElement("label");
const todoDueDate = document.createElement("input");
const todoPriorityLabel = document.createElement("label");
const todoPriority = document.createElement("select");
const addTodoBtnRow = document.createElement("div");
const addTodoBtn = document.createElement("button");

todoTitleLabel.textContent = "Name";
todoTitleLabel.classList.add("form-row");
todoTitleLabel.classList.add("todo-title-label");
todoTitleLabel.appendChild(todoTitle);
todoDescriptionLabel.textContent = "Description";
todoDescriptionLabel.classList.add("form-row");
todoDescriptionLabel.classList.add("todo-description-label");
todoDescriptionLabel.appendChild(todoDescription);
todoDueDateLabel.textContent = "Due";
todoDueDateLabel.classList.add("form-row");
todoDueDateLabel.classList.add("todo-due-date-label");
todoDueDateLabel.appendChild(todoDueDate);
todoPriorityLabel.textContent = "Priority";
todoPriorityLabel.classList.add("form-row");
todoPriorityLabel.classList.add("todo-priority-label");
todoPriorityLabel.appendChild(todoPriority);
addTodoBtnRow.classList.add("form-row");
addTodoBtnRow.classList.add("form-submit");
addTodoBtnRow.appendChild(addTodoBtn);
addTodoBtn.textContent = "Add Todo";

todoTitle.classList.add("todo-title");
todoDescription.classList.add("todo-description");
todoDueDate.classList.add("todo-duedate");
todoDueDate.type = "date";
todoPriority.classList.add("todo-priority");
for (const priority of PRIORITIES) {
  const option = document.createElement("option");
  option.value = priority;
  option.textContent = priority;
  if (option.value === "medium") {
    option.defaultSelected = true;
  }
  todoPriority.appendChild(option);
}

addTodoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = todoTitle.value.trim() || "New Todo";
  const description = todoDescription.value;
  const dueDate = todoDueDate.value;
  const priority = todoPriority.value;
  const newTodo = new ToDo(title, description, dueDate, priority);
  currentProject.addTodo(newTodo);
  addTodoForm.reset();
  renderProject();
});

addTodoForm.appendChild(todoTitleLabel);
addTodoForm.appendChild(todoDescriptionLabel);
addTodoForm.appendChild(todoDueDateLabel);
addTodoForm.appendChild(todoPriorityLabel);
addTodoForm.appendChild(addTodoBtnRow);

projectArea.appendChild(addTodoForm);
