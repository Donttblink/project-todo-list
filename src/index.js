import "./styles.css";
import { ToDo } from "./todo";

const todo = new ToDo("Todo", "make a todo item", "today", "high");

todo.logTodo();
todo.toggleComplete();
todo.logTodo();
todo.toggleComplete();
todo.logTodo();
todo.setPriority("low");
todo.logTodo();
todo.setPriority("banana");
todo.logTodo();
