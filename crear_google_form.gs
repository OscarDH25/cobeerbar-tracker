/**
 * Cobeerbar Tracker - Generador de Google Form
 *
 * Uso recomendado:
 * 1. Sube plantilla_sheet.xlsx a Google Drive y conviertela a Google Sheets.
 * 2. Abre ese Google Sheet.
 * 3. Ve a Extensiones > Apps Script.
 * 4. Pega este archivo completo en Code.gs.
 * 5. Ejecuta crearFormularioCobeerbar().
 *
 * El script crea el formulario con las preguntas y validaciones que espera
 * dashboard.html. Si se ejecuta desde el Google Sheet, tambien conecta las
 * respuestas del Form a ese mismo Sheet.
 */

const CONFIG = {
  formTitle: 'Cobeerbar · Registro semanal',
  formDescription: 'Rellena esto una vez por semana. Tarda 1 minuto.',
  confirmationMessage: 'Registro enviado. Gracias por cumplir con el equipo.',

  // Si ejecutas el script desde el Google Sheet, puedes dejarlo vacio.
  // Si lo ejecutas desde script.google.com como proyecto independiente,
  // pega aqui el ID del Google Sheet entre /d/ y /edit.
  spreadsheetId: '',

  playersSheetName: 'jugadores',
  connectResponsesToSpreadsheet: true,

  // Si quieres forzar una lista manual, rellena este array y el script no leera
  // la pestana jugadores. Ejemplo: ['Pedro Luis Álvaro Seco', 'Antonio Bonilla']
  playerNamesOverride: [],
};

const FALLBACK_PLAYER_NAMES = [
  'Pedro Luis Álvaro Seco',
  'Antonio Bonilla',
  'Daniel Clemente',
  'Jesus Delgado',
  'Sergio Hernandez Gonzalez',
  'Cesar Iglesias Minguela',
  'Nacho Labrada',
  'Jose Luis Lopez',
  'Jorge López',
  'Isaac Mosquera López',
  'Alejandro Ocaña Santos',
  'Gonzalo Sicilia',
  'Álvaro Vega Martinez',
  'Alejandro Yudego',
];

function crearFormularioCobeerbar() {
  const ss = getSpreadsheet_();
  const playerNames = getPlayerNames_(ss);

  const form = FormApp.create(CONFIG.formTitle)
    .setTitle(CONFIG.formTitle)
    .setDescription(CONFIG.formDescription)
    .setConfirmationMessage(CONFIG.confirmationMessage)
    .setAcceptingResponses(true)
    .setAllowResponseEdits(false);

  form.addListItem()
    .setTitle('¿Quién eres?')
    .setHelpText('Selecciona tu nombre tal como aparece en la plantilla del equipo.')
    .setChoiceValues(playerNames)
    .setRequired(true);

  const weekItem = form.addTextItem()
    .setTitle('¿Qué semana reportas?')
    .setHelpText('Formato: 2026-W17')
    .setRequired(true);
  weekItem.setValidation(
    FormApp.createTextValidation()
      .setHelpText('Usa el formato ISO de semana. Ejemplo: 2026-W17.')
      .requireTextMatchesPattern('^20\\d\\d-W\\d\\d$')
      .build()
  );

  const weightItem = form.addTextItem()
    .setTitle('Peso actual (kg)')
    .setHelpText('Opcional. Ejemplo: 82.5')
    .setRequired(false);
  weightItem.setValidation(
    FormApp.createTextValidation()
      .setHelpText('Introduce un numero valido. Ejemplo: 82.5')
      .requireNumber()
      .build()
  );

  addNumberQuestion_(
    form,
    'Pasos totales de la semana',
    'Numero total de pasos de la semana. Ejemplo: 61054',
    true,
    FormApp.createTextValidation()
      .setHelpText('Introduce un numero mayor que 0.')
      .requireNumberGreaterThan(0)
      .build()
  );

  addNumberQuestion_(
    form,
    'Entrenos de gym esta semana',
    'Numero de entrenos de gimnasio completados esta semana.',
    true,
    FormApp.createTextValidation()
      .setHelpText('Introduce un numero entre 0 y 20.')
      .requireNumberBetween(0, 20)
      .build()
  );

  addNumberQuestion_(
    form,
    'Otros entrenos (pádel, bici, etc.)',
    'Cuenta padel, bici, futbol extra, movilidad u otros entrenos relevantes.',
    true,
    FormApp.createTextValidation()
      .setHelpText('Introduce un numero entre 0 y 20.')
      .requireNumberBetween(0, 20)
      .build()
  );

  addNumberQuestion_(
    form,
    'Km corridos esta semana (según Strava)',
    'Pon 0 si no has corrido esta semana.',
    true,
    FormApp.createTextValidation()
      .setHelpText('Introduce un numero mayor o igual que 0.')
      .requireNumberGreaterThanOrEqualTo(0)
      .build()
  );

  form.addParagraphTextItem()
    .setTitle('Notas (opcional)')
    .setHelpText('Cualquier comentario util para el mister.')
    .setRequired(false);

  if (CONFIG.connectResponsesToSpreadsheet && ss) {
    form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
    writeFormInfo_(ss, form);
  }

  Logger.log('Formulario creado: ' + form.getEditUrl());
  Logger.log('URL publica: ' + form.getPublishedUrl());

  return {
    editUrl: form.getEditUrl(),
    publishedUrl: form.getPublishedUrl(),
  };
}

