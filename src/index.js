import "./styles.css";
import { ToDo } from "./todo";
import { Project } from "./project";

const todo = new ToDo("Todo", "make a todo item", "today", "high");
const todo2 = new ToDo(
  "Todo2",
  "make a  second todo item",
  "tomorrow",
  "medium",
);
const project = new Project("First Project");

todo.logTodo();
todo.toggleComplete();
todo.logTodo();
todo.toggleComplete();
todo.logTodo();
todo.setPriority("low");
todo.logTodo();
todo.setPriority("banana");
todo.logTodo();

project.addTodo(todo);
project.addTodo(todo2);
project.logProject();
project.removeTodo(todo.id);
project.logProject();
