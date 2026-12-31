import { removeProject, getProjects, addProject } from "./projectManager";
import { Project } from "./project";
import { ToDo, PRIORITIES } from "./todo";
import { saveProjects } from "./storage";
import bookIcon from "./assets/UI-QuestLog-BookIcon.PNG";

let currentProject = null;
let selectedTodoId = null;
let editingField = null;
let editingTodoId = null;
let pendingAction = null;

const projectDesk = document.querySelector(".content");
const projectHeader = document.createElement("header");
const questlog = document.createElement("div");
const projectBar = document.createElement("aside");
const projectList = document.createElement("div");
const projectArea = document.createElement("div");
const projectContent = document.createElement("div");
const projectFooter = document.createElement("footer");
const questLineBtns = document.createElement("div");
const questBtns = document.createElement("div");
const addQuest = document.createElement("button");
const abandonQuest = document.createElement("button");
const addQuestLine = document.createElement("button");
const abandonQuestLine = document.createElement("button");
const bookImg = document.createElement("img");

bookImg.src = bookIcon;
bookImg.classList.add("book-icon");
projectHeader.classList.add("project-header");
projectHeader.textContent = "Quest Log";
questlog.classList.add("quest-log");
projectBar.classList.add("project-bar");
projectList.classList.add("project-list");
projectArea.classList.add("project-area");
projectContent.classList.add("project-content");
projectFooter.classList.add("project-footer");
addQuest.classList.add("project-button", "add-quest");
addQuest.textContent = "Add Quest";
addQuestLine.classList.add("project-button", "add-quest-line");
addQuestLine.textContent = "Add Quest Line";
abandonQuest.classList.add("project-button", "abandon-quest");
abandonQuest.textContent = "Abandon Quest";
abandonQuestLine.classList.add("project-button", "abandon-quest-line");
abandonQuestLine.textContent = "Abandon Quest Line";
questLineBtns.appendChild(addQuestLine);
questLineBtns.appendChild(abandonQuestLine);
questLineBtns.classList.add("quest-line-btns");
questBtns.appendChild(addQuest);
questBtns.appendChild(abandonQuest);
questBtns.classList.add("quest-btns");

projectFooter.appendChild(questLineBtns);
projectFooter.appendChild(questBtns);

questlog.appendChild(projectBar);
questlog.appendChild(projectArea);
projectBar.appendChild(projectList);
projectDesk.appendChild(projectHeader);
projectDesk.appendChild(questlog);
projectDesk.appendChild(projectFooter);
projectDesk.appendChild(bookImg);
projectArea.appendChild(projectContent);

const addProjectForm = document.createElement("form");
const projectNameInput = document.createElement("input");
const projectFormLabel = document.createElement("label");
const projectFormBtn = document.createElement("button");
const projectFormCancelBtn = document.createElement("button");

addProjectForm.classList.add("project-add-form");
projectNameInput.classList.add("inline-edit");
projectFormLabel.textContent = "New Quest Line";
projectFormBtn.textContent = "Add Quest Line";
projectFormBtn.classList.add("project-button");
projectFormCancelBtn.textContent = "Cancel";
projectFormCancelBtn.classList.add("project-button");
projectFormCancelBtn.type = "button";

projectFormLabel.appendChild(projectNameInput);
addProjectForm.appendChild(projectFormLabel);
addProjectForm.appendChild(projectFormBtn);
addProjectForm.appendChild(projectFormCancelBtn);
const questLineDialog = createDialog(addProjectForm);
questLineDialog.addEventListener("close", () => {
  addProjectForm.reset();
});
questLineDialog.classList.add("dialog-small");

const addTodoForm = document.createElement("form");
const todoTitleInput = document.createElement("input");
const todoDescriptionInput = document.createElement("textarea");
const todoDueDateInput = document.createElement("input");
const todoPriorityInput = document.createElement("select");
const questLineHeading = document.createElement("h1");
const addTodoBtnRow = document.createElement("div");
const addTodoBtn = document.createElement("button");
const addTodoCancelBtn = document.createElement("button");

addTodoForm.classList.add("todo-form");
todoTitleInput.classList.add("inline-edit");
todoDueDateInput.classList.add("inline-edit");
todoDescriptionInput.classList.add("inline-edit");
todoPriorityInput.classList.add("inline-edit");
todoTitleInput.classList.add("todo-title");
todoDescriptionInput.classList.add("todo-description");
todoDueDateInput.classList.add("todo-duedate");
todoDueDateInput.type = "date";
todoPriorityInput.classList.add("todo-priority");
addTodoBtn.textContent = "Add Quest";
addTodoBtn.classList.add("project-button");
addTodoBtnRow.classList.add("form-row", "form-submit");
addTodoCancelBtn.textContent = "Cancel";
addTodoCancelBtn.classList.add("project-button");
addTodoCancelBtn.type = "button";

