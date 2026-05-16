// useState permite guardar "estado" dentro de un componente o hook.
import { useState } from "react";

// Un "custom hook" es una función que reutiliza lógica con hooks.
// Este hook maneja un contador y expone acciones.
export function useCounter(initialValue = 0) {
  // count es el valor actual; setCount actualiza el estado.
  const [count, setCount] = useState(initialValue);

  // Suma 1 al contador.
  const increment = () => setCount((current) => current + 1);

  // Resta 1 al contador.
  const decrement = () => setCount((current) => current - 1);

  // Reinicia al valor inicial.
  const reset = () => setCount(initialValue);

  // Retorna el estado y las funciones.
  return { count, increment, decrement, reset };
}

