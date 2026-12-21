export class Project {
  constructor(name) {
    this.name = name;
    this.todoList = [];
  }

  addTodo(item) {
    this.todoList.push(item);
  }

  logProject() {
    console.log(`${this.name} todos are`, this.todoList);
  }
}
