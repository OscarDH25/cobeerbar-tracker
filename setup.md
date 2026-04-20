# Cobeerbar Tracker · Setup técnico

Guía para **ti** (el ingeniero de la familia). Tu hermano no hace nada de esto — él recibe los links finales. Tiempo total estimado: **45 minutos**.

---

## Lo que tienes ahora mismo

En la carpeta del proyecto hay 4 archivos:

| Archivo | Qué es |
|---|---|
| `dashboard.html` | La web del equipo. Ya funciona en modo demo. |
| `plantilla_sheet.xlsx` | Plantilla para el Google Sheet (base de datos). |
| `guia_mister.html` | Manual de uso para tu hermano. Ya listo. |
| `SETUP.md` | Este archivo. |

Opcional: `escudo.jpeg` — pon el logo real del club aquí (misma carpeta). Si no existe, el dashboard usa un emoji de cerveza.

---

## Paso 1 — Crear el Google Sheet (5 min)

1. Entra a [drive.google.com](https://drive.google.com).
2. Arrastra `plantilla_sheet.xlsx` a Drive.
3. Click derecho sobre el archivo subido → **Abrir con** → **Hojas de cálculo de Google**.
4. En Sheets: menú **Archivo** → **Guardar como Hojas de cálculo de Google**. Esto convierte el XLSX a formato nativo. Puedes borrar el `.xlsx` original.
5. Abre la pestaña `_leeme` del Sheet y sigue las instrucciones que hay ahí.
6. Ve a la pestaña `jugadores` y **revisa que los jugadores reales estén bien cargados**. Mantén los IDs `j01`, `j02`, etc. No cambies las cabeceras.
7. Opcional: en la columna `foto_url`, pega una URL pública de foto para cada jugador. Si está vacía, el dashboard usa sus iniciales.

**Compartir el Sheet:**

7. Arriba a la derecha, botón azul **Compartir**.
8. En "Acceso general" cambia a **Cualquier persona con el enlace** → rol **Lector**.
9. Copia el enlace.

**Sacar el SHEET_ID:**

El enlace se ve así: `https://docs.google.com/spreadsheets/d/AQUI_VA_EL_ID_LARGO/edit?usp=sharing`

Copia la parte entre `/d/` y `/edit`. Es el **SHEET_ID**. Guárdalo.

---

## Paso 2 — Crear el Google Form (10 min)

1. Entra a [forms.google.com](https://forms.google.com) → **Formulario en blanco**.
2. Título: **Cobeerbar · Registro semanal**.
3. Descripción: *"Rellena esto una vez por semana. Tarda 1 minuto."*

Añade estas **8 preguntas** en este orden exacto:

| # | Pregunta | Tipo | Obligatorio |
|---|---|---|---|
| 1 | ¿Quién eres? | **Desplegable** con nombres (`Pedro Luis Álvaro Seco`, `Antonio Bonilla`, etc. — los mismos que pusiste en la pestaña `jugadores` del Sheet, formato `Nombre + espacio + Apellido`) | Sí |
| 2 | ¿Qué semana reportas? | **Texto corto** con validación regex: `20\d\d-W\d\d` · texto ayuda: *"Formato: 2026-W17"* | Sí |
| 3 | Peso actual (kg) | **Respuesta corta** · validación: número · opcional | No |
| 4 | Pasos totales de la semana | **Respuesta corta** · validación: número > 0 | Sí |
| 5 | Entrenos de gym esta semana | **Respuesta corta** · validación: número entre 0 y 20 | Sí |
| 6 | Otros entrenos (pádel, bici, etc.) | **Respuesta corta** · validación: número entre 0 y 20 | Sí |
| 7 | Km corridos esta semana (según Strava) | **Respuesta corta** · validación: número ≥ 0 | Sí |
| 8 | Notas (opcional) | **Párrafo** | No |

> Validación de campos numéricos: en cada pregunta clickas los 3 puntos abajo a la derecha → **Validación de respuesta** → Número.

**Conectar al Sheet:**

4. Arriba del Form: pestaña **Respuestas** → icono de Sheets (verde) → **Seleccionar hoja de cálculo existente** → elige el Sheet que creaste en el Paso 1.
5. Google creará una nueva pestaña llamada `Respuestas de formulario 1` en tu Sheet.
6. **Importante — en el Sheet:**
   - Borra la pestaña `registros` (la de ejemplo que venía en la plantilla).
   - Renombra la pestaña `Respuestas de formulario 1` a `registros`. Click derecho sobre la pestaña → **Cambiar nombre**.

**Sacar el link público del Form:**

7. Arriba del Form, botón **Enviar** → icono de link → **Acortar URL**. Copia el link corto. Este es el que van a usar los jugadores.

---

## Paso 3 — Configurar el dashboard (2 min)

1. Abre `dashboard.html` con tu editor (VSCode, Notepad++, lo que sea).
2. Busca la línea 556 aprox:
   ```js
   const CONFIG = {
     SHEET_ID: '',  // ← PEGAR AQUÍ EL ID DEL SHEET
   ```
3. Pega el SHEET_ID que sacaste en el Paso 1 entre las comillas.
4. Guarda.
5. Abre `dashboard.html` con doble click. Si todo está bien verás un banner verde "✓ Conectado a Google Sheet" arriba.
   - Si ves un banner rojo: el Sheet no está compartido correctamente. Vuelve al Paso 1.6.
   - Si ves un banner amarillo de "Demo": no has pegado bien el SHEET_ID.

---

## Paso 4 — Pon el escudo real (1 min)

1. Descarga el logo del club (el del Instagram o donde esté).
2. Guárdalo como **`escudo.jpeg`** en la misma carpeta que `dashboard.html`.
3. Refresca. El escudo aparecerá en el header y en la guía del míster.

Si lo llamas diferente (ej. `logo.png`), edita `dashboard.html` y `guia_mister.html` buscando `escudo.jpeg` y cambiándolo por el nuevo nombre.

---

## Paso 5 — Subir el dashboard a internet (10 min)

Para que el equipo lo vea desde el móvil necesitamos una URL pública. Lo más rápido es **Vercel drag-and-drop**:

1. Entra a [vercel.com/signup](https://vercel.com/signup) y regístrate con GitHub o email. **Gratis, sin tarjeta**.
2. Una vez dentro, click en **Add New... → Project**.
3. Scroll hacia abajo hasta **"Deploy without a template"** o arrastra la carpeta completa del proyecto a la zona de drop.

**Alternativa más simple aún:**

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta entera (con `dashboard.html`, `guia_mister.html`, `escudo.jpeg`) al recuadro.
3. En 10 segundos te da una URL tipo `random-name-123.netlify.app`.
4. Puedes renombrarla en "Site settings" → "Change site name" a algo como `cobeerbar.netlify.app`.
5. El dashboard quedará en: `https://cobeerbar.netlify.app/dashboard.html`
6. La guía del míster en: `https://cobeerbar.netlify.app/guia_mister.html`

**Recomendado: Netlify**. Más simple, sin necesidad de CLI ni configuración.

---

## Paso 6 — Probar end-to-end (5 min)

1. Abre el link público del dashboard en el móvil. Debe cargar con banner verde.
2. Rellena el Form con datos tuyos de prueba.
3. Espera 30 segundos. Refresca el dashboard. Tu registro debe aparecer en el ranking.
4. Si no aparece: puede ser cache del navegador. Hard refresh (Ctrl+Shift+R).
5. Entra al Sheet, pestaña `eventos`, añade una fila de prueba (un premio para un jugador). Refresca el dashboard. Debe aparecer en la pestaña "Muro".

---

## Paso 7 — Entregar a tu hermano

Cuando los 6 pasos anteriores funcionen, pásale esto **por WhatsApp**:

```
Tracker del equipo listo. Léete el manual primero:
📖 https://cobeerbar.netlify.app/guia_mister.html

Tu panel de control (para multas y premios):
📊 [ENLACE AL GOOGLE SHEET]

Dashboard del equipo (lo que verán los jugadores):
🌐 https://cobeerbar.netlify.app/dashboard.html

Link del Form para los jugadores:
📝 [ENLACE CORTO DEL FORM]

Cuando lo tengas claro arrancamos. Cualquier duda, llámame.
```

---

## Problemas comunes

**"El dashboard dice ❌ No se pudo leer el Google Sheet"**
→ El Sheet no está compartido bien. Vuelve a compartir con "Cualquiera con el enlace" y rol "Lector".

**"El ranking sale vacío pero el Sheet tiene datos"**
→ Los nombres de jugadores en el Form no coinciden con la pestaña `jugadores`. El dropdown del Form debe tener los nombres exactos como están en `jugadores` (nombre + espacio + apellido).

**"La pestaña registros no existe"**
→ Al conectar el Form, Google crea una pestaña con otro nombre. Hay que renombrarla a `registros` (ver Paso 2.6).

**"Un jugador aparece duplicado"**
→ Strava y el Form se están duplicando. No pasa: el dashboard solo lee del Form. Strava sirve como verificador humano (tu hermano audita).

**"Quiero cambiar el sistema de puntos"**
→ Busca en `dashboard.html` la función `calcularPuntos`. Los pesos están comentados ahí. Cambia los números, guarda, re-sube a Netlify (arrastra la carpeta otra vez).

---

## Mantenimiento a largo plazo

- Tu hermano añade jugadores: edita la pestaña `jugadores` del Sheet. Listo.
- Un jugador deja el equipo: en la pestaña `jugadores`, cambia su columna `activo` a `NO`. Se queda en el histórico pero fuera del ranking.
- Un jugador quiere foto: sube una imagen a una URL pública y pégala en `jugadores.foto_url`. Si no hay foto, se muestran sus iniciales.
- Nueva temporada: duplica el Sheet actual como archivo, vacía la pestaña `registros`, cambia el título. Sigue la misma URL del dashboard apuntando al nuevo SHEET_ID.
