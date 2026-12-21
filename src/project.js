export class Project {
  constructor(name) {
    this.name = name;
    this.todoList = [];
  }

  addTodo(item) {
    this.todoList.push(item);
  }

  removeTodo(id) {
    this.todoList = this.todoList.filter((item) => item.id !== id);
  }

  logProject() {
    console.log(`${this.name} todos are`, this.todoList);
  }
}
