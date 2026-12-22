# 📋 InfoDoc CANTV — Registro de Progreso

> **INSTRUCCIÓN PARA EL AGENTE IA:** Al iniciar cualquier sesión de trabajo en este proyecto, leer este archivo COMPLETO antes de cualquier acción. Registrar TODOS los cambios realizados durante la sesión al final del documento bajo la sección correspondiente a la fecha.

---

## 🏢 ¿Qué es InfoDoc CANTV?

**InfoDoc** es una aplicación web informativa desarrollada con **Next.js 14** orientada a jubilados y personal activo de CANTV (empresa de telecomunicaciones venezolana). Su propósito es centralizar en un solo portal toda la información que necesitan los jubilados: nóminas, servicios de salud, trámites, beneficios, directorio de farmacias, emergencias médicas, biblioteca digital, y más.

El sistema también incluye un **chatbot de IA multicapa** (hasta 7 capas de respaldo) para responder preguntas frecuentes, y funciona como **PWA** (Progressive Web App) instalable en dispositivos móviles.

**URL de Producción:** Desplegado en Vercel (rama `main` → deploy automático)  
**Repositorio:** `https://github.com/leo2166/infodoc-cantv`  
**Ubicación Local:** `C:\Users\Lucidio\Proyectos\infodoc-cantv`

---

## 🛠️ Stack Tecnológico

| Tecnología | Uso |
|---|---|
| Next.js 14 (App Router) | Framework principal |
| TypeScript | Lenguaje |
| Tailwind CSS v4 + Shadcn/UI | Estilos y componentes |
| Vercel | Hosting y CI/CD |
| Google Gemini API | IA principal del chatbot |
| OpenRouter | IA de respaldo gratuita |
| Cloudflare R2 | Almacenamiento de archivos |

---

## 📁 Estructura de Rutas Principales

```
app/
├── page.tsx                    ← Pantalla principal / Home
├── informacion/
│   ├── fotos/                  ← Galería de información y documentos
│   ├── salud/                  ← Gerencia Servicios de Salud
│   │   ├── reembolsos/
│   │   ├── carta-aval/
│   │   ├── farmacantv/
│   │   └── citas-medicas/      ← NUEVO (31/10/2026)
│   ├── ghz/                    ← Gestión Humana Zulia
│   ├── atencion-jubilado/
│   ├── biblioteca/
│   ├── accionista/
│   └── ...
├── nomina/                     ← Cronograma de nóminas
├── farmacias/                  ← Directorio de farmacias (32+)
├── emergencias/
└── ...
components/
├── navigation.tsx
├── bootie-widget.tsx           ← Chatbot Bootie (COMENTADO - inactivo)
├── whatsapp-widget.tsx         ← Widget informativo WhatsApp (NUEVO 31/10/2026)
├── news-ticker.tsx
└── ...
```

---

## 📅 Historial de Cambios por Sesión

---

### Sesión: 22/12/2026

#### 📅 Actualización de Cronograma de Nómina Diciembre 2026 (Versión actualizada)
- **Motivo:** El usuario ingresó una versión actualizada del cronograma de pagos de diciembre 2026 (`public/CANTV_Cronograma_Diciembre_2026 (1).webp`, 2080x1800 px) para reemplazar al anterior (`/CANTV_Cronograma_122026.webp`) en `/nomina`.
- **Implementación técnica:**
  - Se creó una copia con nombre web seguro `public/CANTV_Cronograma_Diciembre_2026.webp` (137.6 KB) preservando el archivo original.
  - Se actualizó `app/nomina/page.tsx` para referenciar `/CANTV_Cronograma_Diciembre_2026.webp` (`width={2080}`, `height={1800}`, `priority`), manteniendo Enero 2027 (`/ENE2027.webp`) y los demás apartados intactos.
