'use strict';

const paths = {
  layout:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  history:'<path d="M3 11a9 9 0 1 1 2.6 7.4M3 4v7h7M12 7v5l3 2"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  circle:'<circle cx="12" cy="12" r="8"/>',
  location:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  pin:'<path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 12a22 22 0 0 0 18 0M12 12v3"/>',
  shield:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
  focus:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="3"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  edit:'<path d="m16 3 5 5-12 12-6 1 1-6Z M13 6l5 5"/>',
  external:'<path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
  download:'<path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  github:'<path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.8M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7c1 0 2-.2 2.9-.6"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  send:'<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  share:'<path d="M12 3v12m-4-8 4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  bookmark:'<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-3.5L6 21Z"/>',
  bookmarkFilled:'<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-3.5L6 21Z" fill="currentColor"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  tune:'<path d="M4 7h8m4 0h4M10 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM4 17h4m4 0h8M8 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 13h10"/>',
  hub:'<circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 7.5 3.2 2.8M17 7.5l-3.2 2.8M7 16.5l3.2-2.8M17 16.5l-3.2-2.8"/>',
  devices:'<rect x="3" y="4" width="14" height="11" rx="2"/><path d="M2 19h14"/><rect x="17" y="9" width="5" height="10" rx="1"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.file}</svg>`;
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL = value => {try {const url=new URL(value);return url.protocol==='https:'?esc(url.href):'#';}catch{return '#';}};
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const main = $('#main'), modal = $('#modal');
const sections = ['summary','education','experience','projects','certifications','achievements'];
const sectionName = s => s.charAt(0).toUpperCase()+s.slice(1);
const fmtDate = value => new Intl.DateTimeFormat(undefined,{day:'numeric',month:'short',year:'numeric'}).format(new Date(value));
const timeAgo = value => {const hrs=Math.floor((Date.now()-new Date(value))/3600000);return hrs<1?'Just now':hrs<24?`${hrs}h ago`:fmtDate(value);};
const initials = name => name.split(/\s+/).filter(Boolean).slice(0,2).map(s=>s[0]).join('').toUpperCase() || 'Y';
const percent = score => score?.percentage == null ? 'N/A' : `${Number(score.percentage).toFixed(score.percentage%1 ? 1:0)}%`;
const tag = (text, type='') => `<span class="skill-tag ${type}">${esc(text)}</span>`;
const badge = (text, type='') => `<span class="badge ${type?'badge-'+type:''}">${esc(text)}</span>`;
const companySlug = value => String(value||'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const companyTone = company => {let h=0;for(const ch of String(company||'').trim().toLowerCase())h=(h*31+ch.codePointAt(0))>>>0;return (h%6)+1;};
const jobLogoURL = job => {
  const url=job?.logo_url||state.logos?.[companySlug(job?.company)]||state.logos?.[companySlug(job?.board)];
  return url&&String(url).startsWith('/static/logos/')?esc(url):'';
};
const companyMark = (company, logoUrl='') => {
  if(logoUrl) return `<span class="company-mark company-mark-logo" aria-hidden="true"><img src="${logoUrl}" alt="" loading="lazy"></span>`;
  return `<span class="company-mark tone-${companyTone(company)}" aria-hidden="true">${esc((String(company||'').trim()[0]||'?').toUpperCase())}</span>`;
};
const SOURCE_LABELS = {greenhouse:'Greenhouse',lever:'Lever',ashby:'Ashby',workable:'Workable'};
const sourceLabel = source => SOURCE_LABELS[String(source||'').toLowerCase()]||'';
const cleanLocation = loc => {const s=String(loc||'').trim();return !s||/^(not specified|location not listed)$/i.test(s)?'':s;};
const locationType = job => /\bremote\b/i.test(job.location||'')?'Remote':'';
const isJobSaved = id => state.savedJobs.some(j=>j.id===id);
let panelTrigger=null;
const state = {candidate:null,history:[],jobs:[],savedJobs:[],jobsTab:'all',logos:{},sources:[],fetched:null,fetchedCount:0,panelJobId:null,record:null,
  tab:'analysis',editing:false,busy:null,error:'',selectedFile:null,uploading:false,configured:false,model:'',scoringVersion:1,
  filters:{role:'Software Developer Intern',location:'',entry_only:false},records:new Map(),receipt:null,
  health:null,dirty:false,loadingStep:0,loadingTimer:null,historyQuery:'',historyStatus:'all',authMode:'signin'};

function hydrateIcons(root=document) {$$('[data-icon]',root).forEach(el=>el.innerHTML=icon(el.dataset.icon));}
hydrateIcons();

async function authHeaders(){
  const auth=window.CareerLensAuth;
  const token=auth?.enabled?await auth.getToken():null;
  return token?{Authorization:`Bearer ${token}`}:{};
}
async function api(path, options={}) {
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(), 240000);
  try {
    const isForm=options.body instanceof FormData;
    const auth=window.CareerLensAuth;
    const token=auth?.enabled?await auth.getToken():null;
    const response = await fetch(path,{...options,headers:{...(isForm?{}:{'Content-Type':'application/json'}),...(token?{Authorization:`Bearer ${token}`}:{}),...options.headers},signal:controller.signal});
    const data=await response.json().catch(()=>({detail:'The server returned an unreadable response.'}));
    if(response.status===401&&auth?.enabled){
      await auth.signOut().catch(()=>{});
      showAuthGate('Your sign-in expired. Sign in again to continue.');
      throw new Error('Sign in again to continue.');
    }
    if(!response.ok) {
      let message=data.detail;
      if(Array.isArray(message)) message=message.map(x=>x.msg).join(' ');
      throw new Error(message || `Request failed (${response.status}).`);
    }
    return data;
  } catch(e) {
    if(e.name==='AbortError') throw new Error('This operation took too long. Check your connection and try again.');
    if(e instanceof TypeError) throw new Error('CareerLens could not be reached. Check your connection and try again.');
    throw e;
  } finally {clearTimeout(timeout);}
}
async function uploadResumeInChunks(file, preferredRole){
  const chunkSize=3*1024*1024,total=Math.ceil(file.size/chunkSize),uploadId=crypto.randomUUID();
  let result=null;
  for(let partIndex=0;partIndex<total;partIndex++){
    const start=partIndex*chunkSize,part=file.slice(start,Math.min(file.size,start+chunkSize));
    const body=new FormData();body.append('file',part,`resume-part-${partIndex+1}.bin`);
    body.append('upload_id',uploadId);body.append('part_index',String(partIndex));
    body.append('part_count',String(total));body.append('preferred_role',preferredRole);
    const progress=$('#upload-progress');
    if(progress)progress.innerHTML=`<div class="upload-busy" role="status"><span class="spinner"></span><div>Uploading resume · part ${partIndex+1} of ${total}<small>Your original 10 MB upload limit is supported.</small></div></div>`;
    result=await api('/api/resume/chunks',{method:'POST',body});
  }
  if(!result?.complete)throw new Error('The resume upload was incomplete. Please choose the PDF again.');
  return result;
}

let toastTimer;
function toast(message, error=false) {
  clearTimeout(toastTimer);
  $('#toast-region').innerHTML=`<div class="toast ${error?'error':''}">${icon(error?'info':'checkCircle')}<span>${esc(message)}</span><button class="icon-button" data-action="dismiss-toast" aria-label="Dismiss notification">${icon('close')}</button></div>`;
  toastTimer=setTimeout(()=>$('#toast-region').innerHTML='',error?14000:6500);
}
function notice(message,type='') {return `<div class="inline-notice ${type}" role="${type==='error'?'alert':'note'}">${icon('info')}<span>${esc(message)}</span></div>`;}
function empty(iconName,title,description,action,label) {return `<div class="empty-state"><div class="empty-icon">${icon(iconName)}</div><h2>${esc(title)}</h2><p>${esc(description)}</p>${action?`<button class="button button-primary" data-action="${action}">${icon(action==='upload'?'upload':'search')}${esc(label)}</button>`:''}</div>`;}
function titleBlock(kicker,title,description,actions='') {return `<div class="page-heading"><div><div class="eyebrow">${esc(kicker)}</div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${actions}</div>`;}
function showAuthGate(message='') {
  document.body.classList.add('auth-locked');
  document.documentElement.classList.add('auth-route');
  $('#sidebar-name').textContent='Not signed in';$('#avatar').textContent='G';
  const sub=$('#sidebar-sub');if(sub)sub.textContent='Sign-in required';
  $('#connection').innerHTML='<span class="live-dot"></span>Signed out';$('#connection').classList.remove('needs-key');
  state.authMode='signin';
  main.innerHTML=renderAuthGate(message);
}
async function downloadWithAuth(url){
  const response=await fetch(url,{headers:await authHeaders()});
  if(!response.ok){let message='Download failed.';try{message=(await response.json()).detail||message;}catch{}throw new Error(message);}
  const blob=await response.blob();
  const disposition=response.headers.get('Content-Disposition')||'';
  const match=disposition.match(/filename="?([^";]+)"?/i);
  const name=match?match[1]:'careerlens-download';
  const href=URL.createObjectURL(blob);
  const link=document.createElement('a');link.href=href;link.download=name;document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(href),1000);
}
document.addEventListener('click',async event=>{
  const link=event.target.closest('a[href^="/api/"]');
  if(!link||!window.CareerLensAuth?.enabled||link.target==='_blank')return;
  event.preventDefault();
  try{await downloadWithAuth(link.getAttribute('href'));}catch(e){toast(e.message,true);}
},true);
function isBusy(){return !!state.busy;}
function loading(title, description, steps=[]) {
  const active=Math.min(state.loadingStep,Math.max(0,steps.length-1));
  return `<div class="loading-panel" role="status"><span class="spinner spinner-large"></span><h2>${esc(title)}</h2><p>${esc(description)}</p>${steps.length?`<div class="loading-steps">${steps.map((s,i)=>`<span class="${i<active?'done':i===active?'current':''}">${icon(i<active?'check':['file','focus','shield'][i%3])}${esc(s)}</span>`).join('')}</div><p class="loading-progress" aria-live="polite">Step ${active+1} of ${steps.length}${active===steps.length-1?' · almost there':''}</p>`:''}</div>`;
}
function startLoadingSteps(){stopLoadingSteps();state.loadingStep=0;state.loadingTimer=setInterval(()=>{if(!state.busy)return;if(state.loadingStep<4){state.loadingStep++;render();}},12000);}
function stopLoadingSteps(){if(state.loadingTimer){clearInterval(state.loadingTimer);state.loadingTimer=null;}state.loadingStep=0;}
async function copyValue(text, message='Copied to clipboard.'){
  if(!text)return;
  try{await navigator.clipboard.writeText(text);}
  catch{
    const prev=document.activeElement;
    const host=$('#job-panel-layer:not([hidden]) #job-panel')||document.body;
    const ta=document.createElement('textarea');
    ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
    host.appendChild(ta);ta.select();const copied=document.execCommand('copy');ta.remove();
    if(prev&&document.contains(prev))prev.focus({preventScroll:true});
    if(!copied){toast('Could not copy the link. Select and copy it from the page.',true);return false;}
  }
  toast(message);return true;
}
function setSidebar() {
  const authUser=window.CareerLensAuth?.user;
  const name=state.candidate?.profile.name||authUser?.name;
  $('#sidebar-name').textContent=name||'Your workspace';$('#avatar').textContent=initials(name||'Your workspace');
  const sub=$('#sidebar-sub');if(sub)sub.textContent=authUser?.email?`${authUser.email} · ${authUser.provider||'Google'}`:'Personal workspace';
  const signout=$('#signout-btn');if(signout)signout.hidden=!window.CareerLensAuth?.enabled;
  const servicesReady=state.health?.status==='ok';
  $('#connection').innerHTML=`<span class="live-dot"></span>${servicesReady?'Workspace ready':'Reconnecting'}`;
  $('#connection').classList.toggle('needs-key',!servicesReady);
  $('#connection').title=servicesReady?'Workspace services are available.':'Reconnecting to workspace services.';
  const count=$('#job-count');count.hidden=!state.jobs.length;count.textContent=state.jobs.length;
}
function updateSidebarAccess(){const hidden=window.matchMedia('(max-width:760px)').matches&&!$('#sidebar').classList.contains('open');$('#sidebar').inert=hidden;$('#sidebar').setAttribute('aria-hidden',String(hidden));}
window.addEventListener('resize',updateSidebarAccess);
updateSidebarAccess();
function currentRoute(){return (location.hash.slice(1)||'overview').split('/')[0];}
function go(route){if(location.hash===`#${route}`)render();else location.hash=route;}

const WL_SAMPLES = [
  {id:'s1',company:'Stripe',logo:'/static/logos/stripe.png',tone:1,board:'Greenhouse',title:'Product Designer, Developer Experience',loc:'San Francisco',type:'Full-time',early:false,saved:false,segs:4,tier:'Good overlap',skills:['Design Systems','Figma','Prototyping'],extra:2,reasons:['ROLE KEYWORDS: DESIGNER','4 SKILLS APPEAR IN LISTING'],summary:'Focuses on developer dashboards, API key ergonomics, and reusable design system primitives.'},
  {id:'s2',company:'Spotify',logo:'',tone:3,board:'Lever',title:'Software Engineer Intern, Creator Tools',loc:'Remote',type:'Intern',early:true,saved:true,segs:5,tier:'Strong overlap',skills:['TypeScript','React','Python'],extra:3,reasons:['EARLY-CAREER TITLE','6 SKILLS APPEAR IN LISTING'],summary:'Build interactive web tooling and metrics surfaces with TypeScript, React, and Python APIs.'},
  {id:'s3',company:'Ramp',logo:'/static/logos/ramp.png',tone:4,board:'Ashby',title:'Frontend Engineer, Design Platform',loc:'New York',type:'Full-time',early:false,saved:false,segs:3,tier:'Good overlap',skills:['TypeScript','React','CSS Grid'],extra:1,reasons:['ROLE KEYWORDS: ENGINEER','3 SKILLS APPEAR IN LISTING'],summary:'Craft accessible financial workflows, keyboard-first tables, and fast component libraries.'},
  {id:'s4',company:'Cloudflare',logo:'/static/logos/cloudflare.png',tone:2,board:'Greenhouse',title:'Systems Engineer, Edge Runtime',loc:'Austin · Remote',type:'Full-time',early:false,saved:false,segs:2,tier:'Some overlap',skills:['Python','Docker','Full-time'],extra:0,reasons:['ROLE KEYWORDS: ENGINEER'],summary:'Maintain build pipelines, runtime telemetry, and developer CLI workflows.'},
  {id:'s5',company:'Klaviyo',logo:'',tone:5,board:'Workable',title:'Junior UX Researcher, Analytics',loc:'Boston',type:'Full-time',early:true,saved:false,segs:2,tier:'Some overlap',skills:['Figma','SQL','Full-time'],extra:0,reasons:['EARLY-CAREER TITLE','2 SKILLS APPEAR IN LISTING'],summary:'Partner with product engineers on usability testing and data-heavy dashboard flows.'},
  {id:'s6',company:'HSI',logo:'',tone:6,board:'Workable',title:'Software Developer Intern, Core',loc:'Remote',type:'Intern',early:true,saved:true,segs:4,tier:'Good overlap',skills:['Python','SQL','Remote'],extra:1,reasons:['EARLY-CAREER TITLE','4 SKILLS APPEAR IN LISTING'],summary:'Contribute to backend REST services, automated tests, and SQL reporting pipelines.'},
];

const WL_DIFFS = {
  experience:{label:'Experience (3)',orig:'Worked on UI components and helped engineering teams ship faster across web products.',rewritten:'Built reusable React and TypeScript UI components documented in your resume, reducing layout regressions across web views.',cite:'Original PDF · Experience #1',cov:'42% → 78%'},
  projects:{label:'Projects (4)',orig:'Made a Python library catalog web app with a database and search bar.',rewritten:'Built a Python and SQL library catalog supporting 3 structured search filters and CSV exports.',cite:'Original PDF · Project #2',cov:'54% → 82%'},
  skills:{label:'Skills (23)',orig:'Familiar with frontend, backend, databases, and version control tools.',rewritten:'Python, TypeScript, React, SQL, REST APIs, Git (matched directly to role requirements).',cite:'Original PDF · Skills list',cov:'60% → 85%'},
  education:{label:'Education',orig:'Computer Science undergraduate student, expected graduation 2027.',rewritten:'B.Tech in Computer Science (2023–2027) · Coursework in databases and software engineering.',cite:'Original PDF · Education',cov:'42% → 78%'},
};

const wlState = {
  macTab:'all', macEarly:false, macSaved:new Set(['s2','s6']), macOpenId:null,
  mbOpen:true, mbRemote:false, mbStrong:true, mbSaved:false, mzTab:'all',
  zoomFilter:'all', boardFilter:'all', cmdIdx:0, diffTab:'experience', diffChoice:'rewrite', shortlistIdx:0
};

const wlMarkHTML = (item, sizeClass='wl-mock-logo') => item.logo
  ? `<span class="${sizeClass} wl-mock-logo-img" aria-hidden="true"><img src="${item.logo}" alt=""></span>`
  : `<span class="${sizeClass} tone-${item.tone}" aria-hidden="true">${esc(item.company[0])}</span>`;

function wlMockCardHTML(item){
  const saved=wlState.macSaved.has(item.id);
  const segs=Array.from({length:5},(_,i)=>`<span class="${i<item.segs?'seg-filled':'seg-empty'}"></span>`).join('');
  return `<div class="wl-mock-card" role="button" tabindex="0" data-wl-action="mac-card" data-id="${item.id}" aria-label="Preview ${esc(item.title)} at ${esc(item.company)}">
    <div class="wl-mc-top">
      <div class="wl-mc-head">
        ${wlMarkHTML(item)}
        <div class="wl-mc-actions">
          <span class="source-chip">${esc(item.board)}</span>
          <button type="button" class="job-icon-btn" data-wl-action="mac-share" data-id="${item.id}" aria-label="Share ${esc(item.company)}">${icon('share')}</button>
          <button type="button" class="job-icon-btn job-bookmark-btn ${saved?'is-saved':''}" data-wl-action="mac-bookmark" data-id="${item.id}" aria-pressed="${saved}" aria-label="Toggle save ${esc(item.company)}">${icon(saved?'bookmarkFilled':'bookmark')}</button>
        </div>
      </div>
      <div>
        <div class="wl-mc-company">${esc(item.company)}</div>
        <div class="wl-mc-title">${esc(item.title)}</div>
      </div>
      <div class="wl-mc-overlap">
        <div class="wl-mc-segs" aria-hidden="true">${segs}</div>
        <span class="wl-mc-tier">${esc(item.tier)}</span>
      </div>
      <div class="wl-mc-panel">
        ${item.skills.slice(0,2).map(s=>`<span class="job-chip job-chip-matched">${icon('check')}<span>${esc(s)}</span></span>`).join('')}
        ${item.extra?`<span class="job-chip job-chip-more">+${item.extra}</span>`:''}
      </div>
    </div>
    <div class="wl-mc-foot">
      <span class="wl-mc-loc">${esc(item.loc)} · ${esc(item.type)}</span>
      <span class="wl-mc-analyse">Analyse</span>
    </div>
  </div>`;
}

