// Importa el componente contador.
import Counter from "../components/Counter.jsx";

// Página de inicio.
export default function HomePage() {
  // Renderiza el contador dentro de la página.
  return (
    <main>
      {/* El contador es el contenido principal */}
      <Counter />
    </main>
  );
}