function addNumberQuestion_(form, title, helpText, required, validation) {
  const item = form.addTextItem()
    .setTitle(title)
    .setHelpText(helpText)
    .setRequired(required);
  item.setValidation(validation);
  return item;
}

function getSpreadsheet_() {
  if (CONFIG.spreadsheetId) {
    return SpreadsheetApp.openById(CONFIG.spreadsheetId);
  }

  try {
    return SpreadsheetApp.getActiveSpreadsheet();
  } catch (error) {
    return null;
  }
}

function getPlayerNames_(ss) {
  if (CONFIG.playerNamesOverride.length > 0) {
    return uniqueNonEmpty_(CONFIG.playerNamesOverride);
  }

  if (!ss) {
    return FALLBACK_PLAYER_NAMES;
  }

  const sheet = ss.getSheetByName(CONFIG.playersSheetName);
  if (!sheet) {
    return FALLBACK_PLAYER_NAMES;
  }

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return FALLBACK_PLAYER_NAMES;
  }

  const headers = values[0].map((header) => String(header).trim().toLowerCase());
  const nombreIndex = headers.indexOf('nombre');
  const apellidoIndex = headers.indexOf('apellido');
  const activoIndex = headers.indexOf('activo');

  if (nombreIndex === -1) {
    return FALLBACK_PLAYER_NAMES;
  }

  const players = values.slice(1)
    .filter((row) => String(row[nombreIndex] || '').trim())
    .filter((row) => activoIndex === -1 || String(row[activoIndex] || 'SI').trim().toUpperCase() !== 'NO')
    .map((row) => {
      const nombre = String(row[nombreIndex] || '').trim();
      const apellido = apellidoIndex === -1 ? '' : String(row[apellidoIndex] || '').trim();
      return `${nombre} ${apellido}`.trim();
    });

  return players.length > 0 ? uniqueNonEmpty_(players) : FALLBACK_PLAYER_NAMES;
}

function uniqueNonEmpty_(values) {
  return [...new Set(values.map((value) => String(value).trim()).filter(Boolean))];
}

function writeFormInfo_(ss, form) {
  const sheetName = '_form_info';
  const sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

  sheet.clear();
  sheet.getRange(1, 1, 5, 2).setValues([
    ['Campo', 'Valor'],
    ['URL publica para jugadores', form.getPublishedUrl()],
    ['URL edicion', form.getEditUrl()],
    ['Accion pendiente', 'Renombra la pestana de respuestas generada por Google a registros.'],
    ['Nota', 'Si ya existe una pestana registros de ejemplo, revisala antes de borrarla.'],
  ]);
  sheet.autoResizeColumns(1, 2);
}