function wlFilteredMacJobs(){
  return WL_SAMPLES.filter(j=>{
    if(wlState.macTab==='saved'&&!wlState.macSaved.has(j.id))return false;
    if(wlState.macEarly&&!j.early)return false;
    return true;
  });
}

function wlMacPanelHTML(){
  const item=WL_SAMPLES.find(j=>j.id===wlState.macOpenId);
  if(!item)return '';
  return `<div class="wl-mp-head">
    <div class="wl-mp-comp">${wlMarkHTML(item)}<div><div class="wl-mp-cname">${esc(item.company)}</div><div class="wl-mp-src">Published on ${esc(item.board)}</div></div></div>
    <button type="button" class="job-icon-btn" data-wl-action="mac-panel-close" aria-label="Close preview">${icon('close')}</button>
  </div>
  <div class="wl-mp-body">
    <div class="wl-mp-title">${esc(item.title)}</div>
    <div class="wl-row-gap"><span class="job-chip">${esc(item.loc)}</span><span class="job-chip">${esc(item.type)}</span></div>
    <div class="wl-mp-why">
      <div class="wl-mp-why-h">Why this role?</div>
      <div class="wl-row-gap">${item.reasons.map(r=>`<span class="job-panel-reason-chip">${esc(r)}</span>`).join('')}</div>
      <p>${esc(item.summary)}</p>
    </div>
    <div class="wl-mp-note">Skill mentions help with discovery; required-skill coverage is assessed separately inside the workspace.</div>
  </div>
  <div class="wl-mp-foot">
    <span>Preview mode</span>
    <a href="#auth" class="wl-pill wl-pill-ink wl-pill-sm">Open workspace</a>
  </div>`;
}

function renderWelcomeMacZoomCards(){
  const items=WL_SAMPLES.filter(j=>{
    if(wlState.mzTab==='saved'&&!wlState.macSaved.has(j.id))return false;
    if(wlState.mbRemote&&!/remote/i.test(j.loc))return false;
    if(wlState.mbStrong&&j.segs<3)return false;
    if(wlState.mbSaved&&!wlState.macSaved.has(j.id))return false;
    return true;
  }).slice(0,2);
  if(!items.length)return `<div class="wl-mz-card"><span class="wl-mono-muted">No sample roles match all active quick filters — toggle a switch or tab.</span></div>`;
  return items.map((item)=>{
    const saved=wlState.macSaved.has(item.id);
    const segs=Array.from({length:5},(_,k)=>`<span class="${k<item.segs?'seg-filled':'seg-empty'}"></span>`).join('');
    return `<div class="wl-mz-card">
      <div class="wl-row-between">
        ${wlMarkHTML(item)}
        <div class="wl-mc-actions">
          <span class="source-chip">${esc(item.board)}</span>
          <button type="button" class="job-icon-btn" data-wl-action="mac-share" data-id="${item.id}" aria-label="Share ${esc(item.company)}">${icon('share')}</button>
          <button type="button" class="job-icon-btn job-bookmark-btn ${saved?'is-saved':''}" data-wl-action="mac-bookmark" data-id="${item.id}" aria-pressed="${saved}" aria-label="Toggle save ${esc(item.company)}">${icon(saved?'bookmarkFilled':'bookmark')}</button>
        </div>
      </div>
      <div>
        <div class="wl-mc-company">${esc(item.company)}</div>
        <div class="wl-zoom-card-title">${esc(item.title)}</div>
      </div>
      <div class="wl-mc-overlap"><div class="wl-mc-segs">${segs}</div><span class="wl-mc-tier">${esc(item.tier)} · ${item.segs} skills</span></div>
      <div class="wl-mc-panel">
        ${item.skills.map(s=>`<span class="job-chip job-chip-matched">${icon('check')}<span>${esc(s)}</span></span>`).join('')}
        ${item.extra?`<span class="job-chip job-chip-more">+${item.extra}</span>`:''}
      </div>
      <div class="wl-mc-foot">
        <span class="wl-mc-loc">${esc(item.loc)} · ${esc(item.type)}</span>
        <span class="wl-mc-analyse">Analyse</span>
      </div>
    </div>`;
  }).join('');
}
function renderWelcomeMacZoomCount(){
  const n=WL_SAMPLES.filter(j=>{
    if(wlState.mbRemote&&!/remote/i.test(j.loc))return false;
    if(wlState.mbStrong&&j.segs<3)return false;
    if(wlState.mbSaved&&!wlState.macSaved.has(j.id))return false;
    return true;
  }).length;
  return `${n} relevant ${n===1?'role':'roles'}`;
}

function renderWelcomeBoardRows(){
  const items=WL_SAMPLES.filter(j=>{
    if(wlState.boardFilter==='remote')return /remote/i.test(j.loc);
    if(wlState.boardFilter==='early')return j.early;
    return true;
  }).slice(0,3);
  const tones=['blush','sky','mint'];
  return items.map((item,i)=>`<div class="wl-board-row">
    <div class="wl-board-row-left">
      <span class="company-mark wl-board-row-mark tone-${item.tone}">${esc(item.company[0])}</span>
      <span class="wl-board-row-txt">${esc(item.company)} · ${esc(item.title.split(',')[0])}</span>
    </div>
    <span class="wl-tag-pill wl-tone-${tones[i%3]}">${esc(item.board)}</span>
  </div>`).join('');
}

function renderWelcomeDiffContent(){
  const d=WL_DIFFS[wlState.diffTab]||WL_DIFFS.experience;
  const origChosen=wlState.diffChoice==='original';
  return `<div class="wl-diff-cols">
    <div class="wl-diff-box ${origChosen?'is-chosen':''}">
      <span class="wl-diff-label">Original line</span>
      <p class="wl-diff-txt"><span class="${origChosen?'':'wl-diff-del'}">${esc(d.orig)}</span></p>
    </div>
    <div class="wl-diff-box ${!origChosen?'is-chosen':''}">
      <div class="wl-row-between">
        <span class="wl-diff-label wl-diff-label-ink">Fact-locked rewrite</span>
        <span class="wl-tag-pill wl-tag-mono wl-tone-mint">VERIFIED</span>
      </div>
      <p class="wl-diff-txt"><span class="${origChosen?'':'wl-diff-ins'}">${esc(d.rewritten)}</span></p>
    </div>
  </div>
  <div class="wl-diff-bar">
    <div class="wl-diff-cite"><span class="wl-diff-dot"></span><span>Cites <strong>${esc(d.cite)}</strong></span></div>
    <div class="wl-row-gap">
      <button type="button" class="wl-filter-pill ${origChosen?'is-active':''}" data-wl-action="diff-choice" data-choice="original">Keep original</button>
      <button type="button" class="wl-filter-pill ${!origChosen?'is-active':''}" data-wl-action="diff-choice" data-choice="rewrite">Accept rewrite</button>
    </div>
  </div>`;
}

function renderWelcomeShortlistCenter(){
  const item=WL_SAMPLES[wlState.shortlistIdx]||WL_SAMPLES[0];
  return `<div class="wl-why-preview">
    <div class="wl-col-gap">
      <div class="wl-row-gap">${item.reasons.map(r=>`<span class="job-panel-reason-chip">${esc(r)}</span>`).join('')}</div>
      <p class="wl-diff-txt">${esc(item.summary)}</p>
    </div>
    <div class="wl-why-foot">
      <span class="wl-mono-muted">${esc(item.loc)} · ${esc(item.type)}</span>
      <span class="wl-mono-rasp">${esc(item.board)}</span>
    </div>
  </div>`;
}

