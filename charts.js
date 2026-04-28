/* ── DATA ── */
const BOYS_ALL  = {2022:139,2023:295,2024:450,2025:610,2026:445,2027:723,2028:874,2029:1054,2030:1395,2031:1396,2032:1481,2033:1175,2034:955,2035:623,2036:247};
const GIRLS_ALL = {2022:50,2023:148,2024:268,2025:340,2026:173,2027:299,2028:577,2029:670,2030:771,2031:798,2032:1107,2033:787,2034:624,2035:316,2036:77};
const BOYS_2025 = {2023:27,2024:29,2025:610,2026:86,2027:160,2028:266,2029:366,2030:689,2031:734,2032:887,2033:748,2034:641,2035:430,2036:146};
const GIRLS_2025= {2023:12,2024:36,2025:340,2026:34,2027:70,2028:158,2029:219,2030:349,2031:409,2032:739,2033:585,2034:430,2035:219,2036:41};
const BOYS_2026 = {2025:5,2026:7,2027:13,2028:35,2029:86,2030:141,2031:182,2032:308,2033:321,2034:284,2035:251,2036:148};
const GIRLS_2026= {2025:7,2026:5,2027:9,2028:23,2029:20,2030:56,2031:77,2032:206,2033:169,2034:254,2035:136,2036:40};
const SEASONS   = {2019:3287,2020:3382,2021:2525,2022:5762,2023:7655,2024:9695,2025:10747,2026:2877};

const GRAD_YEARS  = ['2022','2023','2024','2025','2026','2027','2028','2029','2030','2031','2032','2033','2034','2035','2036'];
const RECENT_GRAD = ['2025','2026','2027','2028','2029','2030','2031','2032','2033','2034','2035','2036'];

/* ── BRAND COLORS ── */
const C_BLUE   = '#1E63B5';
const C_NAVY   = '#0F3D7C';
const C_ORANGE = '#F26B21';
const C_LINE   = '#E6EAF0';
const C_SLATE  = '#5A6473';

/* ── CHART DEFAULTS ── */
Chart.defaults.color       = C_SLATE;
Chart.defaults.borderColor = C_LINE;
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

/* ── HELPERS ── */
function barCfg(labels, data, color, label) {
  return {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label, data, backgroundColor: color, borderRadius: 6, borderSkipped: false }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${c.parsed.y.toLocaleString()}` } }
      },
      scales: {
        x: { grid: { color: C_LINE } },
        y: { grid: { color: C_LINE }, beginAtZero: true }
      }
    }
  };
}

function groupedCfg(labels, boys, girls) {
  return {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Boys',  data: boys,  backgroundColor: C_BLUE,   borderRadius: 4, borderSkipped: false },
        { label: 'Girls', data: girls, backgroundColor: C_ORANGE, borderRadius: 4, borderSkipped: false }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: C_SLATE } },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${c.parsed.y.toLocaleString()}` } }
      },
      scales: {
        x: { grid: { color: C_LINE } },
        y: { grid: { color: C_LINE }, beginAtZero: true }
      }
    }
  };
}

/* ── INIT CHARTS ── */
function initCharts() {
  // Overview
  new Chart(document.getElementById('allBoysChart'),  barCfg(GRAD_YEARS, GRAD_YEARS.map(y=>BOYS_ALL[y]||0),  C_BLUE,   'Boys Registrants'));
  new Chart(document.getElementById('allGirlsChart'), barCfg(GRAD_YEARS, GRAD_YEARS.map(y=>GIRLS_ALL[y]||0), C_ORANGE, 'Girls Registrants'));
  new Chart(document.getElementById('combinedChart'), groupedCfg(GRAD_YEARS, GRAD_YEARS.map(y=>BOYS_ALL[y]||0), GRAD_YEARS.map(y=>GIRLS_ALL[y]||0)));

  // 2025
  new Chart(document.getElementById('b2025Chart'),    barCfg(RECENT_GRAD, RECENT_GRAD.map(y=>BOYS_2025[y]||0),  C_BLUE,   'Boys 2025'));
  new Chart(document.getElementById('g2025Chart'),    barCfg(RECENT_GRAD, RECENT_GRAD.map(y=>GIRLS_2025[y]||0), C_ORANGE, 'Girls 2025'));
  new Chart(document.getElementById('comb2025Chart'), groupedCfg(RECENT_GRAD, RECENT_GRAD.map(y=>BOYS_2025[y]||0), RECENT_GRAD.map(y=>GIRLS_2025[y]||0)));

  // 2026
  new Chart(document.getElementById('b2026Chart'),    barCfg(RECENT_GRAD, RECENT_GRAD.map(y=>BOYS_2026[y]||0),  C_BLUE,   'Boys 2026'));
  new Chart(document.getElementById('g2026Chart'),    barCfg(RECENT_GRAD, RECENT_GRAD.map(y=>GIRLS_2026[y]||0), C_ORANGE, 'Girls 2026'));
  new Chart(document.getElementById('comb2026Chart'), groupedCfg(RECENT_GRAD, RECENT_GRAD.map(y=>BOYS_2026[y]||0), RECENT_GRAD.map(y=>GIRLS_2026[y]||0)));

  // Growth trend
  new Chart(document.getElementById('growthChart'), {
    type: 'line',
    data: {
      labels: Object.keys(SEASONS),
      datasets: [{
        label: 'Total Registrants',
        data: Object.values(SEASONS),
        borderColor: C_BLUE,
        backgroundColor: 'rgba(30,99,181,0.08)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: C_BLUE,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 9
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `Registrants: ${c.parsed.y.toLocaleString()}` } }
      },
      scales: {
        x: { grid: { color: C_LINE } },
        y: { grid: { color: C_LINE }, beginAtZero: false }
      }
    }
  });

  // 2025 vs 2026 normalized %
  const b25tot = Object.values(BOYS_2025).reduce((a,b)=>a+b,0);
  const g25tot = Object.values(GIRLS_2025).reduce((a,b)=>a+b,0);
  const b26tot = Object.values(BOYS_2026).reduce((a,b)=>a+b,0);
  const g26tot = Object.values(GIRLS_2026).reduce((a,b)=>a+b,0);

  new Chart(document.getElementById('compareChart'), {
    type: 'bar',
    data: {
      labels: RECENT_GRAD,
      datasets: [
        { label: '2025 Boys %',  data: RECENT_GRAD.map(y=>+((((BOYS_2025[y]||0)/b25tot)*100).toFixed(1))),  backgroundColor: 'rgba(30,99,181,0.75)',  borderRadius: 4 },
        { label: '2025 Girls %', data: RECENT_GRAD.map(y=>+((((GIRLS_2025[y]||0)/g25tot)*100).toFixed(1))), backgroundColor: 'rgba(242,107,33,0.75)', borderRadius: 4 },
        { label: '2026 Boys %',  data: RECENT_GRAD.map(y=>+((((BOYS_2026[y]||0)/b26tot)*100).toFixed(1))),  backgroundColor: 'rgba(15,61,124,0.50)',   borderRadius: 4 },
        { label: '2026 Girls %', data: RECENT_GRAD.map(y=>+((((GIRLS_2026[y]||0)/g26tot)*100).toFixed(1))), backgroundColor: 'rgba(230,59,34,0.50)',   borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: C_SLATE } },
        tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${c.parsed.y}%` } }
      },
      scales: {
        x: { grid: { color: C_LINE } },
        y: { grid: { color: C_LINE }, beginAtZero: true, ticks: { callback: v => v + '%' } }
      }
    }
  });
}

/* ── TAB SWITCHER ── */
function showTab(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', initCharts);
