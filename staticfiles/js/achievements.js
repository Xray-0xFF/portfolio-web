const CERTS = [
  { id:1,  icon:"☁️",  name:"AWS Certified Solutions Architect",    by:"Amazon Web Services",  date:"Jan 2024", cat:"cloud",    tags:["Cloud","AWS","Infrastructure"], status:"Professional",  cred:"AWS-SA-2024-48291"   },
  { id:2,  icon:"🎨",  name:"Google UX Design Professional",         by:"Google / Coursera",    date:"Aug 2023", cat:"design",   tags:["UX","Research","Prototyping"],   status:"Specialisation", cred:"GGL-UXD-2023-33741" },
  { id:3,  icon:"⚡",  name:"Certified Scrum Master (CSM)",          by:"Scrum Alliance",       date:"May 2023", cat:"agile",    tags:["Agile","Scrum","Leadership"],    status:"Active",         cred:"CSM-2023-SCR-8820"  },
  { id:4,  icon:"💻",  name:"Meta Front-End Developer Certificate",  by:"Meta / Coursera",      date:"Dec 2022", cat:"design",   tags:["React","CSS","Accessibility"],   status:"Professional",   cred:"META-FE-2022-19021" },
  { id:5,  icon:"🤖",  name:"TensorFlow Developer Certificate",      by:"Google",               date:"Mar 2024", cat:"ai",       tags:["AI","ML","Python"],             status:"Verified",       cred:"TF-DEV-2024-88123"  },
  { id:6,  icon:"📋",  name:"Project Management Professional",       by:"PMI Institute",        date:"Sep 2023", cat:"agile",    tags:["PMP","Management","Strategy"],   status:"PMP",            cred:"PMP-2023-PMI-33901" },
  { id:7,  icon:"🗣️", name:"DELF B2 — French Language",             by:"Institut Français",    date:"Jun 2021", cat:"language", tags:["French","B2","DELF"],           status:"Certified",      cred:"DELF-B2-FR-772"     },
  { id:8,  icon:"🔒",  name:"Certified Ethical Hacker (CEH)",       by:"EC-Council",           date:"Nov 2023", cat:"cloud",    tags:["Security","Cyber","CEH"],        status:"Expert",         cred:"CEH-2023-EC-55312"  },
];

const DIPS = [
  { period:"2019 – 2022", name:"BSc Computer Science",         school:"University of Technology & Innovation", badge:"Distinction",
    desc:"Specialised in Human–Computer Interaction and distributed systems. Thesis on adaptive UI accessibility tooling, awarded the Dean's Prize for Outstanding Research.",
    chips:["Algorithms","Machine Learning","Systems","Networking","HCI"] },
  { period:"2020 – 2021", name:"Diploma in UX & Product Design", school:"Creative Design Institute",            badge:"Merit",
    desc:"18-month intensive covering the full product design lifecycle — from discovery and user research to high-fidelity prototyping and design systems.",
    chips:["Figma","Prototyping","User Research","Design Systems","Accessibility"] },
  { period:"2023 – 2024", name:"Advanced Diploma — Data Analytics", school:"Global Business School",            badge:"Distinction",
    desc:"Focused on statistical analysis, data visualisation, and ML pipelines. Built a real-time dashboard for an NGO tracking regional economic indicators.",
    chips:["Python","SQL","Tableau","Statistics","BigQuery"] },
];

const AWS = [
  { year:"2024", title:"Best Developer of the Year",           org:"Tech Summit 2024",          type:"Industry"  },
  { year:"2024", title:"Top Open-Source Contributor",          org:"GitHub Developer Fund",     type:"Community" },
  { year:"2023", title:"Innovation Award — HealthTech Track",  org:"Global Hack Weekend",       type:"Hackathon" },
  { year:"2023", title:"Dean's Prize — Outstanding Research",  org:"University of Technology",  type:"Academic"  },
  { year:"2022", title:"Best UI/UX Design — Hackbeanpot",      org:"Hackbeanpot 2022",          type:"Hackathon" },
  { year:"2022", title:"Rising Star in Tech",                  org:"Regional Tech Awards",      type:"Industry"  },
  { year:"2021", title:"DELF B2 Mention Très Bien",            org:"Institut Français",         type:"Academic"  },
  { year:"2021", title:"Top Capstone Project Award",           org:"Creative Design Institute", type:"Academic"  },
];

