// Importa el hook reutilizable del contador.
import { useCounter } from "../hooks/useCounter.js";

// Componente contador.
export default function Counter() {
  // Usa el hook: trae el estado (count) y acciones.
  const { count, increment, decrement, reset } = useCounter(0);

  // Renderiza UI.
  return (
    <section>
      {/* Título */}
      <h1 style={{ marginTop: 0 }}>Contador</h1>

      {/* Explicación corta */}
      <p>
        Este ejemplo usa <code>useState</code> para guardar el número en memoria y
        re-renderizar la pantalla cuando cambia.
      </p>

      {/* Valor del contador */}
      <p style={{ fontSize: 32, margin: "12px 0" }}>{count}</p>

      {/* Botones de acción */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={decrement}>-1</button>
        <button onClick={increment}>+1</button>
        <button onClick={reset}>Reset</button>
      </div>
    </section>
  );
}

