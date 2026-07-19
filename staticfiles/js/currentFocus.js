/* ── Focus areas ── */
const FOCUS = [
  { icon:"⚙️", label:"Engineering", title:"Backend Architecture", pct:72,
    desc:"Designing scalable REST & GraphQL APIs, database schema optimisation, and Redis caching layers.",
    chips:["Node.js","PostgreSQL","Redis","Docker"] },
  { icon:"🎨", label:"Design", title:"UI Component System", pct:55,
    desc:"Building a themeable, accessible design system with Storybook documentation and visual regression tests.",
    chips:["Figma","React","Storybook","a11y"] },
  { icon:"📖", label:"Learning", title:"Advanced TypeScript", pct:40,
    desc:"Deep-diving into generics, conditional types, and type-level programming to write truly type-safe systems.",
    chips:["TypeScript","Zod","tRPC"] },
];

/* ── Learning resources ── */
const LEARN = [
  { icon:"📘", name:"Designing Data-Intensive Applications",       by:"Martin Kleppmann · Book",   status:"active",   pct:"60%" },
  { icon:"🎥", name:"Full-Stack Open 2025",                        by:"University of Helsinki · Course", status:"active",  pct:"45%" },
  { icon:"📙", name:"Clean Architecture",                          by:"Robert C. Martin · Book",   status:"paused",   pct:"30%" },
  { icon:"🎥", name:"AWS Solutions Architect Exam Prep",           by:"A Cloud Guru · Course",     status:"active",   pct:"55%" },
  { icon:"📗", name:"The Pragmatic Programmer",                    by:"Hunt & Thomas · Book",      status:"complete", pct:"100%" },
];

/* ── Weekly schedule ── */
const DAYS = [
  { label:"Mon", blocks:[{t:"Coding",c:"code"},{t:"Coding",c:"code"},{t:"Learn",c:"learn"}] },
  { label:"Tue", blocks:[{t:"Design",c:"design"},{t:"Coding",c:"code"},{t:"Coding",c:"code"}] },
  { label:"Wed", blocks:[{t:"Learn",c:"learn"},{t:"Write",c:"write"},{t:"Coding",c:"code"}] },
  { label:"Thu", blocks:[{t:"Coding",c:"code"},{t:"Coding",c:"code"},{t:"Design",c:"design"}] },
  { label:"Fri", blocks:[{t:"Learn",c:"learn"},{t:"Coding",c:"code"},{t:"Write",c:"write"}] },
  { label:"Sat", blocks:[{t:"Design",c:"design"},{t:"Learn",c:"learn"},{t:"Rest",c:"rest"}] },
  { label:"Sun", blocks:[{t:"Rest",c:"rest"},{t:"Rest",c:"rest"},{t:"Rest",c:"rest"}] },
];

const CLASS_MAP = { code:"db-code", learn:"db-learn", design:"db-design", write:"db-write", rest:"db-rest" };

/* ── Goals ── */
const GOALS = [
  { time:"Q1 2025", title:"Launch Personal Portfolio v2",         desc:"Redesign and ship portfolio with new case studies and animated UI.",     tag:"done",  status:"done" },
  { time:"Q2 2025", title:"Ship SaaS Dashboard MVP",              desc:"Core authentication, dashboard shell, and first paying customer.",        tag:"now",   status:"now"  },
  { time:"Q3 2025", title:"AWS Solutions Architect Certified",    desc:"Pass the SAA-C03 exam and integrate cloud infra into the SaaS product.",  tag:"next",  status:"next" },
  { time:"Q3 2025", title:"Publish Open-Source UI Library",       desc:"Release the component system built for the SaaS as a standalone npm pkg.",tag:"next",  status:"next" },
  { time:"Q4 2025", title:"Reach 100 Paying Customers",           desc:"Product-led growth, content marketing, and community building.",          tag:"next",  status:"next" },
];

const TAG_CLASS = { done:"tag-done", now:"tag-now", next:"tag-next" };
const TAG_LABEL = { done:"✓ Done", now:"● In Progress", next:"Upcoming" };
const DOT_CLASS  = { done:"done", now:"now", next:"" };

/* ── Render focus cards ── */
document.getElementById('focusGrid').innerHTML = FOCUS.map(f => `
  <div class="focus-card fu" style="--pct:${f.pct}%">
    <div class="fc-icon">${f.icon}</div>
    <div class="fc-label">${f.label}</div>
    <div class="fc-title">${f.title}</div>
    <div class="fc-desc">${f.desc}</div>
    <div class="fc-progress-row">
      <div class="fc-track"><div class="fc-fill" data-pct="${f.pct}"></div></div>
      <span class="fc-pct">${f.pct}%</span>
    </div>
    <div class="fc-chips">${f.chips.map(c=>`<span class="chip">${c}</span>`).join('')}</div>
  </div>
`).join('');

/* ── Render learning ── */
document.getElementById('learnStack').innerHTML = LEARN.map(l => `
  <div class="learn-row fu">
    <div class="learn-emoji">${l.icon}</div>
    <div class="learn-info">
      <div class="learn-name">${l.name}</div>
      <div class="learn-by">${l.by}</div>
    </div>
    <div class="learn-right">
      <span class="learn-status status-${l.status}">${l.status==='active'?'Reading':l.status==='complete'?'Done':'Paused'}</span>
      <span class="learn-pct">${l.pct}</span>
    </div>
  </div>
`).join('');

/* ── Render weekly rhythm ── */
document.getElementById('rhythmGrid').innerHTML = DAYS.map(d => `
  <div class="day-col">
    <span class="day-label">${d.label}</span>
    <div class="day-blocks">
      ${d.blocks.map(b=>`<div class="day-block ${CLASS_MAP[b.c]}">${b.t}</div>`).join('')}
    </div>
  </div>
`).join('');

/* ── Render goals ── */
document.getElementById('goalsList').innerHTML = GOALS.map(g => `
  <div class="goal-item fu">
    <div class="goal-time">${g.time}</div>
    <div class="goal-line">
      <div class="goal-dot ${DOT_CLASS[g.status]}"></div>
      <div class="goal-connector"></div>
    </div>
    <div>
      <div class="goal-card ${g.status==='now'?'active-goal':''}">
        <div class="goal-title">${g.title}</div>
        <div class="goal-desc">${g.desc}</div>
        <span class="goal-tag ${TAG_CLASS[g.status]}">${TAG_LABEL[g.status]}</span>
      </div>
    </div>
  </div>
`).join('');

/* ── Animate progress bars on load ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    /* hero */
    const hf = document.getElementById('heroFill');
    const pct = parseInt(hf.dataset.pct);
    hf.style.width = pct + '%';
    document.getElementById('heroProgText').textContent = pct + '%';

    /* focus cards */
    document.querySelectorAll('.fc-fill').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
  }, 400);
});