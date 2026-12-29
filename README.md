# ⚽ Fútbol Explorer

Tablas de posiciones de las mejores ligas del mundo usando la API pública de ESPN. Al hacer clic en un equipo se despliega un panel con pestañas: últimos partidos, próximos partidos (con hora) y estadísticas (pendiente).

## Requisitos

- Node.js 22.12 o superior (lo pide Storybook; para la app sola basta con 20.19)

## Cómo correr el proyecto

```bash
npm install     # solo la primera vez (instala dependencias)
npm run dev     # inicia el servidor de desarrollo
```

Abre en tu navegador: **http://localhost:5173**

## Cómo pararlo

En la terminal donde corre `npm run dev`, presiona `Ctrl + C`.

## Cómo ver los componentes en Storybook

Storybook muestra cada componente por separado, con datos de muestra y sin conexión con ESPN.

```bash
npm run storybook
```

Abre en tu navegador: **http://localhost:6006**. Los componentes están en el menú de la izquierda, dentro de «Componentes». Para pararlo, presiona `Ctrl + C` en la terminal.

## Scripts

- `npm run dev`: servidor de desarrollo
- `npm run build`: genera la versión de producción
- `npm run preview`: sirve localmente la versión generada
- `npm run lint`: revisa el código con oxlint
- `npm run storybook`: abre Storybook en modo desarrollo
- `npm run build-storybook`: genera la versión web de Storybook
- `npm test`: ejecuta los tests (`node --test`)

En cada PR, GitHub ejecuta automáticamente `lint`, los tests y el build (`.github/workflows/ci.yml`).

## Estructura del proyecto

```
src/
├── services/
│   ├── api.js              → llamadas a la API de ESPN
│   └── api.test.js         → tests de api.js (con fetch simulado)
├── hooks/
│   ├── useStandings.js     → carga la tabla de una liga
│   └── useTeamSchedule.js  → carga los partidos de un equipo
├── data/
│   ├── leagues.js          → las 5 ligas (datos separados de la UI)
│   └── zones.js            → nombres y colores de las zonas de la tabla
├── utils/
│   ├── matchHelpers.js     → formato de fechas, resultado y estado
│   ├── matchHelpers.test.js → tests de matchHelpers
│   ├── zoneHelpers.js      → reglas que corrigen las zonas de ESPN
│   └── zoneHelpers.test.js → tests de zoneHelpers
├── components/
│   ├── Header.jsx          → encabezado de la app
│   ├── LeagueNav.jsx       → tabs de selección de liga
│   ├── StandingsTable.jsx  → tabla de posiciones y leyenda de zonas
│   ├── TeamPanel.jsx       → panel con pestañas de un equipo
│   ├── TeamPanelTab.jsx    → pestaña del panel
│   ├── MatchList.jsx       → lista de partidos (últimos o próximos)
│   ├── MatchRow.jsx        → fila de un partido
│   ├── ResultBadge.jsx     → resultado del partido (G, E o P)
│   ├── ShowMoreButton.jsx  → botón "Mostrar más"
│   └── StatusMessage.jsx   → mensajes de la tabla y del panel (carga, vacío y error)
├── App.jsx                 → componente raíz, compone todo
├── main.jsx                → punto de entrada
└── index.css               → carga de Tailwind CSS
```

## Stack

- Vite
- React
- Tailwind CSS v4
- oxlint
