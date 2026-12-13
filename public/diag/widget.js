/**
 * Widget Diag IA — AGS & Co
 *
 * Intégration chez un réseau (une seule ligne avant </body>) :
 *   <script src="https://www.agsandco.fr/diag/widget.js" data-src="rnr" defer></script>
 *   (data-src : rnr = Rouen Normandie Rugby, rba = Rouen Business & Audace)
 *
 * Le widget affiche un bouton flottant et ouvre le diagnostic en iframe,
 * sans quitter le site du réseau. Aucune donnée du réseau n'est lue :
 * le widget ne fait qu'afficher le diag hébergé par AGS & Co.
 */
(function () {
  'use strict'

  var script = document.currentScript
  if (!script) return
  var network = script.getAttribute('data-src') || ''
  // Le diag est servi par le site qui sert ce script : production, prévisualisation ou local.
  var origin = 'https://www.agsandco.fr'
  try {
    origin = new URL(script.src).origin
  } catch (e) {}
  var url = origin + '/diag?embed=1' + (network ? '&src=' + encodeURIComponent(network) : '')

  var css =
    '.ags-diag-btn{position:fixed;right:1.25rem;bottom:1.25rem;z-index:2147483000;display:inline-flex;align-items:center;min-height:48px;padding:0 1.5rem;border:0;border-radius:999px;background:#7CC4FF;color:#050A18;font:600 16px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(5,10,24,.35)}' +
    '.ags-diag-btn:hover{filter:brightness(1.1)}' +
    '.ags-diag-backdrop{position:fixed;inset:0;z-index:2147483001;background:rgba(5,10,24,.72)}' +
    '.ags-diag-dialog{position:fixed;inset:0;z-index:2147483002;display:flex;align-items:stretch;justify-content:center;background:#050A18}' +
    '@media (min-width:768px){.ags-diag-dialog{inset:2.5rem auto 2.5rem 50%;transform:translateX(-50%);width:min(46rem,calc(100vw - 5rem));height:calc(100vh - 5rem);border-radius:1.25rem;border:1px solid #22325A;overflow:hidden}}' +
    '.ags-diag-close{position:absolute;top:.75rem;right:.75rem;z-index:2;min-height:40px;padding:0 1rem;border:1px solid #9DABC8;border-radius:999px;background:#050A18;color:#F1F4FA;font:500 14px/1 system-ui,sans-serif;cursor:pointer}' +
    '.ags-diag-frame{width:100%;height:100%;border:0}'

  var style = document.createElement('style')
  style.textContent = css
  document.head.appendChild(style)

  function open() {
    var backdrop = document.createElement('div')
    backdrop.className = 'ags-diag-backdrop'

    var dialog = document.createElement('div')
    dialog.className = 'ags-diag-dialog'
    dialog.setAttribute('role', 'dialog')
    dialog.setAttribute('aria-modal', 'true')
    dialog.setAttribute('aria-label', 'Diag IA, diagnostic de maturité, AGS & Co')

    var close = document.createElement('button')
    close.type = 'button'
    close.className = 'ags-diag-close'
    close.textContent = 'Fermer'

    var frame = document.createElement('iframe')
    frame.className = 'ags-diag-frame'
    frame.src = url
    frame.title = 'Diag IA, diagnostic de maturité, AGS & Co'

    dialog.appendChild(frame)
    dialog.appendChild(close)
    document.body.appendChild(backdrop)
    document.body.appendChild(dialog)
    close.focus()

    function shut() {
      backdrop.remove()
      dialog.remove()
      document.removeEventListener('keydown', onKey)
    }
    function onKey(event) {
      if (event.key === 'Escape') shut()
    }
    backdrop.addEventListener('click', shut)
    close.addEventListener('click', shut)
    document.addEventListener('keydown', onKey)
  }

  var button = document.createElement('button')
  button.type = 'button'
  button.className = 'ags-diag-btn'
  button.textContent = 'Diag IA · 3 min'
  button.setAttribute('aria-haspopup', 'dialog')
  button.addEventListener('click', open)
  document.body.appendChild(button)
})()
