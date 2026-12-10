import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const contenedor = document.getElementById("app");
if (contenedor) {
  const versionRige = contenedor.dataset.versionRige ?? "";
  const versionHerramienta = contenedor.dataset.versionHerramienta ?? "";
  createRoot(contenedor).render(
    <StrictMode>
      <App versionRige={versionRige} versionHerramienta={versionHerramienta} />
    </StrictMode>,
  );
}
