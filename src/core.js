/* Icons (simple stroke icons) + shared data */
const I = (d, extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const ic = {
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowL: I('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  play: I('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
  home: I('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  book: I('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>'),
  chat: I('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
  video: I('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>'),
  share: I('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
  chart: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 13.9H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1A1.6 1.6 0 0 0 17 4.6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>'),
  logout: I('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
  check: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'stroke-width="2.4"'),
  lock: I('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  chev: I('<path d="M6 9l6 6 6-6"/>'),
  clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  file: I('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'),
  download: I('<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>'),
  upload: I('<path d="M12 20V8M6 14l6-6 6 6M4 4h16"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
  bell: I('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>'),
  menu: I('<path d="M3 6h18M3 12h18M3 18h18"/>'),
  compass: I('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  layout: I('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>'),
  target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  award: I('<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>'),
  flame: I('<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 9 0 4 3 7 7 7z"/>'),
  star: I('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
  user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  calendar: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),
  edit: I('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>'),
  send: I('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'),
  clip: I('<path d="M21 11l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2L9.8 17a1.8 1.8 0 0 1-2.6-2.6L15 6.6"/>'),
  image: I('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>'),
  info: I('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),
  link: I('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
  layers: I('<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>'),
  x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
};
window.ic = ic;

const IMG_SRC = {
  hero:'img/hero.jpg', portrait:'img/coach-portrait.jpg', lead:'img/coach-lead.jpg', study:'img/study.jpg',
  mentor:'img/mentoring.jpg', workshop:'img/workshop.jpg', record:'img/recording.jpg', convo:'img/conversation.jpg',
  workspace:'img/workspace.jpg', office:'img/home-office.jpg'
};
const IMG = {};
Object.keys(IMG_SRC).forEach(k => { IMG[k] = (window.__resources && window.__resources['img_'+k]) || IMG_SRC[k]; });
window.IMG = IMG;

const PROGRAMS = [
  { id:'a', tag:'Foundations', title:'Program One', sub:'Foundations Program', desc:'An introductory coaching track that builds the core skills and habits every learner needs. Replace with your program description.', lessons:24, weeks:6, img:IMG.study },
  { id:'b', tag:'Most popular', title:'Program Two', sub:'Growth Program', desc:'A guided, step-by-step program with video lessons, practical assignments and coach feedback on your work.', lessons:36, weeks:10, img:IMG.workshop, featured:true },
  { id:'c', tag:'Advanced', title:'Program Three', sub:'Mastery Program', desc:'For members ready to go deeper — advanced lessons, extended projects and direct review of submissions.', lessons:42, weeks:12, img:IMG.office },
];
window.PROGRAMS = PROGRAMS;

/* Curriculum: state d=done, c=current, o=open, l=locked */
const CURRIC = [
  { n:1, t:'Getting Started', lessons:[['Welcome & how this program works','6:20','d'],['Setting your intentions','9:45','d'],['Your learning toolkit','7:10','d']] },
  { n:2, t:'Building the Foundation', lessons:[['Core principle one','12:30','d'],['Core principle two','14:05','d'],['Practical exercise walkthrough','11:15','d'],['Module 2 reflection','5:00','d']] },
  { n:3, t:'Putting It Into Practice', lessons:[['Lesson title placeholder','10:40','d'],['Applying the framework','16:20','c'],['Case study review','13:00','o'],['Video assignment: show your work','8:00','o']] },
  { n:4, t:'Refining Your Approach', lessons:[['Lesson title placeholder','12:10','l'],['Common obstacles & solutions','15:30','l'],['Peer examples breakdown','11:45','l']] },
  { n:5, t:'Sharing & Visibility', lessons:[['Creating your first post','9:20','l'],['Social post assignment','7:00','l'],['Feedback & iteration','10:10','l']] },
  { n:6, t:'Completion & Next Steps', lessons:[['Bringing it all together','14:00','l'],['Final submission','6:00','l'],['Celebrate & what\'s next','5:30','l']] },
];
window.CURRIC = CURRIC;

/* Editable text helper: e('key','default', tag) */
const ED_KEY = 'derek-edits-v1';
let EDITS = {}; try { EDITS = JSON.parse(localStorage.getItem(ED_KEY) || '{}'); } catch(_) {}
window.ed = (key, txt) => `<span data-ed="${key}">${EDITS[key] ?? txt}</span>`;
window.saveEdit = (key, html) => { EDITS[key] = html; localStorage.setItem(ED_KEY, JSON.stringify(EDITS)); };
window.resetEdits = () => { EDITS = {}; localStorage.removeItem(ED_KEY); };

window.logo = (light) => `<a href="#home" class="logo ${light?'light':''}"><span class="mark">Derek</span><span class="sub">Coaching</span></a>`;
window.ring = (pct, size=64, stroke=6, col='var(--sage)', bg='var(--sand)') => {
  const r=(size-stroke)/2, c=2*Math.PI*r;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${bg}" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-pct/100)}"/></svg>`;
};
