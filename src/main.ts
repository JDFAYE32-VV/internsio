import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app missing");

app.innerHTML = `
  <main class="page">
    <h1>Internsio</h1>
    <p class="lede">Project scaffold is ready. Run <code>npm run dev</code> locally, then commit and push from GitHub Desktop.</p>
  </main>
`;
