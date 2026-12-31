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
    caja.setAttribute('aria-label', 'Aviso de cookies');
    // En el Rosario hay un menú fijo abajo: el aviso va encima para no taparlo.
    var abajo = location.pathname.indexOf('/rosario') === 0 ? 84 : 12;
    caja.style.cssText = 'position:fixed;left:12px;right:12px;bottom:' + abajo + 'px;z-index:100;max-width:440px;' +
      'margin:0 auto;box-sizing:border-box;background:#fff;color:#334155;border:1px solid #dbe6f2;' +
      'border-radius:14px;padding:14px 16px;box-shadow:0 8px 28px rgba(15,35,70,.18);' +
      'font:13px/1.45 system-ui,sans-serif;text-align:left';
    caja.innerHTML = '<strong style="display:block;font-size:15px;color:#17315e;margin-bottom:4px">Usamos cookies</strong>' +
      '<span>Nos ayudan a saber cuántas personas visitan la página (Google Analytics). ' +
      '<a href="/privacidad/#medicion" style="color:#245cdb">Política de privacidad</a></span>';
    var botones = document.createElement('div');
    botones.style.cssText = 'display:flex;gap:10px;margin-top:12px';
    [['no', 'Rechazar'], ['si', 'Aceptar']].forEach(function (op) {
      var b = document.createElement('button');
      var principal = op[0] === 'si';
      b.type = 'button';
      b.textContent = op[1];
      b.style.cssText = 'flex:1;padding:9px 12px;border-radius:8px;border:1px solid #245cdb;cursor:pointer;' +
        'font:600 14px system-ui,sans-serif;background:' + (principal ? '#245cdb' : '#fff') +
        ';color:' + (principal ? '#fff' : '#245cdb');
      b.addEventListener('click', function () {
        guardar(op[0]);
        caja.remove();
        if (op[0] === 'si') cargar(); else cola.length = 0;
      });
      botones.appendChild(b);
    });
    caja.appendChild(botones);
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
