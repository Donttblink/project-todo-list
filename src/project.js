export class Project {
  constructor(name) {
    this.name = name;
    this.todos = [];
    this.id = crypto.randomUUID();
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  removeTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  setName(newName) {
    if (newName !== undefined) this.name = newName;
  }

  log() {
    console.log(`${this.name} todos are`, this.todos);
  }
}
