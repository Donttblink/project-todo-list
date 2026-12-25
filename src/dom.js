import { defaultProject, getProjects } from "./projectManager";

const projectDesk = document.querySelector(".content");
const projectBar = document.createElement("aside");
const projectContent = document.createElement("div");
projectBar.classList.add("project-bar");
projectContent.classList.add("project-content");
projectDesk.appendChild(projectBar);
projectDesk.appendChild(projectContent);

export function listProjects() {
  projectBar.innerHTML = "";
  let projects = getProjects();
  for (const project of projects) {
    let projectSlot = document.createElement("div");
    let projectName = document.createElement("h2");
    projectName.textContent = project.name;
    projectSlot.appendChild(projectName);
    projectSlot.classList.add("project-slot");
    projectBar.appendChild(projectSlot);
  }
}

let currentProject = defaultProject;

export function renderProject(project) {
  projectContent.innerHTML = "";
  let todos = currentProject.todos;
  let todoListTitle = document.createElement("h1");
  let todoList = document.createElement("ul");

  todoListTitle.textContent = project.name;
  projectContent.appendChild(todoListTitle);
  projectContent.appendChild(todoList);
  for (const todo of todos) {
    let todoListItem = document.createElement("li");
    todoListItem.textContent = todo.title;
    todoList.appendChild(todoListItem);
  }
}
