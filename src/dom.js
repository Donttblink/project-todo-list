import { defaultProject, getProjects } from "./projectManager";
import { addProject } from "./projectManager";
import { Project } from "./project";

const projectDesk = document.querySelector(".content");
const projectBar = document.createElement("aside");
const projectList = document.createElement("div");
const addProjectForm = document.createElement("form");
const projectContent = document.createElement("div");
const projectNameInput = document.createElement("input");
const projectFormLabel = document.createElement("label");
const projectFormBtn = document.createElement("button");

projectBar.classList.add("project-bar");
projectContent.classList.add("project-content");
projectList.classList.add("project-list");
addProjectForm.classList.add("project-add-form");
projectDesk.appendChild(projectBar);
projectBar.appendChild(projectList);
projectBar.appendChild(addProjectForm);
projectFormLabel.textContent = "New Quest";
projectFormBtn.textContent = "Add Quest";
projectFormLabel.appendChild(projectNameInput);
addProjectForm.appendChild(projectFormLabel);
addProjectForm.appendChild(projectFormBtn);
projectDesk.appendChild(projectContent);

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

  todoListTitle.textContent = currentProject.name;
  projectContent.appendChild(todoListTitle);
  projectContent.appendChild(todoList);
  for (const todo of todos) {
    let todoListItem = document.createElement("li");
    todoListItem.textContent = todo.title;
    todoList.appendChild(todoListItem);
  }
}
