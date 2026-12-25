import "./styles.css";
import { ToDo } from "./todo";
import { Project } from "./project";
import {
  addProject,
  removeProject,
  getProjects,
  defaultProject,
} from "./projectManager";
import { listProjects, renderProject } from "./dom";

const todo = new ToDo("Todo", "make a todo item", "today", "high");
const todo2 = new ToDo(
  "Todo2",
  "make a  second todo item",
  "tomorrow",
  "medium",
);
const project = new Project("First Project");
const project2 = new Project("Second Project");

todo.log();
todo.toggleComplete();
todo.log();
todo.toggleComplete();
todo.log();
todo.setPriority("low");
todo.log();

project.addTodo(todo);
project.addTodo(todo2);
project.log();
project.removeTodo(todo.id);
project.log();

project2.addTodo(todo);
project2.addTodo(todo2);

defaultProject.addTodo(todo);
defaultProject.addTodo(todo2);
defaultProject.log();

console.log(getProjects());
addProject(project);
console.log(getProjects());
addProject(project2);
console.log(getProjects());

listProjects();
renderProject(defaultProject);
