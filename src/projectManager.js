import { Project } from "./project";
let projects = [];

export function setProjects(newProjects) {
  projects = newProjects;
}

export function addProject(project) {
  projects.push(project);
}

export function removeProject(id) {
  if (id === projects[0].id) return;
  projects = projects.filter((project) => project.id !== id);
}

export function getProjects() {
  return projects;
}

const defaultProject = new Project("Default");

addProject(defaultProject);
