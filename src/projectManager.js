import { Project } from "./project";

let projects = [];

export function addProject(project) {
  projects.push(project);
}

export function removeProject(id) {
  projects = projects.filter((project) => project.id !== id);
}

export function getProjects() {
  return projects;
}

export const defaultProject = new Project("Default");

addProject(defaultProject);
