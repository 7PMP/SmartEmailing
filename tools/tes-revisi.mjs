// Tes revisi setelah uji coba ahli media.
// Pakai: jalankan server di root repo (python3 -m http.server 5179), lalu  node tools/tes-revisi.mjs
//        BASE=http://localhost:5179/ CHROME=/jalur/ke/chrome node tools/tes-revisi.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = process.env.BASE || 'http://localhost:5179/';
const DBG = 9600 + Math.floor(Math.random() * 300);
const W = ms => new Promise(r => setTimeout(r, ms));
let gagal = 0, lulus = 0;
const ok = (label, cond, extra = '') => { cond ? lulus++ : gagal++; console.log((cond ? 'PASS ' : 'FAIL ') + label + (extra ? '  ' + extra : '')); };

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'se-rev-'))}`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const selesai = code => { try { chrome.kill('SIGKILL'); } catch {} process.exit(code); };
setTimeout(() => { console.log('FAIL waktu habis'); selesai(2); }, 240000);
let ws, id = 0; const pend = {}; const errs = [];
for (let i = 0; i < 60 && !ws; i++) { try { const t = await (await fetch(`http://127.0.0.1:${DBG}/json`)).json(); const pg = t.find(x => x.type === 'page'); if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl); } catch {} await W(250); }
if (!ws) { console.log('FAIL Chrome tidak bisa dijalankan'); selesai(1); }
if (ws.readyState !== WebSocket.OPEN) await new Promise(r => ws.onopen = r);
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d.result); delete pend[d.id]; }
  if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) console.log('  (eval error) ' + r.exceptionDetails.exception?.description); return r.result?.value; };
await send('Page.enable'); await send('Runtime.enable');
const size = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 800 });
const buka = async (hash = '#/') => { await send('Page.navigate', { url: 'about:blank' }); await W(120); await send('Page.navigate', { url: BASE + hash }); await W(1500); await ev(`document.body.classList.add('settled')`); };
const pindah = async hash => { await ev(`location.hash = ${JSON.stringify(hash)}`); await W(1100); };
const isi = async st => { await buka('#/'); await ev(`localStorage.setItem('smart-emailing:v2', JSON.stringify(${st}))`); };
const klik = sel => ev(`(b => { if (!b) return false; b.click(); return true; })(document.querySelector(${JSON.stringify(sel)}))`);
const NAMA = `game: { nama: 'Salsa Rahma' }`;
const DONE_SAMPAI = id => `(() => { const d = {}; ORDER.slice(0, ORDER.indexOf('${id}')).forEach(x => d[x] = true); return d; })()`;

await size(1280, 860);

// 1. Panduan paling atas
await isi(`{ sound: false, v2: true, ${NAMA} }`);
await buka('#/');
ok('1. Panduan paling atas di sidebar, sebelum Beranda', await ev(`(() => { const k = [...document.querySelector('#navLinks').children]; return k[0].dataset.grp === 'panduan' && k[1].dataset.nav === 'home'; })()`));
ok('1. Submenu Panduan lengkap', await ev(`[...document.querySelectorAll('[data-grp=panduan] a')].map(a => a.dataset.nav).join() === 'petunjuk,tujuan,peta,glosarium'`));
for (const r of ['petunjuk', 'tujuan', 'peta', 'glosarium']) {
  await pindah('#/' + r);
  ok(`1. ${r} terbuka dan menu aktif`, await ev(`!!document.querySelector('main h1') && document.querySelector('[data-nav="${r}"]').classList.contains('active')`));
}
await klik('[data-nav="home"]'); await W(1000);
ok('1. Beranda tetap bisa dibuka dari sidebar', await ev(`location.hash === '#/' || location.hash === ''`));

