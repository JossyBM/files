# Portafolio TIC · TecNM Pachuca

Sitio web académico de **Introducción a las Tecnologías de la Información y Comunicación**.
Diseño institucional, responsive y sin dependencias externas. Incluye los siete PDFs
del curso integrados en su tema correspondiente.

## Estructura del proyecto

```text
files/
├── index.html                 Inicio
├── tema1.html                 Tema 1 · Conceptos básicos de las TIC
├── tema2.html                 Tema 2 · Software e IA
├── tema3.html                 Tema 3 · Redes, IP y acceso remoto
├── tema4.html                 Tema 4 · E-Commerce
├── assets/
│   ├── site.css               Estilos compartidos
│   ├── site.js                Navegación, PDFs y videos
│   ├── config.js              Configuración editable (Drive, YouTube, Google Sites)
│   ├── favicon.svg            Icono del sitio
│   └── pdf/
│       ├── tema1-conceptos-basicos-tic.pdf
│       ├── tema2-tipos-de-software.pdf
│       ├── tema2-herramientas-ia.pdf
│       ├── tema3-direcciones-ip.pdf
│       ├── tema3-escritorio-remoto-chrome.pdf
│       ├── tema3-spacedesk.pdf
│       └── tema4-ecommerce.pdf
└── backup-original/           Copia de los HTML originales
```

## PDFs integrados

| Etiqueta | Archivo | Página | Páginas |
|---|---|---|---|
| PDF 1 | Tema 4 E-Commerce | Tema 4 | 17 |
| PDF 2 | Escritorio Remoto de Chrome | Tema 3 | 13 |
| PDF 3 | SpaceDesk | Tema 3 | 9 |
| PDF 4 | Direcciones IP públicas, privadas y homologadas | Tema 3 | 8 |
| PDF 5 | Tema 2 · Herramientas de IA | Tema 2 | 27 |
| PDF 6 | Tema 2 · Tipos de software | Tema 2 | 10 |
| PDF 7 | Tema 1 · Conceptos básicos de las TIC | Tema 1 | 60 |

Cada tarjeta de PDF permite **abrir**, **descargar** y **ver una vista previa** dentro
de la misma página.

## Ver el sitio localmente

Abre `index.html` con doble clic. La navegación y los PDFs locales funcionan sin
servidor. Si tu navegador bloquea la vista previa de PDFs por seguridad, usa el botón
**Abrir PDF**.

Para una vista más parecida a producción puedes publicar la carpeta en GitHub Pages,
Netlify Drop o cualquier hosting estático.

## Publicar en Google Sites

Google Sites **no permite subir archivos HTML directamente**. La forma recomendada es
publicar esta carpeta en un hosting estático y luego insertarla en Sites.

### Opción A · Recomendada: publicar y embeber por URL

1. Publica la carpeta `files` en un hosting estático:
   - **GitHub Pages**: sube la carpeta a un repositorio y activa Pages.
   - **Netlify Drop**: arrastra la carpeta en <https://app.netlify.com/drop>.
2. Copia la URL pública de `index.html`.
3. En Google Sites: **Insertar → Insertar → Por URL**.
4. Pega la URL y ajusta el tamaño del bloque.
5. Repite el proceso para cada tema, o enlaza las páginas desde la navegación de Sites.

Si usas páginas separadas de Google Sites, pega sus URL en `assets/config.js`:

```js
paginas: {
  inicio: "https://sites.google.com/.../inicio",
  tema1: "https://sites.google.com/.../tema-1",
  tema2: "https://sites.google.com/.../tema-2",
  tema3: "https://sites.google.com/.../tema-3",
  tema4: "https://sites.google.com/.../tema-4"
}
```

Así la navegación interna del portafolio llevará a las páginas de tu sitio.

### Opción B · PDFs en Google Drive

Si prefieres no subir los PDFs al hosting:

1. Sube cada PDF a Google Drive.
2. Compártelo como **Cualquier persona con el enlace**.
3. Copia el ID del archivo (lo que está entre `/d/` y `/view`).
4. Pega los IDs en `assets/config.js`:

```js
pdfs: {
  tema1: "ID_DEL_PDF_7",
  software: "ID_DEL_PDF_6",
  ia: "ID_DEL_PDF_5",
  ip: "ID_DEL_PDF_4",
  chrome: "ID_DEL_PDF_2",
  spacedesk: "ID_DEL_PDF_3",
  ecommerce: "ID_DEL_PDF_1"
}
```

El sitio usará Drive automáticamente para abrir, descargar y previsualizar.

### Opción C · Código incrustado (iframe)

Google Sites permite **Insertar → Código incrustado**. Como el proyecto usa CSS, JS y
PDFs externos, primero publica la carpeta y luego pega un iframe apuntando a tu URL:

```html
<iframe
  src="https://TU-SITIO.github.io/index.html"
  title="Portafolio TIC"
  style="width:100%;height:1400px;border:0;"
  loading="lazy">
</iframe>
```

Cambia `https://TU-SITIO.github.io/index.html` por la URL real. Repite el bloque para
cada tema si quieres incrustarlos por separado.

> **Importante:** pegar todo el HTML directamente en el widget de Google Sites no es
> recomendable: el widget tiene límite de caracteres y no resuelve rutas relativas como
> `assets/site.css` o `assets/pdf/...`. Por eso se recomienda publicar primero y usar
> la URL o el iframe.

## Personalización rápida

### Cambiar un PDF

1. Coloca el nuevo archivo en `assets/pdf/`.
2. Actualiza la ruta en `assets/site.js` (objeto `PDFS`) o usa un ID de Drive en
   `assets/config.js`.

### Añadir videos de YouTube

En `assets/config.js`, escribe el ID del video (lo que va después de `v=`):

```js
videos: {
  t1a: "ID_DEL_VIDEO",
  t1b: "ID_DEL_VIDEO"
}
```

Si se deja vacío, se muestra un botón para buscar el tema en YouTube.

### Cambiar el docente o la institución

Busca el texto en los cinco archivos HTML (`Dr. Salvador Martínez Pagola`,
`Tecnológico Nacional de México`) y reemplázalo. También puedes ajustar los colores
institucionales en las variables `:root` de `assets/site.css`.

## Notas

- Los archivos originales están en `backup-original/` por si necesitas comparar o
  recuperar algo.
- El sitio usa HTML5, CSS3 y JavaScript sin frameworks ni fuentes externas.
- Los PDFs locales están incluidos en `assets/pdf/`; si publicas el sitio, súbelos
  junto con la carpeta `assets`.
- La vista previa de PDFs usa el visor nativo del navegador. Si el navegador la
  bloquea, el botón **Abrir PDF** siempre funciona.
