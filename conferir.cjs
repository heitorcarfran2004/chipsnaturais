// Conferência da LP +100 Fichas Visuais de Chips Naturais: arquivos que faltam, ids, âncoras, checkouts, TROCAR, pixel.
//   node conferir.cjs
const fs = require('fs');
process.chdir(__dirname);
const h = fs.readFileSync('index.html', 'utf8');
const sem = h.replace(/<!--[\s\S]*?-->/g, '');
const refs = new Set();
for (const m of sem.matchAll(/(?:src|poster|href|content)="([^"]+)"/g)) { const u = m[1]; if (u.startsWith('img/') || u.startsWith('fonts/')) refs.add(u); }
for (const m of sem.matchAll(/url\((fonts\/[^)]+)\)/g)) refs.add(m[1]);
const falta = [...refs].filter(r => !fs.existsSync(r));
let peso = 0; for (const r of refs) if (fs.existsSync(r)) peso += fs.statSync(r).size;
console.log('arquivos referenciados:', refs.size, '| faltando:', falta.length ? falta : 'nenhum', '| peso total:', (peso / 1024).toFixed(0), 'KB');
for (const r of refs) if (r.endsWith('.mp4') && fs.statSync(r).size > 1.5 * 1024 * 1024) console.log('VÍDEO PESADO (>1,5 MB):', r);
const ids = {}; for (const m of sem.matchAll(/id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
const dup = Object.entries(ids).filter(([, v]) => v > 1); console.log('ids duplicados:', dup.length ? dup : 'nenhum');
console.log('ids que os scripts usam e sumiram:', ['planos', 'trilho', 'esteira', 'lb', 'lb-img', 'fx-data'].filter(i => !ids[i]).join(', ') || 'nenhum');
const anc = [...new Set([...sem.matchAll(/href="#([^"]+)"/g)].map(m => m[1]))].filter(a => !ids[a]); console.log('âncoras sem destino:', anc.length ? anc : 'nenhuma');
console.log('botões por plano:', [...sem.matchAll(/data-plano="(\w+)"/g)].map(m => m[1]).join(', '));
for (const p of ['basico', 'completo', 'back']) { const bloco = (h.match(/window\.CHECKOUT = \{([\s\S]*?)\}/) || [])[1] || ''; const v = (bloco.match(new RegExp(p + "\\s*:\\s*'([^']*)'")) || [])[1]; console.log(`checkout ${p}:`, v, /^https?:/.test(v) ? 'ok' : '(AINDA SEM LINK)'); }
console.log('pixel 1860089291862646:', /PIXEL_META_ID = '1860089291862646'/.test(h) ? 'ok' : 'FALTA', '| InitiateCheckout:', /InitiateCheckout/.test(h) ? 'ok' : 'FALTA');
console.log('seletor pay.wiapy.com:', /a\[href\*="pay\.wiapy\.com"\]/.test(h) ? 'ok' : 'FALTA');
console.log('travessão longo:', (sem.match(/—/g) || []).length || 'nenhum');