- **Archivos afectados:**
  - `public/CANTV_Cronograma_Diciembre_2026.webp` (creado para URL web segura)
  - `public/CANTV_Cronograma_Diciembre_2026 (1).webp` (suministrado por el usuario)
  - `app/nomina/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 18/12/2026

#### 🎅 Ambientación Navideña Automática en Inicio (Nieve + Santa 3D hasta el 6 de enero)
- **Motivo:** Solicitud del usuario para agregar nieve cayendo únicamente en la página de inicio y reemplazar temporalmente la mariposa 3D por un Santa Claus 3D en la misma esquina del menú, con retorno automático a la mariposa el 7 de enero (después del Día de Reyes).
- **Implementación técnica:**
  - Se generó una imagen 3D de Santa Claus, se eliminó el fondo con transparencia limpia y se optimizó a WebP (`public/santa-3d.webp`, ~23 KB).
  - Se creó `lib/seasonal.ts` con la función `isChristmasSeason()`, activa durante diciembre y hasta el 6 de enero inclusive (retorna `false` desde el 7 de enero).
  - Se creó `components/snowfall.tsx` usando `<canvas>` ligero (`pointer-events-none`, respetando `prefers-reduced-motion`) y se integró exclusivamente en `app/page.tsx`.
  - Se creó `components/santa-3d.tsx` con entrada 3D, balanceo en reposo e interacción festiva al tocarlo ("¡Jo, jo, jo!"), y se integró en `components/hero-menu.tsx` alternando automáticamente con `Butterfly3D`.
  - Se creó `components/christmas-audio.tsx` para reproducir `public/christmas-sleigh-santa-claus.mp3` (~9 segundos con desvanecimiento suave y botón flotante de silencio/repetición) únicamente en `app/page.tsx` durante la temporada navideña, activándose también al tocar a Santa 3D.
  - Se actualizó `public/sw.js` a `infodoc-v6` (y se omitió la caché en `localhost`) para invalidar cachés anteriores de PWA y asegurar la carga inmediata de los cambios.
- **Archivos afectados:**
  - `public/santa-3d.webp` (creado)
  - `public/sw.js` (modificado)
  - `lib/seasonal.ts` (creado)
  - `components/snowfall.tsx` (creado)
  - `components/santa-3d.tsx` (creado y conectado a `santa-cheer`)
  - `components/christmas-audio.tsx` (creado)
  - `components/hero-menu.tsx` (modificado)
  - `app/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 14/12/2026

#### 📅 Actualización de Cronograma Enero 2027 e Inclusión de Calendario de Feriados Bancarios 2027
- **Motivo:** Solicitud del usuario para sustituir el cronograma de pagos de enero 2027 actual (`/enero27.webp`) por `public/ENE2027.webp`, e incluir debajo de la distribución de la nómina el archivo `public/Calendario de Feriados Bancarios Venezuela 2027_page-0001.jpg` convertido a WebP.
- **Implementación técnica:**
  - Se verificaron las dimensiones de `public/ENE2027.webp` (2080x2028 px) y se actualizó `app/nomina/page.tsx` para reemplazar `/enero27.webp` por `/ENE2027.webp`.
  - Se convirtió `public/Calendario de Feriados Bancarios Venezuela 2027_page-0001.jpg` (1240x1754 px) a formato WebP optimizado (`public/calendario-feriados-bancarios-2027.webp`, ~178.8 KB).
  - Se agregó en `app/nomina/page.tsx` la sección «Calendario de Feriados Bancarios Venezuela 2027» debajo de «Distribución de la Nómina Actual».
  - Compilación verificada con éxito (`npm run build`).