function renderWelcome() {
  const logoSvg=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5" stroke="#FFFFFF" stroke-width="1.8"/><circle cx="8" cy="8" r="1.7" fill="#C2336B"/></svg>`;
  const macJobs=wlFilteredMacJobs();
  const cmdItems=[['Analyse Stripe role','⏎'],['Compare missing skills','⌘ G'],['Export tailored PDF','⌘ E']];
  const faqs=[
    ['Does CareerLens invent experience to raise my match score?','No. Every suggested rewrite is verified independently against your saved profile. Names, dates, and metrics stay locked, and missing requirements remain visible as gaps.'],
    ['Where do the live job listings come from?','Listings are fetched directly from public Greenhouse, Lever, Ashby, and Workable career boards with zero third-party aggregator clutter.'],
    ['How is my resume handled?','CareerLens sends the PDF to Gemini to extract its contents, then saves your profile, uploaded PDF, and prepared versions in private account storage. Nothing is sent to employers automatically.'],
    ['What formats can I export?','Generate a single-column A4 text-extractable PDF, or export tailored versions as Word (.docx) and plain text (.txt).'],
  ];
  const sketches=[
    {cls:'wl-sketch-1',ic:'file',target:'wl-simplified',label:'Jump to PDF extraction'},
    {cls:'wl-sketch-2',ic:'bookmark',target:'wl-tailoring',label:'Jump to saved roles'},
    {cls:'wl-sketch-3',ic:'briefcase',target:'wl-boards',label:'Jump to live boards'},
    {cls:'wl-sketch-4',ic:'checkCircle',target:'wl-tailoring',label:'Jump to fact verification'},
    {cls:'wl-sketch-5',ic:'shield',target:'wl-faq',label:'Jump to privacy FAQ'},
    {cls:'wl-sketch-6',ic:'tune',target:'wl-simplified',label:'Jump to filters'},
  ];

  return `<div class="wl-page">
<header class="wl-nav">
  <div class="wl-nav-wrap wl-nav-inner">
    <nav class="wl-links" aria-label="Primary">
      <a href="#wl-simplified" data-wl-scroll="wl-simplified">Workflow</a>
      <a href="#wl-tailoring" data-wl-scroll="wl-tailoring">Tailoring</a>
      <a href="#wl-boards" data-wl-scroll="wl-boards">Boards</a>
      <a href="#wl-faq" data-wl-scroll="wl-faq">FAQ</a>
    </nav>
    <a class="wl-mark-link" href="#auth" aria-label="CareerLens workspace">
      <span class="wl-mark-box">${logoSvg}</span>
      <span class="wl-mark-word">CareerLens</span>
    </a>
    <div class="wl-nav-right">
      <a class="wl-nav-muted" href="#wl-boards" data-wl-scroll="wl-boards">Explore features</a>
      <a class="wl-pill wl-pill-ink wl-pill-sm" href="#auth">Open workspace</a>
      <button class="wl-menu-btn" type="button" data-action="welcome-menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="wl-drawer">${icon('menu')}</button>
    </div>
  </div>
  <div class="wl-drawer" id="wl-drawer" hidden>
    <nav aria-label="Mobile menu">
      <a href="#wl-simplified" data-wl-scroll="wl-simplified">Workflow</a>
      <a href="#wl-tailoring" data-wl-scroll="wl-tailoring">Tailoring</a>
      <a href="#wl-boards" data-wl-scroll="wl-boards">Boards</a>
      <a href="#wl-faq" data-wl-scroll="wl-faq">FAQ</a>
      <a href="#auth">Open workspace</a>
    </nav>
  </div>
</header>

<section class="wl-hero" id="wl-top">
  <div class="wl-wrap wl-hero-shell">
    <div class="wl-sketch-layer">
      ${sketches.map(s=>`<button type="button" class="wl-sketch ${s.cls}" data-wl-action="sketch-pop" data-wl-scroll="${s.target}" aria-label="${s.label}">${icon(s.ic)}</button>`).join('')}
    </div>

    <div class="wl-hero-center">
      <button type="button" class="wl-hero-badge wl-hero-anim" data-wl-action="badge-pop" aria-label="CareerLens emblem">
        <span class="wl-mark-box wl-mark-box-lg">${logoSvg}</span>
      </button>
      <span class="wl-hero-kicker wl-hero-anim wl-d1">CareerLens</span>
      <h1 class="wl-hero-anim wl-d2">It’s <em class="wl-em">focused.</em></h1>
      <p class="wl-hero-sub wl-hero-anim wl-d3">Bring job matches and resume preparation into one private, fact-checked workspace.</p>
      <div class="wl-hero-ctas wl-hero-anim wl-d4">
        <button type="button" class="wl-pill wl-pill-ink" data-action="upload">Upload your resume</button>
        <a href="#auth" class="wl-link-cta">Open workspace →</a>
      </div>
    </div>

    <div class="wl-stage-card wl-hero-anim wl-d5">
      <div class="wl-stage-inner">
        <div class="wl-mac-wrap" id="wl-mac-wrap">
          <div class="macbook-bezel">
            <div class="macbook-screen">
              <div class="macos-menubar">
                <div class="macos-menu-left">
                  <strong>CareerLens</strong>
                  <span>File</span><span>Edit</span><span>View</span><span>Window</span>
                </div>
                <div class="macbook-notch" aria-hidden="true"></div>
                <div class="macos-menu-right">
                  <span>Private workspace</span>
                </div>
              </div>
              <div class="macos-desktop">
                <div class="macos-win">
                  <div class="macos-win-bar">
                    <div class="macos-dots" aria-hidden="true"><span class="dot-close"></span><span class="dot-min"></span><span class="dot-max"></span></div>
                    <span class="macos-win-title">CareerLens — Find jobs</span>
                    <span class="macos-win-meta">${macJobs.length} shown</span>
                  </div>
                  <div class="scale-stage" data-scale-stage="1120" data-aspect="0.54">
                    <div class="scale-inner scale-inner-mac">
                      <div class="wl-app-rail">
                        <div class="wl-app-rail-top">
                          <span class="wl-mark-box wl-mark-box-rail">${logoSvg}</span>
                          <div class="wl-app-nav">
                            <div class="wl-app-nav-item">${icon('layout')}<span>Overview</span></div>
                            <div class="wl-app-nav-item active">${icon('search')}<span>Find jobs</span></div>
                            <div class="wl-app-nav-item">${icon('file')}<span>My resume</span></div>
                            <div class="wl-app-nav-item">${icon('history')}<span>Applied</span></div>
                          </div>
                        </div>
                        <span class="wl-app-avatar">DM</span>
                      </div>
                      <div class="wl-app-main">
                        <div>
                          <div class="wl-app-eyebrow">OPPORTUNITIES</div>
                          <div class="wl-app-h">Find your next <em class="wl-em">role.</em></div>
                        </div>
                        <div class="wl-app-search">
                          <div class="pill-input">${icon('search')}<span>Software Engineer, Product Designer</span></div>
                          <div class="pill-input wl-app-loc">${icon('location')}<span>San Francisco or Remote</span></div>
                          <span class="wl-pill wl-pill-ink wl-pill-sm">Find roles</span>
                          <button type="button" class="pill-switch ${wlState.macEarly?'is-on':''}" data-wl-action="mac-early" aria-pressed="${wlState.macEarly}">
                            <span class="switch-track"><span class="switch-thumb"></span></span>
                            <span>Early-career only</span>
                          </button>
                        </div>
                        <div class="wl-app-tabs">
                          <div class="wl-app-tabs-left">
                            <button type="button" class="jobs-tab ${wlState.macTab==='all'?'active':''}" data-wl-action="mac-tab" data-tab="all">Browse all</button>
                            <button type="button" class="jobs-tab ${wlState.macTab==='saved'?'active':''}" data-wl-action="mac-tab" data-tab="saved">Saved <span class="tab-count-chip" id="wl-mac-saved-count">${wlState.macSaved.size}</span></button>
                          </div>
                          <span class="wl-app-count" id="wl-mac-count">${macJobs.length} relevant roles · click any card</span>
                        </div>
                        <div class="wl-app-grid" id="wl-mac-grid">${macJobs.map(wlMockCardHTML).join('')}</div>
                      </div>
                      <aside class="wl-mock-panel-pop ${wlState.macOpenId?'is-open':''}" id="wl-mac-panel">${wlMacPanelHTML()}</aside>
                    </div>
                  </div>
                </div>
                <div class="macos-dock" aria-hidden="true">
                  <span class="dock-app wl-tone-sky">${icon('file')}</span>
                  <span class="dock-app wl-pill-ink">${logoSvg}</span>
                  <span class="dock-app wl-tone-mint">${icon('checkCircle')}</span>
                  <span class="dock-sep"></span>
                  <span class="dock-app wl-bento-sheet">${icon('layers')}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="macbook-base" aria-hidden="true"><div class="macbook-base-lip"></div></div>
        </div>

        <div class="iphone-shell" aria-hidden="true">
          <div class="iphone-bezel">
            <div class="iphone-screen">
              <div class="wl-phone-status">
                <span class="wl-phone-time">9:41</span>
                <span class="iphone-island"></span>
                <span class="wl-phone-local">PRIVATE</span>
              </div>
              <div class="scale-stage" data-scale-stage="340" data-aspect="1.62">
                <div class="scale-inner scale-inner-phone">
                  <div class="wl-phone-bar">
                    <div class="wl-phone-brand"><span class="wl-mark-box wl-mark-box-md">${logoSvg}</span><strong>Find jobs</strong></div>
                    <span class="wl-phone-avatar">DM</span>
                  </div>
                  <div><div class="wl-phone-eyebrow">OPPORTUNITIES</div><div class="wl-phone-h">Find your next <em class="wl-em">role.</em></div></div>
                  ${wlMockCardHTML(WL_SAMPLES[0])}
                  ${wlMockCardHTML(WL_SAMPLES[1])}
                </div>
              </div>
              <div class="wl-phone-home"><span class="iphone-home-bar"></span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="wl-section" id="wl-simplified">
  <div class="wl-wrap">
    <div class="wl-sec-head" data-wl-reveal>
      <h2>Job search, simplified.</h2>
      <p>Try the interactive filters and live extraction previews below.</p>
    </div>

    <article class="wl-bento-card wl-bento-full" data-wl-reveal>
      <div class="wl-bento-copy">
        <span class="wl-bento-icon">${icon('bolt')}</span>
        <h3>See your skill overlap at a glance</h3>
        <p>Scan live Greenhouse, Lever, Ashby, and Workable roles with five tactile segments and matched skill chips.</p>
      </div>
      <div class="wl-maczoom-stage">
        <div class="wl-maczoom-bezel">
          <div class="wl-maczoom-screen">
            <div class="wl-maczoom-bar">
              <button type="button" class="wl-mb-trigger ${wlState.mbOpen?'is-open':''}" data-wl-action="mb-toggle" aria-expanded="${wlState.mbOpen}" aria-label="Toggle CareerLens menu bar popover">${icon('focus')}<span>CareerLens · ${WL_SAMPLES.length} roles</span></button>
              <span aria-hidden="true">${icon('search')}</span>
              <span class="wl-mb-clock">Wed Dec 16 &nbsp;9:41 AM</span>
            </div>
            <div class="wl-maczoom-desktop">
              <div class="wl-maczoom-app">
                <div class="wl-mz-rail">
                  <div>
                    <div class="wl-mz-brand">${icon('focus')}<span>CareerLens</span></div>
                    <div class="wl-mz-nav">
                      <div class="wl-mz-item is-active">${icon('search')}<span>Find jobs</span></div>
                      <div class="wl-mz-item">${icon('bookmark')}<span>Saved roles</span></div>
                      <div class="wl-mz-item">${icon('file')}<span>My resume</span></div>
                    </div>
                  </div>
                  <div class="wl-mz-nav">
                      <div class="wl-mz-item">${icon('shield')}<span>Private storage</span></div>
                  </div>
                </div>
                <div class="wl-mz-main">
                  <div>
                    <div class="wl-app-eyebrow">OPPORTUNITIES</div>
                    <div class="wl-app-h">Find your next <em class="wl-em">role.</em></div>
                  </div>
                  <div class="wl-app-tabs">
                    <div class="wl-app-tabs-left">
                      <button type="button" class="jobs-tab ${wlState.mzTab==='all'?'active':''}" data-wl-action="mz-tab" data-tab="all">Browse all</button>
                      <button type="button" class="jobs-tab ${wlState.mzTab==='saved'?'active':''}" data-wl-action="mz-tab" data-tab="saved">Saved <span class="tab-count-chip" id="wl-mz-saved-count">${wlState.macSaved.size}</span></button>
                    </div>
                    <span class="wl-app-count" id="wl-mz-count">${renderWelcomeMacZoomCount()}</span>
                  </div>
                  <div class="wl-mz-cards" id="wl-mz-cards">${renderWelcomeMacZoomCards()}</div>
                </div>
              </div>

              <div class="wl-mb-popover ${wlState.mbOpen?'is-open':''}" id="wl-mb-popover">
                <div class="wl-mb-sec">
                  <span class="wl-mb-cap">Your workspace</span>
                  <a href="#jobs" class="wl-mb-link-row">
                    <span>CareerLens Job Search<small>Browse live company boards</small></span>
                    ${icon('arrow')}
                  </a>
                </div>
                <div class="wl-mb-sec">
                  <span class="wl-mb-cap">Quick Filters</span>
                  <button type="button" class="wl-mb-toggle-row ${wlState.mbRemote?'is-on':''}" data-wl-action="mb-filter" data-key="mbRemote" aria-pressed="${wlState.mbRemote}">
                    <span class="wl-mb-toggle-left">${icon('pin')}<span>Remote Only</span></span>
                    <span class="wl-mb-switch"><span class="wl-mb-knob"></span></span>
                  </button>
                  <button type="button" class="wl-mb-toggle-row ${wlState.mbStrong?'is-on':''}" data-wl-action="mb-filter" data-key="mbStrong" aria-pressed="${wlState.mbStrong}">
                    <span class="wl-mb-toggle-left">${icon('bolt')}<span>Strong Overlap</span></span>
                    <span class="wl-mb-switch"><span class="wl-mb-knob"></span></span>
                  </button>
                  <button type="button" class="wl-mb-toggle-row ${wlState.mbSaved?'is-on':''}" data-wl-action="mb-filter" data-key="mbSaved" aria-pressed="${wlState.mbSaved}">
                    <span class="wl-mb-toggle-left">${icon('bookmark')}<span>Saved Jobs</span></span>
                    <span class="wl-mb-switch"><span class="wl-mb-knob"></span></span>
                  </button>
                </div>
                <div class="wl-mb-sec">
                  <span class="wl-mb-cap">Recent Activity</span>
                  <div class="wl-mb-link-row"><span>Prepared Stripe PDF</span><span class="wl-mono-muted">2h ago</span></div>
                </div>
                <a href="#auth" class="wl-mb-foot"><span>Open CareerLens</span>${icon('external')}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>

    <div class="wl-bento-grid-2">
      <article class="wl-bento-card wl-d1" data-wl-reveal>
        <div class="wl-bento-copy">
          <span class="wl-bento-icon">${icon('file')}</span>
          <h3>Instant PDF extraction</h3>
          <p>Upload your resume once to extract its roles, dates, metrics, and explicitly named skills.</p>
        </div>
        <div class="wl-bento-sheet wl-pdf-box" id="wl-pdf-box">
          <div class="wl-scan-beam" aria-hidden="true"></div>
          <div class="wl-row-between wl-divider-row">
            <span class="wl-mono-muted">resume_profile.pdf</span>
            <button type="button" class="wl-filter-pill is-active" data-wl-action="scan-pdf">Re-scan PDF</button>
          </div>
          <div class="wl-col-gap">
            <div class="wl-mini-row"><span>Software Engineering Intern</span><span class="wl-mono-muted">2025</span></div>
            <div class="wl-mini-row"><span>3 search filters · CSV export</span><span class="wl-tag-pill wl-tag-mono wl-tone-mint">METRIC</span></div>
          </div>
          <div class="wl-row-gap">
            ${['Python','TypeScript','React','SQL'].map(s=>`<span class="job-chip job-chip-matched wl-scan-chip">${icon('check')}<span>${s}</span></span>`).join('')}
          </div>
        </div>
      </article>

      <article class="wl-bento-card wl-d2" data-wl-reveal>
        <div class="wl-bento-copy">
          <span class="wl-bento-icon">${icon('layers')}</span>
          <h3>Filter across career boards</h3>
          <p>Search live openings directly from company ATS feeds with zero repost clutter.</p>
        </div>
        <div class="wl-bento-sheet wl-sheet-pad">
          <div class="wl-row-between">
            <div class="wl-zoom-pills">
              <button type="button" class="wl-filter-pill ${wlState.boardFilter==='all'?'is-active':''}" data-wl-action="board-filter" data-filter="all">All</button>
              <button type="button" class="wl-filter-pill ${wlState.boardFilter==='remote'?'is-active':''}" data-wl-action="board-filter" data-filter="remote">Remote</button>
              <button type="button" class="wl-filter-pill ${wlState.boardFilter==='early'?'is-active':''}" data-wl-action="board-filter" data-filter="early">Early-career</button>
            </div>
            <span class="wl-mono-rasp">LIVE FEEDS</span>
          </div>
          <div class="wl-col-gap" id="wl-board-rows">${renderWelcomeBoardRows()}</div>
        </div>
      </article>

      <article class="wl-bento-card wl-bento-pad wl-d1" data-wl-reveal>
        <div class="wl-bento-copy">
          <span class="wl-bento-icon">${icon('keyboard')}</span>
          <h3>Keyboard-first workflow</h3>
          <p>Navigate job lists with Left/Right arrows, Escape to close, and Tab-trapped slide-over dialogs.</p>
        </div>
        <div>
          <div class="wl-cmd-card" id="wl-cmd-card">
            ${cmdItems.map(([label,key],i)=>`<button type="button" class="wl-cmd-row ${wlState.cmdIdx===i?'is-active':''}" data-wl-action="cmd-select" data-idx="${i}"><span>${esc(label)}</span><span class="${wlState.cmdIdx===i?'wl-mono-rasp':'wl-mono-muted'}">${key}</span></button>`).join('')}
          </div>
          <div class="wl-keycaps">
            <button type="button" class="wl-keycap" data-wl-action="cmd-cycle" aria-label="Cycle preview command">← / →</button>
            <button type="button" class="wl-keycap" data-wl-action="cmd-cycle" aria-label="Trigger command action">⏎</button>
          </div>
        </div>
      </article>

      <article class="wl-bento-card wl-d2" data-wl-reveal>
        <div class="wl-bento-copy">
          <span class="wl-bento-icon">${icon('lock')}</span>
          <h3>Private account storage</h3>
          <p>Your profile, original PDF, and prepared versions are kept in private account storage.</p>
        </div>
        <div class="wl-bento-sheet wl-sheet-pad">
          <div class="wl-row-between wl-divider-row">
            <span class="wl-mono-muted">Private profile · resume · history</span>
            <span class="wl-tag-pill wl-tag-mono wl-tone-mint">ACCOUNT STORAGE</span>
          </div>
          <div class="wl-privacy-pills">
            ${[['Greenhouse','blush'],['Lever','sky'],['Ashby','mint'],['Workable','butter'],['Private files','lavender'],['Server-side AI key','peach']].map(([label,t])=>`<span class="wl-pill wl-pill-sm wl-tone-${t}">${label}</span>`).join('')}
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="wl-section" id="wl-tailoring">
  <div class="wl-wrap">
    <div class="wl-sec-head" data-wl-reveal>
      <h2>Tailored strictly from<br>your real facts.</h2>
    </div>

    <article class="wl-bento-card wl-bento-full" data-wl-reveal>
      <div class="wl-bento-copy">
        <span class="wl-bento-icon">${icon('edit')}</span>
        <h3>Side-by-side diff verification</h3>
        <p>Inspect every proposed bullet rewrite next to your original resume line before exporting.</p>
      </div>
      <div class="wl-bento-sheet">
        <div class="wl-sheet-head">
          <div class="wl-row-gap">
            <strong>Role workspace</strong>
            <span class="wl-tag-pill wl-tone-sky">Verified diff</span>
          </div>
          <div class="wl-row-gap">
            <span id="wl-diff-cov" class="wl-tag-pill wl-tag-mono wl-tone-mint">${(WL_DIFFS[wlState.diffTab]||WL_DIFFS.experience).cov} COVERAGE</span>
            <span class="wl-mono-muted">0 INVENTED CLAIMS</span>
          </div>
        </div>
        <div class="wl-diff-grid">
          <div class="wl-diff-nav">
            ${Object.entries(WL_DIFFS).map(([k,v])=>`<button type="button" class="wl-diff-tab ${wlState.diffTab===k?'is-active':''}" data-wl-action="diff-tab" data-tab="${k}">${esc(v.label)}</button>`).join('')}
          </div>
          <div class="wl-diff-pane" id="wl-diff-pane">${renderWelcomeDiffContent()}</div>
        </div>
      </div>
    </article>

    <div class="wl-bento-grid-2">
      <article class="wl-bento-card wl-d1" data-wl-reveal>
        <div class="wl-bento-copy">
          <span class="wl-bento-icon">${icon('shield')}</span>
          <h3>Lock names, dates, and metrics</h3>
          <p>Employers, job titles, and quantified outcomes stay guarded during every rewrite pass.</p>
        </div>
        <div class="wl-bento-sheet wl-sheet-pad">
          <div class="wl-row-between wl-divider-row"><span class="wl-mono-muted">ANCHORED FACTS</span><span class="wl-mono-rasp">3 locked</span></div>
          ${[['Stripe · 2023–2025','sky'],['3 search filters · CSV exports','mint'],['B.Tech Computer Science · 2027','lavender']].map(([txt,t])=>`<div class="wl-fact-pill wl-tone-${t}"><span>${esc(txt)}</span><span class="wl-locked-chip">LOCKED</span></div>`).join('')}
        </div>
      </article>

      <article class="wl-bento-card wl-d2" data-wl-reveal>
        <div class="wl-bento-copy">
          <span class="wl-bento-icon">${icon('eye')}</span>
          <h3>Surface missing skills plainly</h3>
          <p>Missing requirements appear in neutral chips so you can judge every role honestly.</p>
        </div>
        <div class="wl-bento-sheet wl-sheet-pad">
          <div class="wl-row-between wl-divider-row"><strong>Spotify · Creator Tools</strong><span class="wl-mono-rasp">5 / 7 matched</span></div>
          <div class="wl-mc-segs">${Array.from({length:5},(_,i)=>`<span class="${i<4?'seg-filled':'seg-empty'}"></span>`).join('')}</div>
          <div class="wl-row-gap">
            ${['TypeScript','React','Python'].map(s=>`<span class="job-chip job-chip-matched">${icon('check')}<span>${s}</span></span>`).join('')}
            <span class="job-chip">Go (gap)</span><span class="job-chip">Kubernetes (gap)</span>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="wl-section">
  <div class="wl-wrap">
    <div class="wl-sec-head" data-wl-reveal>
      <h2>Discovery and tailoring,<br>playing nice.</h2>
    </div>

    <article class="wl-bento-card wl-bento-full" data-wl-reveal>
      <div class="wl-bento-copy">
        <span class="wl-bento-icon">${icon('bookmark')}</span>
        <h3>All your saved roles in one place</h3>
        <p>Click a saved role on the left to inspect its match reasons and quick workspace actions.</p>
      </div>
      <div class="wl-bento-sheet">
        <div class="wl-sheet-head">
          <div class="wl-row-gap"><strong>Saved roles</strong><span class="wl-tag-pill wl-tag-mono wl-tone-blush">3 shortlisted</span></div>
          <span class="wl-mono-muted">Interactive shortlist</span>
        </div>
        <div class="wl-shortlist-grid">
          <div class="wl-col-gap">
            ${[0,1,2].map(idx=>{
              const it=WL_SAMPLES[idx],t=['blush','sky','mint'][idx];
              return `<button type="button" class="wl-shortlist-item wl-tone-${t} ${wlState.shortlistIdx===idx?'is-active':''}" data-wl-action="shortlist-pick" data-idx="${idx}">
                <strong>${esc(it.company)} · ${esc(it.title.split(',')[0])}</strong>
                <span class="wl-mono-muted">${esc(it.tier)}</span>
              </button>`;
            }).join('')}
          </div>
          <div id="wl-shortlist-center">${renderWelcomeShortlistCenter()}</div>
          <div class="wl-quick-actions">
            <span class="wl-qa-head">Quick actions</span>
            <div class="wl-col-gap">
              <a href="#auth" class="wl-pill wl-pill-sm wl-qa-btn-primary">Analyse &amp; enhance</a>
              <a href="#jobs" class="wl-pill wl-pill-sm wl-qa-btn-glass">Browse saved tab</a>
              <a href="#history" class="wl-pill wl-pill-sm wl-qa-btn-quiet">Application history</a>
            </div>
          </div>
        </div>
      </div>
    </article>

    <div class="wl-bento-grid-3">
      <article class="wl-bento-card wl-bento-pad wl-d1" data-wl-reveal>
        <span class="wl-feature-badge wl-tone-sky">${icon('hub')}</span>
        <div class="wl-bento-copy"><h3>Connect multiple boards</h3><p>Index Greenhouse, Lever, Ashby, and Workable feeds together in one clean grid.</p></div>
      </article>
      <article class="wl-bento-card wl-bento-pad wl-d2" data-wl-reveal>
        <span class="wl-feature-badge wl-tone-mint">${icon('checkCircle')}</span>
        <div class="wl-bento-copy"><h3>Zero invented claims</h3><p>Every rewrite cites an existing project or metric from your uploaded PDF.</p></div>
      </article>
      <article class="wl-bento-card wl-bento-pad wl-d3" data-wl-reveal>
        <span class="wl-feature-badge wl-tone-lavender">${icon('devices')}</span>
        <div class="wl-bento-copy"><h3>Application test mode</h3><p>Use the test receiver to review your answers. Nothing is sent to employers; submit through the company’s own site.</p></div>
      </article>
    </div>
  </div>
</section>

<section class="wl-section" id="wl-boards">
  <div class="wl-wrap">
    <div class="wl-sec-head" data-wl-reveal>
      <h2>Designed to work with<br>live career boards.</h2>
    </div>
    <div class="wl-bento-grid-3">
      ${[
        ['G','mint','Greenhouse','Direct API','Pull live engineering, design, and product openings directly from company boards.','Stripe · DX','4 match','Cloudflare · Edge','2 match'],
        ['L','sky','Lever','0 reposts','Browse clean, structured listings without third-party aggregator spam.','Spotify · Creator','6 match','Remote · Intern','Direct'],
        ['A','lavender','Ashby','Live sync','Discover fast-growing startup roles with fresh team and location metadata.','Ramp · Platform','3 match','New York · Full-time','Direct'],
        ['W','peach','Workable','Global','Track international and hybrid openings across departments in one feed.','HSI · Core Intern','4 match','Remote · Intern','Hybrid'],
        ['DB','butter','Private account storage','PRIVATE','Keep profiles, uploaded PDFs, prepared resumes, and assessments separated by account.','Private files','Account scoped','Saved versions','LOCKED'],
        ['PDF','blush','Tailored export','A4 · DOCX','Export clean, text-extractable PDF, Word, and plain text resumes when ready.','DejaVu Sans · A4','Verified','0 invented claims','Ready'],
      ].map(([badgeTxt,t,name,tagTxt,desc,r1,v1,r2,v2],idx)=>`<article class="wl-board-card wl-d${(idx%3)+1}" data-wl-reveal>
        <div class="wl-col-gap">
          <div class="wl-row-between">
            <span class="wl-board-badge wl-tone-${t}">${badgeTxt}</span>
            <span class="wl-board-pill">${tagTxt}</span>
          </div>
          <h3>${name}</h3>
          <p class="wl-diff-txt">${desc}</p>
        </div>
        <div class="wl-bento-sheet">
          <div class="wl-row-between"><strong>${r1}</strong><span class="wl-mono-rasp">${v1}</span></div>
          <div class="wl-row-between"><span>${r2}</span><span class="wl-mono-muted">${v2}</span></div>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="wl-section" id="wl-faq">
  <div class="wl-wrap">
    <div class="wl-sec-head wl-faq-head-left" data-wl-reveal><h2>Questions &amp; answers</h2></div>
    <div class="wl-faq-list">
      ${faqs.map(([q,a],i)=>`<div class="wl-faq-item ${i===0?'is-open':''}">
        <button type="button" class="wl-faq-btn" data-wl-action="faq-toggle" aria-expanded="${i===0}">
          <span>${esc(q)}</span>
          <span class="wl-faq-icon" aria-hidden="true">${icon('plus')}</span>
        </button>
        <div class="wl-faq-body"><div class="wl-faq-body-inner"><p>${esc(a)}</p></div></div>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="wl-closing-band">
  <div class="wl-wrap" data-wl-reveal>
    <h2>Ready to <em class="wl-em">focus</em> your search?</h2>
    <p>Upload your resume and match directly against live public career boards.</p>
    <div class="wl-hero-ctas">
      <button type="button" class="wl-pill wl-pill-ink" data-action="upload">Upload your resume</button>
      <a href="#auth" class="wl-link-cta">Open workspace →</a>
    </div>
  </div>
</section>

<footer class="wl-footer">
  <div class="wl-wrap wl-footer-grid">
    <div class="wl-footer-brand wl-col-gap">
      <div class="wl-row-gap"><span class="wl-mark-box">${logoSvg}</span><strong>CareerLens</strong></div>
      <p class="wl-mono-muted">“Clarity comes from keeping only what is true.”</p>
    </div>
    <div class="wl-footer-col"><strong>Product</strong><a href="#jobs">Find jobs</a><a href="#resume">My resume</a><a href="#auth">Overview</a></div>
    <div class="wl-footer-col"><strong>Boards</strong><a href="#wl-boards" data-wl-scroll="wl-boards">Greenhouse</a><a href="#wl-boards" data-wl-scroll="wl-boards">Lever</a><a href="#wl-boards" data-wl-scroll="wl-boards">Ashby</a></div>
    <div class="wl-footer-col"><strong>Trust</strong><a href="#wl-tailoring" data-wl-scroll="wl-tailoring">Fact checks</a><a href="#wl-boards" data-wl-scroll="wl-boards">Private storage</a><a href="#wl-faq" data-wl-scroll="wl-faq">FAQ</a></div>
    <div class="wl-footer-col"><strong>Workspace</strong><a href="#auth">Overview</a><a href="#resume">My resume</a><a href="#history">Applied</a></div>
  </div>
</footer>
</div>`;
}

let wlObserver=null,wlScrollHandler=null;
function layoutWelcomeStages(){
  $$('[data-scale-stage]').forEach(stage=>{
    const base=parseFloat(stage.dataset.scaleStage)||1120;
    const aspect=parseFloat(stage.dataset.aspect)||0.54;
    const inner=stage.querySelector('.scale-inner');
    const w=stage.clientWidth;
    if(!inner||!w)return;
    const scale=w/base;
    inner.style.transform=`scale(${scale})`;
    stage.style.height=`${Math.round(w*aspect)}px`;
  });
}
function teardownWelcomeMotion(){
  if(wlObserver){wlObserver.disconnect();wlObserver=null;}
  if(wlScrollHandler){window.removeEventListener('scroll',wlScrollHandler);window.removeEventListener('resize',layoutWelcomeStages);wlScrollHandler=null;}
}
function initWelcomeMotion(){
  teardownWelcomeMotion();
  layoutWelcomeStages();
  window.addEventListener('resize',layoutWelcomeStages);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals=$$('[data-wl-reveal]',main);
  if(reduced||!('IntersectionObserver' in window)){
    reveals.forEach(el=>el.classList.add('is-visible'));
  }else{
    wlObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');wlObserver?.unobserve(entry.target);}});
    },{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
    reveals.forEach(el=>wlObserver.observe(el));
  }
  if(!reduced){
    let raf=0;
    wlScrollHandler=()=>{
      if(raf)return;
      raf=requestAnimationFrame(()=>{
        raf=0;
        const mac=$('#wl-mac-wrap');
        if(!mac)return;
        const y=Math.min(1,Math.max(0,window.scrollY/420));
        mac.style.setProperty('--wl-tilt',`${(2.6*(1-y)).toFixed(2)}deg`);
        mac.style.setProperty('--wl-scale',`${(0.985+0.015*y).toFixed(4)}`);
      });
    };
    window.addEventListener('scroll',wlScrollHandler,{passive:true});
    wlScrollHandler();
  }
}

function render() {
  const route=currentRoute(),welcome=route==='welcome',authRoute=route==='auth';
  document.documentElement.classList.toggle('welcome-route',welcome);
  document.documentElement.classList.toggle('auth-route',authRoute);
  $$('[data-nav]').forEach(el=>{const active=el.dataset.nav===(route==='assessment'?'jobs':route);el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  $('#page-title').textContent=({overview:'Overview',jobs:'Find jobs',resume:'My resume',history:'Application history',assessment:'Role workspace',welcome:'Welcome'})[route]||'Overview';
  setSidebar();
  if(route!=='jobs'&&state.panelJobId)closeJobPanel(false);
  if(welcome||authRoute)document.body.classList.remove('auth-locked');
  main.innerHTML=authRoute?renderAuthGate():welcome?renderWelcome():(({overview:renderOverview,jobs:renderJobs,resume:renderResume,history:renderHistory,assessment:renderAssessment})[route]?.()||renderOverview());
  $$('[data-progress]',main).forEach(el=>el.style.width=`${Math.max(0,Math.min(100,Number(el.dataset.progress)||0))}%`);
  hydrateIcons(main);
  if(welcome)initWelcomeMotion();else teardownWelcomeMotion();
}

function renderAuthGate(message='') {
  const signup=state.authMode==='signup';
  const github=window.CareerLensAuth?.github;
  return `<div class="auth-page">
    <header class="auth-header"><a class="auth-brand" href="#welcome" aria-label="CareerLens home"><span class="auth-brand-mark">C</span><span>CareerLens<span class="auth-brand-dot">.</span></span></a><span class="auth-local-badge"><span></span>Private account workspace</span><a class="auth-back" href="#welcome">${icon('back')}Back to home</a></header>
    <div class="auth-layout">
      <section class="auth-story" aria-label="CareerLens workspace overview">
        <div class="auth-eyebrow">CAREERLENS WORKSPACE</div>
        <h1>Your job search,<br><em>sharpened.</em></h1>
        <p class="auth-story-copy">Sync live company boards, see exact skill overlap at a glance, and tailor resumes with zero invented claims.</p>
        <div class="auth-preview-stack">
          <article class="auth-preview-card auth-job-preview"><div class="auth-preview-top"><span class="auth-company-icon">S</span><div><strong>Design Engineer</strong><small>Spotify · New York, NY</small></div><span class="auth-match">Strong match</span></div><div class="auth-match-line"><span>7 of 8 skills match</span><span>88%</span></div><div class="auth-match-bar"><i></i></div><div class="auth-preview-bottom"><span>Ashby Direct</span><span class="auth-skill-chip">Product design</span><span class="auth-skill-chip">React</span><span class="auth-skill-chip">Prototyping</span></div></article>
          <article class="auth-preview-card auth-fact-preview"><span class="auth-fact-icon">${icon('shield')}</span><div class="auth-fact-copy"><strong>Fact-locked PDF tailoring</strong><small>Every bullet stays anchored to your real resume</small></div><span class="auth-fluff">0% fluff</span></article>
        </div>
        <div class="auth-boards"><span>LIVE BOARDS</span><strong>Greenhouse</strong><strong>Lever</strong><strong>Ashby</strong><strong>Workable</strong></div>
      </section>
      <section class="auth-form-card" aria-labelledby="auth-title">
        <div class="auth-form-eyebrow">PRIVATE WORKSPACE</div><h2 id="auth-title">${signup?'Create your workspace.':'Sign in to your search.'}</h2><p class="auth-form-intro">${signup?'Create an account to keep your search moving.':'Your next opportunity is one step away.'}</p>
        <div class="auth-tabs" role="tablist" aria-label="Account access"><button type="button" role="tab" id="auth-tab-signin" aria-selected="${!signup}" aria-controls="auth-panel-signin" data-action="auth-mode" data-mode="signin" class="${!signup?'active':''}">Sign in</button><button type="button" role="tab" id="auth-tab-signup" aria-selected="${signup}" aria-controls="auth-panel-signup" data-action="auth-mode" data-mode="signup" class="${signup?'active':''}">Sign up</button></div>
        <div class="auth-socials"><button class="auth-social-button" type="button" data-action="signin" data-provider="google"><span class="auth-google-g">G</span>Continue with Google</button>${github?`<button class="auth-social-button auth-social-github" type="button" data-action="signin" data-provider="github">${icon('github')}GitHub</button>`:''}</div>
        <div class="auth-divider"><span>or with email</span></div>
        <div id="auth-error" aria-live="polite">${message?`<div class="auth-message" role="status">${esc(message)}</div>`:''}</div>
        <form id="panel-signin" class="auth-email-form" role="tabpanel" aria-labelledby="auth-tab-signin" ${signup?'hidden':''}>
          <label for="signin-email">Email address</label><input id="signin-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
          <div class="auth-password-label"><label for="signin-password">Password</label><button type="button" class="auth-text-button" data-action="forgot-password">Forgot password?</button></div><div class="auth-password-wrap"><input id="signin-password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required><button type="button" class="auth-eye" data-action="toggle-password" data-target="signin-password" aria-label="Show password">${icon('eye')}</button></div>
          <button type="submit" class="auth-submit">Sign in <span>${icon('arrow')}</span></button>
        </form>
        <form id="panel-signup" class="auth-email-form" role="tabpanel" aria-labelledby="auth-tab-signup" ${signup?'':'hidden'}>
          <label for="signup-name">Full name</label><input id="signup-name" name="name" type="text" autocomplete="name" placeholder="Your name" maxlength="120" required>
          <label for="signup-email">Email address</label><input id="signup-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
          <label for="signup-password">Create password</label><div class="auth-password-wrap"><input id="signup-password" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required><button type="button" class="auth-eye" data-action="toggle-password" data-target="signup-password" aria-label="Show password">${icon('eye')}</button></div>
          <button type="submit" class="auth-submit">Create account <span>${icon('arrow')}</span></button>
        </form>
        <p class="auth-switch-copy">${signup?'Already have an account?':'New to CareerLens?'} <button type="button" data-action="auth-mode" data-mode="${signup?'signin':'signup'}">${signup?'Sign in':'Create an account'}</button></p>
      </section>
    </div>
    <footer class="auth-footer"><span>Private account storage <i>·</i> 0 invented claims</span><span>CareerLens <i>·</i> Private Workspace</span></footer>
  </div>`;
}

function renderOverview() {
  const c=state.candidate,p=c?.profile;
  const prepared=state.history.length,simulations=state.history.reduce((n,r)=>n+(r.simulations?.length||0),0);
  const firstName=p?.name.split(' ')[0];
  return `${titleBlock('YOUR WORKSPACE',firstName?`Welcome back, ${firstName}.`:'Your next move, in focus.','Your experience, opportunities and saved assessments, in one place.',`<span class="date-label">${fmtDate(new Date())}</span>`)}
  <section class="welcome-panel"><div class="welcome-copy"><div class="eyebrow">YOUR NEXT STEP</div><h2>${p?'Find the role worth preparing for.':'Start with your experience.'}</h2><p>${p?`Discover published opportunities for <strong>${esc(c.preferred_role)}</strong>, then prepare a resume grounded in your saved profile.`:'Upload your resume, review the extracted details, and discover real roles that connect with your skills.'}</p><div class="welcome-actions"><button class="button button-primary" data-action="${p?'find-jobs':'upload'}">${icon(p?'search':'upload')}${p?'Find matching roles':'Upload your resume'}${icon('arrow')}</button><small>${p?'Live company boards · Your actual skills':'PDF · Up to 10 MB · 15 pages'}</small></div></div>
  <div class="step-strip"><div class="step-item ${p?'done':'current'}"><span class="step-number">${p?icon('check'):'01'}</span><div><strong>${p?'Profile saved':'Upload & review'}</strong><small>Your original experience</small></div></div><div class="step-item ${p?'current':''}"><span class="step-number">02</span><div><strong>Discover roles</strong><small>Published employer listings</small></div></div><div class="step-item ${prepared?'done':''}"><span class="step-number">${prepared?icon('check'):'03'}</span><div><strong>Enhance & compare</strong><small>Save a version for each role</small></div></div></div></section>
  <section class="stats" aria-label="Workspace statistics"><div class="stat"><div class="stat-top">${icon('layers')}Skills in your profile</div><strong>${p?.skills.length||0}</strong><small>${p?'From your saved resume':'Upload to build your profile'}</small></div><div class="stat"><div class="stat-top">${icon('file')}Resumes prepared</div><strong>${prepared}</strong><small>Saved role-specific versions</small></div><div class="stat"><div class="stat-top">${icon('send')}Test simulations</div><strong>${simulations}</strong><small>Test submissions only</small></div></section>
  <div class="overview-grid"><section><div class="section-header"><h2>Recent activity</h2>${prepared?'<a class="button-link" href="#history">View all '+icon('arrow')+'</a>':''}</div>${prepared?`<div class="recent-list">${state.history.slice(0,4).map(r=>`<div class="recent-item"><div class="company-logo">${esc(initials(r.job.company))}</div><div><h3>${esc(r.job.title)}</h3><p>${esc(r.job.company)} · Resume prepared · ${timeAgo(r.created_at)}</p></div><button class="button-link" data-action="open-record" data-id="${r.id}">Open ${icon('arrow')}</button></div>`).join('')}</div>`:`<div class="activity-empty">${icon('history')}<div><strong>No assessments yet.</strong><p>Once you prepare a resume for a role, its assessment and PDF will appear here.</p></div></div>`}</section>
  <aside class="overview-aside">${p?`<section class="panel profile-snapshot"><div class="eyebrow">YOUR SAVED PROFILE</div><div class="snapshot-name"><span class="avatar">${esc(initials(p.name))}</span><h3>${esc(p.name||'Your saved profile')}</h3></div>${badge(c.confirmed?'Profile confirmed':'Review profile',c.confirmed?'green':'amber')}<p>${esc(c.preferred_role)}</p><div class="tag-list">${p.skills.slice(0,8).map(x=>tag(x)).join('')}${p.skills.length>8?tag(`+${p.skills.length-8} more`):''}</div><div class="profile-snapshot-footer"><small>Updated ${fmtDate(c.updated_at)}</small><a class="button-link" href="#resume">View resume ${icon('arrow')}</a></div></section>`:`<section class="panel upload-panel"><div class="dropzone" data-drop="quick" role="button" tabindex="0" aria-label="Upload your PDF resume"><div class="upload-symbol">${icon('upload')}</div><h3>Your resume starts here.</h3><p>Drop a PDF or choose one from your device.</p><button class="button button-secondary" data-action="upload">${icon('file')}Choose a PDF</button><small>PDF only · Up to 10 MB · 15 pages</small></div><div class="panel-footnote">${icon('shield')}Your PDF is processed by Gemini and saved to your private workspace.</div></section>`}
  <section class="insight-panel"><h3>What goes into a match?</h3><p>Published job requirements are compared with evidence in your resume. Coverage measures explicit required skills; it is not an employer ATS score.</p><div class="insight-row">${icon('shield')}<div><h4>Your facts stay the source.</h4><p>Review every change before using a generated resume.</p></div></div></section></aside></div>`;
}

function jobsHero(){
  return `<header class="jobs-hero"><span class="jobs-eyebrow">OPPORTUNITIES</span><h1 class="jobs-title">Find your next <em class="display-serif">role.</em></h1></header>`;
}
function jobsSearchSection(){
  const name=state.candidate?.profile?.name||'your saved profile';
  const skillCount=state.candidate?.profile?.skills?.length||0;
  return `<section class="jobs-search-wrap" aria-label="Job search filters">
    <form id="search-form" class="jobs-search-row">
      <div class="pill-input">${icon('search')}<label class="sr-only" for="role-search">Preferred role</label><input id="role-search" name="role" required minlength="2" maxlength="150" value="${esc(state.filters.role)}" placeholder="e.g. Software Developer Intern"></div>
      <div class="pill-input pill-input-location">${icon('location')}<label class="sr-only" for="location-search">Location filter</label><input id="location-search" name="location" maxlength="150" value="${esc(state.filters.location)}" placeholder="Location or remote">${String(state.filters.location||'').trim()?`<button type="button" class="pill-clear-btn" data-action="clear-location" aria-label="Clear location filter">${icon('close')}</button>`:''}</div>
      <button class="button jobs-find-btn" type="submit" ${isBusy()?'disabled':''}>${state.busy==='discover'?'<span class="spinner"></span>':''}Find roles</button>
      <label class="pill-switch" for="entry-only"><input id="entry-only" type="checkbox" name="entry_only" ${state.filters.entry_only?'checked':''}><span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span><span>Early-career only</span></label>
    </form>
    <p class="matching-line">Matching with <strong>${esc(name)}</strong> · ${skillCount} ${skillCount===1?'saved skill':'saved skills'}</p>
  </section>`;
}
function jobsTabsSection(list){
  const isSaved=state.jobsTab==='saved';
  const sources=state.sources.length&&!isSaved?`<details class="sources-collapse"><summary class="sources-toggle">${icon('layers')}Sources <span class="sources-count">${state.sources.length}</span>${icon('arrow')}</summary><div class="source-status">${state.sources.map(s=>`<span class="source-item ${s.ok?'':'failed'}" title="${esc(s.message)}"><span class="live-dot"></span>${esc(s.board)} · ${s.ok?`${s.count} live roles`:'unavailable'}</span>`).join('')}</div></details>`:'';
  const loc=!isSaved?String(state.filters.location||'').trim():'';
  const countLabel=isSaved?`${list.length} saved ${list.length===1?'role':'roles'}`:`${list.length} relevant ${list.length===1?'role':'roles'}${loc?` in ${esc(loc)}`:''}`;
  const metaRight=!isSaved&&state.fetched?`<span class="results-meta-text">${state.fetchedCount} listings checked · fetched ${timeAgo(state.fetched)}</span>`:'';
  return `<div class="jobs-results-chrome">
    <div class="jobs-tabs" role="tablist" aria-label="Job views">
      <button type="button" role="tab" aria-selected="${!isSaved}" class="jobs-tab ${!isSaved?'active':''}" data-action="jobs-tab" data-tab="all">Browse all</button>
      <button type="button" role="tab" aria-selected="${isSaved}" class="jobs-tab ${isSaved?'active':''}" data-action="jobs-tab" data-tab="saved">Saved <span class="tab-count-chip">${state.savedJobs.length}</span></button>
    </div>
    <div class="results-header"><p class="results-count">${countLabel}${loc?` <button class="filter-clear" type="button" data-action="clear-location">Clear location</button>`:''}</p><div class="results-meta-right">${metaRight}${sources}</div></div>
  </div>`;
}
function overlapRow(n){
  if(n<1)return '';
  const tier=n>=5?'Strong overlap':n>=3?'Good overlap':'Some overlap';
  const filled=Math.min(5,n);
  const segs=Array.from({length:5},(_,i)=>`<span class="${i<filled?'seg-filled':'seg-empty'}"></span>`).join('');
  const label=`${tier}, ${n} of your skills appear in this listing`;
  const countText=`${n} ${n===1?'skill':'skills'}`;
  return `<div class="job-overlap" aria-label="${esc(label)}"><div class="job-overlap-segs" aria-hidden="true">${segs}</div><p class="job-overlap-text"><strong>${tier}</strong> · ${countText}</p></div>`;
}
function cardInnerChips(job){
  const skills=job.matched_skills||[];
  const matched=skills.map(s=>({label:s,matched:true}));
  const fill=skills.length<3
    ?[job.job_type,locationType(job)]
        .filter(Boolean)
        .filter((v,i,arr)=>arr.findIndex(x=>x.toLowerCase()===v.toLowerCase())===i)
        .filter(v=>!skills.some(s=>s.toLowerCase()===v.toLowerCase()))
        .map(s=>({label:s,matched:false}))
    :[];
  const all=[...matched,...fill];
  if(!all.length)return '';
  const shown=all.slice(0,3),more=all.length-shown.length;
  const chipsHTML=shown.map(c=>c.matched
    ?`<span class="job-chip job-chip-matched">${icon('check')}<span>${esc(c.label)}</span></span>`
    :`<span class="job-chip">${esc(c.label)}</span>`).join('');
  const moreHTML=more>0?`<span class="job-chip job-chip-more">+${more}</span>`:'';
  return `<div class="job-card-panel">${chipsHTML}${moreHTML}</div>`;
}
function jobCard(job){
  const skills=job.matched_skills||[],n=skills.length;
  const saved=isJobSaved(job.id);
  const src=sourceLabel(job.source);
  const loc=cleanLocation(job.location);
  const type=String(job.job_type||'').trim();
  return `<article class="job-card" data-action="select-job" data-id="${esc(job.id)}" tabindex="0" role="button" aria-label="Open details for ${esc(job.title)} at ${esc(job.company)}">
    <div class="job-card-main">
      <header class="job-card-top">
        ${companyMark(job.company, jobLogoURL(job))}
        <div class="job-card-actions">
          ${src?`<span class="source-chip">${esc(src)}</span>`:''}
          <button class="job-icon-btn" type="button" data-action="share-job" data-id="${esc(job.id)}" aria-label="Share ${esc(job.title)} at ${esc(job.company)}">${icon('share')}</button>
          <button class="job-icon-btn job-bookmark-btn ${saved?'is-saved':''}" type="button" data-action="bookmark-job" data-id="${esc(job.id)}" aria-pressed="${saved?'true':'false'}" aria-label="${saved?'Remove saved':'Save'} ${esc(job.title)} at ${esc(job.company)}">${icon(saved?'bookmarkFilled':'bookmark')}</button>
        </div>
      </header>
      <div class="job-card-titles">
        <p class="company-name">${esc(job.company)}</p>
        <h3>${esc(job.title)}</h3>
      </div>
      ${overlapRow(n)}
      ${cardInnerChips(job)}
    </div>
    <div class="job-card-bottom">
      <hr class="job-card-divider">
      <footer class="job-card-footer">
        <div class="job-card-meta">
          ${loc?`<span class="job-card-meta-item">${icon('pin')}<span>${esc(loc)}</span></span>`:''}
          ${type?`<span class="job-card-meta-item">${icon('briefcase')}<span>${esc(type)}</span></span>`:''}
        </div>
        <button class="button job-card-analyse" type="button" data-action="analyse-job" data-id="${esc(job.id)}" ${isBusy()?'disabled':''}>Analyse</button>
      </footer>
    </div>
  </article>`;
}
function renderJobs() {
  const heading=jobsHero();
  if(!state.candidate) return heading+empty('search','Start with your resume.','Upload your resume so we can connect live job listings with your actual skills and preferred role.','upload','Upload your resume');
  if(!state.candidate.confirmed)return heading+empty('checkCircle','Review your extracted profile first.','Confirm the details before matching jobs or enhancing your resume.','review-profile','Review profile');
  if(state.busy==='analyse')return heading+loading('Analysing this role.','Gemini is checking the role, tailoring your saved facts, and verifying the wording. This can take a minute or two.',['Read job requirements','Find required skills','Tailor your saved facts','Check every rewrite','Create the PDF']);
  const search=jobsSearchSection();
  if(state.busy==='discover')return heading+search+loading('Finding published opportunities.','Fetching published listings from your configured company boards. Every result comes from a public career source.',['Fetch live roles','Compare your skills','Rank relevant titles']);
  const error=state.error?notice(state.error,'error'):'';
  const isSaved=state.jobsTab==='saved';
  const list=isSaved?state.savedJobs:state.jobs;
  if(!isSaved&&!state.fetched){
    return heading+search+jobsTabsSection([])+error+empty('briefcase','Search the company boards.','Search your preferred role to fetch published jobs from the configured company boards.','find-jobs','Find matching roles');
  }
  const chrome=jobsTabsSection(list);
  if(isSaved&&!list.length){
    return heading+search+chrome+error+empty('bookmark','No saved roles yet.','Bookmark roles while browsing to revisit or analyse them here later.','browse-all','Browse all roles');
  }
  if(!list.length)return heading+search+chrome+error+empty('search','No roles match these filters.','No listings matched these filters. Try a broader role title, remove the location filter, or change your configured company boards.','reset-filters','Clear filters');
  return heading+search+chrome+error+`<div class="job-grid" aria-label="${isSaved?'Saved jobs':'Matching jobs'}">${list.map(jobCard).join('')}</div>`;
}

function jobDescription(text) {
  const out=[];let bullets=[];
  const flush=()=>{if(bullets.length){out.push(`<ul class="jd-list">${bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`);bullets=[];}};
  for(const raw of String(text||'').split('\n')){
    const line=raw.trim();
    if(!line){flush();continue;}
    if(/^[-•*]\s+/.test(line)){bullets.push(line.replace(/^[-•*]\s+/,''));continue;}
    flush();
    const heading=line.length<85&&/^(?:about (?:us|the (?:role|team|company))|(?:key )?responsibilities|(?:minimum |preferred )?(?:qualifications|requirements)|what you(?:’|')ll (?:do|bring)|who you are|benefits|bonus points|available locations|desirable skills)/i.test(line);
    out.push(heading?`<h4 class="jd-heading">${esc(line)}</h4>`:`<p>${esc(line)}</p>`);
  }
  flush();
  return out.join('');
}
function currentJobHashId(){
  const raw=location.hash.slice(1);
  if(!raw.startsWith('jobs/'))return null;
  try{return decodeURIComponent(raw.slice(5))||null;}catch{return null;}
}
function activeJobList(){return state.jobsTab==='saved'?state.savedJobs:state.jobs;}
function findJobById(id){return activeJobList().find(j=>j.id===id)||state.jobs.find(j=>j.id===id)||state.savedJobs.find(j=>j.id===id)||null;}
function saveSearchCache(){
  try{sessionStorage.setItem('careerlens:lastSearch',JSON.stringify({jobs:state.jobs,sources:state.sources,fetched:state.fetched,fetchedCount:state.fetchedCount,filters:state.filters}));}catch{}
}
function loadSearchCache(){
  try{
    const raw=sessionStorage.getItem('careerlens:lastSearch');
    if(!raw)return;
    const cached=JSON.parse(raw);
    if(Array.isArray(cached.jobs)){
      state.jobs=cached.jobs;state.sources=cached.sources||[];state.fetched=cached.fetched||null;state.fetchedCount=Number(cached.fetchedCount)||0;
      if(cached.filters)state.filters={role:cached.filters.role||state.filters.role,location:cached.filters.location||'',entry_only:!!cached.filters.entry_only};
    }
  }catch{}
}
function clearSearchCache(){try{sessionStorage.removeItem('careerlens:lastSearch');}catch{}}

function jobDetail(job) {
  const loc=cleanLocation(job.location);
  const type=String(job.job_type||'').trim();
  const skills=job.matched_skills||[],n=skills.length;
  const reasons=(job.match_reasons||[]).map(r=>`<span class="job-panel-reason-chip">${esc(r)}</span>`).join('');
  const skillsSentence=n>0
    ?`${n} of your saved skills appear in this listing: ${skills.join(', ')}.`
    :'None of your saved skills appeared directly in this listing.';
  const skillsPanel=n>0
    ?`<section class="job-panel-skills" aria-label="Matched skills"><span class="job-panel-skills-label">Matched skills</span><div class="job-panel-skills-list">${skills.map(s=>`<span class="job-chip job-chip-matched">${icon('check')}<span>${esc(s)}</span></span>`).join('')}</div></section>`
    :'';
  return `${(loc||type)?`<div class="job-panel-meta">${loc?`<span class="job-chip">${icon('pin')}<span>${esc(loc)}</span></span>`:''}${type?`<span class="job-chip">${icon('briefcase')}<span>${esc(type)}</span></span>`:''}</div>`:''}
  <section class="job-panel-why" aria-label="Why this role">
    <h3>Why this role?</h3>
    ${reasons?`<div class="job-panel-reasons">${reasons}</div>`:''}
    <p>${esc(skillsSentence)}</p>
  </section>
  ${skillsPanel}
  <div class="job-panel-description">${jobDescription(job.description||'This source did not provide a description. Open the employer listing for details.')}</div>
  <p class="job-panel-coverage-note">Skill mentions help with discovery; required-skill coverage is assessed separately.</p>`;
}

function renderJobPanel(index, list=activeJobList()){
  const job=list[index];if(!job)return;
  state.panelJobId=job.id;
  const src=sourceLabel(job.source);
  const saved=isJobSaved(job.id);
  const comp=$('#job-panel-company');
  if(comp){
    comp.innerHTML=`${companyMark(job.company, jobLogoURL(job))}<div><div class="company-name">${esc(job.company)}</div><div class="job-source">${src?`Published on ${esc(src)}`:'Public career board'}</div></div>`;
  }
  const title=$('#job-panel-title');if(title)title.textContent=job.title||'';
  const body=$('#job-panel-body');if(body){body.innerHTML=jobDetail(job);hydrateIcons(body);body.scrollTop=0;}
  const footer=$('#job-panel-footer');
  if(footer){
    footer.innerHTML=`<div class="job-panel-footer-left">
      <button class="job-icon-btn job-bookmark-btn ${saved?'is-saved':''}" type="button" data-action="bookmark-job" data-id="${esc(job.id)}" aria-pressed="${saved?'true':'false'}" aria-label="${saved?'Remove saved':'Save'} ${esc(job.title)} at ${esc(job.company)}">${icon(saved?'bookmarkFilled':'bookmark')}</button>
      <button class="job-icon-btn" type="button" data-action="share-job" data-id="${esc(job.id)}" aria-label="Share ${esc(job.title)} at ${esc(job.company)}">${icon('share')}</button>
      <a class="job-panel-outline-btn" href="${safeURL(job.url)}" target="_blank" rel="noopener noreferrer">Open original posting${icon('external')}</a>
    </div>
    <button class="button job-panel-analyse-btn" type="button" data-action="analyse-job" data-id="${esc(job.id)}" ${isBusy()?'disabled':''}>Analyse &amp; enhance</button>`;
    hydrateIcons(footer);
  }
  $('#job-panel-count').textContent=`${index+1} of ${list.length}`;
  $('#job-panel-prev').disabled=index<=0;
  $('#job-panel-next').disabled=index>=list.length-1;
}
function openJobPanel(id, trigger=null, updateHash=true){
  let list=activeJobList();
  let index=list.findIndex(j=>j.id===id);
  if(index<0){
    const other=state.jobsTab==='saved'?state.jobs:state.savedJobs;
    const altIdx=other.findIndex(j=>j.id===id);
    if(altIdx>=0){
      state.jobsTab=state.jobsTab==='saved'?'all':'saved';
      list=other;index=altIdx;
      render();
    }
  }
  if(index<0)return;
  const layer=$('#job-panel-layer');if(!layer)return;
  if(layer.hidden){
    panelTrigger=trigger||$$('.job-card').find(c=>c.dataset.id===id)||document.activeElement;
    layer.hidden=false;document.documentElement.classList.add('panel-open');
    const shell=$('.app-shell');if(shell)shell.inert=true;
    const sb=$('#sidebar');if(sb)sb.inert=true;
  }
  renderJobPanel(index,list);
  if(updateHash){
    const targetHash=`#jobs/${encodeURIComponent(id)}`;
    if(location.hash!==targetHash)location.hash=targetHash;
  }
  $('#job-panel .job-panel-close')?.focus({preventScroll:true});
}
function closeJobPanel(restoreFocus=true, updateHash=true){
  const layer=$('#job-panel-layer');if(!layer||layer.hidden)return;
  layer.hidden=true;document.documentElement.classList.remove('panel-open');state.panelJobId=null;
  const shell=$('.app-shell');if(shell)shell.inert=false;
  updateSidebarAccess();
  if(updateHash&&location.hash.startsWith('#jobs/')){
    history.replaceState(null,'',`${location.pathname}${location.search}#jobs`);
  }
  const target=panelTrigger&&document.contains(panelTrigger)?panelTrigger:null;panelTrigger=null;
  if(state.jobsTab==='saved'&&currentRoute()==='jobs')render();
  if(restoreFocus&&target&&document.contains(target))target.focus({preventScroll:true});
}
function navigatePanel(delta){
  const list=activeJobList();
  const idx=list.findIndex(j=>j.id===state.panelJobId),next=idx+delta;
  if(idx<0||next<0||next>=list.length)return false;
  renderJobPanel(next,list);
  if(location.hash.startsWith('#jobs/')){
    history.replaceState(null,'',`${location.pathname}${location.search}#jobs/${encodeURIComponent(list[next].id)}`);
  }
  return true;
}
function panelFocusables(){
  const panel=$('#job-panel');if(!panel)return [];
  return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',panel).filter(el=>el.offsetParent!==null||el===document.activeElement);
}

function profileFact(fact) {
  let lines=fact.text.split('\n').map(line=>line.trim()).filter(Boolean);
  if(lines.length===1&&['projects','experience'].includes(fact.section)){
    const split=lines[0].indexOf(': ');
    if(split>0&&split<160&&!/^(?:built|developed|created|used|designed|implemented|worked)\b/i.test(lines[0]))lines=[lines[0].slice(0,split),lines[0].slice(split+2)];
  }
  const grouped=lines.length>1&&['education','experience','projects'].includes(fact.section);
  if(!grouped)return `<section class="resume-entry"><p>${esc(fact.text)}</p></section>`;
  return `<section class="resume-entry"><h4>${esc(lines[0])}</h4><ul>${lines.slice(1).map(line=>`<li>${esc(line.replace(/^[-•*]\s+/,''))}</li>`).join('')}</ul></section>`;
}
function copyField(text,label){return `<span class="contact-field"><span>${esc(text)}</span><button class="copy-button" type="button" data-action="copy" data-copy="${esc(text)}" aria-label="Copy ${esc(label)}" title="Copy ${esc(label)}">${icon('copy')}</button></span>`;}
function profileDocument(profile, order=sections, diffMap=null, original=false, copyable=false) {
  const contacts=[profile.email,profile.phone,profile.location].filter(Boolean);
  const contactLine=copyable
    ?`${contacts.map((v,i)=>copyField(v,['email','phone','location'][i]||'detail')).join('<br>')}${profile.links.length?'<br>'+profile.links.map(v=>copyField(v,'link')).join('<br>'):''}`
    :`${contacts.map(esc).join(' · ')}${profile.links.length?'<br>'+profile.links.map(esc).join('<br>'):''}`;
  return `<div class="profile-document-head"><h2>${esc(profile.name||'Your resume')}</h2><div class="contact-line">${contactLine}</div></div>${profile.skills.length?`<section class="resume-section"><h3>Skills</h3><div class="tag-list">${profile.skills.map(x=>tag(x)).join('')}</div></section>`:''}${[...new Set([...order,...sections])].map(section=>{const facts=profile.facts.filter(f=>f.section===section);return !facts.length?'':`<section class="resume-section"><h3>${sectionName(section)}</h3>${facts.map(f=>diffMap?`<div class="fact-text">${diffMap[f.id]?.[original?'before':'after']||esc(f.text)}</div>`:profileFact(f)).join('')}</section>`;}).join('')}`;
}

function renderResume() {
  const c=state.candidate;
  if(!c)return titleBlock('YOUR EXPERIENCE','Your resume workspace.','Start with your original PDF and review the extracted profile.')+empty('file','No resume uploaded yet.','Upload a PDF resume. Gemini will extract your skills, education, projects and experience into an editable profile.','upload','Upload your resume');
  const heading=titleBlock('YOUR EXPERIENCE','Your resume workspace.','Review your saved profile. This is the source for every role-specific resume.',`<div class="responsive-actions"><button class="button button-secondary" data-action="preview-original">${icon('eye')}Original PDF</button><button class="button button-primary" data-action="${state.editing?'cancel-edit':'edit-profile'}">${icon(state.editing?'close':'edit')}${state.editing?'Cancel':'Edit profile'}</button></div>`);
  if(state.editing) return heading+`<form id="profile-form" class="panel edit-form"><div class="section-header"><h2>Edit your saved profile</h2><div class="responsive-actions"><span id="profile-dirty" class="badge badge-amber" hidden>Unsaved edits</span>${badge('Your edits become the source of truth','blue')}</div></div>${notice('Only add information that is true. Future tailoring uses this profile; earlier saved assessments keep their original snapshots.')}<div class="form-grid"><label>Full name<input name="name" maxlength="200" value="${esc(c.profile.name)}"></label><label>Preferred role<input name="preferred_role" required minlength="2" maxlength="150" value="${esc(c.preferred_role)}"></label><label>Email<input name="email" type="email" value="${esc(c.profile.email)}"></label><label>Phone<input name="phone" maxlength="100" value="${esc(c.profile.phone)}"></label><label>Location<input name="location" maxlength="300" value="${esc(c.profile.location)}"></label><label>Links <span class="optional">one per line</span><textarea name="links" rows="2">${esc(c.profile.links.join('\n'))}</textarea></label><label class="full">Skills <span class="optional">separate with commas</span><textarea name="skills" rows="2">${esc(c.profile.skills.join(', '))}</textarea></label></div>${sections.map(s=>`<section class="edit-section"><h3>${sectionName(s)}</h3><p>Separate facts with a blank line. Keep titles, dates and supporting details together.</p><label class="sr-only" for="edit-${s}">${sectionName(s)} facts</label><textarea name="${s}" id="edit-${s}" rows="5">${esc(c.profile.facts.filter(f=>f.section===s).map(f=>f.text).join('\n\n'))}</textarea></section>`).join('')}<div id="profile-error"></div><div class="form-actions"><button class="button button-primary" type="submit" ${isBusy()?'disabled':''}>${icon('check')}Save profile</button><button class="button button-secondary" type="button" data-action="cancel-edit">Cancel</button></div><p class="form-saved-note">Your original uploaded PDF stays available. Profile edits apply to future tailored versions.</p></form>`;
  const confirmation=c.confirmed?notice('Profile confirmed. You can find jobs and enhance your resume.'):`<div class="profile-info-bar"><span>Review the extracted details below. Edit anything Gemini missed, then confirm this profile.</span><button class="button button-primary" data-action="confirm-profile" ${isBusy()?'disabled':''}>${icon('check')}Confirm profile & find jobs</button></div>`;
  return heading+confirmation+`<div class="profile-layout"><article class="panel profile-document">${profileDocument(c.profile,sections,null,false,true)}</article><aside class="resume-side"><section class="panel"><div class="eyebrow">PROFILE STATUS</div><div class="profile-verified">${icon('checkCircle')}${state.dirty?'Unsaved edits':'All changes saved'}</div><p>${c.profile.skills.length} skills · ${c.profile.facts.length} facts<br>Updated ${fmtDate(c.updated_at)}</p><button class="button button-secondary" data-action="preview-original">${icon('eye')}View original PDF</button></section><section class="panel"><h3>Your preferred direction</h3><p>${esc(c.preferred_role)}</p><button class="button button-primary" data-action="find-jobs">${icon('search')}Find matching roles</button></section><section class="panel"><h3>A profile you can trust</h3><p>Review the extracted details and correct anything Gemini missed. Tailoring uses your saved facts, with an independent check on rewritten claims.</p><button class="button button-quiet" data-action="upload">${icon('upload')}Replace original resume</button></section></aside></div>`;
}

function historyMatches(r) {
  const q=(state.historyQuery||'').trim().toLowerCase();
  if(q&&!`${r.job.title} ${r.job.company} ${r.job.location||''}`.toLowerCase().includes(q))return false;
  if(state.historyStatus==='simulated'&&!r.simulations?.length)return false;
  if(state.historyStatus==='prepared'&&r.simulations?.length)return false;
  return true;
}
function historyRows(records) {
  return records.map(r=>`<tr><td><span class="table-role">${esc(r.job.title)}</span><span class="table-company">${esc(r.job.company)} · ${esc(r.job.location)}</span></td><td><span class="coverage-number">${percent(r.tailored_score)}<small>${r.tailored_score.matched_count} / ${r.tailored_score.total} required skills</small></span></td><td>${r.simulations?.length?badge('Simulated','amber'):badge('Prepared','blue')}</td><td>${fmtDate(r.created_at)}</td><td><div class="table-actions"><button class="button-link" data-action="open-record" data-id="${r.id}">Open${icon('arrow')}</button><a class="button-link" href="${safeURL(r.job.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open original posting for ${esc(r.job.title)}" title="Open original posting">${icon('external')}</a><a class="button-link" href="/api/history/${r.id}/pdf" aria-label="Download resume for ${esc(r.job.title)}" title="Download PDF">${icon('download')}</a></div></td></tr>`).join('');
}
function updateHistoryView() {
  const body=$('#history-body');if(!body)return;
  const records=state.history.filter(historyMatches);
  body.innerHTML=records.length?historyRows(records):'<tr><td colspan="5"><div class="history-empty"><strong>No saved assessments match these filters.</strong><p>Try a different role or company word, or clear the filters.</p><button class="button button-secondary button-small" data-action="clear-history-filters">Clear filters</button></div></td></tr>';
  const count=$('#history-count');if(count)count.textContent=`Showing ${records.length} of ${state.history.length}`;
}
function renderHistory() {
  const heading=titleBlock('SAVED WORK','Your application history.','Every prepared resume, linked to its role, assessment and original profile.');
  if(!state.history.length)return heading+empty('history','No saved assessments yet.','Prepared resumes and application test runs will appear here. Each assessment is saved separately, so your earlier versions stay available.',state.candidate?'find-jobs':'upload',state.candidate?'Discover roles':'Upload your resume');
  const records=state.history.filter(historyMatches);
  const filters=`<div class="history-filters"><div class="input-wrap">${icon('search')}<label class="sr-only" for="history-query">Filter history</label><input id="history-query" type="search" maxlength="150" placeholder="Filter by role, company or location" value="${esc(state.historyQuery)}"></div><label class="sr-only" for="history-status">Status filter</label><select id="history-status"><option value="all" ${state.historyStatus==='all'?'selected':''}>All statuses</option><option value="prepared" ${state.historyStatus==='prepared'?'selected':''}>Prepared</option><option value="simulated" ${state.historyStatus==='simulated'?'selected':''}>Simulated</option></select><span class="history-count" id="history-count">Showing ${records.length} of ${state.history.length}</span></div>`;
  return heading+filters+`<div class="table-wrap" tabindex="0" role="region" aria-label="Saved assessments"><table><thead><tr><th>Role & company</th><th>Skill coverage</th><th>Status</th><th>Prepared</th><th>Actions</th></tr></thead><tbody id="history-body">${records.length?historyRows(records):'<tr><td colspan="5"><div class="history-empty"><strong>No saved assessments match these filters.</strong><p>Try a different role or company word, or clear the filters.</p><button class="button button-secondary button-small" data-action="clear-history-filters">Clear filters</button></div></td></tr>'}</tbody></table></div><p class="history-note">Coverage is an evidence-based required-skill check, not an employer ATS score. “Simulated” means the test receiver did not submit an application.</p>`;
}

function renderAssessment() {
  if(state.busy==='analyse')return loading('Analysing this role.','Analysing requirements, tailoring your saved experience, and checking every rewritten claim. This can take a minute or two.',['Read job requirements','Find required skills','Tailor your saved facts','Check every rewrite','Create the PDF']);
  const r=state.record;
  if(!r)return empty('file','Open a saved role.','Choose a role from your application history or analyse a published job to open its workspace.','view-history','View application history');
  const tabs=[['analysis','Role analysis'],['comparison','Resume comparison'],['coverage','Skill coverage'],['review','Review application']];
  return `<button class="button-link back-link" data-action="back-jobs">${icon('back')}Back to opportunities</button>${state.error?notice(state.error,'error'):''}<div class="assessment-header"><div><div class="eyebrow">YOUR ROLE WORKSPACE ${r.simulations?.length?'· SIMULATED':'· PREPARED'}</div><h1>${esc(r.job.title)}</h1><div class="job-meta"><span>${icon('briefcase')}${esc(r.job.company)}</span><span>${icon('location')}${esc(r.job.location)}</span><span>${fmtDate(r.created_at)}</span><span>${badge(percent(r.tailored_score)+' required-skill coverage','blue')}</span></div></div><div class="assessment-actions"><a class="button button-secondary" href="${safeURL(r.job.url)}" target="_blank" rel="noopener noreferrer">${icon('external')}Open posting</a><button class="button button-secondary" data-action="share-assessment">${icon('share')}Share summary</button><details class="export-menu"><summary class="button button-secondary">${icon('download')}Export</summary><div class="export-options"><a href="/api/history/${r.id}/export?format=docx">Word (.docx)</a><a href="/api/history/${r.id}/export?format=txt">Plain text (.txt)</a></div></details><button class="button button-secondary" data-action="preview-pdf">${icon('eye')}Preview PDF</button><a class="button button-primary" href="/api/history/${r.id}/pdf">${icon('download')}Download PDF</a></div></div><div class="tab-bar" role="tablist" aria-label="Assessment sections">${tabs.map(([id,label])=>`<button id="tab-${id}" role="tab" aria-controls="assessment-panel" aria-selected="${state.tab===id}" tabindex="${state.tab===id?'0':'-1'}" class="${state.tab===id?'active':''}" data-action="tab" data-tab="${id}">${label}</button>`).join('')}</div><section id="assessment-panel" role="tabpanel" aria-labelledby="tab-${state.tab}">${savedVersionNotice(r)}${({analysis:analysisView,comparison:comparisonView,coverage:coverageView,review:reviewView})[state.tab](r)}</section>`;
}

function savedVersionNotice(r) {
  if((r.scoring_version||1)>=state.scoringVersion)return '';
  return `<div class="profile-info-bar"><span>Coverage refreshed using the same requirements. Previously saved: ${percent(r.saved_scores?.original||r.original_score)} original / ${percent(r.saved_scores?.tailored||r.tailored_score)} tailored. Prepare a separate version for updated wording and typography; your existing PDF stays saved.</span><button class="button button-secondary button-small" data-action="prepare-updated" ${isBusy()?'disabled':''}>Prepare updated version ${icon('arrow')}</button></div>`;
}
function pdfFormatNote(r) {
  const style=r.pdf_style||{font:'Bitstream Vera Sans',body_pt:9.2,heading_pt:9,name_pt:22,contact_pt:8.1,page:'A4'};
  return `<p class="plain-note">PDF format: ${esc(style.font)} · ${style.body_pt} pt body · ${style.heading_pt} pt headings · ${style.name_pt} pt name · ${esc(style.page)}, single column. Gemini tailors the content; a consistent PDF template controls typography and spacing. Your original PDF is preserved.</p>`;
}
function scoreEvidence(score) {
  return (score.evidence||[]).filter(item=>item.matched).map(item=>`<details class="score-evidence"><summary>Why ${esc(item.skill)} matched</summary><p class="plain-note">${esc(item.method)}<br>“${esc(item.evidence)}”</p></details>`).join('');
}

function coveragePanel(score,title,showSkills=false,requirements=[]) {
  const gaps=score.missing.length?`<div class="gap-list">${score.missing.map(skill=>{const requirement=requirements.find(item=>item.skill===skill);return `<article class="gap-item"><div class="gap-item-head"><strong>${esc(skill)}</strong><span>Not evidenced</span></div>${requirement?.evidence?`<p class="gap-source">Job listing: “${esc(requirement.evidence)}”</p>`:''}<p class="gap-guidance">If this matches experience you have, add a specific example to your profile. Otherwise, leave it out.</p></article>`;}).join('')}</div>`:`<p class="gap-empty">${score.total?'No required-skill gaps found.':'No explicit mandatory skills to compare.'}</p>`;
  return `<section class="coverage-panel"><h3>${esc(title)}</h3><div class="coverage-big">${score.percentage==null?'N/A':Number(score.percentage).toFixed(score.percentage%1?1:0)}${score.percentage==null?'':'<span>%</span>'}</div><p>${score.total?`${score.matched_count} of ${score.total} explicit required skills present`:'No explicit mandatory skills identified'}</p><div class="progress-track" role="${score.total?'progressbar':'presentation'}" ${score.total?`aria-label="${esc(title)}" aria-valuenow="${score.percentage}" aria-valuemin="0" aria-valuemax="100"`:''}><div class="progress-fill" data-progress="${score.percentage||0}"></div></div><div class="coverage-caption"><span>Required-skill coverage</span><span>${score.total?`${score.matched_count} / ${score.total}`:'N/A'}</span></div>${showSkills?`<div class="score-skills"><h4>Present in this version</h4><div class="tag-list">${score.matched.length?score.matched.map(s=>tag(s,'matched')).join(''):'<small>None identified.</small>'}</div>${scoreEvidence(score)}</div><div class="score-skills"><h4>Gaps to review</h4><p class="gap-intro">These required skills were not found in the resume text.</p>${gaps}</div>`:''}<p class="coverage-disclaimer">Matched explicit required skills ÷ all explicit required skills. This evidence check is not an employer ATS score or a prediction of shortlisting.</p></section>`;
}

function analysisView(r) {
  return `${!r.verification_available?notice('The independent wording check was unavailable. Proposed rewrites were replaced with the original facts.','warning'):''}<div class="assessment-grid"><div><section class="panel analysis-panel"><div class="section-header"><h2>Required skills</h2>${badge(`${r.analysis.required.length} explicit required skills`)}</div>${r.analysis.required.length?`<div class="requirement-list">${r.analysis.required.map(item=>{const matched=r.tailored_score.matched.includes(item.skill);return `<div class="requirement">${icon(matched?'checkCircle':'circle').replace('<svg','<svg class="'+(matched?'matched-icon':'missing-icon')+'"')}<div><strong>${esc(item.skill)}</strong><p>“${esc(item.evidence)}”</p></div>${badge(matched?'Present':'Gap',matched?'green':'amber')}</div>`;}).join('')}</div>`:'<p class="plain-note">No explicit mandatory named skills were identified in the listing. Coverage is N/A; responsibilities and other eligibility conditions still matter.</p>'}</section><section class="panel analysis-panel"><div class="section-header"><h2>Preferred skills</h2>${badge('Preferred')}</div>${r.analysis.preferred.length?`<div class="requirement-list">${r.analysis.preferred.map(item=>`<div class="requirement">${icon('layers')}<div><strong>${esc(item.skill)}</strong><p>“${esc(item.evidence)}”</p></div></div>`).join('')}</div>`:'<p class="plain-note">No separate preferred skills were identified.</p>'}</section><section class="panel analysis-panel"><div class="section-header"><h2>Responsibilities</h2></div>${r.analysis.responsibilities.length?`<ul class="bullet-list">${r.analysis.responsibilities.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="plain-note">Open the employer listing for responsibilities.</p>'}${r.analysis.note?`<div class="gaps-box"><h4>Qualification & location notes</h4><p class="plain-note">${esc(r.analysis.note)}</p></div>`:''}</section></div><aside class="assessment-side"><div class="panel">${coveragePanel(r.tailored_score,'Your enhanced resume')}</div><div class="mini-detail"><h3>Your experience stays yours.</h3><p>The resume uses only your saved skills and facts. Missing requirements stay visible. No skills are added just to make a number go up.</p><button class="button-link" data-action="tab" data-tab="comparison">Compare the versions ${icon('arrow')}</button></div></aside></div>`;
}

// Small word-level LCS, bounded so long facts cannot stall the interface.
function diffWords(before,after) {
  if(before===after)return {before:esc(before),after:esc(after)};
  const a=before.match(/\s+|\S+/g)||[],b=after.match(/\s+|\S+/g)||[];
  if(a.length*b.length>160000)return {before:`<del>${esc(before)}</del>`,after:`<ins>${esc(after)}</ins>`};
  const dp=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)dp[i][j]=a[i]===b[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=0,j=0,left='',right='';
  while(i<a.length||j<b.length){if(i<a.length&&j<b.length&&a[i]===b[j]){left+=esc(a[i]);right+=esc(b[j]);i++;j++;}else if(j<b.length&&(i===a.length||dp[i][j+1]>=dp[i+1][j])){right+=`<ins>${esc(b[j++])}</ins>`;}else{left+=`<del>${esc(a[i++])}</del>`;}}
  return {before:left,after:right};
}

function comparisonView(r) {
  const diffs={};r.changes.filter(c=>c.kind==='wording').forEach(c=>diffs[c.source_id]=diffWords(c.before,c.after));
  const factSectionMap={};(r.original_profile?.facts||[]).forEach(f=>{factSectionMap[f.id]=sectionName(f.section);});
  const wording=r.changes.filter(c=>c.kind==='wording').length,structural=r.changes.filter(c=>c.kind==='order').length,excluded=r.changes.filter(c=>c.kind==='omission').length,other=r.changes.filter(c=>!['wording','order','omission'].includes(c.kind)).length;
  const changeList=r.changes.length?r.changes.map(c=>{
    const secLabel=c.source_id&&factSectionMap[c.source_id]?`<span class="change-section">${esc(factSectionMap[c.source_id])}</span>`:'';
    const badgeLabel=c.kind==='wording'?'Wording edit':c.kind==='order'?'Structure':c.kind==='omission'?'Project excluded':c.kind==='formatting'?'Formatting':'Original retained';
    const wordDiff=c.kind==='wording'&&diffs[c.source_id]?diffs[c.source_id]:null;
    const inlineDiff=wordDiff
      ?`<div class="change-diff-box"><div class="change-diff-side"><span>Before</span><p>${wordDiff.before}</p></div><div class="change-diff-side is-after"><span>Suggested for this role</span><p>${wordDiff.after}</p></div></div>`
      :(['omission','formatting'].includes(c.kind)?`<div class="change-diff-box single"><div class="change-diff-side"><span>Original</span><p>${esc(c.before)}</p></div><div class="change-diff-side is-after"><span>Note</span><p>${esc(c.after||'Excluded from this tailored PDF; preserved in your saved original profile.')}</p></div></div>`:(c.kind==='order'&&c.after?`<p class="change-order-note">${esc(c.after)}</p>`:''));
    return `<div class="change-row"><div class="change-row-head">${badge(badgeLabel,c.kind==='wording'?'green':'')}${secLabel}</div><p class="change-reason">${esc(c.reason)}</p>${inlineDiff}</div>`;
  }).join(''):'<div class="change-row"><p class="change-reason">No wording or structure changes were necessary. The PDF was regenerated using your saved facts.</p></div>';
  const summary=`<div class="comparison-summary" aria-label="Comparison summary"><div class="compare-stat"><span>Required skills</span><strong>${percent(r.original_score)} → ${percent(r.tailored_score)}</strong><small>Original to enhanced coverage</small></div><div class="compare-stat"><span>Wording edits</span><strong>${wording}</strong><small>Verified against saved facts</small></div><div class="compare-stat"><span>Structure</span><strong>${structural}</strong><small>Section reorder${structural===1?'':'s'}</small></div><div class="compare-stat"><span>Projects excluded</span><strong>${excluded}</strong><small>${excluded?'Still in the original profile':other?`${other} other change${other===1?'':'s'}`:'All facts retained'}</small></div></div>`;
  const changesPanel=`<details class="comparison-changes panel" open><summary><span><strong>Suggested changes &amp; why</strong><small>${r.changes.length} change${r.changes.length===1?'':'s'} · ${wording} verified wording edit${wording===1?'':'s'}</small></span>${icon('arrow')}</summary><div class="change-list">${changeList}</div></details>`;
  return `<details class="format-details"><summary>Document format & source</summary>${pdfFormatNote(r)}</details><div class="comparison-toolbar"><p><del>Removed wording</del> &nbsp; <ins>Revised wording</ins> · Highlighted inline across both versions.</p><button class="button button-secondary button-small" data-action="preview-original-record">${icon('eye')}Original PDF</button></div>${summary}${changesPanel}<div class="comparison-grid"><article class="comparison-column"><div class="comparison-label"><span>Original profile</span>${badge('Source facts')}</div><div class="comparison-document">${profileDocument(r.original_profile,sections,diffs,true)}</div></article><article class="comparison-column"><div class="comparison-label tailored"><span>Enhanced for this role</span>${badge(r.changes.some(c=>c.kind==='omission')?'Selected projects · see exclusions above':'All facts retained','blue')}</div><div class="comparison-document">${profileDocument(r.tailored_profile,r.section_order,diffs,false)}</div></article></div>`;
}

function coverageView(r) {
  return notice(`Both PDFs use the same saved requirements. Original baseline: ${r.baseline}. Expand “Why matched” for supporting evidence. A clearer resume can legitimately keep the same coverage.`)+`<div class="score-comparison">${coveragePanel(r.original_score,'Original resume',true,r.analysis.required)}${coveragePanel(r.tailored_score,'Enhanced resume',true,r.analysis.required)}</div><div class="section-header"><h2>Document readability</h2><small>Separate readability checks</small></div><div class="readability-grid">${[['Original PDF',r.original_checks],['Tailored PDF',r.tailored_checks]].map(([title,checks])=>`<section class="panel checks-panel"><h3>${title}</h3>${checks.map(c=>`<div class="check-row ${c.status}">${icon(c.status==='pass'?'checkCircle':c.status==='review'?'info':'circle')}<div><strong>${esc(c.name)}</strong><p>${esc(c.detail)}</p></div></div>`).join('')}</section>`).join('')}</div><p class="history-note">Text checks can flag likely retention issues. Open both PDF previews to review visual reading order, page breaks and clipping.</p>`;
}

function reviewView(r) {
  const p=r.tailored_profile,receipt=state.receipt?.assessment_id===r.id?state.receipt:null, previous=r.simulations?.[0]?.answers||{};
  return `${receipt?`<div class="receipt" role="status"><h2>${icon('checkCircle')}Your test run is complete.</h2><p>${esc(receipt.message)} Use the employer’s original listing to submit a real application yourself.</p><small>Test receipt ${esc(receipt.id.slice(0,12))} · ${fmtDate(receipt.created_at)}</small></div>`:''}${notice('This is an application test. The questions below are for your review, not an employer application form. No information is sent to employers.','warning')}<div class="review-layout"><form id="review-form" class="panel review-form"><h2>Review your application.</h2><p>Check the attachment and fill in the missing details before running the test.</p><div class="form-grid"><label>Full name<input name="name" required maxlength="200" value="${esc(previous.name||p.name)}" autocomplete="name"></label><label>Email address<input name="email" type="email" required maxlength="300" value="${esc(previous.email||p.email)}" autocomplete="email"></label><label class="full">Work authorization in the role’s location<input name="work_authorization" required minlength="2" maxlength="200" value="${esc(previous.work_authorization||'')}" placeholder="Describe your authorization or sponsorship needs"></label><label class="full">When could you start?<input name="availability" required minlength="2" maxlength="300" value="${esc(previous.availability||'')}" placeholder="e.g. Available from July, for a 3-month internship"></label><label class="full">Additional notes <span class="optional">optional</span><textarea name="additional_notes" maxlength="3000" rows="3" placeholder="Anything you want to note for yourself">${esc(previous.additional_notes||'')}</textarea></label></div><div class="attachment">${icon('file')}<div><strong>Your tailored resume.pdf</strong><small>Saved version for ${esc(r.job.company)}</small></div><button class="button-link" type="button" data-action="preview-pdf">Preview ${icon('external')}</button></div><label class="check-label"><input type="checkbox" name="understood" required>I understand this is only a test and does not submit an application.</label><div id="review-error"></div><div class="form-actions"><button class="button button-primary" type="submit" ${isBusy()?'disabled':''}>${icon('send')}Run simulated submission</button></div></form><aside><div class="panel review-summary"><div class="eyebrow">THE OPPORTUNITY</div><h3>${esc(r.job.title)}</h3><p>${esc(r.job.company)}</p><div class="job-meta"><span>${icon('location')}${esc(r.job.location)}</span></div>${badge(r.simulations?.length?'Previously simulated':'Resume prepared',r.simulations?.length?'amber':'blue')}<div class="gaps-box"><h4>Required-skill coverage</h4><span class="coverage-number">${percent(r.tailored_score)}</span><p class="plain-note">${r.tailored_score.matched_count} of ${r.tailored_score.total} explicit required skills present.</p></div><a class="button button-secondary" href="${safeURL(r.job.url)}" target="_blank" rel="noopener noreferrer">Apply on employer website ${icon('external')}</a></div><div class="mini-detail"><h3>Before you apply</h3><p>Review the original listing for location, eligibility, required answers and deadlines. This workspace prepares your materials; you choose the next step.</p></div></aside></div>`;
}

function openUpload(file=null) {
  if(state.uploading)return;
  if(isBusy()){toast('Wait for the current operation to finish.');return;}
  state.selectedFile=null;
  modal.className='';
  $('#modal-content').innerHTML=`<div class="modal-head"><div><div class="eyebrow">YOUR ORIGINAL RESUME</div><h2 id="modal-title">Upload your resume.</h2><p>Upload your original resume and tell us where you’d like to go.</p></div><button class="icon-button" data-action="close-modal" aria-label="Close upload dialog">${icon('close')}</button></div><form id="upload-form" class="modal-body"><label>Preferred role<input id="upload-role" name="preferred_role" required minlength="2" maxlength="150" value="${esc(state.candidate?.preferred_role||state.filters.role)}" placeholder="e.g. AI/ML Intern"></label><input type="file" id="resume-file" accept="application/pdf,.pdf" class="sr-only"><div class="dropzone" data-drop="modal" role="button" tabindex="0" aria-label="Choose or drop a PDF resume"><div class="upload-symbol">${icon('upload')}</div><h3>Drop your PDF resume here</h3><p>Or choose a file from your device.</p><button type="button" class="button button-secondary" data-action="choose-file">${icon('file')}Choose a PDF</button><small>PDF · Up to 10 MB · 1–15 pages · No password</small></div><div id="selected-file"></div><div class="panel-footnote">${icon('shield')}Your PDF is processed by Gemini and saved to your private workspace.</div><div id="upload-error"></div><div id="upload-progress"></div><div class="form-actions"><button type="button" class="button button-quiet" data-action="close-modal">Cancel</button><button type="submit" class="button button-primary" id="upload-submit">Extract profile ${icon('arrow')}</button></div></form>`;
  if(!modal.open)modal.showModal();
  if(file)selectFile(file);
}
function selectFile(file) {
  if(!file)return;
  const error=$('#upload-error');
  state.selectedFile=null;$('#selected-file').innerHTML='';
  if(!file.name.toLowerCase().endsWith('.pdf')){error.innerHTML='<div class="field-error" role="alert">Please choose a PDF resume.</div>';return;}
  if(!file.size){error.innerHTML='<div class="field-error" role="alert">This PDF is empty. Choose a different file.</div>';return;}
  if(file.size>10*1024*1024){error.innerHTML='<div class="field-error" role="alert">Choose a PDF smaller than 10 MB.</div>';return;}
  state.selectedFile=file;error.innerHTML='';
  $('#selected-file').innerHTML=`<div class="file-selected">${icon('file')}<span>${esc(file.name)}<small>${(file.size/1024).toFixed(0)} KB · Ready to extract</small></span><button class="icon-button" data-action="remove-file" type="button" aria-label="Remove selected file">${icon('close')}</button></div>`;
}
let previewModule;
async function previewPDF(url,title='Resume preview') {
  modal.className='pdf-dialog';
  const download=url.replace('inline=true','inline=false');
  $('#modal-content').innerHTML=`<div class="modal-head"><h2 id="modal-title">${esc(title)}</h2><div class="responsive-actions"><a class="button button-secondary button-small" href="${esc(download)}" download>${icon('download')}Download PDF</a><button class="icon-button" data-action="close-modal" aria-label="Close PDF preview">${icon('close')}</button></div></div><div class="pdf-toolbar"><button class="icon-button" id="pdf-prev" aria-label="Previous PDF page" disabled>${icon('back')}</button><span id="pdf-pages" aria-live="polite">Loading PDF…</span><button class="icon-button" id="pdf-next" aria-label="Next PDF page" disabled>${icon('arrow')}</button></div><div class="pdf-stage" id="pdf-stage"><div class="pdf-loading"><span class="spinner"></span>Rendering your PDF…</div></div>`;
  $('#modal-content').classList.add('pdf-content');
  if(!modal.open)modal.showModal();
  try {previewModule=await import('/static/pdf-preview.js');if(modal.open)await previewModule.openPreview(url, await authHeaders());}
  catch {const stage=$('#pdf-stage');if(stage)stage.innerHTML='<div class="pdf-loading">The preview could not load. Use Download PDF to open the actual file.</div>';}
}

async function refresh() {
  const [data,health]=await Promise.all([api('/api/state'),api('/api/health').catch(()=>null)]);
  state.health=health||state.health;
  state.candidate=data.candidate;state.history=data.history;state.savedJobs=data.saved_jobs||[];state.logos=data.logos||{};state.scoringVersion=Number(data.scoring_version)||1;
  state.history.forEach(r=>state.records.set(r.id,r));
  if(state.candidate&&!state.fetched)state.filters.role=state.candidate.preferred_role;
  setSidebar();
}

function syncBookmarkUI(id){
  const saved=isJobSaved(id);
  const job=findJobById(id);
  $$('[data-action="bookmark-job"]').forEach(btn=>{
    if(btn.dataset.id!==id)return;
    btn.classList.toggle('is-saved',saved);
    btn.setAttribute('aria-pressed',saved?'true':'false');
    if(job)btn.setAttribute('aria-label',`${saved?'Remove saved':'Save'} ${job.title} at ${job.company}`);
    btn.innerHTML=icon(saved?'bookmarkFilled':'bookmark');
  });
  const tabChip=$('.jobs-tab[data-tab="saved"] .tab-count-chip');
  if(tabChip)tabChip.textContent=String(state.savedJobs.length);
}
async function toggleBookmark(id){
  const wasSaved=isJobSaved(id);
  try{
    if(wasSaved){
      await api(`/api/saved-jobs/${encodeURIComponent(id)}`,{method:'DELETE'});
      state.savedJobs=state.savedJobs.filter(j=>j.id!==id);
      toast('Removed from saved roles.');
    }else{
      const job=findJobById(id);if(!job)return;
      const saved=await api('/api/saved-jobs',{method:'POST',body:JSON.stringify(job)});
      state.savedJobs=[saved,...state.savedJobs.filter(j=>j.id!==id)];
      toast('Role saved.');
    }
    if(state.jobsTab==='saved'&&!state.panelJobId){render();}
    else{syncBookmarkUI(id);}
  }catch(e){toast(e.message,true);}
}
async function discoverJobs(form=null) {
  if(isBusy()||state.uploading)return;
  if(!state.candidate){openUpload();return;}
  if(!state.candidate.confirmed){go('resume');toast('Review and confirm your extracted profile first.');return;}
  if(form){const data=new FormData(form);state.filters={role:String(data.get('role')||'').trim(),location:String(data.get('location')||'').trim(),entry_only:data.has('entry_only')};}
  if(state.filters.role.length<2){toast('Enter a role with at least two characters.',true);return;}
  if(state.panelJobId)closeJobPanel(false);
  state.jobsTab='all';state.busy='discover';state.error='';go('jobs');startLoadingSteps();render();
  try {
    const result=await api('/api/jobs/discover',{method:'POST',body:JSON.stringify(state.filters)});
    state.jobs=result.jobs;state.sources=result.sources;state.fetched=result.fetched_at;state.fetchedCount=result.fetched_count;state.panelJobId=null;
    saveSearchCache();
    if(result.sources.some(s=>!s.ok))toast('Some boards were unavailable. Available source results are shown.');
  }catch(e){state.error=e.message;toast(e.message,true);}finally{stopLoadingSteps();state.busy=null;render();}
}

async function analyseJob(id, previousId=null) {
  if(isBusy()||state.uploading)return;
  state.busy='analyse';state.error='';state.receipt=null;startLoadingSteps();render();
  try {
    const params=new URLSearchParams({expected_version:state.candidate?.profile_version||''});
    if(previousId)params.set('reuse_assessment',previousId);
    else {const job=state.jobs.find(j=>j.id===id);if(job?.job_version)params.set('expected_job',job.job_version);}
    const record=await api(`/api/jobs/${encodeURIComponent(id)}/analyse?${params}`,{method:'POST'});
    state.record=record;state.records.set(record.id,record);state.tab='comparison';
    await refresh();state.busy=null;go(`assessment/${record.id}`);render();
    toast(record.enhancement_status==='unchanged'?'Assessment saved. No verified content improvements were accepted; source wording was retained.':'Your role assessment and tailored PDF are saved.');
  } catch(e){state.error=e.message;toast(e.message,true);}finally{state.busy=null;render();}
}

async function openRecord(id) {
  state.record=state.records.get(id)||null;state.tab='analysis';state.receipt=null;
  if(!state.record){try{state.record=await api(`/api/history/${encodeURIComponent(id)}`);state.records.set(id,state.record);}catch(e){toast(e.message,true);return;}}
  go(`assessment/${id}`);render();
}

document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');
  if(!button){if(event.target.closest('[data-drop]')){const zone=event.target.closest('[data-drop]');zone.dataset.drop==='modal'?$('#resume-file')?.click():openUpload();}return;}
  const action=button.dataset.action;
  if(action==='menu') {const open=$('#sidebar').classList.toggle('open');button.setAttribute('aria-expanded',String(open));updateSidebarAccess();return;}
  if(action==='welcome-menu'){
    const drawer=$('#wl-drawer');if(!drawer)return;
    const opening=drawer.hidden;drawer.hidden=!opening;button.setAttribute('aria-expanded',String(opening));
    if(opening)drawer.querySelector('a')?.focus();return;
  }
  if(action==='dismiss-toast'){$('#toast-region').innerHTML='';return;}
  if(action==='copy'){await copyValue(button.dataset.copy||'');return;}
  if(action==='signin'){
    const auth=window.CareerLensAuth;if(!auth?.enabled)return;
    button.disabled=true;const err=$('#auth-error');if(err)err.innerHTML='';
    try{const user=await auth.signIn(button.dataset.provider||'google');if(user){history.replaceState(null,'',`${location.pathname}${location.search}#overview`);await boot();}}
    catch(e){if(err)err.innerHTML=`<div class="field-error" role="alert">${esc(e.message)}</div>`;button.disabled=false;}
    return;
  }
  if(action==='auth-mode'){
    state.authMode=button.dataset.mode==='signup'?'signup':'signin';
    const error=$('#auth-error');if(error)error.innerHTML='';
    render();
    return;
  }
  if(action==='toggle-password'){
    const input=$(`#${CSS.escape(button.dataset.target||'')}`);if(!input)return;
    const show=input.type==='password';input.type=show?'text':'password';
    button.setAttribute('aria-label',show?'Hide password':'Show password');button.innerHTML=icon(show?'eyeOff':'eye');
    return;
  }
  if(action==='forgot-password'){
    const email=$('#signin-email')?.value.trim();const error=$('#auth-error');
    if(!email){if(error)error.innerHTML='<div class="field-error" role="alert">Enter your email address first.</div>';$('#signin-email')?.focus();return;}
    button.disabled=true;if(error)error.innerHTML='';
    try{await window.CareerLensAuth.resetPassword(email);if(error)error.innerHTML='<div class="auth-message" role="status">If an account exists for that email, a password reset link is on its way.</div>';}
    catch(e){if(error)error.innerHTML=`<div class="field-error" role="alert">${esc(e.message)}</div>`;}
    finally{button.disabled=false;}
    return;
  }
  if(action==='signout'){
    const auth=window.CareerLensAuth;if(!auth?.enabled)return;
    try{await auth.signOut();}catch{}
    state.candidate=null;state.history=[];state.jobs=[];state.savedJobs=[];state.records.clear();
    history.replaceState(null,'',`${location.pathname}${location.search}#welcome`);document.body.classList.remove('auth-locked');render();return;
  }
  if(action==='reset-filters'){state.filters.location='';state.filters.entry_only=false;if(state.filters.role.length>=2){await discoverJobs();}else{render();$('#role-search')?.focus();}return;}
  if(action==='clear-location'){state.filters.location='';const locInput=$('#location-search');if(locInput)locInput.value='';if(state.candidate?.confirmed&&state.filters.role.length>=2){await discoverJobs();}else{render();$('#location-search')?.focus();}return;}
  if(action==='clear-history-filters'){state.historyQuery='';state.historyStatus='all';render();return;}
  if(action==='upload'){if(window.CareerLensAuth?.enabled&&!window.CareerLensAuth.user){go('auth');return;}openUpload();return;}
  if(action==='choose-file'){$('#resume-file').click();return;}
  if(action==='remove-file'){state.selectedFile=null;$('#selected-file').innerHTML='';$('#resume-file').value='';return;}
  if(action==='close-modal'){if(!state.uploading){modal.close();$('#modal-content').classList.remove('pdf-content');}return;}
  if(action==='review-profile'){go('resume');return;}
  if(action==='confirm-profile'){
    if(isBusy()||state.uploading)return;
    state.busy='confirm';button.disabled=true;
    try{await api('/api/profile',{method:'PUT',body:JSON.stringify({profile:state.candidate.profile,preferred_role:state.candidate.preferred_role,confirm:true,expected_version:state.candidate.profile_version})});state.dirty=false;await refresh();state.busy=null;await discoverJobs();}
    catch(e){toast(e.message,true);}finally{state.busy=null;render();}return;
  }
  if(action==='find-jobs'){state.jobsTab='all';await discoverJobs();return;}
  if(action==='jobs-tab'){state.jobsTab=button.dataset.tab==='saved'?'saved':'all';render();return;}
  if(action==='browse-all'){state.jobsTab='all';render();return;}
  if(action==='select-job'){openJobPanel(button.dataset.id,button.closest('.job-card')||button);return;}
  if(action==='close-job-panel'){closeJobPanel(true);return;}
  if(action==='panel-prev'||action==='panel-next'){
    if(!navigatePanel(action==='panel-prev'?-1:1))return;
    const btn=action==='panel-prev'?$('#job-panel-prev'):$('#job-panel-next');
    if(btn&&!btn.disabled)btn.focus({preventScroll:true});
    else{const other=action==='panel-prev'?$('#job-panel-next'):$('#job-panel-prev');(other&&!other.disabled?other:$('#job-panel .job-panel-close'))?.focus({preventScroll:true});}
    return;
  }
  if(action==='analyse-job'){event.stopPropagation();if(state.panelJobId)closeJobPanel(false);await analyseJob(button.dataset.id);return;}
  if(action==='share-job'){
    event.stopPropagation();
    const job=findJobById(button.dataset.id);
    if(!job?.url){toast('No public link available for this role.',true);return;}
    if(navigator.share){try{await navigator.share({title:job.title,text:`${job.title} at ${job.company}`,url:job.url});}catch(e){if(e.name!=='AbortError')toast('Could not share this role.',true);}}
    else await copyValue(job.url,'Link copied');
    button.classList.add('is-copied');button.innerHTML=icon('check');
    setTimeout(()=>{if(document.contains(button)){button.classList.remove('is-copied');button.innerHTML=icon('share');}},1400);
    return;
  }
  if(action==='share-assessment'){
    const r=state.record;if(!r)return;
    const text=`${r.job.title} at ${r.job.company}\nMy CareerLens review found explicit evidence for ${r.tailored_score.matched_count} of ${r.tailored_score.total} mandatory skills. This is an evidence check, not an employer score.`;
    const shareData={title:`CareerLens review: ${r.job.title}`,text,url:r.job.url};
    if(navigator.share){
      try{await navigator.share(shareData);toast('Summary shared.');}
      catch(e){if(e.name!=='AbortError')toast('Could not share this summary.',true);}
    }else{
      await copyValue(`${text}\n${r.job.url}`,'Summary copied.');
    }
    return;
  }
  if(action==='bookmark-job'){event.stopPropagation();await toggleBookmark(button.dataset.id);return;}
  if(action==='prepare-updated'){await analyseJob(state.record.job.id,state.record.id);return;}
  if(action==='edit-profile'){if(isBusy()||state.uploading){toast('Wait for the current operation to finish.');return;}state.editing=true;go('resume');render();return;}
  if(action==='cancel-edit'){state.editing=false;state.dirty=false;render();return;}
  if(action==='preview-original'){previewPDF('/api/resume/original','Your original resume');return;}
  if(action==='preview-original-record'){previewPDF(`/api/history/${state.record.id}/pdf?original=true&inline=true`,'Original resume for this assessment');return;}
  if(action==='preview-pdf'){previewPDF(`/api/history/${state.record.id}/pdf?inline=true`,'Your tailored resume');return;}
  if(action==='open-record'){await openRecord(button.dataset.id);return;}
  if(action==='view-history'){go('history');return;}
  if(action==='back-jobs'){go('jobs');return;}
  if(action==='tab'){state.tab=button.dataset.tab;render();$(`#tab-${state.tab}`)?.focus({preventScroll:true});return;}
});

document.addEventListener('submit',async event=>{
  const form=event.target;
  if(!['upload-form','search-form','profile-form','review-form','panel-signin','panel-signup'].includes(form.id))return;
  event.preventDefault();
  if(form.id==='panel-signin'||form.id==='panel-signup'){
    const button=$('button[type="submit"]',form);const error=$('#auth-error');
    button.disabled=true;error.innerHTML='';
    try{
      const data=new FormData(form),auth=window.CareerLensAuth;
      if(form.id==='panel-signin')await auth.signInWithEmail(String(data.get('email')).trim(),String(data.get('password')));
      else await auth.signUpWithEmail(String(data.get('name')).trim(),String(data.get('email')).trim(),String(data.get('password')));
      history.replaceState(null,'',`${location.pathname}${location.search}#overview`);await boot();
    }catch(e){error.innerHTML=`<div class="field-error" role="alert">${esc(e.message)}</div>`;button.disabled=false;}
    return;
  }
  if(form.id==='search-form'){await discoverJobs(form);return;}
  if(form.id==='upload-form'){
    if(state.uploading||isBusy())return;
    if(!state.selectedFile){$('#upload-error').innerHTML='<div class="field-error" role="alert">Choose a PDF resume first.</div>';return;}
    state.uploading=true;
    $$('button,input',form).forEach(el=>el.disabled=true);
    $('#upload-error').innerHTML='';
    $('#upload-progress').innerHTML=`<div class="upload-busy" role="status"><span class="spinner"></span><div>Reading your experience with Gemini…<small>The PDF is processed once, then saved for future roles.</small></div></div>`;
    try{
      const result=await uploadResumeInChunks(state.selectedFile,$('#upload-role').value.trim());
      await refresh();state.filters.role=result.preferred_role;state.editing=false;state.jobs=[];state.fetched=null;state.panelJobId=null;state.record=null;clearSearchCache();
      state.uploading=false;modal.close();go('resume');toast('Your resume is saved. Review the extracted details and confirm your profile.');
    }catch(e){$('#upload-error').innerHTML=`<div class="field-error" role="alert">${esc(e.message)}</div>`;}
    finally{state.uploading=false;if(modal.open){$$('button,input',form).forEach(el=>el.disabled=false);$('#upload-progress').innerHTML='';}render();}
    return;
  }
  if(form.id==='profile-form'){
    if(isBusy())return;
    const data=new FormData(form),profile={...state.candidate.profile};
    ['name','email','phone','location'].forEach(key=>profile[key]=String(data.get(key)).trim());
    profile.links=String(data.get('links')).split('\n').map(s=>s.trim()).filter(Boolean);
    profile.skills=[...new Set(String(data.get('skills')).split(',').map(s=>s.trim()).filter(Boolean))];
    profile.facts=[];let index=1;
    for(const section of sections){for(const text of String(data.get(section)).split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean)){profile.facts.push({id:`f${index++}`,section,text});}}
    const btn=$('button[type="submit"]',form);btn.disabled=true;state.busy='save';
    try{await api('/api/profile',{method:'PUT',body:JSON.stringify({profile,preferred_role:String(data.get('preferred_role')).trim(),expected_version:state.candidate.profile_version})});state.dirty=false;await refresh();state.editing=false;state.jobs=[];state.fetched=null;state.panelJobId=null;clearSearchCache();toast('Profile saved. Review and confirm it before finding jobs.');}
    catch(e){$('#profile-error').innerHTML=`<div class="field-error" role="alert">${esc(e.message)}</div>`;btn.disabled=false;state.busy=null;return;}
    finally{state.busy=null;}
    render();return;
  }
  if(form.id==='review-form'){
    if(isBusy())return;
    const data=Object.fromEntries(new FormData(form));delete data.understood;
    const btn=$('button[type="submit"]',form);btn.disabled=true;state.busy='submit';
    try{const receipt=await api(`/api/test-receiver/${state.record.id}`,{method:'POST',body:JSON.stringify(data)});state.receipt=receipt;await refresh();state.record=state.records.get(state.record.id);toast('Test run complete. No employer received an application.');}
    catch(e){$('#review-error').innerHTML=`<div class="field-error" role="alert">${esc(e.message)}</div>`;btn.disabled=false;state.busy=null;return;}
    finally{state.busy=null;}
    render();main.scrollIntoView({behavior:'auto',block:'start'});
  }
});

document.addEventListener('input',e=>{
  if(e.target.closest&&e.target.closest('#profile-form')){state.dirty=true;const b=$('#profile-dirty');if(b)b.hidden=false;}
  if(e.target.id==='history-query'){state.historyQuery=e.target.value;updateHistoryView();}
});
document.addEventListener('change',e=>{
  if(e.target.id==='resume-file')selectFile(e.target.files[0]);
  if(e.target.id==='history-status'){state.historyStatus=e.target.value;updateHistoryView();}
  if(e.target.id==='entry-only'&&e.target.form){
    const data=new FormData(e.target.form);
    state.filters={role:String(data.get('role')||'').trim(),location:String(data.get('location')||'').trim(),entry_only:data.has('entry_only')};
    if(state.candidate?.confirmed&&state.fetched&&state.filters.role.length>=2)discoverJobs(e.target.form);
  }
});
document.addEventListener('dragover',e=>{const zone=e.target.closest('[data-drop]');if(zone){e.preventDefault();if(!state.uploading)zone.classList.add('dragover');}});
document.addEventListener('dragleave',e=>{const zone=e.target.closest('[data-drop]');if(zone&&!zone.contains(e.relatedTarget))zone.classList.remove('dragover');});
document.addEventListener('drop',e=>{const zone=e.target.closest('[data-drop]');if(!zone)return;e.preventDefault();zone.classList.remove('dragover');if(state.uploading||isBusy())return;const file=e.dataTransfer.files[0];if(zone.dataset.drop==='modal')selectFile(file);else openUpload(file);});
document.addEventListener('click',e=>{
  const wlBtn=e.target.closest('[data-wl-action]');
  if(wlBtn){
    const act=wlBtn.dataset.wlAction;
    if(act==='mac-share'){
      e.stopPropagation();
      wlBtn.classList.add('is-copied');wlBtn.innerHTML=icon('check');
      toast('Link copied');
      setTimeout(()=>{if(document.contains(wlBtn)){wlBtn.classList.remove('is-copied');wlBtn.innerHTML=icon('share');}},1200);
      return;
    }
    if(act==='mac-bookmark'){
      e.stopPropagation();
      const id=wlBtn.dataset.id;
      if(wlState.macSaved.has(id))wlState.macSaved.delete(id);else wlState.macSaved.add(id);
      const grid=$('#wl-mac-grid');if(grid)grid.innerHTML=wlFilteredMacJobs().map(wlMockCardHTML).join('');
      const cnt=$('#wl-mac-saved-count');if(cnt)cnt.textContent=String(wlState.macSaved.size);
      const total=$('#wl-mac-count');if(total)total.textContent=`${wlFilteredMacJobs().length} relevant roles · click any card`;
      const mzBox=$('#wl-mz-cards');if(mzBox)mzBox.innerHTML=renderWelcomeMacZoomCards();
      const mzCnt=$('#wl-mz-saved-count');if(mzCnt)mzCnt.textContent=String(wlState.macSaved.size);
      const mzTotal=$('#wl-mz-count');if(mzTotal)mzTotal.textContent=renderWelcomeMacZoomCount();
      return;
    }
    if(act==='mz-tab'){
      wlState.mzTab=wlBtn.dataset.tab==='saved'?'saved':'all';
      $$('[data-wl-action="mz-tab"]',main).forEach(b=>b.classList.toggle('active',b===wlBtn));
      const mzBox=$('#wl-mz-cards');if(mzBox)mzBox.innerHTML=renderWelcomeMacZoomCards();
      const mzTotal=$('#wl-mz-count');if(mzTotal)mzTotal.textContent=renderWelcomeMacZoomCount();
      return;
    }
    if(act==='mac-card'){
      wlState.macOpenId=wlBtn.dataset.id;
      const p=$('#wl-mac-panel');if(p){p.innerHTML=wlMacPanelHTML();p.classList.add('is-open');}
      return;
    }
    if(act==='mac-panel-close'){
      wlState.macOpenId=null;
      const p=$('#wl-mac-panel');if(p)p.classList.remove('is-open');
      return;
    }
    if(act==='mac-tab'){
      wlState.macTab=wlBtn.dataset.tab==='saved'?'saved':'all';
      $$('[data-wl-action="mac-tab"]',main).forEach(b=>b.classList.toggle('active',b===wlBtn));
      const list=wlFilteredMacJobs();
      const grid=$('#wl-mac-grid');if(grid)grid.innerHTML=list.map(wlMockCardHTML).join('');
      const total=$('#wl-mac-count');if(total)total.textContent=`${list.length} relevant roles · click any card`;
      return;
    }
    if(act==='mac-early'){
      wlState.macEarly=!wlState.macEarly;
      wlBtn.setAttribute('aria-pressed',String(wlState.macEarly));
      wlBtn.classList.toggle('is-on',wlState.macEarly);
      const list=wlFilteredMacJobs();
      const grid=$('#wl-mac-grid');if(grid)grid.innerHTML=list.map(wlMockCardHTML).join('');
      const total=$('#wl-mac-count');if(total)total.textContent=`${list.length} relevant roles · click any card`;
      return;
    }
    if(act==='mb-toggle'){
      wlState.mbOpen=!wlState.mbOpen;
      wlBtn.classList.toggle('is-open',wlState.mbOpen);
      wlBtn.setAttribute('aria-expanded',String(wlState.mbOpen));
      $('#wl-mb-popover')?.classList.toggle('is-open',wlState.mbOpen);
      return;
    }
    if(act==='mb-filter'){
      const key=wlBtn.dataset.key;
      if(key&&key in wlState){
        wlState[key]=!wlState[key];
        wlBtn.classList.toggle('is-on',wlState[key]);
        wlBtn.setAttribute('aria-pressed',String(wlState[key]));
        const box=$('#wl-mz-cards');if(box)box.innerHTML=renderWelcomeMacZoomCards();
        const cnt=$('#wl-mz-count');if(cnt)cnt.textContent=renderWelcomeMacZoomCount();
      }
      return;
    }
    if(act==='scan-pdf'){
      const box=$('#wl-pdf-box');
      if(box){box.classList.remove('is-scanning');void box.offsetWidth;box.classList.add('is-scanning');}
      return;
    }
    if(act==='board-filter'){
      wlState.boardFilter=wlBtn.dataset.filter||'all';
      $$('[data-wl-action="board-filter"]',main).forEach(b=>b.classList.toggle('is-active',b===wlBtn));
      const rows=$('#wl-board-rows');if(rows)rows.innerHTML=renderWelcomeBoardRows();
      return;
    }
    if(act==='cmd-select'||act==='cmd-cycle'){
      wlState.cmdIdx=act==='cmd-cycle'?(wlState.cmdIdx+1)%3:Number(wlBtn.dataset.idx)||0;
      $$('[data-wl-action="cmd-select"]',main).forEach((r,i)=>{
        const on=i===wlState.cmdIdx;r.classList.toggle('is-active',on);
        const k=r.querySelector('span:last-child');if(k){k.className=on?'wl-mono-rasp':'wl-mono-muted';}
      });
      if(act==='cmd-cycle'){wlBtn.classList.add('is-pressed');setTimeout(()=>wlBtn.classList.remove('is-pressed'),140);}
      return;
    }
    if(act==='diff-tab'){
      wlState.diffTab=wlBtn.dataset.tab||'experience';
      $$('[data-wl-action="diff-tab"]',main).forEach(b=>b.classList.toggle('is-active',b===wlBtn));
      const pane=$('#wl-diff-pane');if(pane)pane.innerHTML=renderWelcomeDiffContent();
      const cov=$('#wl-diff-cov');if(cov)cov.textContent=`${(WL_DIFFS[wlState.diffTab]||WL_DIFFS.experience).cov} COVERAGE`;
      return;
    }
    if(act==='diff-choice'){
      wlState.diffChoice=wlBtn.dataset.choice==='original'?'original':'rewrite';
      const pane=$('#wl-diff-pane');if(pane)pane.innerHTML=renderWelcomeDiffContent();
      return;
    }
    if(act==='shortlist-pick'){
      wlState.shortlistIdx=Number(wlBtn.dataset.idx)||0;
      $$('[data-wl-action="shortlist-pick"]',main).forEach(b=>b.classList.toggle('is-active',b===wlBtn));
      const c=$('#wl-shortlist-center');if(c)c.innerHTML=renderWelcomeShortlistCenter();
      return;
    }
    if(act==='faq-toggle'){
      const item=wlBtn.closest('.wl-faq-item');
      const open=item.classList.toggle('is-open');
      wlBtn.setAttribute('aria-expanded',String(open));
      return;
    }
    if(act==='badge-pop'||act==='sketch-pop'){
      wlBtn.classList.remove('is-popped');void wlBtn.offsetWidth;wlBtn.classList.add('is-popped');
    }
  }
  const link=e.target.closest('[data-wl-scroll]');if(!link)return;
  e.preventDefault();
  const drawer=$('#wl-drawer');
  if(drawer&&!drawer.hidden){drawer.hidden=true;$('.wl-menu-btn')?.setAttribute('aria-expanded','false');}
  const target=document.getElementById(link.dataset.wlScroll);
  if(!target)return;
  target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
});
document.addEventListener('keydown',e=>{
  const panelLayer=$('#job-panel-layer');
  if(panelLayer&&!panelLayer.hidden){
    if(e.key==='Escape'){e.preventDefault();closeJobPanel(true);return;}
    if(e.key==='ArrowLeft'){e.preventDefault();navigatePanel(-1);return;}
    if(e.key==='ArrowRight'){e.preventDefault();navigatePanel(1);return;}
    if(e.key==='Tab'){
      const items=panelFocusables();if(!items.length){e.preventDefault();return;}
      const first=items[0],last=items[items.length-1],active=document.activeElement;
      if(e.shiftKey&&(active===first||!panelLayer.contains(active))){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(active===last||!panelLayer.contains(active))){e.preventDefault();first.focus();}
      return;
    }
    return;
  }
  const wlDrawer=$('#wl-drawer');
  if(e.key==='Escape'&&wlDrawer&&!wlDrawer.hidden){wlDrawer.hidden=true;$('.wl-menu-btn')?.setAttribute('aria-expanded','false');$('.wl-menu-btn')?.focus();return;}
  const card=e.target.closest&&e.target.closest('.job-card');
  if(card&&e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openJobPanel(card.dataset.id,card);return;}
  const wlCard=e.target.closest&&e.target.closest('.wl-mock-card');
  if(wlCard&&e.target===wlCard&&(e.key==='Enter'||e.key===' ')){e.preventDefault();wlCard.click();return;}
  if(e.key==='Escape'&&$('#sidebar').classList.contains('open')){$('#sidebar').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');updateSidebarAccess();$('.mobile-menu').focus();}

  const zone=e.target.closest('[data-drop]');if(zone&&e.target===zone&&['Enter',' '].includes(e.key)){e.preventDefault();zone.dataset.drop==='modal'?$('#resume-file').click():openUpload();}
  const tab=e.target.closest('[role="tab"]');if(tab&&tab.closest('.auth-tabs')&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const tabs=$$('.auth-tabs [role="tab"]'),i=tabs.indexOf(tab);let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;state.authMode=tabs[next].dataset.mode;render();$(`#auth-tab-${state.authMode}`)?.focus();return;}
  if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const tabs=$$('[role="tab"]'),i=tabs.indexOf(tab);let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;state.tab=tabs[next].dataset.tab;render();$(`#tab-${state.tab}`).focus();}
});
$('.skip-link').addEventListener('click',e=>{e.preventDefault();main.focus();});
document.addEventListener('click',e=>{
  if($('#sidebar').classList.contains('open')&&!e.target.closest('.sidebar')&&!e.target.closest('.mobile-menu')){$('#sidebar').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');updateSidebarAccess();}
  const wlDrawer=$('#wl-drawer');
  if(wlDrawer&&!wlDrawer.hidden&&!e.target.closest('#wl-drawer')&&!e.target.closest('[data-action="welcome-menu"]')){wlDrawer.hidden=true;$('.wl-menu-btn')?.setAttribute('aria-expanded','false');}
});
modal.addEventListener('cancel',e=>{if(state.uploading)e.preventDefault();});
modal.addEventListener('close',()=>{previewModule?.closePreview();$('#modal-content').classList.remove('pdf-content');});
window.addEventListener('hashchange',async()=>{
  $('#sidebar').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');updateSidebarAccess();
  const auth=window.CareerLensAuth,route=currentRoute();
  if(!auth?.enabled&&route==='auth'){history.replaceState(null,'',`${location.pathname}${location.search}#overview`);render();return;}
  if(auth?.enabled)await auth.ready;
  if(auth?.enabled&&!auth.user){
    if(route==='welcome'){document.body.classList.remove('auth-locked');render();window.scrollTo(0,0);return;}
    if(route!=='auth'){history.replaceState(null,'',`${location.pathname}${location.search}#auth`);}
    showAuthGate();return;
  }
  if(auth?.enabled&&route==='auth'){history.replaceState(null,'',`${location.pathname}${location.search}#overview`);await boot();return;}
  if(currentRoute()==='assessment'){const id=location.hash.split('/')[1];if(id&&state.record?.id!==id){await openRecord(id);return;}}
  if(currentRoute()==='jobs'){
    const jobId=currentJobHashId();
    if(jobId){
      if(state.panelJobId===jobId&&!$('#job-panel-layer')?.hidden)return;
      if(!$('.jobs-hero',main))render();
      openJobPanel(jobId,null,false);
      return;
    }
    if(state.panelJobId){closeJobPanel(true,false);return;}
  }
  render();window.scrollTo(0,0);
});

async function boot(){
  if(!window.CareerLensAuthInitialized){
    await new Promise(resolve=>window.addEventListener('careerlensauthready',resolve,{once:true}));
  }
  const auth=window.CareerLensAuth;
  if(!location.hash){history.replaceState(null,'',`${location.pathname}${location.search}#welcome`);}
  if(auth?.enabled){
    const user=auth.user||await auth.ready;
    if(!user){
      if(currentRoute()==='auth')showAuthGate();
      else if(currentRoute()==='welcome'){document.body.classList.remove('auth-locked');render();}
      else{history.replaceState(null,'',`${location.pathname}${location.search}#welcome`);document.body.classList.remove('auth-locked');render();}
      return;
    }
    if(currentRoute()==='auth')history.replaceState(null,'',`${location.pathname}${location.search}#overview`);
  } else if(currentRoute()==='auth') history.replaceState(null,'',`${location.pathname}${location.search}#overview`);
  document.body.classList.remove('auth-locked');
  await refresh();
  if(state.candidate?.confirmed)loadSearchCache();
  if(currentRoute()==='assessment'){const id=location.hash.split('/')[1];state.record=state.records.get(id)||null;}
  render();
  if(currentRoute()==='jobs'){const jobId=currentJobHashId();if(jobId)openJobPanel(jobId,null,false);}
}
(async()=>{try{await boot();}catch(e){main.innerHTML=empty('info','Your workspace is taking a moment.',e.message);$('#connection').textContent='Server unavailable';}})();
