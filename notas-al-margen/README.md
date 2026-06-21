# notas-al-margen

## Visión general

`notas-al-margen` es la aplicación Next.js principal del repositorio. Está construida con:

- Next.js `16.2.9`
- React `19.2.4`
- TypeScript `^5`
- Tailwind CSS `^4`

La aplicación vive dentro de la carpeta raíz del subproyecto y se integra con la configuración de herramientas globales del repositorio padre.

## Estructura del subproyecto

- `app/` — entrypoint principal de Next.js, con `page.tsx`, `layout.tsx`, `globals.css` y favicon.
- `public/` — activos públicos que se sirven estáticamente.
- `eslint.config.mjs` — configuración ESLint específica de la app.
- `next.config.ts` — configuración de Next.js.
- `postcss.config.mjs` — configuración de PostCSS y Tailwind.
- `tsconfig.json` — configuración de TypeScript del subproyecto.
- `package.json` — scripts y dependencias del subproyecto.
- `package-lock.json` — lockfile de dependencias del subproyecto.

## Requisitos

- Node.js `>= 24`
- npm

## Instalación local del subproyecto

Desde la raíz del repositorio:

```bash
cd notas-al-margen
npm install
```

Si trabajas en el monorepo raíz, también asegúrate de ejecutar `npm install` en la raíz del repositorio principal.

## Scripts disponibles dentro del subproyecto

- `npm run dev` — inicia el servidor de desarrollo de Next.js.
- `npm run build` — genera el build de producción.
- `npm run start` — ejecuta la aplicación en modo producción.
- `npm run lint` — ejecuta ESLint en el código del subproyecto.

## Uso rápido

### Desarrollo

```bash
cd notas-al-margen
npm run dev
```

Abrir `http://localhost:3000` en el navegador.

### Build de producción

```bash
cd notas-al-margen
npm run build
```

### Servir producción local

```bash
cd notas-al-margen
npm run start
```

### Lint y correcciones

```bash
cd notas-al-margen
npm run lint
```

Para formatear y corregir archivos automáticamente usa los scripts de la raíz del monorepo para aprovechar la configuración global de Prettier y ESLint.

## Configuración de linting y formato

Aunque este subproyecto tiene su propio `package.json`, la configuración global de la raíz incluye:

- `.eslintrc.json`
- `.prettierrc`
- `.prettierignore`
- `.husky/pre-commit`
- `lint-staged`

El hook de pre-commit en la raíz ejecuta `npx lint-staged`, lo que permite formatear y lintiar los archivos modificados antes del commit.

## Buenas prácticas

- Mantén los cambios de lado de la lógica dentro de `app/` y los activos en `public/`.
- Usa las reglas de ESLint y Prettier definidas en la raíz del monorepo.
- No commits `node_modules/`.
- Si añades dependencias nuevas, actualiza `notas-al-margen/package.json` y ejecuta `npm install` dentro de `notas-al-margen`.

## Cómo contribuir

1. Crea una rama nueva desde `main`.
2. Implementa cambios en `notas-al-margen/app/` o en la configuración del subproyecto.
3. Ejecuta `npm run lint` y luego `npm run build` para validar tus cambios.
4. Haz commit con mensajes claros y descriptivos.

## Despliegue

El subproyecto puede desplegarse en cualquier plataforma compatible con Next.js.

### Recomendación

- Vercel
- Netlify (con adaptador Next.js)
- AWS, Azure, DigitalOcean

## Recursos útiles

- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- TypeScript: https://www.typescriptlang.org
- ESLint: https://eslint.org
- Prettier: https://prettier.io

## Notas finales

Este archivo documenta el subproyecto `notas-al-margen` de forma independiente, pero recuerda que el flujo de desarrollo y los hooks principales están configurados en la raíz del repositorio. Mantén este README actualizado conforme el proyecto crezca.