- **Archivos afectados:**
  - `public/ENE2027.webp` (suministrado por el usuario)
  - `public/calendario-feriados-bancarios-2027.webp` (creado a partir de `Calendario de Feriados Bancarios Venezuela 2027_page-0001.jpg`)
  - `app/nomina/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 05/12/2026

#### 📅 Actualización de Cronograma de Nómina Diciembre 2026 (CANTV_Cronograma_122026)
- **Motivo:** El usuario suministró la versión actualizada del cronograma de pagos de diciembre 2026 (`public/CANTV_Cronograma_122026.png`) para sustituir al anterior (`diciembre26.webp`).
- **Implementación técnica:**
  - Se convirtió `public/CANTV_Cronograma_122026.png` (2080x1800 px, 239.4 KB) a formato WebP optimizado (`public/CANTV_Cronograma_122026.webp`).
  - Se actualizó `app/nomina/page.tsx` para referenciar `/CANTV_Cronograma_122026.webp` con sus dimensiones reales (`width={2080}`, `height={1800}`, `priority`), manteniendo Enero 2027 (`/enero27.webp`) en segundo lugar.
- **Archivos afectados:**
  - `public/CANTV_Cronograma_122026.webp` (creado)
  - `public/CANTV_Cronograma_122026.png` (suministrado por el usuario)
  - `app/nomina/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 01/12/2026

#### 📅 Actualización de Cronogramas de Nómina: Eliminación de Noviembre, Nueva Versión Diciembre 2026 e Inclusión de Enero 2027
- **Motivo:** Solicitud del usuario para retirar el cronograma de pagos de noviembre 2026 en `/nomina`, actualizar diciembre 2026 con `diciembre26.png` y agregar el cronograma de enero 2027 (`enero27.png`) inmediatamente después de diciembre 2026.
- **Implementación técnica:**
  - Se convirtió `public/diciembre26.png` (1080x1080 px) a formato WebP optimizado (`public/diciembre26.webp`, 64.1 KB).
  - Se convirtió `public/enero27.png` (1080x1080 px, 88.6 KB) a formato WebP optimizado (`public/enero27.webp`, 58.3 KB).
  - En `app/nomina/page.tsx`:
    - Se eliminó la tarjeta correspondiente a Noviembre 2026 (`/11moderno2.webp`).
    - Se actualizó Diciembre 2026 a `/diciembre26.webp` (1080x1080 px) como primera imagen con `priority`.
    - Se agregó Enero 2027 (`/enero27.webp`, 1080x1080 px) debajo de Diciembre 2026.
    - Se actualizó el título principal a «Nómina Cantv 2026 - 2027».
- **Archivos afectados:**
  - `public/diciembre26.webp` (creado)
  - `public/diciembre26.png` (suministrado por el usuario)
  - `public/enero27.webp` (creado)
  - `public/enero27.png` (suministrado por el usuario)
  - `app/nomina/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 23/11/2026

#### 📊 Inclusión del Análisis Financiero CANTV al 31/12/2025 en Documentos
- **Motivo:** El usuario suministró el documento PDF `analisis financiero Cantv al 31_12_2025.pdf` en `public/` y solicitó incluirlo en la última posición del apartado de Documentos (`/construccion`) con opción para leer en línea y descargar.
- **Implementación técnica:**
  - Se generó una copia segura para URL web `public/analisis-financiero-cantv-31-12-2025.pdf` manteniendo el archivo original.
  - Se añadió el documento en la última posición del array `documents` en `app/construccion/page.tsx` con flag `viewOnline: true`.
  - Utiliza el botón amarillo de la app («Leer en Línea o Descargar (PDF)») abriendo en visor nativo de navegador con opción a descarga.
- **Archivos afectados:**
  - `public/analisis-financiero-cantv-31-12-2025.pdf` (creado para URL web segura)
  - `public/analisis financiero Cantv al 31_12_2025.pdf` (documento original suministrado)
  - `app/construccion/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 18/11/2026

