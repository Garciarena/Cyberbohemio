# PROJECT_CONTEXT — CyberBohemio

> Documento de referencia para cualquier sesión de Claude Code.
> Contiene identidad, dirección estética, tokens, tipografías, estructura y reglas de trabajo.
> Generado: 2026-06-21 | Proyecto: Z:\Cyberbohemio

---

## 1. Identidad

| Campo | Valor |
|---|---|
| Marca | CyberBohemio |
| Subtítulo | Un archivo cultural de Pedro Garciarena. |
| Fundador | Pedro Garciarena — desarrollador de software, músico, dibujante y diseñador. Buenos Aires, Argentina. |
| Concepto | Plataforma creativa que acompaña a músicos, bandas y proyectos culturales en la construcción de su identidad: desde la idea hasta su presentación al mundo. |
| Servicios | Producción musical · Dirección conceptual · Diseño visual · Portadas de álbumes · Flyers y afiches · Canvas para Spotify · Registro audiovisual · Ilustración · Sitios web para artistas · Tecnología y experiencias digitales |

---

## 2. Dirección estética

**Debe sentirse como:** archivo cultural vivo, estudio creativo independiente, publicación cultural contemporánea, laboratorio creativo, espacio de documentación artística. Cercano a recitales, teatros independientes, afiches culturales, cuadernos de proceso, papel envejecido, fotografía documental.

**No debe sentirse como:** SaaS, startup, dashboard, agencia de marketing, consultora, página corporativa, cyberpunk exagerado, estética gamer/hacker.

**Regla de lectura:** más "Bohemio" que "Cyber". La tecnología aparece como herramienta; la cultura es la protagonista. Sin glows neón, sin brillos tipo HUD, sin iconografía gamer. Preferir texturas de papel, archivo y documentación analógica.

---

## 3. Paleta y Design Tokens

### Colores base

| Token | Hex | Significado conceptual |
|---|---|---|
| `#F2EFC2` | `papel` | papel, archivo, soporte físico |
| `#F2C12E` | `luz` | luz, foco, escenario |
| `#F29829` | `energía` | energía, movimiento, cultura viva |
| `#590C0C` | `teatro` | profundidad, teatro, música |
| `#260E0C` | `sombra` | sombra, noche, base visual |

### Dark Mode (estado por defecto)

```css
--bg:           #260E0C;
--bg-elevated:  #590C0C;
--bg-elevated-2:#3D0F0D;
--text:         #F2EFC2;
--text-dim:     rgba(242,239,194,.64);
--text-faint:   rgba(242,239,194,.38);
--accent:       #F2C12E;        /* accent primario */
--accent-ink:   #260E0C;        /* texto sobre fondos accent */
--accent-2:     #F29829;        /* accent secundario */
--accent-2-ink: #260E0C;
--meta:         #B7AD92;        /* metadata: REC, timecode, coordenadas, nombres de archivo */
--line:         rgba(242,239,194,.16);
--line-soft:    rgba(242,239,194,.08);
```

### Light Mode (vía `[data-theme="light"]`)

```css
--bg:           #F2EFC2;
--bg-elevated:  #FFF9E8;
--bg-elevated-2:#F2EAC9;
--text:         #260E0C;
--text-dim:     rgba(38,14,12,.7);
--text-faint:   rgba(38,14,12,.46);
--accent:       #590C0C;        /* en light: rojo teatro (el dorado no tiene contraste sobre papel) */
--accent-ink:   #FFF9E8;
--accent-2:     #F29829;        /* igual en ambos modos */
--accent-2-ink: #260E0C;
--meta:         #6B6248;        /* más oscuro para leerse sobre papel claro */
--line:         rgba(38,14,12,.16);
--line-soft:    rgba(38,14,12,.08);
```

### Persistencia del tema

```js
localStorage.key: 'cyberbohemio-theme'
// valores: 'dark' (default) | 'light'
// siempre con try/catch
```

### Colores fijos (no-var)