// 2. Aktivitas interaktif dihapus
ok('2. ORDER tanpa aktivitas-interaktif', await ev(`!ORDER.includes('aktivitas-interaktif') && ORDER.length === 15`));
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('latihan-soal')}, ${NAMA} }`);
await buka('#/latihan');
ok('2. Halaman Latihan hanya 3 latihan materi', await ev(`document.querySelectorAll('main .ex-card').length === 3 && !/Aktivitas/.test(document.querySelector('main').textContent)`));
await pindah('#/bagian/aktivitas-interaktif');
ok('2. Tautan lama aktivitas interaktif diarahkan ke Latihan', await ev(`location.hash === '#/latihan'`));
await pindah('#/bagian/awal-evaluasi');
ok('2. Awal evaluasi berisi 2 syarat', await ev(`document.querySelectorAll('.cp-step').length === 2 && /\\/2/.test(document.querySelector('.cp-ring').textContent)`));
ok('2. Tidak ada tautan ke halaman yang dihapus', await ev(`![...document.querySelectorAll('a')].some(a => /aktivitas-interaktif/.test(a.getAttribute('href') || ''))`));

// 3. Kunci aktivitas materi
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('susunan-email')}, ${NAMA} }`);
await buka('#/bagian/susunan-email');
ok('3. Aktivitas terkunci saat pertama dibuka', await ev(`!!document.querySelector('#activity .act-lock') && !document.querySelector('#activity .hs, #activity [data-i], #activity button:not([data-go-uraian])')`));
ok('3. Satu kartu dibuka belum membuka aktivitas', await ev(`JSON.stringify(state.act['susunan-email'].read) === '[0]' && !!document.querySelector('#activity .act-lock')`));
await klik('#uraian [data-step="1"]'); await W(500);
ok('3. Dua kartu dibuka: aktivitas terbuka', await ev(`!document.querySelector('#activity .act-lock') && document.querySelector('#activity').children.length > 0`));
ok('3. Tombol Kerjakan aktivitas muncul', await ev(`/Kerjakan aktivitas/.test(document.querySelector('#uraian [data-go-act]')?.textContent || '')`));
await klik('#uraian [data-go-act]'); await W(900);
ok('3. Kerjakan aktivitas menggulir ke aktivitas', await ev(`(r => r.top < innerHeight && r.bottom > 0)(document.querySelector('#aktivitas').getBoundingClientRect())`));
await buka('#/bagian/susunan-email');
ok('3. Status terbuka tetap setelah reload', await ev(`!document.querySelector('#activity .act-lock')`));
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('susunan-email')}, ${NAMA} }`);
await buka('#/bagian/susunan-email');
await ev(`document.querySelector('#aktivitas').scrollIntoView(); document.querySelector('.act-num[data-to="aktivitas"]')?.click()`); await W(400);
ok('3. Akses langsung ke aktivitas (URL/lompat ke aktivitas) tetap terkunci', await ev(`actLocked('susunan-email') === true && !!document.querySelector('#activity .act-lock') && !document.querySelector('#activity .hs')`));
await buka('#/bagian/susunan-email');
ok('3. Terkunci setelah reload bila prasyarat belum', await ev(`!!document.querySelector('#activity .act-lock')`));
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('perkenalan-dan-cv')}, ${NAMA} }`);
await buka('#/bagian/perkenalan-dan-cv');
ok('3. Bagian 2 kartu lain juga terkunci', await ev(`!!document.querySelector('#activity .act-lock')`));
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('kesalahan-email')}, ${NAMA} }`);
await buka('#/bagian/kesalahan-email');
ok('3. Pengecualian Kesalahan email: aktivitas tetap bisa dikerjakan', await ev(`!document.querySelector('#activity .act-lock') && document.querySelector('#activity').children.length > 0`));
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('kegunaan-email')}, ${NAMA} }`);
await buka('#/bagian/susunan-email');
ok('3. Bagian berikutnya yang belum terbuka tetap terkunci', await ev(`!document.querySelector('#activity .hs')`));

