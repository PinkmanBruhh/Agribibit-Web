/* IKON FISIK SVG (assets/icons/) */
function icon(name, o = {}) {
  const size = o.size || 24;
  let file = String(name || 'leaf').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  if (o.fill && (file === 'star' || file === 'heart' || file === 'play' || file === 'leaf')) {
    file += '-filled';
  }
  const cls = o.cls ? 'ic-img ' + o.cls : 'ic-img';
  return '<img src="./assets/icons/' + file + '.svg" alt="" width="' + size + '" height="' + size + '" class="' + cls + '" />';
}
