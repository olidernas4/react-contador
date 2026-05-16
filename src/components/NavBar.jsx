// NavLink crea enlaces que saben si están "activos" (ruta actual).
import { NavLink } from "react-router-dom";

// Estilos inline simples para el menú.
const navStyle = {
  display: "flex",
  gap: 12,
  marginBottom: 16,
};

// Componente de navegación.
export default function NavBar() {
  // Función para estilo dinámico según si el link está activo.
  const linkStyle = ({ isActive }) => ({
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.12)",
    background: isActive ? "rgba(147,197,253,0.18)" : "rgba(255,255,255,0.06)",
  });

  // Render del menú.
  return (
    <nav style={navStyle}>
      {/* Enlace a /home */}
      <NavLink to="/home" style={linkStyle}>
        Inicio
      </NavLink>

      {/* Enlace a /about */}
      <NavLink to="/acerca-de" style={linkStyle}>
        Acerca
      </NavLink>
    </nav>
  );
}

