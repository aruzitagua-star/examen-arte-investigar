# Examen Virtual - El Arte de Investigar

## Descripción

Sistema de examen virtual para estudiantes de Trabajo Social del municipio de San Juan de Urabá, Antioquia. Este proyecto fue desarrollado para el curso "El Arte de Investigar".

## Características

- ✅ **Registro de estudiantes** con nombre completo y número de cédula
- ✅ **15 preguntas tipo Saber Pro** de selección múltiple
- ✅ **Preguntas aleatorias** para cada intento
- ✅ **Calificación de 0 a 5**
- ✅ **Múltiples intentos** permitidos
- ✅ **Resultado detallado** con respuestas correctas e incorrectas
- ✅ **Lenguaje sencillo** adaptado para comunidades multiculturales

## Temas del Examen

El examen cubre los siguientes temas:

1. **Tipos de Conocimiento**
   - Conocimiento empírico
   - Conocimiento científico
   - Conocimiento filosófico
   - Conocimiento teológico
   - Conocimiento conceptual y procedimental
   - Conocimiento explícito y tácito

2. **Enfoques, Métodos y Técnicas de Investigación**
   - Enfoque cuantitativo, cualitativo y mixto
   - Métodos de investigación (experimental, etnográfico, fenomenológico, etc.)
   - Técnicas de investigación (encuestas, entrevistas, observación, etc.)

## Tecnologías

- **Framework:** Next.js 16 con App Router
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **UI:** shadcn/ui
- **Base de datos:** SQLite con Prisma ORM

## Instalación Local

```bash
# Clonar el repositorio
git clone <tu-repositorio>
cd examen-arte-investigar

# Instalar dependencias
bun install

# Configurar base de datos
bun run db:push

# Ejecutar en desarrollo
bun run dev
```

## Estructura del Proyecto

```
├── prisma/
│   └── schema.prisma      # Esquema de la base de datos
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── estudiantes/  # API para registro de estudiantes
│   │   │   ├── preguntas/    # API para obtener preguntas
│   │   │   └── resultados/   # API para guardar resultados
│   │   ├── page.tsx          # Página principal del examen
│   │   ├── layout.tsx        # Layout de la aplicación
│   │   └── globals.css       # Estilos globales
│   ├── components/ui/        # Componentes de UI (shadcn)
│   └── lib/
│       ├── db.ts             # Cliente de Prisma
│       ├── preguntas.ts      # Banco de preguntas
│       └── utils.ts          # Utilidades
└── package.json
```

## Despliegue en Vercel

### Paso 1: Subir a GitHub

1. Crea un nuevo repositorio en GitHub
2. Sube el código:
```bash
git init
git add .
git commit -m "Examen virtual - El Arte de Investigar"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### Paso 2: Desplegar en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Inicia sesión o crea una cuenta
3. Haz clic en "Add New Project"
4. Importa tu repositorio de GitHub
5. Vercel detectará automáticamente que es un proyecto Next.js
6. Haz clic en "Deploy"

### Paso 3: Configuración (si es necesaria)

Vercel configurará automáticamente las variables de entorno. Si necesitas agregar alguna:

1. Ve a Settings > Environment Variables
2. Agrega las variables necesarias

## Licencia

Este proyecto es de uso educativo para el programa de Trabajo Social de San Juan de Urabá, Antioquia.

---

Desarrollado para el curso **El Arte de Investigar**
