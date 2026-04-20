# Importar preguntas en Google Forms

Google Forms no tiene una importacion nativa de preguntas desde CSV. Para este proyecto, la forma mas limpia es usar `crear_google_form.gs`, que crea el formulario automaticamente con los campos y validaciones que espera `dashboard.html`.

## Opcion recomendada: Apps Script

1. Sube `plantilla_sheet.xlsx` a Google Drive.
2. Abre el archivo con Google Sheets y guardalo como Hoja de calculo de Google.
3. Revisa la pestana `jugadores`, que ya viene cargada con los nombres leidos desde `Listado jugadores.jpeg`.
4. En el Google Sheet, entra en `Extensiones > Apps Script`.
5. Pega el contenido de `crear_google_form.gs`.
6. Ejecuta la funcion `crearFormularioCobeerbar`.
7. Acepta permisos.
8. Vuelve al Sheet y abre la pestana `_form_info` para copiar la URL publica del formulario.

El script lee la pestana `jugadores` para rellenar el desplegable `¿Quién eres?`. Si no encuentra esa pestana, usa los jugadores de ejemplo del proyecto.

La columna `foto_url` de `jugadores` es opcional. Si pegas una URL publica de imagen, el dashboard la usa como avatar del jugador. Si queda vacia, muestra las iniciales.

## Paso importante despues de crear el Form

Al conectar respuestas, Google crea una pestana tipo `Respuestas de formulario 1`. Para que el dashboard la lea:

1. Revisa si existe una pestana `registros` de ejemplo.
2. Si solo contiene datos demo, borrala.
3. Renombra `Respuestas de formulario 1` a `registros`.

## CSV auxiliar

Tambien he dejado `google_forms_preguntas.csv` como banco de preguntas. Sirve para revisarlo en Excel/Sheets o usarlo con algun add-on de importacion de Google Forms, pero el CSV por si solo no se importa directamente en Google Forms.
