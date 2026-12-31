// Envía el formulario del sitio a tu planilla de Google Sheets.
// La dirección de abajo se reemplaza en la lección 10: termina en /exec.
// Acá nunca van claves, contraseñas ni tu número de WhatsApp.
const URL_FORMULARIO = 'PEGAR_ACA_LA_URL_EXEC';

const formulario = document.getElementById('formulario');
const boton = formulario.querySelector('button[type="submit"]');
const cartelError = document.getElementById('formulario-error');
const textoBoton = boton.textContent;

formulario.addEventListener('submit', async function (evento) {
  evento.preventDefault();
  cartelError.textContent = '';

  // Los datos que viajan son los campos del formulario, con su nombre.
  const datos = new URLSearchParams(new FormData(formulario));

  // Campo trampa: si viene lleno, lo completó un robot y no se envía nada.
  if (datos.get('sitio_web')) { return; }

  boton.disabled = true;
  boton.textContent = 'Enviando…';

  try {
    // Si todavía no hay una dirección, no hay adónde enviar.
    if (!URL_FORMULARIO.startsWith('https://')) { throw new Error('Falta la dirección'); }

    // El tipo de envío es application/x-www-form-urlencoded. Con «no-cors» el navegador
    // no deja leer la respuesta: solo avisa si no hubo conexión.
    await fetch(URL_FORMULARIO, { method: 'POST', mode: 'no-cors', body: datos });
    window.location.href = 'gracias.html';
  } catch (error) {
    mostrarError();
    activarBoton();
  }
});

// Si la persona vuelve con el botón Atrás, el formulario queda listo para usar.
window.addEventListener('pageshow', activarBoton);

function activarBoton() {
  boton.disabled = false;
  boton.textContent = textoBoton;
}

function mostrarError() {
  // El enlace sale del primer botón de WhatsApp de esta misma página, si existe.
  const whatsapp = document.querySelector('a[href*="wa.me"]');

  if (!whatsapp) {
    cartelError.textContent = 'No se pudo enviar. Probá de nuevo en unos minutos.';
    return;
  }

  const enlace = document.createElement('a');
  enlace.href = whatsapp.href;
  enlace.textContent = 'escribime por WhatsApp';
  cartelError.append('No se pudo enviar. Probá de nuevo en unos minutos o ', enlace, '.');
}
