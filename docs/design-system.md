# Documentación del design system – Clasificación ESPN

20 dic 2026 · @saulry

Este archivo es la única versión que se edita. Antes de cambiar algo, lee [Reglas de cambio](#reglas-de-cambio); lo que ha cambiado y por qué está en el [Registro de cambios](#registro-de-cambios).

## Fundamentos

La colección `standings` tiene 38 variables: 16 colores que apuntan a los 10 de la colección primitives, 17 valores de espaciado y 5 radios. Todos están enlazados a variables. Tiene un solo modo (light), que es lo que permite el plan Starter.

### Color

Sin token de color: el logo de la liga, que es una imagen con sus propios colores, y el icono de la barra de deporte, que es un SVG en blanco y negro.

La columna «Descripción en Figma» se copia tal cual en el campo Description de cada variable. La code syntax de cada token es su nombre como variable CSS de Tailwind v4: el espacio de nombres que Tailwind espera (`--color-`, `--spacing-`, `--radius-`, `--text-`), el prefijo `standings` y el nombre del token con guiones en lugar de barras: `color/zone/relegation` → `var(--color-standings-zone-relegation)`. Así Tailwind genera la clase `bg-standings-zone-relegation`. Las variables están declaradas en `@theme` de `src/index.css`.

| Token semántico | Apunta a | Uso | Descripción en Figma |
| --- | --- | --- | --- |
| `color/background/page` | `white` | Fondo de página | Fondo de página. |
| `color/text/primary` | `neutral/900` | Texto principal | Texto principal. |
| `color/text/secondary` | `neutral/500` | Texto de apoyo | Texto secundario. |
| `color/text/inverse` | `white` | Texto sobre fondo oscuro | Texto sobre fondos oscuros. |
| `color/surface/subtle` | `neutral/100` | Superficie suave | Fondo suave de superficies secundarias. |
| `color/surface/inverse` | `black` | Cabecera de página y pie | Fondo de máximo contraste. |
| `color/surface/dark` | `neutral/900` | Cabecera de tabla y leyenda | Fondo oscuro de bloques de cabecera. |
| `color/surface/points-badge` | `neutral/900` | Insignia de puntos | Fondo de la insignia de puntos. |
| `color/zone/champions-league` | `blue/600` | Zona Champions | Indicador de la zona de Champions League. |
| `color/zone/europa-league` | `amber/500` | Zona Europa League | Indicador de la zona de Europa League. |
| `color/zone/conference-league` | `green/500` | Zona Conference League | Indicador de la zona de Conference League. |
| `color/zone/relegation` | `red/600` | Descenso | Indicador de la zona de descenso. |
| `color/zone/none` | `black` | Equipo sin zona | Indicador de equipo sin zona. |
| `color/brand/sports` | `red/700` | Barra superior deportiva | Color de marca deportiva. |
| `color/action/selected` | `neutral/900` | Elemento seleccionado | Elemento seleccionado. |
| `color/action/focus` | `red/700` | Contorno de foco de teclado | Contorno de foco de teclado. |

| Primitivo | Valor |
| --- | --- |
| `white` | #FFFFFF |
| `black` | #000000 |
| `neutral/100` | #F3F4F6 |
| `neutral/500` | #6B7280 |
| `neutral/900` | #111827 |
| `blue/600` | #2563EB |
| `amber/500` | #F59E0B |
| `green/500` | #75C03C |
| `red/600` | #DC2626 |
| `red/700` | #CD0000 |

Los 10 primitivos no llevan descripción: son la paleta base y solo se usan a través de los tokens semánticos. Los valores válidos son los de esta tabla, aunque Tailwind tenga colores con el mismo nombre. En código los primitivos llevan el prefijo `standings` para no pisar los de Tailwind: `neutral/900` → `--color-standings-neutral-900`.

### Tipografía

Los 6 estilos usan Inter con interlineado automático y el prefijo `standings/type/`.

En código, cada estilo es un único token `--text-standings-<nombre>` que reúne tamaño, peso (`--font-weight`) e interlineado `normal`, y genera una sola clase: `body-sm/semibold` → `text-standings-body-sm-semibold`. Inter se carga con el paquete `@fontsource-variable/inter` y es la fuente principal de toda la app (`--font-sans`).

| Estilo | Peso | Tamaño | Descripción en Figma |
| --- | --- | --- | --- |
| `display-xl/black` | Black | 36 px | Título grande de la página. |
| `rank-md/bold` | Bold | 18 px | Posición del equipo (1, 2, 3…) en la fila. |
| `heading-sm/bold` | Bold | 16 px | Texto de la barra de deporte y temporada en la cabecera de la página. |
| `body-sm/semibold` | Semi Bold | 14 px | Nombre de equipo y puntos en las filas de la tabla, y etiquetas de las pestañas de liga. |
| `body-sm/regular` | Regular | 14 px | Datos numéricos de la tabla o texto de apoyo. |
| `label-xs/semibold` | Semi Bold | 12 px | Cabeceras de columna de la tabla, textos de la leyenda y pie de página. |

### Espacio y radios

Todos los espaciados, gaps y radios de componentes y pantallas están enlazados a estas variables. La code syntax sigue la misma regla que los colores: el espaciado usa `--spacing-` (`space/16` → `var(--spacing-standings-16)`, con clases como `p-standings-16` o `gap-standings-16`) y los radios usan `--radius-` (`radius/8` → `var(--radius-standings-8)`, con la clase `rounded-standings-8`). En código los valores van en rem, salvo `radius/999`, que va en px. Solo se han trasladado los tokens en uso: la escala reservada no está en `src/index.css`.

| Token | Valor | Descripción en Figma |
| --- | --- | --- |
| `space/0` | 0 | Sin separación. |
| `space/4` | 4 | Separación mínima entre elementos relacionados. |
| `space/8` | 8 | Separación pequeña entre elementos. |
| `space/12` | 12 | Separación media en componentes compactos. |
| `space/16` | 16 | Separación del contenido de un bloque. |
| `space/24` | 24 | Separación entre bloques de la página y entre grupos de columnas en móvil. |
| `space/28` | 28 | Margen lateral de la página en tablet. |
| `space/32` | 32 | Separación entre columnas de estadísticas en escritorio y tablet. |
| `space/36` | 36 | Separación entre secciones de la página en tablet y móvil. |
| `space/48` | 48 | Separación entre secciones de la página en escritorio y entre grupos de columnas en escritorio y tablet. |
| `space/20`, `40`, `44`, `52`, `56`, `60` y `64` | 20 a 64 | Escala reservada, sin uso confirmado. |
| `radius/0` | 0 | Sin redondeo. |
| `radius/8` | 8 | Esquinas redondeadas de elementos pequeños. |
| `radius/999` | 999 | Formas circulares o píldoras. |
| `radius/4` y `radius/16` | 4 y 16 | Escala reservada, sin uso confirmado. |

## Componentes

Cada componente sigue la misma plantilla: descripción, anatomía, propiedades, medidas y espaciado, alineación, color y tipografía, comportamiento y notas. Se omiten los apartados que no aplican. Las medidas «1000 px de referencia» son el ancho del componente; en las pantallas se usa FILL.

---

### page-header

Cabecera de la página con barra de deporte, título, temporada y logo de la liga activa.

**Anatomía:** barra superior (icono y texto) y contenido (título y temporada a la izquierda, logo a la derecha).

**Propiedades**

| Propiedad | Valores |
| --- | --- |
| `device` | desktop, tablet, mobile |

**Medidas y espaciado**

| Elemento | Valor | Token |
| --- | --- | --- |
| Raíz | Alto 123 px en hug (27 de barra + 96 de contenido). Radio 0. En Chrome mide 124 (28 + 96), porque redondea a 20 px la línea de texto que en Figma mide 19 | — |
| Barra superior | Gap 4, padding vertical 4 | `space/4` |
| Icono de la barra | 16 × 16, SVG. Capa `page-header__sports-icon`; en código, `public/icons/football.svg` | — |
| Contenido | Fill con ancho máximo 1032 px (1000 + 16 + 16), centrado. Padding vertical 16; lateral 16 en desktop y mobile, 28 en tablet. Space between, recorte activado | `space/16`, `space/28` |
| Logo | 64 × 64, radio 999, padding 8 | `radius/999`, `space/8` |
| Artwork del logo | Imagen de la liga, entera y sin deformar, en un área de 48 × 48 (64 menos 8 de padding por lado). En Figma, el dibujo de muestra de LALIGA mide 40 × 42 | — |

**Alineación:** el icono y el texto de la barra superior van centrados en horizontal y en vertical. En el contenido, el título y la temporada van a la izquierda y el logo a la derecha, centrados entre sí en vertical. El artwork va centrado dentro del logo. El título y el logo coinciden con los bordes izquierdo y derecho de la tabla en las tres pantallas.

**Color y tipografía**

| Elemento | Color | Estilo de texto |
| --- | --- | --- |
| Fondo | `color/surface/inverse` | — |
| Barra superior | `color/brand/sports` | — |
| Icono de la barra | Sin token: SVG en blanco y negro con sus propios colores | — |
| Texto de la barra | `color/text/inverse` | `heading-sm/bold` |
| Título | `color/text/inverse` | `display-xl/black` |
| Temporada | `color/text/inverse` | `heading-sm/bold` |
| Fondo del logo | `color/background/page` | — |
| Artwork del logo | Sin token: imagen con sus propios colores | — |

**Comportamiento:** el logo cambia con la liga activa. En Figma se queda el de LALIGA como dato de muestra, igual que los escudos.

**Notas:** los logos se definen en `src/data/leagues.js`. Son los PNG de ESPN, salvo los de Serie A y Ligue 1, que son archivos propios (`public/logos/`) porque los de ESPN no son los actuales.

---

### page-footer

Pie de página con el copyright.

**Anatomía:** un texto.

**Propiedades:** ninguna, sin variantes.

**Medidas y espaciado**

| Elemento | Valor | Token |
| --- | --- | --- |
| Raíz | Alto 31 px en hug, padding vertical 8. Ancho 1000 px de referencia | `space/8` |

**Alineación:** el texto ocupa todo el ancho del pie y va centrado en horizontal, igual en escritorio, tablet y móvil. No hay padding lateral.

**Color y tipografía**

| Elemento | Color | Estilo de texto |
| --- | --- | --- |
| Fondo | `color/surface/inverse` | — |
| Texto | `color/text/inverse` | `label-xs/semibold` |

**Notas:** el año del copyright se actualiza a mano hasta que haya un script.

---

### league-tab

Pestaña para elegir una liga. La propiedad state es activa o inactiva, y interaction cubre reposo, hover y foco.

**Anatomía:** un texto, que llega desde la propiedad label.

**Propiedades**

| Propiedad | Valores | Por defecto |
| --- | --- | --- |
| `state` | active, inactive | — |
| `interaction` | default, hover, focus | — |
| `label` | Texto | «Liga» |

**Medidas y espaciado**

| Elemento | Valor | Token |
| --- | --- | --- |
| Raíz | Hug, 61 × 33 px según el texto | — |
| Padding | 16 horizontal, 8 vertical | `space/16`, `space/8` |
| Gap | 0 | `space/0` |
| Radio | 999 | `radius/999` |

**Alineación:** el texto va centrado en vertical. En horizontal no necesita alineación: la pestaña se ajusta al texto y el padding es igual a los dos lados.

**Color y tipografía**

| Estado | Fondo | Texto |
| --- | --- | --- |
| active · default | `color/action/selected` | `color/text/inverse` |
| active · hover | Sin cambio, ya está seleccionada | Sin cambio |
| inactive · default | Sin fondo | `color/text/secondary` |
| inactive · hover | `color/surface/subtle` | `color/text/primary` |
| focus (ambos estados) | Contorno exterior de 2 px con `color/action/focus` | Igual que default |

Texto con `body-sm/semibold` (14 px) en todos los estados.

**Comportamiento:** el contorno de foco va por fuera del componente y debe verse sobre el fondo de la página. Cada instancia recibe su texto desde label, sin sobrescribir el texto del componente.

**Notas:** el texto inactivo sobre blanco tiene un contraste de unos 4,8:1, que cumple AA para texto normal.

---

### league-tabs

Fila de pestañas para cambiar de liga.

**Anatomía:** una instancia de league-tab por liga, llamadas league-tabs\_\_tab, cada una con su texto en label. Ahora son cinco, en este orden: La Liga (activa al abrir la app), Premier League, Bundesliga, Serie A y Ligue 1. En código, la lista y el orden salen de `src/data/leagues.js`.

**Propiedades:** ninguna documentada.

**Medidas y espaciado**

| Elemento | Valor | Token |
| --- | --- | --- |
| Raíz | Auto layout horizontal sin ajuste de línea, recorte activado. Ancho 1000 px de referencia | — |
| Gap | 8 | `space/8` |
| Padding | 0 | `space/0` |

**Alineación:** las pestañas empiezan a la izquierda y van centradas entre sí en vertical. Si sobra ancho, el hueco queda a la derecha.

**Color y tipografía:** los de league-tab.

**Comportamiento:** en escritorio y tablet caben las cinco pestañas. En móvil la fila hace scroll horizontal: Serie A queda parcialmente oculta como pista y Ligue 1, fuera de la vista. Al añadir o quitar una liga, hay que volver a comprobarlo. El scroll se implementa en código; en Figma no hay prototipo.

---

### standings-table-header

Cabecera de la tabla de clasificación con posición, equipo, PJ, G, E, P, DG y puntos. La propiedad device ajusta el espaciado de cada columna y oculta G, E y P en móvil.

**Anatomía:** zone-spacer (sangría izquierda) y las columnas # · Equipo · PJ · G · E · P · DG · Pts. PJ a DG van en match-statistics, que junto con points forma statistics.

**Propiedades**

| Propiedad | Valores |
| --- | --- |
| `device` | desktop, tablet, mobile |

**Medidas y espaciado**

| Elemento | desktop y tablet | mobile | Token |
| --- | --- | --- | --- |
| Raíz | Alto fijo 40 px, ancho 1000 px de referencia, recorte activado | Igual | — |
| Radio | 8 arriba, 0 abajo | Igual | `radius/8`, `radius/0` |
| Padding | 0 izquierda (la sangría la da zone-spacer); 12 derecha, arriba y abajo | Igual | `space/12` |
| Gap entre bloques | 16 | 12 | `space/16`, `space/12` |
| Gap de statistics | 48 | 24 | `space/48`, `space/24` |
| Gap de match-statistics | 32 | 4 | `space/32`, `space/4` |

**Alineación:** todo va centrado en vertical. # y Equipo van a la izquierda; PJ, G, E, P y DG, a la derecha de su columna; Pts, centrado. Equipo ocupa el ancho libre y deja las estadísticas pegadas al padding derecho. Anchos fijos de columna, iguales en las tres variantes: # 24 px; PJ, G, E y P 32 px; DG 40 px; Pts 28 px. Entre # y Equipo hay un gap de 8 (`space/8`), así que «Equipo» queda alineado con el escudo de las filas, no con el nombre. El gap entre bloques (`space/16` en desktop y tablet, `space/12` en mobile) separa zone-spacer, el bloque de # y Equipo, y statistics. Por eso # empieza a 22 px del borde izquierdo en desktop y tablet (6 + 16) y a 18 px en mobile (6 + 12).

**Color y tipografía**

| Elemento | Color | Estilo de texto |
| --- | --- | --- |
| Fondo | `color/surface/dark` | — |
| Todos los textos | `color/text/inverse` | `label-xs/semibold` |

**Comportamiento:** las variantes de device solo cambian el espaciado y la visibilidad de columnas. G, E y P se ocultan en mobile.

---

### standings-team-row

Fila de la tabla de clasificación con posición, equipo, PJ, G, E, P, DG y puntos. La propiedad device ajusta el espaciado y oculta G, E y P en móvil. La propiedad is-highlighted aplica el fondo de color/surface/subtle.

**Anatomía:** barra de zona · posición · escudo (standings-team-row\_\_crest) y equipo · PJ · G · E · P · DG · puntos. Igual que en la cabecera, PJ a DG van en match-statistics y, con points, forman statistics.

**Propiedades**

| Propiedad | Valores |
| --- | --- |
| `device` | desktop, tablet, mobile |
| `is-highlighted` | true, false |

**Medidas y espaciado**

| Elemento | desktop y tablet | mobile | Token |
| --- | --- | --- | --- |
| Raíz | Alto fijo 48 px, ancho 1000 px de referencia, recorte activado, radio 0 | Igual | — |
| Barra de zona | 6 × 48 px | Igual | — |
| Padding | 0 izquierda (la sangría la da la barra de zona); 12 derecha, arriba y abajo | Igual | `space/12` |
| Gap raíz | 16 | 12 | `space/16`, `space/12` |
| Gap de statistics | 48 | 24 | `space/48`, `space/24` |
| Gap de match-statistics | 32 | 4 | `space/32`, `space/4` |
| Escudo | 22 × 26 px, imagen en modo Crop | Igual | — |
| Círculo de puntos | 28 × 28 px, radio 999 | Igual | — |

**Alineación:** todo va centrado en vertical. La barra de zona va pegada al borde izquierdo. La posición, el escudo y el equipo van a la izquierda, con un gap de 8 entre ellos (`space/8`); PJ, G, E, P y DG, a la derecha de su columna. Los anchos de columna son los de la cabecera (24, 32, 40 y 28 px), para que los datos queden debajo de su título. Los puntos van centrados en su círculo, en horizontal y en vertical. El gap raíz (`space/16` en desktop y tablet, `space/12` en mobile) separa la barra de zona, el bloque de posición, escudo y equipo, y statistics. Por eso la posición empieza a 22 px del borde izquierdo en desktop y tablet (6 + 16) y a 18 px en mobile (6 + 12), igual que el # de la cabecera.

**Color y tipografía**

| Elemento | Color | Estilo de texto |
| --- | --- | --- |
| Fondo | `color/background/page`; con is-highlighted, `color/surface/subtle` | — |
| Barra de zona | `color/zone/*` según la posición; `color/zone/none` sin zona | — |
| Posición | `color/text/primary` | `rank-md/bold` |
| Equipo | `color/text/primary` | `body-sm/semibold` |
| PJ, G, E, P y DG | `color/text/primary` | `body-sm/regular` |
| Círculo de puntos | `color/surface/points-badge`, sin trazo | — |
| Texto de puntos | `color/text/inverse` | `body-sm/semibold` |

**Comportamiento:** G, E y P se ocultan en mobile. En standings-table, is-highlighted se activa en las filas impares.

**Notas:** el escudo es una hoja con los 20 escudos; cada fila recorta el suyo con un override de la instancia. Es un dato de muestra, como nombres y cifras. De dónde saldrá el escudo en el código está por confirmar.

---

### standings-legend

Leyenda de las zonas de la tabla: Champions League, Europa League, Conference League y Descenso.

**Anatomía:** un elemento por zona, cada uno con un cuadrado y un texto.

**Propiedades:** ninguna documentada.

**Medidas y espaciado**

| Elemento | Valor | Token |
| --- | --- | --- |
| Raíz | Alto en hug, 39 px (12 + 15 + 12). Ancho 1000 px de referencia | — |
| Radio | 0 arriba, 8 abajo, para encajar con la cabecera | `radius/8` |
| Padding y gap | 12, horizontal y vertical | `space/12` |
| Elemento | Hug, 15 px de alto, gap 8 entre cuadrado y texto | `space/8` |
| Cuadrado | 10 × 10 | — |

**Alineación:** los elementos empiezan a la izquierda y, si no caben, pasan a la línea siguiente, también desde la izquierda. En cada elemento, el cuadrado y el texto van centrados entre sí en vertical.

**Color y tipografía**

| Elemento | Color | Estilo de texto |
| --- | --- | --- |
| Fondo | `color/surface/dark` | — |
| Cuadrado | `color/zone/*` de su zona | — |
| Texto | `color/text/inverse` | `label-xs/semibold` |

**Comportamiento:** la altura no es fija para que crezca en móvil, donde los elementos ocupan dos líneas.

---

### standings-table

Tabla de clasificación con cabecera, 20 filas de muestra y leyenda. La propiedad device elige la variante de la cabecera y de las filas. Las filas impares activan is-highlighted.

**Anatomía:** standings-table-header, standings-table\_\_body (20 instancias de standings-team-row en FILL) y standings-legend, apilados sin separación.

**Propiedades**

| Propiedad | Valores |
| --- | --- |
| `device` | desktop, tablet, mobile |

**Medidas y espaciado**

| Elemento | Valor | Token |
| --- | --- | --- |
| Raíz | Auto layout vertical, gap 0, padding 0, recorte activado. Ancho 1000 px de referencia | — |
| Alto | Hug: 1039 px (40 + 20 × 48 + 39) | — |
| Radio | 0 en la raíz; las esquinas las ponen la cabecera (arriba) y la leyenda (abajo) | `radius/8` |

**Alineación:** la cabecera, las filas y la leyenda ocupan todo el ancho de la tabla. Las columnas de la cabecera y de las filas coinciden porque comparten anchos, gaps y padding.

**Color y tipografía:** los de sus componentes. Filas impares (1, 3, 5…) con is-highlighted activado a mano. Los equipos sin zona usan `color/zone/none`, que se ve negro, y es lo esperado.

**Comportamiento:** las tres variantes son iguales; cada una solo elige la variante de device de la cabecera y de las filas. En móvil la tabla mide 1066 px porque la leyenda ocupa dos líneas.

---

## Pantallas

Tres marcos: standings/page/desktop-1440, standings/page/tablet-768 y standings/page/mobile-390. Cada uno apila page-header, page-main y page-footer con auto layout vertical, alto en Hug, padding 0, recorte activado y fondo color/background/page. La cabecera y el pie ocupan todo el ancho.

page-main contiene league-tabs y standings-table (que incluye la leyenda). Ancho en Fill, alto en Hug y gap 24 entre las pestañas y la tabla.

| Pantalla | Gap de la pantalla | page-main | Ancho de pestañas y tabla |
| --- | --- | --- | --- |
| Escritorio 1440 | 48 | Fill con ancho máximo 1000, centrado | 1000 |
| Tablet 768 | 36 | Fill, padding lateral 28 | 712 |
| Móvil 390 | 36 | Fill, padding lateral 16 | 358 |

En móvil, la leyenda ocupa dos líneas y la tabla mide 1066 px de alto en lugar de 1039. Hug lo absorbe.

Pestañas en móvil: Serie A queda cortada, como pista de desplazamiento, y Ligue 1 queda fuera del ancho visible. No hay prototipo de scroll en Figma por ahora; en el código serán desplazables en horizontal.

---

## Reglas de cambio

### Qué manda

Figma es donde se diseña y este archivo es donde queda escrito lo decidido. Si el código o Figma no coinciden con él, hay que averiguar cuál está bien y corregir el otro, en lugar de dejar los dos distintos.

| Dónde | Para qué sirve | ¿Se edita? |
| --- | --- | --- |
| Figma, archivo «proyectos-new» | Diseñar componentes, variables y pantallas | Sí, siempre lo primero |
| `docs/design-system.md` en GitHub | Documentación oficial | Sí, en una rama y con una PR |
| `src/index.css` y `src/components/` | Tokens y componentes en código | Sí, siguiendo este archivo |
| Página web de la documentación y copia en los archivos del proyecto de Claude | Copias de consulta, que pueden estar desfasadas | No |

### Orden de un cambio

1. **Figma:** haz el cambio en el componente o en la variable, no en una pantalla suelta.
2. **Documentación:** en una rama nueva creada desde `master`, actualiza la ficha o la tabla de tokens y añade una fila al registro.
3. **Código:** cambia el token en `src/index.css` o el componente en `src/components/`.
4. **Storybook:** actualiza la story si hace falta y compárala con Figma en escritorio, tablet y móvil.
5. **PR:** la documentación, el código y la story van en la misma PR. Revísala y fusiónala.

Si un paso no aplica, se salta. Por ejemplo, una corrección de texto en este archivo solo necesita los pasos 2 y 5.

### Normas

- Un cambio, una rama y una PR.
- No se inventan medidas ni tokens. Si algo no está comprobado en Figma, se escribe «por confirmar».
- En el código se usan los tokens, no valores sueltos. Si falta uno, primero se crea en Figma y se documenta aquí.
- Antes de renombrar o borrar un token, se busca dónde se usa y se cambia todo en la misma PR.
- Un componente nuevo entra con su ficha, siguiendo la plantilla de [Componentes](#componentes), y con su story.

## Registro de cambios

Una fila por cambio, con la más reciente arriba. Se anota lo que cambia en el diseño, en los tokens o en estas reglas, no las erratas.

| Fecha | Qué cambió | Por qué |
| --- | --- | --- |
| 27 dic 2026 | `league-tabs`: se añade Ligue 1 como quinta pestaña. En código, las pestañas siguen el orden de esta ficha y la app se abre en La Liga. | La app ya tenía cinco ligas y aquí constaban cuatro; además, el orden no coincidía. |
| 27 dic 2026 | `page-header`: el logo cambia con la liga activa y ocupa un área de 48 × 48. Imágenes de ESPN, salvo las de Serie A y Ligue 1. | En código el logo siempre decía «LALIGA», aunque la liga activa fuera otra. |
| 27 dic 2026 | `page-header`: el icono de la barra es el SVG de Figma (`page-header__sports-icon`), también en código. | El código usaba un emoji provisional (⚽), que cambia de aspecto según el sistema. |
| 27 dic 2026 | Reglas de cambio y registro. Este archivo pasa a ser la única versión que se edita. | Había varias copias que actualizar a mano y podían desfasarse. |
| 27 dic 2026 | `standings-table-header` y `standings-team-row`: documentado el gap entre la barra de zona y el #. | Faltaba en las fichas y hacía falta para el código. |
| 26 dic 2026 | `page-header`: propiedad `device`, ancho máximo de 1032 px y padding lateral de 16, 28 y 16. | Alinear el título y el logo con los bordes de la tabla. |
| 26 dic 2026 | Apartado «Alineación» en los 8 componentes. | Las fichas no decían cómo se alinea cada elemento. |
| 22 dic 2026 | Primera versión en GitHub, junto con los tokens en `src/index.css`. | Llevar el design system de Figma al código. |
