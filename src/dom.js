import { ToDo } from "./todo";
import { Project } from "./project";
import { addProject, removeProject, getProjects } from "./projectManager";

const projectDesk = document.querySelector(".content");
const projectBar = document.createElement("aside");
projectDesk.appendChild(projectBar);

export function listProjects() {
  projectBar.innerHTML = "";
  let projects = getProjects();
  for (const project of projects) {
    let projectSlot = document.createElement("div");
    let projectName = document.createElement("h1");
    projectName.textContent = project.name;
    projectSlot.appendChild(projectName);
    projectSlot.classList.add("project-slot");
    projectBar.appendChild(projectSlot);
  }
}