// 4. Tombol Putar animasi
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('cc-bcc-waktu')}, act: { 'cc-bcc-waktu': { read: [0, 1] } }, ${NAMA} }`);
for (const [w, h] of [[1280, 860], [390, 844]]) {
  await size(w, h); await buka('#/bagian/cc-bcc-waktu');
  ok(`4. Putar animasi utuh (${w}px)`, await ev(`(b => b && b.scrollWidth <= b.clientWidth + 1 && b.querySelector('svg').getBoundingClientRect().width < 30 && (r => r.right <= b.closest('.cc-diagram').getBoundingClientRect().right)(b.getBoundingClientRect()))(document.querySelector('#ccPlay'))`));
  await klik('#ccPlay'); await W(300);
  ok(`4. Putar animasi bisa diklik dan animasi jalan (${w}px)`, await ev(`document.querySelector('#ccd').classList.contains('play') && !document.querySelector('.cc-seen').hidden`));
}
await size(1280, 860);

// 5. Pilihan ganda tanpa tombol Jawab
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('latihan-soal')}, ${NAMA} }`);
await buka('#/latihan/m1');
ok('5. Tidak ada tombol Jawab', await ev(`!document.querySelector('[data-check]') && ![...document.querySelectorAll('#quiz button')].some(b => b.textContent.trim() === 'Jawab')`));
const benar0 = await ev(`LATIHAN[0].a`);
await klik(`#quiz .opt[data-i="${benar0}"]`); await W(400);
ok('5. Pilih jawaban benar langsung muncul Benar', await ev(`!document.querySelector('#qfb').hidden && /Benar/.test(document.querySelector('#qfb').textContent) && state.lat.res[0] === true`));
ok('5. Pembahasan tetap ada', await ev(`document.querySelector('#qfb').textContent.length > 20 && !!document.querySelector('.qz-rel')`));
await klik(`#quiz .opt[data-i="${(benar0 + 1) % 4}"]`); await W(300);
ok('5. Klik ulang tidak mengubah atau menilai ulang', await ev(`state.lat.res[0] === true && state.lat.ans[0] === ${benar0} && Object.keys(state.lat.res).length === 1`));
await klik('#quiz [data-next]'); await W(400);
const benar1 = await ev(`LATIHAN[1].a`);
await klik(`#quiz .opt[data-i="${(benar1 + 1) % 4}"]`); await W(400);
ok('5. Pilih jawaban salah langsung muncul Belum tepat', await ev(`/Belum tepat/.test(document.querySelector('#qfb').textContent) && state.lat.res[1] === false`));
ok('5. Skor dihitung sekali per soal', await ev(`latSkor() === 1 && latDijawab() === 2`));
await buka('#/latihan/m1');
ok('5. Jawaban tersimpan setelah reload', await ev(`state.lat.res[0] === true && state.lat.res[1] === false`));

// 6. Progres
const PENUH = `(() => { const done = {}; ORDER.forEach(x => done[x] = true); done['aktivitas-interaktif'] = true; const res = {}, ans = {}; for (let i = 0; i < 15; i++) { res[i] = i < 13; ans[i] = 0; } return { sound: false, v2: true, done, ${NAMA}, akt: { a: { done: true, score: 5 } }, lat: { v: 3, i: 0, ans, res, best: 6 }, ev: { v: 3, done: true, score: 88, ans: {} } }; })()`;
await isi(PENUH);
const e6 = errs.length;
await buka('#/progres');
ok('6. Progres tampil tanpa error', errs.length === e6 && await ev(`!!document.querySelector('.prg-hero') && document.querySelectorAll('.pg-grid > .card, .pg-grid > details').length === 4`), errs.slice(e6).join(' | '));
ok('6. Kartu Evaluasi tidak bersarang di kartu Latihan', await ev(`!document.querySelector('.pg-grid .card .card')`));
ok('6. Persen 100% dari 15 bagian (data aktivitas lama tidak dihitung)', await ev(`pct() === 100 && doneCount() === 15`));
ok('6. Asal XP terlipat tidak memanjang kosong', await ev(`(d => d.getBoundingClientRect().height < 120)(document.querySelector('.xp-fold'))`));
ok('6. Tidak ada teks NaN/undefined', await ev(`!/NaN|undefined/.test(document.querySelector('main').textContent)`));
await size(390, 844); await buka('#/progres');
ok('6. Progres HP tanpa geser samping', await ev(`document.documentElement.scrollWidth <= innerWidth`));
await size(1280, 860);