Zonas que siempre tienen fondo oscuro (hero, overlays de galería, archive-tags sobre imágenes) usan colores **fijos**, no variables, para que no se rompan en light mode:

- Texto: `#F2EFC2`
- Metadata: `#B7AD92` o `#C9BFA4`

---

## 4. Color de Metadata (`--meta`)

Reservado **exclusivamente** para la capa "archivo/sistema": indicadores REC, timecodes, coordenadas GPS, nombres de archivo, números de sección (`ARCHIVO_02 / 07`), contadores de reel (`01/04`), firmas tipo sello, crédito de footer.

**No usar para:** labels de formulario, nav, ni texto de UI normal (usar `--text-dim` / `--text-faint`).

**Indicador REC:** pulso de opacidad simple (`opacity` entre .4 y 1 en ~2.4s). Sin `box-shadow` de brillo — no es un glow neón, es una luz piloto de cámara analógica.

---

## 5. Tipografías

| Fuente | Uso | CDN |
|---|---|---|
| **Clash Display** | Títulos y display | `https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap` |
| **Inter** | Texto de cuerpo | Google Fonts |
| **JetBrains Mono** | Metadata técnica: timestamps, coordenadas, REC, eyebrows, labels técnicos en mayúsculas | Google Fonts |

---

## 6. Estructura de secciones

### Header (fijo)
- Marca: `CYBERBOHEMIO`
- Nav: Archivo · Registro · Identidades · Sobre
- Toggle tema (ícono sol/luna)
- Botón "Contacto"
- Mobile: menú hamburguesa a pantalla completa
- Scroll: header se vuelve sólido (`--bg`) después de hacer scroll

### 1. Hero (`#top`, 100vh)
- Video en loop de Pexels con overlay gradiente cálido (`#260E0C` / `#3D0F0D`, nunca negro puro)
- Elementos de metadata fija: indicador REC + punto pulsante · timecode corriendo (`HH:MM:SS` desde carga) · coordenadas `34.6037° S · 58.3816° W` · nombre de archivo `CYBERBOHEMIO_REEL_001.MOV`
- Kicker: "CyberBohemio. Un archivo cultural de Pedro Garciarena."
- Título H1: "Desarrollo identidades para músicos, bandas y proyectos culturales."
- Bajada: texto sobre el acompañamiento creativo
- Chips de servicios: Producción musical · Dirección conceptual · Portadas de álbumes · Flyers y afiches · Canvas para Spotify · Registro audiovisual · Sitios web para artistas
- CTAs: "Iniciar un proyecto" / "Ver el archivo"

### 2. Acompañamiento creativo (`#acompanamiento`)
- Título + texto sobre acompañar proyectos desde la idea hasta la puesta en escena
- Lista de disciplinas
- Galería horizontal con scroll de fotos de Pexels (tags tipo archivo: `REC_0XX · CATEGORÍA`)

### 3. Registro audiovisual (`#registro`)
- Título + texto con mirada documental
- Subtexto poético: "No busco registrar únicamente lo que ocurre. Busco registrar la atmósfera que lo rodea."
- Reel horizontal de 4 cards: Ensayos · Conciertos · Backstage · Documental
  - Cada card inactiva: filtro gris/desaturado
  - Hover/foco: se quita el filtro y se reproduce el video

### 4. Identidades visuales (`#identidades`)
- Título + texto sobre sistemas visuales
- Galería horizontal editorial de tamaños variados (no grid corporativo)

### 5. Archivo (`#archivo`)
- Grid editorial de 5 categorías: Música · Dibujo · Registro · Código · Diseño
- Cada celda: foto de fondo desaturada · número de archivo (`ARCH_01`...`ARCH_05`) en `--meta` · título · descripción breve
- Hover: título se enciende en `--accent-2`

### 6. Sobre Pedro (`#sobre`)
- Bio completa
- Firma tipo sello en `--meta`: "P. Garciarena — Buenos Aires, AR · CyberBohemio"

