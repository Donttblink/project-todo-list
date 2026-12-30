import "./styles.css";
import "@fontsource/cinzel";
import "@fontsource/marcellus";
import "@fontsource/medievalsharp";
import "@fontsource/cinzel/700.css";
import { setProjects } from "./projectManager";
import { listProjects, renderProject } from "./dom";
import { loadProjects } from "./storage";

const saved = loadProjects();
if (saved !== null) {
  setProjects(saved);
}

renderProject();
listProjects();