// 7. Evaluasi tidak mengulang soal latihan dan bukan pilihan ganda
ok('7. Tidak ada soal evaluasi yang sama dengan latihan', await ev(`!EVALUASI.some(q => LATIHAN.some(l => l.q === q.q))`));
ok('7. Evaluasi tanpa pilihan ganda, 4 bentuk berbeda', await ev(`EVALUASI.every(q => q.type !== 'mcq') && new Set(EVALUASI.map(q => q.type)).size === 4`));
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('evaluasi-akhir')}, lat: { v: 3, i: 0, ans: {}, res: Object.fromEntries([...Array(15)].map((_, i) => [i, true])) }, ${NAMA} }`);
await buka('#/bagian/evaluasi-akhir');
await klik('[data-start]'); await W(600);
let jalan = true;
for (let i = 0; i < 4; i++) {
  const t = await ev(`EVALUASI[state.ev.i].type`);
  if (t === 'match') { const n = await ev(`EVALUASI[state.ev.i].pairs.length`); for (let k = 0; k < n; k++) { await ev(`(s => { s.value = EVALUASI[state.ev.i].pairs[${k}][1]; s.dispatchEvent(new Event('change', { bubbles: true })); })(document.querySelectorAll('#qbox select')[${k}])`); await W(80); } }
  if (t === 'spot') await ev(`document.querySelector('#qbox [data-sp]').click()`);
  if (t === 'slots') { for (let k = 0; k < 5; k++) { await ev(`document.querySelector('#qbox .dz-pool .dz-card')?.click()`); await W(80); await ev(`document.querySelector('#qbox .dz-slot:not(.full)')?.click()`); await W(80); } }
  await W(200);
  const bisa = await ev(`!document.querySelector('[data-save]').disabled`);
  if (!bisa) { jalan = false; console.log('  soal ' + (i + 1) + ' (' + t + ') belum bisa disimpan'); break; }
  await klik('[data-save]'); await W(400); await klik('.dlg [data-yes]'); await W(700);
}
ok('7. Evaluasi baru bisa dikerjakan sampai selesai', jalan && await ev(`state.ev.done === true && typeof state.ev.score === 'number'`), await ev(`JSON.stringify({ done: state.ev && state.ev.done, score: state.ev && state.ev.score })`));

// 8. Teks tujuan
ok('8. Teks tujuan diganti', await ev(`BAGIAN['subject-dan-salam'].tujuan === 'Kamu bisa menulis subject yang jelas, dan memilih salam pembuka serta penutup yang sesuai.'`));

// 9. Ulasan
await isi(`{ sound: false, v2: true, done: ${DONE_SAMPAI('susunan-email')}, ${NAMA} }`);
await buka('#/');
ok('9. Materi 1 selesai: tombol Tulis ulasan muncul', await ev(`!!document.querySelector('.gcard[data-m="m1"] [data-ulasan="m1"]')`));
ok('9. Materi belum selesai: tanpa tombol ulasan', await ev(`!document.querySelector('.gcard[data-m="m2"] [data-ulasan]')`));
await ev(`(c => { if (c.dataset.pos !== '0') document.querySelector('#gdots [data-dot="0"]').click(); })(document.querySelector('.gcard[data-m="m1"]'))`); await W(500);
await klik('.gcard[data-m="m1"] [data-ulasan]'); await W(400);
ok('9. Dialog ulasan terbuka dengan kolom ketik', await ev(`!!document.querySelector('.ul-box textarea') && document.activeElement.id === 'ulIn'`));
await ev(`document.querySelector('#ulIn').value = 'Materinya jelas dan contohnya membantu.'; document.querySelector('.ul-form').requestSubmit()`); await W(300);
ok('9. Ulasan tersimpan dan tampil', await ev(`state.ulasan.m1.length === 1 && /Materinya jelas/.test(document.querySelector('#ulList').textContent) && /Salsa Rahma/.test(document.querySelector('#ulList').textContent)`));
ok('9. Contoh ulasan ditandai sebagai contoh', await ev(`/Contoh ulasan/.test(document.querySelector('#ulList').textContent)`));
await ev(`document.querySelector('#ulIn').value = 'ok'; document.querySelector('.ul-form').requestSubmit()`); await W(200);
ok('9. Ulasan terlalu pendek ditolak', await ev(`state.ulasan.m1.length === 1 && /minimal 5/.test(document.querySelector('#ulMsg').textContent)`));
await ev(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`); await W(1200);
ok('9. Esc menutup dialog, kartu menghitung ulasan', await ev(`!document.querySelector('.ul-box') && /1 ulasan/.test(document.querySelector('.gcard[data-m="m1"]').textContent)`));
await buka('#/');
ok('9. Ulasan tetap ada setelah reload', await ev(`ulasanOf('m1').length === 1`));

