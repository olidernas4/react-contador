// Importa StrictMode (ayuda a detectar problemas en desarrollo).
import { StrictMode } from "react";
// Importa la función para crear la raíz de React 18.
import { createRoot } from "react-dom/client";
// Importa estilos globales (CSS).
import "./index.css";
// Importa el componente principal de la app.
import App from "./App.jsx";

// Busca el elemento <div id="root"></div> del index.html.
const rootElement = document.getElementById("root");

// Crea la "raíz" de React sobre ese elemento.
createRoot(rootElement).render(
  // StrictMode no cambia la UI, solo ayuda en desarrollo.
  <StrictMode>
    {/* Renderiza toda la aplicación */}
    <App />
  </StrictMode>
);