#### 📑 Inclusión del Reglamento de la Ley de Personas Adultas Mayores y Reordenamiento en Documentos
- **Motivo:** El usuario suministró el archivo PDF oficial del Reglamento de la Ley de Personas Adultas Mayores en `public/` y solicitó posicionarlo en el 1er lugar del apartado de Documentos (`/construccion`), moviendo al 2do lugar la Convención Colectiva Digital (`cc23-25.vercel.app`).
- **Implementación técnica:**
  - Se copió el archivo en `public/` a un nombre web seguro `public/ReglamentoLeyAdultosMayores.pdf` preservando el archivo original.
  - Se actualizó el array `documents` en `app/construccion/page.tsx` posicionando:
    1. **1º:** *Reglamento Ley Orgánica para la Atención y Desarrollo Integral de las Personas Adultas Mayores* (configurado con botón «Leer en Línea o Descargar (PDF)» para apertura directa en el visor del navegador con opción a descarga nativa).
    2. **2º:** *Convención Colectiva FETRATEL-CANTV 2023-2025 << DIGITAL >>* (acceso a web interactiva).
    3. **3º:** *Descargar Autorización Bolsa Alim.*
    4. **4º:** *Estatutos de AJUPTEL ZULIA*
    5. **5º:** *Convención Colectiva FETRATEL-CANTV 2023-2025 (PDF)*
  - Se configuró el comportamiento `viewOnline: true` para que el PDF se abra en una nueva pestaña del navegador en lugar de descarga forzada directa.
  - Se aplicó estilo amarillo institucional («amarillo piolín» `bg-yellow-400 hover:bg-yellow-500 text-black font-semibold`) al botón de lectura/descarga de la Ley.
  - Compilación verificada con éxito (`npm run build`).
- **Archivos afectados:**
  - `public/ReglamentoLeyAdultosMayores.pdf` (creado para URL web segura)
  - `public/REGLAMENTO DE LA LEY ORGÁNICA PARA LA ATENCIÓN Y DESARROLLO INTEGRAL DE LAS PERSONAS ADULTAS MAYORES.PDF` (documento original suministrado)
  - `app/construccion/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 08/11/2026

#### 📄 Integración de Versión Digital Web de Convención Colectiva (cc23-25.vercel.app)
- **Motivo:** Solicitud del usuario para agregar en la última posición del apartado de Documentos (`/construccion`) el enlace a la versión web digital interactiva de la Convención Colectiva FETRATEL-CANTV 2023-2025 (`https://cc23-25.vercel.app`), que cuenta con buscador rápido.
- **Implementación técnica:**
  - Se agregó el elemento a la lista de documentos en `app/construccion/page.tsx` con su título, descripción exacta solicitada y flag `isExternalWeb: true`.
  - Se configuró el botón de acceso para abrir en una nueva pestaña (`target="_blank"`, `rel="noopener noreferrer"`) asegurando que el usuario pueda volver fácilmente a InfoDoc.
  - Se integró un icono alusivo de enlace web/global y una nota aclaratoria para el retorno.
  - Se actualizó la descripción del documento PDF anterior para reemplazar «Contrato colectivo» por «Convención colectiva».