function renderCerts(cat) {
  const list = cat==='all' ? CERTS : CERTS.filter(c=>c.cat===cat);
  document.getElementById('cCount').textContent = list.length+' shown';
  document.getElementById('certsGrid').innerHTML = list.map(c=>`
    <div class="cert-card fu" onclick="openModal(${c.id})">
      <div class="cert-top">
        <div class="cert-icon">${c.icon}</div>
        <span class="cert-badge">${c.status}</span>
      </div>
      <div class="cert-name">${c.name}</div>
      <div class="cert-by">${c.by}</div>
      <div class="cert-foot">
        <div class="chips">${c.tags.slice(0,2).map(t=>`<span class="chip">${t}</span>`).join('')}</div>
        <span class="cert-date">${c.date}</span>
      </div>
    </div>`).join('');
}

function renderDips() {
  document.getElementById('dipStack').innerHTML = DIPS.map(d=>`
    <div class="dip-card fu">
      <div class="dip-period">${d.period}</div>
      <div>
        <div class="dip-top">
          <span class="dip-name">${d.name}</span>
          <span class="dip-badge">${d.badge}</span>
        </div>
        <div class="dip-school">${d.school}</div>
        <div class="dip-desc">${d.desc}</div>
        <div class="chips">${d.chips.map(c=>`<span class="chip">${c}</span>`).join('')}</div>
      </div>
    </div>`).join('');
}

function renderAwards() {
  document.getElementById('awardsBox').innerHTML = AWS.map(a=>`
    <div class="aw-row">
      <span class="aw-year">${a.year}</span>
      <div><div class="aw-title">${a.title}</div><div class="aw-org">${a.org}</div></div>
      <span class="aw-type">${a.type}</span>
    </div>`).join('');
}

function openModal(id) {
  const c = CERTS.find(x=>x.id===id);
  document.getElementById('modalInner').innerHTML = `
    <div class="m-head">
      <div class="m-ico">${c.icon}</div>
      <div><div class="m-cert-name">${c.name}</div><div class="m-cert-by">${c.by}</div></div>
    </div>
    <div class="m-divider"></div>
    <div class="m-fields">
      <div class="mf"><label>Issued to</label><p>Your Name</p></div>
      <div class="mf"><label>Date issued</label><p>${c.date}</p></div>
      <div class="mf"><label>Category</label><p>${c.tags[0]}</p></div>
      <div class="mf"><label>Credential ID</label><p class="cid">${c.cred}</p></div>
    </div>
    <div class="chips">${c.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div>`;
  document.getElementById('modalBg').classList.add('open');
}

document.getElementById('btnClose').onclick = ()=>document.getElementById('modalBg').classList.remove('open');
document.getElementById('modalBg').onclick = e=>{ if(e.target===e.currentTarget) e.currentTarget.classList.remove('open'); };

document.getElementById('filters').addEventListener('click', e=>{
  if(!e.target.matches('.ftab')) return;
  document.querySelectorAll('.ftab').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');
  renderCerts(e.target.dataset.cat);
});

function countUp(el, to, dur=900) {
  let s=null;
  const step=ts=>{ if(!s)s=ts; const p=Math.min((ts-s)/dur,1); el.textContent=Math.floor(p*to); if(p<1)requestAnimationFrame(step); else el.textContent=to; };
  requestAnimationFrame(step);
}

renderCerts('all');
renderDips();
renderAwards();

setTimeout(()=>{
  countUp(document.getElementById('cntC'), CERTS.length, 1000);
  countUp(document.getElementById('cntD'), DIPS.length,  800);
  countUp(document.getElementById('cntA'), AWS.length,   1200);
}, 300);