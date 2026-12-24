export const PRIORITIES = ["low", "medium", "high", "urgent"];

export class ToDo {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    if (PRIORITIES.includes(priority)) {
      this.priority = priority;
    } else {
      this.priority = "medium";
    }
    this.id = crypto.randomUUID();
    this.completed = false;
    this.edit = false;
  }

  toggleComplete() {
    return (this.completed = !this.completed);
  }

  update({ title, description, dueDate, priority }) {
    this.setTitle(title);
    this.setDescription(description);
    this.setDueDate(dueDate);
    this.setPriority(priority);
  }

  setTitle(newTitle) {
    if (newTitle !== undefined) this.title = newTitle;
  }
  setDescription(newDescription) {
    if (newDescription !== undefined) this.description = newDescription;
  }
  setDueDate(newDueDate) {
    if (newDueDate !== undefined) this.dueDate = newDueDate;
  }

  setPriority(newPriority) {
    if (PRIORITIES.includes(newPriority)) this.priority = newPriority;
  }

  log() {
    console.log(
      `${this.title}: ${this.description} is due ${this.dueDate} with a ${this.priority} priority`,
      this.completed,
      this.edit,
    );
  }
}