### 7. Contacto (`#contacto`)
- Título: "Hablemos."
- Formulario: Nombre · Email · Proyecto · Mensaje
- Inputs estilo subrayado editorial (sin bordes redondeados gruesos tipo SaaS)
- Botón: "Enviar consulta"
- Redes sociales: Instagram · Spotify · YouTube · LinkedIn · GitHub (links `#` por ahora)
- Sin backend: manejo placeholder en JS

### Footer
- Crédito en `--meta` / color fijo si aplica

---

## 7. Recursos Pexels

### Videos

| Uso | URL |
|---|---|
| Hero / loop principal | `https://videos.pexels.com/video-files/8040193/8040193-uhd_2732_1440_25fps.mp4` |
| Reel "Conciertos" | `https://videos.pexels.com/video-files/3657607/3657607-hd_1920_1080_30fps.mp4` |
| Reel "Ensayos" | `https://videos.pexels.com/video-files/5657829/5657829-uhd_2732_1440_25fps.mp4` |
| Reel "Documental" | `https://videos.pexels.com/video-files/8089229/8089229-uhd_2732_1440_25fps.mp4` |

### Fotos (patrón `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=ANCHO`)

| ID | Descripción | Uso sugerido |
|---|---|---|
| `2263435` | concierto, luces de escenario y multitud | hero placeholder, galería |
| `8198136` | estudio de grabación, mesa de mezcla | acompañamiento |
| `435840` | guitarra eléctrica, manos en B/N | galería |
| `32203196` | boceto/dibujo a lápiz | Archivo → Dibujo |
| `1870438` | camarógrafo filmando un concierto | Registro |
| `4132321` | calle nocturna con neón | galería |
| `34796689` | cámara de fotos analógica vintage | galería |
| `6782324` | multitud en recital nocturno | galería |
| `27573377` | pared de discos de vinilo coloridos | galería |
| `21821336` | discos de vinilo retro en pared | Archivo → Música |
| `18867525` | calle nocturna con lluvia y neón | galería |
| `6875113` | vinilos colgados en pared, B/N | galería |
| `3661650` | siluetas en escenario nocturno | galería |
| `2167382` | músicos en escenario con focos de colores | galería |
| `1495` | cámara analógica vintage | Archivo → Registro |
| `28993080` | manos tipeando teclado, luz azul | Archivo → Código |
| `20539864` | micrófonos y luces de escenario en B/N | Backstage |

---

## 8. Estructura de archivos

```
Z:\Cyberbohemio
├── index.html          — estructura semántica de las 7 secciones + header + footer
├── styles.css          — design tokens, dark/light, componentes, responsive
├── app.js              — toggle tema (localStorage), menú mobile, scroll header,
│                         timecode hero, filtro reel, formulario placeholder
├── README.md
├── .gitignore
├── PROJECT_CONTEXT.md  — este archivo
└── assets/
```

**Regla:** sin CSS ni JS inline en el HTML, salvo casos puntuales. Todo el sistema de diseño en `styles.css`. Toda la lógica en `app.js`.

---

## 9. Reglas de trabajo

1. **No generar wireframes ni documentación de UX.** Ir directo a la implementación visual terminada.
2. **No duplicar archivos.** Siempre trabajar sobre `index.html`, `styles.css`, `app.js`.
3. **Confirmación antes de cualquier cambio destructivo** (sobrescribir contenido existente, borrar, cambios irreversibles).
4. **Placeholders reales de Pexels** (fotos y videos). Nunca inventar URLs ni usar stock corporativo.
5. **Responsive obligatorio:** desktop · tablet · mobile.
6. **Accesibilidad básica:** foco visible, `prefers-reduced-motion` respetado, contraste correcto en ambos modos.
7. **Colores fijos** para zonas que siempre tienen fondo oscuro (hero, overlays de galería): no usar variables `--text` / `--meta` crudas.
8. El indicador REC: pulso de opacidad, **sin** `box-shadow` de brillo.
