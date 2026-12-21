export const todoPriority = ["low", "medium", "high", "urgent"];

export class ToDo {
  constructor(title, description, duedate, priority) {
    this.title = title;
    this.description = description;
    this.duedate = duedate;
    if (todoPriority.includes(priority)) {
      this.priority = priority;
    } else {
      this.priority = "medium";
    }
    this.id = crypto.randomUUID();
    this.completed = false;
  }

  toggleComplete() {
    return (this.completed = !this.completed);
  }

  setPriority(newPriority) {
    if (todoPriority.includes(newPriority)) this.priority = newPriority;
  }

  logTodo() {
    console.log(
      `${this.title}: ${this.description} is due ${this.duedate} with a ${this.priority} priority`,
      this.completed,
    );
  }
}
