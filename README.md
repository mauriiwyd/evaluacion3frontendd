# NutriScan - Tu Asistente Nutricional con IA 🍏

**Evaluación 3: Desarrollo Inicial de una SPA con React + Vite e Integración de IA**

Hola profe! Este es el repositorio para mi evaluación 3. A continuación detallo todos los puntos solicitados en la rúbrica sobre el avance del proyecto.

## 1. Cliente y Problemática
- **Cliente Ficticio:** Estudiantes universitarios y jóvenes profesionales (como yo y mis compañeros) que viven solos o tienen poco tiempo.
- **Contexto:** Llevamos una vida acelerada, comemos lo que encontramos o preparamos cosas rápidas, y perdemos la noción de qué tan saludable o calórico es lo que consumimos.
- **Problemática detectada:** Es muy aburrido y tedioso buscar manualmente en bases de datos cada ingrediente de lo que comemos para contar calorías. Por esto, la gente simplemente se rinde y come mal.
- **Objetivo de la solución:** Crear una app rápida y sencilla donde solo tomando una foto de la comida, una IA analice la imagen, identifique el plato y calcule un aproximado de calorías y macronutrientes.

## 2. Descripción de la Solución
NutriScan es una Single Page Application (SPA) desarrollada con React y Vite. La idea principal es simular (y posteriormente conectar) una interfaz donde el usuario toma una foto de su plato. La app manda esta foto a una IA, la cual devuelve los datos nutricionales, y luego estos se guardan en un historial diario (que a futuro usará persistencia y CRUD real).

## 3. Funcionalidades Propuestas
Actualmente la aplicación permite:
- "Tomar una foto" (simulado en esta etapa mediante un botón).
- Ver un estado de carga mientras la "IA" analiza.
- Consultar la información generada (Calorías, Proteínas, Carbohidratos, Grasas).
- Modificar el historial (guardando el análisis o descartándolo).
*Nota: A futuro se implementará el CRUD completo (eliminar registros, editar porciones, etc).*

## 4. Estructura del Proyecto
El proyecto sigue una organización modular de componentes para mantener todo separado y limpio.
```text
nutri-scan/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx (Punto de entrada)
    ├── App.jsx (Componente principal y Manejo de Estado)
    ├── index.css (Estilos globales)
    └── components/
        ├── Header.jsx (Encabezado visual)
        ├── PhotoCapture.jsx (Simula la cámara)
        ├── AnalysisResult.jsx (Muestra la data de la IA)
        └── FoodHistory.jsx (Lista de historial con props)
```

## 5. Planificación de Integración Externa
- **¿Qué información se obtendrá?** Datos nutricionales basados en reconocimiento de imágenes de alimentos.
- **¿Por qué se requiere?** Porque tener una base de datos estática de todas las comidas del mundo es imposible de mantener en el frontend. Se necesita un modelo de IA (como la API de OpenAI Vision o una API de nutrición externa como Edamam).
- **¿Cómo aportará valor?** Le quita el 100% de la fricción al usuario. No tiene que escribir nada, solo tomar la foto y la API externa hace la "magia".

## 6. Evidencia del Uso de IA (Prompts y Decisiones)
Durante este desarrollo usé ChatGPT / Claude para apoyarme, especialmente cuando me trababa con algunos conceptos de React.
- **Prompt 1:** *"Soy estudiante y estoy aprendiendo React. ¿Cómo puedo hacer un setTimeout dentro de un botón para simular que una API está cargando y mostrar un spinner de 'analizando'?"*
  - **Recomendación obtenida:** Me sugirió usar dos estados en `useState`: uno para `isAnalyzing` (booleano) y otro para los datos.
  - **Decisión:** Lo implementé en `App.jsx` para hacer más creíble la interfaz antes de conectar la IA real.
- **Prompt 2:** *"Dame una paleta de colores CSS para una app de nutrición que se vea moderna y saludable."*
  - **Ajustes:** Me dio unos tonos verdes (`#2e7d32`). Usé esa paleta en mi archivo `index.css` definiendo variables CSS en el `:root` para mantener orden.
- **Prompt 3:** *"¿Cómo paso una función como prop del App.jsx a un componente hijo para que al hacer click se guarde en un arreglo?"*
  - **Decisión:** Aprendí cómo comunicar componentes de abajo hacia arriba mediante callbacks (`onSave` y `onCapture`).

## 7. Explicación General del Avance Realizado
Hasta el momento he cumplido con los requisitos de la Evaluación 3:
1. **Proyecto Base:** Inicializado con Vite y React de forma manual/limpia.
2. **Componentes:** Creados 4 componentes reutilizables y con separación lógica.
3. **Estado:** Se utilizó `useState` en `App.jsx` para centralizar la información y pasarla como props (flujo unidireccional).
4. **Git y GitHub:** Usé Git localmente, creando commits descriptivos y haciendo merge de la funcionalidad base. (El historial se puede ver en el repo).

¡Espero que el proyecto cumpla con las expectativas! Me gustó mucho la idea y creo que la puedo escalar bien para la Evaluación 4 final.