- **Archivos afectados:**
  - `app/construccion/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 06/11/2026

#### 📅 Actualización de cronograma de Nómina Noviembre 2026 (Versión 11moderno2)
- **Motivo:** El usuario suministró un nuevo diseño para el cronograma de pago de noviembre (`11moderno2.png`) que sustituye al anterior `11moderno`.
- **Proceso técnico:**
  - Conversión optimizada de `public/11moderno2.png` (1.87 MB, 1254x1254 px) a formato WebP (`public/11moderno2.webp` y `public/11moderno.webp`, 246 KB cada uno).
  - Actualización en `app/nomina/page.tsx` para referenciar `/11moderno2.webp` con sus dimensiones cuadradas reales (1254x1254).
- **Archivos afectados:**
  - `public/11moderno2.webp` (creado)
  - `public/11moderno.webp` (actualizado)
  - `app/nomina/page.tsx` (modificado)
  - `progreso.md` (actualizado)

---

### Sesión: 05/11/2026

#### 🦋 Integración de Elemento 3D: Mariposa Azul Morpho en la Pantalla Principal
- **Motivo:** Solicitud del usuario para agregar un elemento 3D sutil y elegante en la página de inicio que vuele y se pose sobre el contenedor de los 4 botones centrales (`HeroMenu`), utilizando como base visual exacta la imagen Morpho Azul suministrada por el usuario.
- **Respaldo previo:** Se creó el tag de snapshot `snapshot-pre-mariposa` en el commit `f46d078` para permitir reversión instantánea en caso necesario.
- **Implementación técnica:**
  - Componente: `components/butterfly-3d.tsx` (**NUEVO**).
  - Segmentación de imagen: Se tomó la imagen de referencia del usuario, se aisló el fondo blanco con anti-aliasing y se segmentaron anatómicamente en WebP (`public/butterfly-left.webp`, `public/butterfly-right.webp` y `public/butterfly-body.webp`), pesando menos de 45 KB en total.
  - Técnica: CSS 3D (`preserve-3d`, planos de alas independientes montadas en bisagras `rotateY` con aleteo físico y perspectiva de 1200px).
  - Trayectoria: Entra volando con curvas suaves en 3D, aleteo dinámico y sombra proyectada, y se posa sobre la esquina superior derecha del contenedor de los 4 botones centrales.
  - Interactividad: Una vez posada, realiza una respiración suave con aleteos pausados. Al tocarla o hacer click sobre ella, se asusta temporalmente, hace un pequeño vuelo y vuelve a posarse.
  - Integración: Vinculada de forma relativa y no invasiva dentro de `components/hero-menu.tsx`.
- **Archivos modificados/creados:**
  - `components/butterfly-3d.tsx` (creado)
  - `components/hero-menu.tsx` (modificado)
  - `public/butterfly-left.webp`, `public/butterfly-right.webp`, `public/butterfly-body.webp` (creados)
  - `PROJECT_MEMORY.md` y `progreso.md` (actualizados)
- **Commit y Despliegue:** `5bd3767` desplegado con éxito en Vercel.

#### 🎨 Unificación del color Rojo en Emergencias Médicas
- **Motivo:** Homogeneizar el tono de rojo entre el botón del menú central (`HeroMenu`) y el acceso rápido inferior (`Accesos Rápidos`).
- **Ajuste:**
  - Ambos elementos ahora comparten exactamente la misma escala: `red-600` (`#DC2626`) en modo claro y `red-500` (`#EF4444`) en modo oscuro.
- **Archivos modificados:**
  - `components/hero-menu.tsx`
  - `app/page.tsx`

---

### Sesión: 03/11/2026

#### 📅 Actualización de cronograma de Nómina Noviembre 2026
- **Motivo:** El usuario entregó una nueva imagen PNG con el cronograma de pago de noviembre 2026 actualizado.
- **Imagen recibida:** `public/nomina 03112026.png` (258 KB, 1999x1545 px).
- **Proceso:**
  - Se convirtió la imagen a formato WebP (calidad 85%) usando `sharp` → `public/11nov.webp` (146 KB).
  - Se actualizaron las dimensiones en `app/nomina/page.tsx` (width: 1999, height: 1545) para reflejar la resolución real.
- **Archivos modificados:**
  - `public/11nov.webp` (reemplazado)
  - `app/nomina/page.tsx` (dimensiones de imagen de noviembre)
- **Commit:** `96820d9`

#### 🗑️ Eliminación del cronograma de Octubre 2026
- **Motivo:** Ya estamos en noviembre, el cronograma de octubre está vencido.
- **Cambios:**
  - `app/nomina/page.tsx`: Se eliminó el bloque de imagen de octubre (`/10oct.webp`) y se asignó `priority` a noviembre por ser ahora la primera imagen.

---

### Sesión: 01/11/2026

