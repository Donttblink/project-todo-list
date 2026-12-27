import { Project } from "./project";
import { getProjects } from "./projectManager";
import { ToDo } from "./todo";

export function saveProjects() {
  const projects = getProjects();

  const raw = JSON.stringify(projects);

  localStorage.setItem("projects", raw);
}

export function loadProjects() {
  const raw = localStorage.getItem("projects");

  if (raw === null) return null;

  const projects = JSON.parse(raw);
  const loadedProjects = [];

  for (const project of projects) {
    const loadedProject = new Project(project.name);
    loadedProject.id = project.id;
    for (const todo of project.todos) {
      const loadedTodo = new ToDo(
        todo.title,
        todo.description,
        todo.dueDate,
        todo.priority,
      );
      loadedTodo.id = todo.id;
      loadedTodo.completed = todo.completed;
      loadedProject.addTodo(loadedTodo);
    }
    loadedProjects.push(loadedProject);
  }
  console.log(loadedProjects);

  return loadedProjects;
}
