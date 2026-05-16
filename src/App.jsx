// Importa React Router DOM:
// - BrowserRouter: habilita navegación por URL (historial del navegador).
// - Routes y Route: declaran qué componente se muestra según la ruta.
// - Navigate: redirección (por ejemplo / -> /home).
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Importa el menú de navegación.
import NavBar from "./components/NavBar.jsx";
// Importa las páginas (vistas) que se mostrarán según la ruta.
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "../src/pages/AboutPage.jsx";

// Componente raíz de la app.
export default function App() {
  // Retorna la estructura que React renderiza.
  return (
    // BrowserRouter: permite que cambie el contenido sin recargar la página.
    <BrowserRouter>
      {/* Contenedor para centrar y dar padding */}
      <div className="container">
        {/* Barra de navegación (links) */}
        <NavBar />

        {/* Caja visual para el contenido de cada página */}
        <div className="card">
          {/* Routes agrupa todas las rutas */}
          <Routes>
            {/* Redirección: si estás en "/" te manda a "/home" */}
            <Route path="/" element={<Navigate to="/home" replace />} />

            {/* Ruta: /home muestra HomePage */}
            <Route path="/home" element={<HomePage />} />

            {/* Ruta: /about muestra AboutPage */}
            <Route path="/acerca-de" element={<AboutPage />} />

            {/* Ruta "comodín": cualquier otra URL -> /home */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

