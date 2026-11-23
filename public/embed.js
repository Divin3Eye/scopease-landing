/* Scopease embed helper: auto-sizes Scopease widget iframes on your page. Optional; the iframe works without it. */
(function () {
  if (window.__scopeaseEmbed) return; window.__scopeaseEmbed = 1;
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://www.scopease.xyz' || !e.data || e.data.scopease !== 'resize') return;
    var f = document.querySelectorAll('iframe[src^="https://www.scopease.xyz/embed/"]');
    for (var i = 0; i < f.length; i++) if (f[i].contentWindow === e.source) f[i].style.height = (+e.data.h + 2) + 'px';
  });
})();