// Regresi: semua halaman terbuka tanpa error
await isi(PENUH);
const e9 = errs.length;
for (const r of ['#/', '#/materi', '#/latihan', '#/latihan/m2', '#/latihan/m1/hasil', '#/bagian/pengantar', '#/bagian/bagian-email', '#/bagian/praktik-email', '#/bagian/latihan-soal', '#/bagian/awal-evaluasi', '#/bagian/evaluasi-akhir', '#/bagian/penutup', '#/progres', '#/peta', '#/tujuan', '#/glosarium', '#/petunjuk', '#/faq', '#/tentang', '#/pengaturan', '#/sertifikat']) {
  await pindah(r);
  const h = await ev(`!!document.querySelector('main h1, main h2, main h3, .exm, #quiz')`);
  if (!h) console.log('  halaman kosong: ' + r);
}
ok('Regresi: 21 halaman terbuka tanpa error JS', errs.length === e9, errs.slice(e9).join(' | '));
await size(390, 844);
const e10 = errs.length; let lebar = [];
for (const r of ['#/', '#/materi', '#/latihan', '#/latihan/m1', '#/bagian/susunan-email', '#/bagian/cc-bcc-waktu', '#/bagian/awal-evaluasi', '#/bagian/penutup', '#/progres', '#/peta', '#/glosarium', '#/tentang', '#/pengaturan', '#/sertifikat']) {
  await pindah(r);
  if (await ev(`document.documentElement.scrollWidth > innerWidth + 1`)) lebar.push(r);
}
ok('Regresi HP: 14 halaman tanpa error JS dan tanpa geser samping', errs.length === e10 && !lebar.length, errs.slice(e10).join(' | ') + ' ' + lebar.join(','));
await size(1280, 860);
await ev(`document.querySelector('#progBtn').click()`); await W(300);
ok('Regresi: popup progres tanpa baris aktivitas interaktif', await ev(`!/Aktivitas interaktif/.test(document.querySelector('#progPop').textContent) && /15 bagian/.test(document.querySelector('#progPop').textContent)`));

await pindah('#/pengaturan');
await klik('#setReset'); await W(300); await klik('.dlg [data-yes]'); await W(1200);
ok('Regresi: reset progres tetap jalan (nama tersimpan, progres dan ulasan kosong)', await ev(`doneCount() === 0 && namaUser() === 'Salsa Rahma' && !state.ulasan && !state.lat`));

// Laci menu di HP: tertutup tidak bisa difokus, terbuka bisa
await size(390, 844); await buka('#/materi');
ok('Laci HP tertutup: menu inert', await ev(`document.querySelector('#side').inert === true`));
await klik('#burger'); await W(400);
ok('Laci HP terbuka: menu bisa difokus', await ev(`document.querySelector('#side').inert === false && document.querySelector('#side').contains(document.activeElement)`));
await ev(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`); await W(300);
ok('Esc menutup laci dan fokus kembali ke tombol menu', await ev(`!document.body.classList.contains('sb-open') && document.activeElement.id === 'burger' && document.querySelector('#side').inert`));
await size(1280, 860); await buka('#/materi');
ok('Desktop: menu samping tidak inert', await ev(`document.querySelector('#side').inert === false`));
ok('Alamat situs memakai akun 7PMP', await ev(`SITUS === 'https://7pmp.github.io/SmartEmailing/'`));

console.log(`\n${lulus} lulus, ${gagal} gagal`);
selesai(gagal ? 1 : 0);
