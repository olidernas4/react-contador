// Importa la función para definir configuración tipada/segura para Vite.
import { defineConfig } from "vite";
// Importa el plugin de React para que Vite entienda JSX y Fast Refresh.
import react from "@vitejs/plugin-react";

// Exporta la configuración de Vite.
export default defineConfig({
  // Registra el plugin de React.
  plugins: [react()],
});

