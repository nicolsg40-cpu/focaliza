# Chatbot de Prefocalización Digital - Juventudes por la Transformación Digital

Este es un formulario conversacional dinámico diseñado para la **Organización Internacional del Trabajo (OIT)** y el **Fondo de Población de las Naciones Unidas (UNFPA)**. Su objetivo es recolectar información de jóvenes interesados en áreas digitales (DevOps, Frontend, Backend, etc.) de manera guiada y gamificada.

## 🚀 Cómo funciona la Aplicación

La aplicación es una SPA (Single Page Application) construida con **React, TypeScript y Tailwind CSS**.

### Estructura del Código:
- **`src/questions.ts`**: Contiene la definición de todas las preguntas, sus tipos (texto, selección única, múltiple, boolean), condiciones de salto (lógica de flujo) y los desafíos de gamificación (feedback).
- **`src/App.tsx`**: Es el motor del chatbot. Gestiona el estado de los mensajes, la animación de la interfaz y la lógica para avanzar entre preguntas.
- **`src/types.ts`**: Define las interfaces de TypeScript para asegurar que los datos del formulario y las preguntas sean consistentes.
- **`src/index.css`**: Define el tema visual "Immersive UI" (colores neón, fondos oscuros, glassmorphism).

### Flujo del Chat:
1. El bot saluda y solicita información básica.
2. Dependiendo de los intereses del usuario (Empleabilidad, Emprendimiento o Política), el flujo se ramifica.
3. Si el usuario muestra interés en áreas técnicas, el bot lanza **retos de gamificación** (acertijos de código/teoría) para validar sus conocimientos.

---

## 🌍 Publicación en la Nube (GitHub Pages)

He configurado el proyecto para que se publique automáticamente en GitHub Pages.

### Pasos para activar la URL:
1.  **Exportar**: Usa el botón **"Export to GitHub"** en AI Studio para enviar los últimos cambios (incluyendo el nuevo parche de rutas).
2.  **Verificar Acción**: En tu repositorio de GitHub, haz clic en la pestaña **"Actions"**. Deberías ver una tarea llamada "Deploy to GitHub Pages" en ejecución. Espera a que termine (se ponga en verde).
3.  **Configuración de Pages**: Si aún ves la página en blanco:
    *   Ve a **Settings > Pages**.
    *   Asegúrate de que en **Build and deployment > Source** esté seleccionado **"GitHub Actions"**.
4.  **Si cambias el nombre del repositorio**:
    *   Debes editar el archivo `vite.config.ts`.
    *   Cambia `base: '/focaliza/'` por el nuevo nombre: `base: '/tu-nuevo-nombre/'`.

---
*Nota: Si sigues viendo la página en blanco, abre la consola del navegador (F12) y verifica si hay errores de tipo "404 Not Found" para los archivos CSS o JS. Eso indicaría que la ruta 'base' aún no coincide con el nombre de tu repositorio.*

### 2. Configuración Local
Una vez que tengas el repositorio en tu máquina:

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El servidor correrá por defecto en `http://localhost:3000`.

### 3. Variables de Entorno
Copia el archivo `.env.example` a uno nuevo llamado `.env`:
```bash
cp .env.example .env
```
Aunque esta aplicación es principalmente frontend, el archivo `.env` permite configurar el `APP_URL` y otras claves si decides añadir integraciones de IA (Gemini).

---

## 🎨 Personalización
- **Cambiar preguntas**: Edita directamente `src/questions.ts`. Puedes añadir nuevos retos o modificar las opciones de los desplegables.
- **Cambiar colores**: El tema visual se controla desde `src/index.css` dentro del bloque `@theme`.
- **Logos y Marca**: Puedes reemplazar el componente de la barra lateral en `src/App.tsx` para incluir los logos oficiales de la OIT/UNFPA cuando los tengas disponibles en un CDN.

---
*Este proyecto fue generado y refinado con Google AI Studio Build.*