for (const priority of PRIORITIES) {
  const option = document.createElement("option");
  option.value = priority;
  option.textContent = priority;
  if (option.value === "medium") {
    option.defaultSelected = true;
  }
  todoPriorityInput.appendChild(option);
}

addTodoBtnRow.appendChild(addTodoBtn);
addTodoBtnRow.appendChild(addTodoCancelBtn);
addTodoForm.appendChild(questLineHeading);
addTodoForm.appendChild(createFormRow("Name", todoTitleInput));
addTodoForm.appendChild(createFormRow("Description", todoDescriptionInput));
addTodoForm.appendChild(createFormRow("Due", todoDueDateInput));
addTodoForm.appendChild(createFormRow("Priority", todoPriorityInput));

addTodoForm.appendChild(addTodoBtnRow);
const questDialog = createDialog(addTodoForm);
questDialog.addEventListener("close", () => {
  addTodoForm.reset();
});

const confirmForm = document.createElement("form");
const confirmFormContent = document.createElement("p");
const confirmBtn = document.createElement("button");
const confirmFormCancel = document.createElement("button");
const confirmFormBtnRow = document.createElement("div");

confirmFormCancel.type = "button";
confirmFormCancel.textContent = "Cancel";
confirmFormCancel.classList.add("project-button");
confirmBtn.textContent = "Abandon";
confirmBtn.classList.add("project-button");
confirmForm.appendChild(confirmFormContent);
confirmFormBtnRow.appendChild(confirmBtn);
confirmFormBtnRow.appendChild(confirmFormCancel);
confirmFormBtnRow.classList.add("form-row", "form-submit");
confirmForm.appendChild(confirmFormBtnRow);

const confirmDialog = createDialog(confirmForm);
confirmDialog.classList.add("dialog-small");

confirmFormCancel.addEventListener("click", () => {
  confirmDialog.close();
});
confirmDialog.addEventListener("close", () => {
  pendingAction = null;
});
confirmForm.addEventListener("submit", (e) => {
  e.preventDefault();
  pendingAction();
  confirmDialog.close();
});

addQuestLine.addEventListener("click", () => {
  questLineDialog.showModal();
});

abandonQuestLine.addEventListener("click", () => {
  if (currentProject.id === getProjects()[0].id) {
    return;
  }
  confirmFormContent.textContent = `Abandon ${currentProject.name} Quest Line?`;
  pendingAction = () => {
    removeProject(currentProject.id);
    currentProject = getProjects()[0];
    selectedTodoId = null;
    editingTodoId = null;
    editingField = null;
    saveAndRender();
  };
  confirmDialog.showModal();
});

projectFormCancelBtn.addEventListener("click", () => {
  questLineDialog.close();
});

addQuest.addEventListener("click", () => {
  questLineHeading.textContent = currentProject.name;
  questDialog.showModal();
});

abandonQuest.addEventListener("click", () => {
  const todos = currentProject.todos;
  const activeTodo = todos.find((todo) => todo.id === selectedTodoId);
  if (!activeTodo) return;
  confirmFormContent.textContent = `Abandon ${activeTodo.title} Quest?`;
  pendingAction = () => {
    currentProject.removeTodo(selectedTodoId);
    editingTodoId = null;
    editingField = null;
    selectedTodoId = currentProject.todos[0]?.id || null;
    saveAndRender();
  };
  confirmDialog.showModal();
});

addTodoCancelBtn.addEventListener("click", () => {
  questDialog.close();
});

addProjectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = projectNameInput.value.trim() || "New Quest Line";
  const newProject = new Project(name);
  addProject(newProject);
  currentProject = newProject;
  selectedTodoId = null;
  saveAndRender();
  questLineDialog.close();
});

addTodoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = todoTitleInput.value.trim() || "New Quest";
  const description = todoDescriptionInput.value;
  const dueDate = todoDueDateInput.value;
  const priority = todoPriorityInput.value;
  const newTodo = new ToDo(title, description, dueDate, priority);
  currentProject.addTodo(newTodo);
  saveAndRender();
  questDialog.close();
});

export function listProjects() {
  projectList.innerHTML = "";
  const projects = getProjects();
  for (const project of projects) {
    const projectSlot = document.createElement("div");
    const projectName = document.createElement("h2");

    projectSlot.addEventListener("click", () => {
      currentProject = project;
      renderProject();
      listProjects();
    });

    projectName.textContent = project.name;
    projectSlot.appendChild(projectName);
    for (const todo of project.todos) {
      projectSlot.appendChild(createSideBarTodo(todo, project));
    }

    projectSlot.classList.add("project-slot");
    if (project === currentProject) {
      projectName.classList.add("active-quest-line");
    }
    projectList.appendChild(projectSlot);
  }
}

