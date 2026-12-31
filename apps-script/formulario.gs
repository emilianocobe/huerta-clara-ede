/** @OnlyCurrentDoc */
// Formulario del sitio EDE → una fila nueva en esta planilla.
// Se pega completo en Extensiones › Apps Script. Nunca pongas claves ni contraseñas acá.
// La línea de arriba limita el permiso a ESTA planilla: Google no le pide acceso a las demás.
const CAMPOS = ['nombre', 'contacto', 'mensaje', 'pagina', 'acepta'];
const LARGO_MAXIMO = 1000;

function doPost(e) {
  const candado = LockService.getScriptLock();
  candado.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.sitio_web) { return salida_({ ok: true }); }   // campo trampa: lo llenan los robots
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const fila = [new Date()].concat(CAMPOS.map(function (c) { return limpiar_(p[c]); }), ['nuevo']);
    hoja.appendRow(fila);
    return salida_({ ok: true });
  } finally {
    candado.releaseLock();
  }
}

function doGet() {
  return salida_({ ok: true, info: 'Formulario activo' });
}

function limpiar_(valor) {
  let texto = String(valor || '').trim().slice(0, LARGO_MAXIMO);
  if (/^[=+\-@]/.test(texto)) { texto = "'" + texto; }   // evita que alguien meta fórmulas en tu planilla
  return texto;
}

function salida_(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}
