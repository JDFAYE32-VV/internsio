import { mountStudentPortal } from "./student/studentApp";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app missing");

if (!window.location.hash) {
  window.location.hash = "#/dashboard";
}

mountStudentPortal(app);
