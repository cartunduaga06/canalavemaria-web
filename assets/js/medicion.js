/* Medición de visitas con Google Analytics 4. No carga nada de Google
   hasta que la persona acepta. Sin ID configurado no hace nada. */
(function () {
  var ID = ''; // Pegar aquí el ID de medición (G-XXXXXXXXXX)
  var CLAVE = 'avm_medicion';
  var activa = false;
  var cola = [];

  window.avmMedir = function (evento) {
    if (activa) window.gtag('event', evento);
    else cola.push(evento);
  };

  if (!ID) return;

  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }

  function cargar() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    activa = true;
    cola.splice(0).forEach(window.avmMedir);
  }

  function preguntar() {
    var caja = document.createElement('div');
    caja.setAttribute('role', 'dialog');
    caja.setAttribute('aria-label', 'Permiso para medir visitas');
    caja.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:100;max-width:520px;margin:auto;' +
      'background:#fff;color:#17315e;border:1px solid #dbe6f2;border-radius:12px;padding:14px;' +
      'box-shadow:0 6px 24px rgba(0,0,0,.18);font:15px/1.4 system-ui,sans-serif';
    caja.innerHTML = '<p style="margin:0 0 10px">Queremos saber cuántas personas nos visitan, con Google Analytics. ' +
      '¿Nos das permiso? <a href="/privacidad/#medicion">Más información</a></p>';
    [['si', 'Aceptar'], ['no', 'No, gracias']].forEach(function (op) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = op[1];
      b.style.cssText = 'margin-right:8px;padding:9px 16px;border-radius:8px;border:1px solid #245cdb;' +
        'background:#fff;color:#245cdb;font:600 15px system-ui,sans-serif;cursor:pointer';
      b.addEventListener('click', function () {
        guardar(op[0]);
        caja.remove();
        if (op[0] === 'si') cargar(); else cola.length = 0;
      });
      caja.appendChild(b);
    });
    document.body.appendChild(caja);
  }

  function iniciar() {
    var cambiar = document.getElementById('cambiar-medicion');
    if (cambiar) cambiar.addEventListener('click', function () {
      try { localStorage.removeItem(CLAVE); } catch (e) {}
      location.reload();
    });
    var eleccion = leer();
    if (eleccion === 'si') cargar();
    else if (eleccion !== 'no') preguntar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
