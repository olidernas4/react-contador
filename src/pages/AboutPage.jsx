// Página "Acerca" para mostrar otra ruta.
export default function AboutPage() {
  return (
    <main>
      <h1 style={{ marginTop: 0 }}>Acerca</h1>
      <p>
        Esta app usa <code>react-router-dom</code> para cambiar de página sin
        recargar el navegador.
      </p>
      <p>
        También usa <code>useState</code> (dentro de un custom hook) para manejar
        el estado del contador.
      </p>
    </main>
  );
}