#### 🎨 Ajustes visuales en Autorización de Retiro de Bolsa (`/documentos/autorizacion-bolsa`)
- **Motivo:** Mejorar el contraste y legibilidad en la sección "Datos del Titular": el título era oscuro y los recuadros eran rosados. Se solicitó cambiar el título a amarillo piolín y los recuadros a amarillo.
- **Cambios realizados:**
  - `app/documentos/autorizacion-bolsa/page.tsx`:
    - Título `"Datos del Titular"`: Adaptativo por tema. En modo oscuro amarillo piolín brillante (`dark:text-[#FFE600]`) y en modo claro ámbar dorado de alto contraste (`text-amber-600`) para legibilidad óptima sobre fondo blanco.
    - Recuadros de entrada (inputs) de Titular: Cambiados de fondo rosa/borde rojo (`bg-[#FFF5F5] border-red-200`) a amarillo (`border-2 border-yellow-400 bg-[#FEFCE8] dark:bg-yellow-950/20`), ofreciendo tono crema suave con borde amarillo en modo claro y fondo oscuro con borde amarillo en modo oscuro.
    - Los campos de "Datos del Autorizado" se mantuvieron intactos según lo indicado.

---

### Sesión: 31/10/2026

#### 🆕 Nueva página: Citas Médicas (`/informacion/salud/citas-medicas`)
- **Problema:** La tarjeta "Citas médicas" en la galería de Servicios de Salud apuntaba directamente a un archivo JPG estático (`/infodoc_citas_medicas.jpg`) en lugar de tener una página propia con la misma estructura de navegación que las demás tarjetas.
- **Solución:** Se creó `app/informacion/salud/citas-medicas/page.tsx` con:
  - La misma estructura visual que `carta-aval`, `reembolsos` y `farmacantv`.
  - Imagen optimizada en WebP (`/infodoc_citas_medicas.webp`).
  - Botón para descargar el PDF (`/Citas Medicas.pdf`).
  - **Navegación en 3 niveles:** Volver a Servicios de Salud → Volver a la Galería → Volver al Inicio.
- **Archivos modificados:**
  - `app/informacion/salud/page.tsx` (href corregido: `.jpg` → `/citas-medicas`)
  - `app/informacion/salud/citas-medicas/page.tsx` (**CREADO**)

#### 🔧 Estandarización de navegación en tarjetas de Salud
- **Problema:** Las páginas `reembolsos`, `carta-aval` y `farmacantv` solo tenían dos botones de navegación: "Volver a Servicios de Salud" y "Volver al Inicio". Faltaba el botón intermedio "Volver a la Galería".
- **Solución:** Se agregó el botón "Volver a la Galería" (`/informacion/fotos`) a las 3 páginas, dejando la barra de navegación consistente en toda la sección de Salud.
- **Archivos modificados:**
  - `app/informacion/salud/reembolsos/page.tsx`
  - `app/informacion/salud/carta-aval/page.tsx`
  - `app/informacion/salud/farmacantv/page.tsx`
- **Commit:** `3c01215`

#### 🔄 Reemplazo del chatbot Bootie por widget informativo de WhatsApp
- **Motivo:** El chatbot Bootie fue descontinuado de la pantalla principal temporalmente. En su lugar se solicitó mostrar información de contacto por WhatsApp de forma estática.
- **Cambios:**
  - `app/page.tsx`: Se comentó `<BootieWidget />` y su importación. Se agregó `<WhatsAppWidget />`.
  - `components/whatsapp-widget.tsx` (**CREADO**): Widget flotante fijo en esquina inferior derecha con:
    - Texto informativo: *"Envía la palabra hola al 0412-1024405"*, con la palabra **"hola"** en verde WhatsApp (`#25D366`).
    - Icono circular verde con logo oficial de WhatsApp.
    - **Elementos 100% estáticos e informativos:** Sin links ni redirecciones, con `pointer-events-none` tanto en PC como en móviles.
- **Commits:** `e41f8b7` (versión inicial) → `6abf272` (versión estática) → `59693b7` (estilo verde) → texto actualizado a *"Envía la palabra hola al 0412-1024405"*.

#### ⚙️ Creación del System Prompt Permanente (`GEMINI.md`)
- **Motivo:** Garantizar que cualquier agente de IA en sesiones futuras lea obligatoriamente `progreso.md` al iniciar y registre cualquier avance o cambio antes de cerrar la sesión.
- **Archivo creado:** `GEMINI.md` en la raíz del repositorio, configurado como regla de workspace de Antigravity.

