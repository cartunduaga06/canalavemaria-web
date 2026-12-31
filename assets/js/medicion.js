/* Medición de visitas con Google Analytics 4. No carga nada de Google
   hasta que la persona acepta. Sin ID configurado no hace nada. */
(function () {
  var ID = 'G-RVX5EEQCBV';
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
    // En el Rosario hay un menú fijo abajo: el aviso va encima para no taparlo.
    var abajo = location.pathname.indexOf('/rosario') === 0 ? 84 : 8;
    caja.style.cssText = 'position:fixed;left:8px;right:8px;bottom:' + abajo + 'px;z-index:100;max-width:420px;' +
      'margin:auto;display:flex;align-items:center;gap:8px;background:#fff;color:#17315e;' +
      'border:1px solid #dbe6f2;border-radius:10px;padding:8px 10px;box-shadow:0 3px 12px rgba(0,0,0,.15);' +
      'font:13px/1.35 system-ui,sans-serif';
    caja.innerHTML = '<span style="flex:1">¿Nos dejas contar tu visita con Google? ' +
      '<a href="/privacidad/#medicion">Info</a></span>';
    [['si', 'Sí'], ['no', 'No']].forEach(function (op) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = op[1];
      b.style.cssText = 'min-width:44px;padding:7px 10px;border-radius:8px;border:1px solid #245cdb;' +
        'background:#fff;color:#245cdb;font:600 13px system-ui,sans-serif;cursor:pointer';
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