export function renderProject() {
  if (currentProject === null) {
    currentProject = getProjects()[0];
  }
  projectContent.innerHTML = "";
  const todos = currentProject.todos;
  const activeTodo = todos.find((todo) => todo.id === selectedTodoId);

  if (activeTodo === undefined) {
    const noTodo = document.createElement("h2");
    noTodo.textContent = "Select a Quest and start your journey";
    noTodo.classList.add("empty-state");
    projectContent.appendChild(noTodo);
    return;
  }
  projectContent.appendChild(createTodoView(activeTodo));
}

function createFormRow(labelText, input) {
  const label = document.createElement("label");
  label.textContent = labelText;
  label.classList.add("form-row");
  label.appendChild(input);
  return label;
}

function createTodoView(todo) {
  const container = document.createElement("div");
  const dueDateHeading = document.createElement("h3");
  const priorityHeading = document.createElement("h3");

  container.appendChild(
    createEditField(todo, "text", "title", "h2", "New Quest"),
  );
  container.appendChild(
    createEditField(
      todo,
      "textarea",
      "description",
      "p",
      "Add a description...",
    ),
  );
  container.appendChild(dueDateHeading);
  container.appendChild(
    createEditField(todo, "date", "dueDate", "p", "No Deadline"),
  );
  container.appendChild(priorityHeading);
  const priorityField = createEditField(todo, "select", "priority");
  priorityField.classList.add(`priority-${todo.priority}`);
  container.appendChild(priorityField);

  dueDateHeading.textContent = "Due";
  priorityHeading.textContent = "Priority";

  return container;
}

function saveAndRender() {
  saveProjects();
  listProjects();
  renderProject();
}

function createSideBarTodo(todo, project) {
  const todoSlot = document.createElement("div");
  const todoName = document.createElement("span");
  const todoChecked = document.createElement("input");

  todoName.textContent = todo.title;
  todoChecked.type = "checkbox";
  todoChecked.checked = todo.completed;
  todoSlot.appendChild(todoName);
  todoSlot.appendChild(todoChecked);
  if (todo.id === selectedTodoId) {
    todoSlot.classList.add("selected-todo");
  }
  todoSlot.classList.add(`priority-${todo.priority}`);
  if (todo.completed) {
    todoName.classList.add("completed");
    todoSlot.classList.add("completed");
  }

  todoChecked.addEventListener("click", (e) => {
    e.stopPropagation();
    todo.toggleComplete();
    saveAndRender();
  });
  todoChecked.addEventListener("mousedown", (e) => {
    e.stopPropagation();
  });

  todoSlot.addEventListener("mousedown", (e) => {
    e.stopPropagation();
    currentProject = project;
    selectedTodoId = todo.id;
    listProjects();
    renderProject();
  });
  return todoSlot;
}

function createDialog(form) {
  const formDialog = document.createElement("dialog");
  formDialog.appendChild(form);
  projectDesk.appendChild(formDialog);
  formDialog.classList.add("dialog-box");
  formDialog.closedBy = "any";
  return formDialog;
}

function createEditField(
  todo,
  inputType,
  fieldName,
  displayTag = "p",
  fallback = "",
) {
  if (todo.id === editingTodoId && fieldName === editingField) {
    let finished = false;
    let field;
    if (inputType === "textarea" || inputType === "select") {
      field = document.createElement(inputType);
    } else {
      field = document.createElement("input");
      field.type = inputType;
    }
    field.classList.add("inline-edit");
    if (inputType === "select") {
      for (const priority of PRIORITIES) {
        const option = document.createElement("option");
        option.value = priority;
        option.textContent = priority;
        field.appendChild(option);
        option.classList.add(`priority-${priority}`);
      }
      field.addEventListener("change", save);
    }
    field.value = todo[fieldName];
    function save() {
      if (finished) return;
      finished = true;
      const value =
        fieldName === "title" ? field.value.trim() || todo.title : field.value;
      todo.update({ [fieldName]: value });
      editingTodoId = null;
      editingField = null;
      saveAndRender();
    }
    field.addEventListener("blur", save);
    field.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        save();
      } else if (e.key === "Escape") {
        if (finished) return;
        finished = true;
        editingTodoId = null;
        editingField = null;
        renderProject();
      }
    });
    return field;
  } else {
    const display = document.createElement(displayTag);
    display.textContent = todo[fieldName] || fallback;
    display.classList.add("editable");
    if (!todo[fieldName]) {
      display.classList.add("field-hint");
    }
    const responsiveEdit = matchMedia("(pointer: coarse)").matches
      ? "click"
      : "dblclick";
    display.addEventListener(responsiveEdit, () => {
      editingTodoId = todo.id;
      editingField = fieldName;
      renderProject();
      projectContent.querySelector("input, textarea, select").focus();
      window.getSelection().removeAllRanges();
    });
    return display;
  }
}
