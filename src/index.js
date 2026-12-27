import "./styles.css";
import { setProjects } from "./projectManager";
import { listProjects, renderProject } from "./dom";
import { loadProjects } from "./storage";

const saved = loadProjects();
if (saved !== null) {
  setProjects(saved);
}

listProjects();
renderProject();
