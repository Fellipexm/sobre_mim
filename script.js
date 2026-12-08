const root = document.documentElement;
const avatar = document.getElementById("avatar");

function applyTheme(light) {
  root.classList.toggle("light", light);
  avatar.src = light ? "assets/avatar-light.jpg" : "assets/avatar.jpg";
}

function toggleMode() {
  const light = !root.classList.contains("light");
  applyTheme(light);
  try { localStorage.setItem("tema", light ? "light" : "dark"); } catch (e) {}
}

// Lembra a escolha; sem escolha, segue o tema do sistema
let saved = null;
try { saved = localStorage.getItem("tema"); } catch (e) {}
applyTheme(saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches);