# notas.al.margen.app.web

## Descripción del proyecto

Este repositorio contiene la aplicación web principal en `notas-al-margen/`, una aplicación Next.js moderna basada en React 19 y Next.js 16. El nivel superior del repositorio incluye configuraciones de herramientas globales como Husky, lint-staged, ESLint y Prettier.

## Estructura del repositorio

- `/package.json` - Configuración raíz de la herramienta de desarrollo y scripts globales.
- `/package-lock.json` - Lockfile del proyecto raíz.
- `/.husky/` - Hooks de Git gestionados por Husky.
- `/.gitignore` - Ignora carpetas y archivos no deseados en el repositorio.
- `/.eslintrc.json`, `/.prettierrc`, `/.prettierignore` - Configuración global de linting y formato.
- `/notas-al-margen/` - Aplicación Next.js real.
  - `package.json` - Configuración específica de la app.
  - `package-lock.json` - Lockfile específico de la app.
  - `/app/` - Código fuente de las páginas y layout de Next.js.
  - `next.config.ts` - Configuración de Next.js.
  - `eslint.config.mjs` - Configuración ESLint de la app.
  - `postcss.config.mjs` - Configuración de PostCSS.
  - `tsconfig.json` - Configuración de TypeScript.

## Requisitos

- Node.js 24 o superior.
- npm instalado.
- Git para el control de versiones.

## Instalación

1. Abre la terminal en la raíz del repositorio.
2. Ejecuta:

```bash
npm install
```

3. Entra a la carpeta del subproyecto y instala sus dependencias si trabajas con la app directamente:

```bash
cd notas-al-margen
npm install
```

> Nota: el repositorio usa una configuración de herramientas global en la raíz y la aplicación Next.js vive dentro de `notas-al-margen/`.

## Scripts disponibles

### En la raíz

- `npm run prepare` - Instala los hooks de Husky.
- `npm run lint` - Ejecuta lint en la aplicación dentro de `notas-al-margen/`.
- `npm run lint:fix` - Ejecuta ESLint con `--fix` en los archivos TypeScript/JS dentro de `notas-al-margen/`.
- `npm run format` - Ejecuta Prettier para dar formato a los archivos dentro de `notas-al-margen/`.
- `npm run lint-staged` - Ejecuta lint-staged en los archivos cambiados antes del commit.

### En `notas-al-margen/`

- `npm run dev` - Inicia el servidor de desarrollo de Next.js.
- `npm run build` - Genera el build de producción.
- `npm run start` - Inicia la app en modo producción.
- `npm run lint` - Ejecuta ESLint en la aplicación Next.js.

## Flujo de desarrollo

### Arrancar en modo desarrollo

```bash
cd notas-al-margen
npm run dev
```

Abre `http://localhost:3000` y edita archivos en `notas-al-margen/app/`.

### Crear un build de producción

```bash
cd notas-al-margen
npm run build
```

### Ejecutar en producción local

```bash
cd notas-al-margen
npm run start
```

## Linting y formato

El proyecto usa:

- ESLint para análisis estático.
- Prettier para formato de código.
- `lint-staged` para ejecutar validaciones en los archivos que se van a commitear.
- Husky para ejecutar hooks antes de `commit`.

### Comportamiento del hook pre-commit

El hook en `.husky/pre-commit` ejecuta:

```bash
npx lint-staged
```

Esto asegura que sólo los archivos modificados que coincidan con los patrones definidos sean formateados y lint-eados antes de cada commit.

## Configuración de ESLint y Prettier

- `.eslintrc.json` contiene la configuración global y los plugins usados.
- `.prettierrc` define las reglas de estilo para el formateo.
- `.prettierignore` descarta artefactos de compilación y dependencias.

## Recomendaciones para trabajar

- No se deben commitear `node_modules/` ni artefactos de build.
- Usa `git status` para verificar qué archivos se modificaron.
- Usa `npm run lint:fix` y `npm run format` antes de hacer commit.
- Asegúrate de ejecutar `npm install` en la raíz y en `notas-al-margen/` cuando cambies dependencias.

## Añadir nuevas características

1. Crear branch a partir de `main`.
2. Agregar o modificar componentes en `notas-al-margen/app/`.
3. Ejecutar `npm run lint:fix` y `npm run format` desde la raíz.
4. Confirmar cambios con mensajes claros.

## Cómo agregar un nuevo archivo o folder

- Coloca el código de la aplicación en `notas-al-margen/app/`.
- Si agregas nuevos estilos, mantén las convenciones de Tailwind y Prettier.
- Si agregas nuevos scripts o dependencias, actualiza `notas-al-margen/package.json` y ejecuta `npm install` en esa carpeta.

## Configuración de Git

- `.gitignore` ya contiene los patrones básicos para ignorar dependencias y build.
- La raíz del repositorio usa Husky para hooks de Git.
- No agregues archivos de configuración local como `.env` en el repositorio.

## Recursos útiles

- Next.js: https://nextjs.org/docs
- React: https://react.dev
- ESLint: https://eslint.org
- Prettier: https://prettier.io
- Husky: https://typicode.github.io/husky
- lint-staged: https://github.com/okonet/lint-staged

## Contacto del proyecto

Este README se creó para documentar el flujo de desarrollo de la aplicación `notas-al-margen`. Mantén esta guía actualizada junto con la aplicación conforme crezca el proyecto.
