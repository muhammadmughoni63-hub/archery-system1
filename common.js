/* ============================================================
   KONSTANTA & HELPER BERSAMA
   ============================================================ */
const RULES = { SESSIONS: 2, ENDS: 6, ARROWS: 6 };

function genId(prefix){
  return prefix + Date.now().toString(36) + Math.floor(Math.random()*1000);
}

function isValidScore(v){
  return v !== null && v !== undefined && v !== '' &&
    Number.isInteger(Number(v)) && Number(v) >= 0 && Number(v) <= 10;
}

/** Hitung statistik skor seorang atlet dari struktur { s1:{e0:{a0:{score,isX}},...}, s2:{...} } */
function computeStats(scoreObj){
  const stats = { s1total:0, s2total:0, total:0, count10:0, countX:0, filled:0 };
  ['s1','s2'].forEach(sk => {
    let sessionTotal = 0;
    const sess = (scoreObj && scoreObj[sk]) || {};
    for (let e = 0; e < RULES.ENDS; e++){
      const end = sess['e'+e] || {};
      for (let a = 0; a < RULES.ARROWS; a++){
        const arrow = end['a'+a];
        if (arrow && isValidScore(arrow.score)){
          const n = Number(arrow.score);
          sessionTotal += n;
          stats.filled++;
          if (n === 10) stats.count10++;
          if (arrow.isX) stats.countX++;
        }
      }
    }
    if (sk === 's1') stats.s1total = sessionTotal; else stats.s2total = sessionTotal;
  });
  stats.total = stats.s1total + stats.s2total;
  return stats;
}

function rankSort(a, b){
  if (b.total !== a.total) return b.total - a.total;
  if (b.count10 !== a.count10) return b.count10 - a.count10;
  return b.countX - a.countX;
}

/** Bangun daftar ranking dari objek athletes {} dan scores {} */
function buildRanking(athletesObj, scoresObj, filterFn){
  const list = Object.keys(athletesObj || {}).map(id => {
    const a = athletesObj[id];
    const stats = computeStats((scoresObj || {})[id]);
    return { id, ...a, ...stats };
  });
  const filtered = filterFn ? list.filter(filterFn) : list;
  filtered.sort(rankSort);
  return filtered;
}

function categoryLabel(gender, busur, jarak){
  return `${gender} · ${busur} · ${jarak}m`;
}
function categoryKey(gender, busur, jarak){
  return (gender + '_' + busur + '_' + jarak).replace(/\s+/g,'-').toLowerCase();
}

/** Kumpulkan semua kombinasi kategori (gender+busur+jarak) yang ada di data atlet */
function getAllCategories(athletesObj){
  const map = {};
  Object.values(athletesObj || {}).forEach(a => {
    const key = categoryKey(a.gender, a.busur, a.jarak);
    if (!map[key]) map[key] = { key, gender:a.gender, busur:a.busur, jarak:a.jarak, label: categoryLabel(a.gender,a.busur,a.jarak) };
  });
  return Object.values(map);
}

function juriLinkFor(athleteId){
  const base = location.href.replace(/[^/]*$/, '');
  return base + 'juri.html?id=' + athleteId;
}
