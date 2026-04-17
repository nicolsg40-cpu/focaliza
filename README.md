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

## 🛠️ Configuración en GitHub

Para llevar este proyecto a GitHub y trabajar en él localmente:

### 1. Exportar desde AI Studio
1. En el panel superior derecho de AI Studio Build, haz clic en el icono de **Ajustes** (engranaje) o directamente en el botón **Share/Export**.
2. Selecciona **Exportar a GitHub**.
3. Sigue los pasos para conectar tu cuenta y crear un nuevo repositorio.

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
