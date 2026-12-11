// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };
  window.UNIT_ART = [
    // 第 1 章 相似形: a small and a large similar triangle
    reset(P('M260 150L340 150L300 90Z', 'a') + P('M400 160L560 160L480 40Z') + Tx(560, 30, '∼', 30, 'breathe', 'end')),
    // 第 2 章 圓: a circle with a central and an inscribed angle
    reset(C(430, 95, 65) + P('M430 95L380 137M430 95L480 137', 'a') + P('M430 30L380 137M430 30L480 137') + Tx(560, 170, '圓周角', 20, 'breathe', 'end')),
    // 第 3 章 幾何與證明: a triangle with its centroid
    reset(P('M280 150L560 150L400 30Z') + P('M400 30L420 150M280 150L480 90M560 150L340 90', 'a') + Tx(560, 30, 'G', 24, 'breathe', 'end')),
  ];
})();