#### ✅ Estado final de sesión
- Build de producción: ✅ Exitoso (42 páginas generadas estáticamente)
- Todos los cambios desplegados en producción vía Git push a `origin/main`
- Commits relevantes de la jornada: `3c01215`, `e41f8b7`, `6abf272`, `d75e3fe`, `59693b7`, `62d011d`.

---

### Sesiones anteriores (resumen de PROJECT_MEMORY.md)

| Fecha | Cambio |
|---|---|
| 20/01/2026 | Fix selector de tema en móvil (Radix UI + eventos táctiles) |
| 23/01/2026 | Fix chat DeepSeek + estrategia doble capa IA |
| 24/01/2026 | Arquitectura 4 capas de IA (DeepSeek→Gemini→OpenRouter→Local) |
| 26/01/2026 | Recuperación de emergencia de producción (git reset --hard) |
| 28/01/2026 | Integración del chatbot Bootie como widget flotante |
| 28/01/2026 | Sistema RAG, consistencia de chat, base de conocimientos JSON |
| 28/01/2026 | Panel admin `/admin/upload` para carga de documentos DOCX |
| 31/01/2026 | Fix bug `message` → `lastMessage` en Bootie + reorden capas IA |
| 04/02/2026 | Cintillo noticiero (news-ticker) + fix duplicación de layout |
| 08/02/2026 | Actualización nómina Feb-Mar-Abr 2026 en formato WebP |
| 03/06/2026 | Eliminación visualización nómina Mayo 2026 (obsoleta) |
| 27/09/2026 | Diagnóstico y restauración capas IA (Gemini 2.5/3.8 + OpenRouter Free) |
| 08/10/2026 | Agregadas 31 farmacias nuevas con soporte de doble número |

---

## 🔑 Variables de Entorno (`.env.local`)

| Variable | Descripción | Estado |
|---|---|---|
| `GEMINI_API_KEY` / `GOOGLE_API_KEY` | Chat principal | ✅ Activa |
| `OPENROUTER_API_KEY` | Respaldo gratuito IA | ✅ Activa |
| `GROQ_API_KEY` | Respaldo Llama | ⚠️ Bloqueo geográfico Venezuela |
| `DEEPSEEK_API_KEY` | DeepSeek | ⚠️ Sin saldo |
| `CLOUDFLARE_R2_*` | Almacenamiento archivos | ✅ Activa |

---

## 🚦 Estado del Proyecto

| Módulo | Estado |
|---|---|
| Pantalla principal | ✅ Operativa |
| Galería de documentos | ✅ Operativa |
| Servicios de Salud (4 subsecciones) | ✅ Operativas |
| Nómina | ✅ Operativa |
| Farmacias (32+ registros) | ✅ Operativa |
| Chatbot Bootie | 🔴 Comentado / Inactivo |
| Widget WhatsApp informativo | ✅ Activo (estático) |
| Chat IA principal | ✅ Operativo (multicapa) |
| PWA (instalable) | ✅ Operativa |
| Admin Upload docs | ✅ Operativo |

---

## 📌 Tareas Técnicas Pendientes (Backlog de Optimización)

- [ ] **Tarea 1: Limpieza del endpoint de administración (`/api/admin/upload`)**
  - Desacoplar la dependencia local a `../bootie-dev` que no existe en el entorno Serverless de Vercel.
- [ ] **Tarea 2: Consolidación y unificación del Chat IA**
  - Unificar `/api/chat`, `/api/chat-deepseek` y `/api/chat-bootie` en un flujo modular (`lib/ai-cascade.ts`).
- [ ] **Tarea 3: Optimización de timeouts y resiliencia en Vercel**
  - Ajustar tiempos máximos de espera por capa y evaluar `maxDuration` para evitar errores 504.
- [ ] **Tarea 4: Depuración de scripts temporales**
  - Reorganizar o limpiar scripts de prueba `test-*.js` en desuso fuera de la raíz.


