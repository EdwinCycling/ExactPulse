const iconPaths = {
  dashboard: '<rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/>',
  signal: '<path d="M2 12h4l3-8 5 16 3-8h5"/>',
  trends: '<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  problem: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/>',
  roadmap: '<path d="m12 2 3.5 6.7 7.5 1.2-5.4 5.3 1.3 7.5-6.9-3.5-6.9 3.5 1.3-7.5L1 9.9l7.5-1.2Z"/>',
  onboarding: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.6 2.6 0 1 1 4.5 1.8c-1.2 1-2.1 1.4-2.1 3"/><path d="M12 17h.01"/>',
  message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/>',
  spark: '<path d="m12 2 1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>',
  ticket: '<path d="M3 9V5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6Z"/><path d="M13 5v3M13 11v2M13 16v3"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M8.5 14.5A7 7 0 1 1 15.5 14.5c-1 .8-1.5 1.5-1.5 2.5h-4c0-1-.5-1.7-1.5-2.5Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.8v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-2-2 .1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1h-.2v-2.8h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L7 8.2l2-2 .1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.8v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>',
  arrow: '<path d="m9 18 6-6-6-6"/>',
  arrowUp: '<path d="m6 15 6-6 6 6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 21h14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  wallet: '<path d="M4 6V4h14v4"/><path d="M3 8h18v12H3z"/><path d="M16 13h5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18"/>',
  chart: '<path d="M4 19V9M10 19V4M16 19v-7M22 19H2"/>',
  book: '<path d="M4 3h12a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3Z"/><path d="M4 18a3 3 0 0 1 3-3h12"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
  moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 20h16"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M7 7a7 7 0 0 1 11 2l2 3M17 17a7 7 0 0 1-11-2l-2-3"/>'
};
const svg = (name, size = '') => `<svg ${size ? `width="${size}" height="${size}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.signal}</svg>`;
const fmt = n => new Intl.NumberFormat('nl-NL').format(n);
const pct = n => `${n > 0 ? '+' : ''}${n}%`;
const titleCase = s => s.replace(/\b\w/g, c => c.toUpperCase());
const productSlugNames = {
  expense: 'Expenses', expenses: 'Expenses', hr: 'HR', crm: 'CRM', 'accounting-practice': 'Accounting Practice',
  'client-management': 'Client Management'
};
const productName = slug => productSlugNames[slug.toLowerCase()] || titleCase(slug);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function getCookie(name){
  const prefix=`${name}=`;
  return document.cookie.split(';').map(part=>part.trim()).find(part=>part.startsWith(prefix))?.slice(prefix.length) || '';
}
function readBasePreferences(){
  try{
    const stored=getCookie('pmpulse-preferences');
    return stored?JSON.parse(decodeURIComponent(stored)):{};
  }catch{
    return {};
  }
}
const storedPreferences=readBasePreferences();
let currentLanguage = storedPreferences.language || localStorage.getItem('pmpulse-language') || 'nl';
let currentTheme = storedPreferences.theme || localStorage.getItem('pmpulse-theme') || 'light';
let currentAgentLevel = String(storedPreferences.agentLevel || localStorage.getItem('pmpulse-agent-level') || '3');
let currentAgentRole = storedPreferences.agentRole || localStorage.getItem('pmpulse-agent-role') || 'cpo';
const agentRoleProfiles={
  cpo:{label:'CPO',domain:null,lens:'portfolio-impact, strategie, kosten-baten en klantwaarde'},
  accountant:{label:'Accountant',domain:'Accounting Practice',lens:'compliance, rapportage, multi-client beheer en auditbaarheid'},
  payroll:{label:'Salarisspecialist',domain:'Payroll',lens:'salarisverwerking, controles, deadlines en foutpreventie'},
  hr:{label:'HR-directeur',domain:'HR',lens:'medewerkerservaring, adoptie, verlof, performance en compliance'},
  finance:{label:'Finance manager',domain:'Finance',lens:'cashflow, facturatie, boekhouding en financiële beheersing'},
  crm:{label:'Sales-/CRM-directeur',domain:'CRM',lens:'pipeline, klantrelaties, offertes en salesadoptie'},
  projects:{label:'Projectcontroller',domain:'Projects',lens:'projectmarge, uren, planning en budgetbeheersing'},
  expenses:{label:'Expense administrator',domain:'Expenses',lens:'declaraties, goedkeuringen, uitzonderingen en doorlooptijd'},
  manufacturing:{label:'Manufacturing planner',domain:'Manufacturing',lens:'capaciteit, werkorders, voorraad, BOM en productieplanning'},
  commerce:{label:'E-commerce manager',domain:'Commerce',lens:'orders, conversie, voorraadkoppeling en e-commercekoppelingen'}
};
const agentLevelLabels={
  1:{nl:'Kort',en:'Brief'},
  2:{nl:'Praktisch',en:'Practical'},
  3:{nl:'Analytisch',en:'Analytical'},
  4:{nl:'Strategisch',en:'Strategic'},
  5:{nl:'Executive',en:'Executive'}
};
function persistBasePreferences(){
  const preferences=encodeURIComponent(JSON.stringify({language:currentLanguage,theme:currentTheme,agentLevel:currentAgentLevel,agentRole:currentAgentRole}));
  document.cookie=`pmpulse-preferences=${preferences}; Max-Age=31536000; Path=/; SameSite=Lax`;
  localStorage.setItem('pmpulse-language',currentLanguage);
  localStorage.setItem('pmpulse-theme',currentTheme);
  localStorage.setItem('pmpulse-agent-level',currentAgentLevel);
  localStorage.setItem('pmpulse-agent-role',currentAgentRole);
}
const originalText = new WeakMap();
const translations = {
  'Workspace':'Workspace','Entrepreneurs':'Entrepreneurs','Accountants':'Accountants','Intelligence':'Intelligence',
  'Databronnen':'Data Sources','Data Sources':'Data Sources','Customer Signals':'Customer Signals','Roadmap Advisor':'Roadmap Advisor',
  'Trends':'Trends','AI Insights':'AI Insights','Knowledge Hub':'Knowledge Hub','Dashboard':'Dashboard',
  'Goedemorgen Thom':'Good morning Thom','Dit is wat uw klanten deze week belangrijk vinden.':'Here is what matters to your customers this week.',
  'AI Weekoverzicht':'AI weekly summary','Deze week zijn 14 belangrijke signalen gevonden.':'14 important signals were found this week.',
  'Pulse AI analyseerde 17.452 signalen uit zeven bronnen. De drie belangrijkste verschuivingen vragen om aandacht van productteams.':'Pulse AI analyzed 17,452 signals across seven sources. The three most important shifts need attention from product teams.',
  'Bekijk aanbevelingen':'View recommendations','Hoe is dit berekend?':'How is this calculated?','Vraag Pulse AI':'Ask Pulse AI',
  'Mijn profiel':'My profile','Donkere modus':'Dark mode','Accountinstellingen':'Account settings','Uitloggen':'Log out','Taal':'Language',
  'Antwoordniveau':'Answer level','Reageer als':'Respond as',
  'Show Evidence':'Show Evidence',
  'Generate Opportunity Report':'Generate Opportunity Report','Product Opportunity Report':'Product Opportunity Report',
  'Werkorderplanning en capaciteit':'Work order planning and capacity','Stuklijsten inrichten':'BOM setup',
  'Geavanceerde planning adoptie':'Advanced planning adoption','Materiaalbehoefteplanning':'Material requirements planning',
  'Shop Floor statusverwerking':'Shop Floor status processing','Manufacturing Planning Assistant':'Manufacturing Planning Assistant',
  'Hoe plan ik meerdere werkorders tegelijk?':'How can I plan multiple work orders at once?',
  'Waarom verschuift mijn planning automatisch?':'Why does my schedule shift automatically?',
  'Hoe bereken ik productiecapaciteit?':'How do I calculate production capacity?',
  'Welke materialen blokkeren mijn werkorder?':'Which materials are blocking my work order?',
  'Klantsignalen':'Customer signals','AI-vragen':'AI questions','Supportcases':'Support cases','Nieuwe ideeën':'New ideas',
  'versus vorige week':'versus last week','Signaalontwikkeling':'Signal development','Live':'Live',
  'Volume over vier bronnen, afgelopen 12 weken':'Volume across four sources, last 12 weeks','Top trends':'Top trends',
  'De snelst groeiende onderwerpen':'Fastest-growing topics','Alle trends':'All trends','Productprioriteiten':'Product priorities',
  "AI-gescoorde thema's op impact, urgentie en bewijssterkte":'AI-scored themes by impact, urgency and evidence strength',
  'Open Roadmap Advisor':'Open Roadmap Advisor','Thema':'Theme','Product':'Product','Prioriteit':'Priority',
  'Impact':'Impact','Confidence':'Confidence','Geprioriteerd op trend, impact en aantallen':'Prioritized by trend, impact and volume',
  'Bekijk alle signalen':'View all signals','Why is this trending?':'Why is this trending?',
  'Bronnen verbonden':'sources connected','Live data':'Live data','Data Sources':'Data Sources',
  'Verbonden':'Connected','Mock data':'Mock data','Gesynchroniseerd':'Synced','Synchroniseren':'Synchronize',
  'Databronnen':'Data Sources','Bron':'Source','Type':'Type','Laatste sync':'Last sync','Datakwaliteit':'Data quality',
  'Records':'Records','Status':'Status','Actief':'Active','Beschikbaar':'Available','Instellingen':'Settings',
  'Bronbeheer':'Source management','Domein':'Domain','Aanbeveling':'Recommendation','Vernieuw inzichten':'Refresh insights',
  'Customer Intelligence':'Customer intelligence','Belangrijkste trends':'Key trends','Top klantproblemen':'Top customer problems',
  'Meest voorkomende vragen':'Most common questions','Meest gevraagde verbeteringen':'Most requested improvements',
  'Roadmap aanbevelingen':'Roadmap recommendations','Actieve klanten':'Active customers','Actieve gebruikers':'Active users',
  'Onboarding success rate':'Onboarding success rate','Productadoptie':'Product adoption','Domein health':'Domain health',
  'DOMEIN HEALTH':'DOMAIN HEALTH','Gezond':'Healthy','Uitstekend':'Excellent','deze maand':'this month',
  'Sterkst groeiende functionaliteit':'Fastest-growing functionality','Snelst groeiende functionaliteit':'Fastest-growing functionality',
  'Top AI-vragen':'Top AI questions','vraag':'question','vragen':'questions','maand-op-maand':'month over month',
  'van gelicenseerde gebruikers':'of licensed users','regelmatige adoptie':'regular adoption','actief binnen 30 dagen':'active within 30 days',
  'Generate Product Page':'Generate Product Page','Exporteer overzicht':'Export overview','Filters':'Filters',
  'Vernieuw bronnen':'Refresh sources','Alle producten':'All products','Meest recent':'Most recent','Hoogste impact':'Highest impact',
  'Meeste stemmen':'Most votes','Afgelopen 30 dagen':'Last 30 days','Bronnen gekoppeld':'Connected sources','Alle bronnen gesynchroniseerd':'All sources synchronized',
  'Onderwerpen herkend':'Topics detected','20 met hoge prioriteit':'20 high-priority topics','Actieve trends':'Active trends',
  'Nieuwe onderwerpen':'New topics','Snel stijgend':'Rapidly increasing','Afnemend':'Declining','Trendmomentum':'Trend momentum',
  'Trending topics':'Trending topics','Groei':'Growth','Signalen':'Signals','Patroon':'Pattern',
  'AI Samenvatting':'AI Summary','Onderliggende data':'Underlying data','Voorbeeldmails':'Example emails','AI Agent Vragen':'AI Agent Questions',
  'Betrokken klanten':'Affected customers','Ideeën':'Ideas','Waarom deze trend?':'Why this trend?',
  'Vertrouwen van de analyse':'Analysis confidence','Waarom:':'Why:','Verwachte impact':'Expected impact',
  'Verwachte activatieimpact':'Expected activation impact','Confidence score':'Confidence score','Aanbevolen initiatieven':'Recommended initiatives',
  'Roadmap Intelligence':'Roadmap Intelligence','Besparend potentieel':'Savings potential','Meer activatie in het eerste kwartaal':'More activation in the first quarter',
  'Minder supportcases per maand':'Fewer support cases per month','Focus op eenvoud in de eerste 30 dagen.':'Focus on simplicity in the first 30 days.',
  'Onboarding Analyse':'Onboarding Analysis','Activatiefunnel':'Activation funnel','Afhaakpunten':'Drop-off points',
  'Activatie in 30 dagen':'Activation within 30 days','Median time-to-value':'Median time-to-value',
  'Drop-off grootste stap':'Largest-step drop-off','Activatie per klantpersona':'Activation by customer persona',
  'Gestructureerde playbooks, methodieken en domeinkennis voor productteams.':'Structured playbooks, methods and domain knowledge for product teams.',
  'Gedeeld productbegrip':'Shared product understanding','Van klanttaal naar consistente producttaal.':'From customer language to consistent product language.',
  'Kennisbasis':'Knowledge base','Playbook':'Playbook','Open playbook':'Open playbook','Kernvragen':'Key questions',
  'Signalen gebruiken':'Using signals','Belangrijkste domeinen':'Key domains','Volgende stap':'Next step',
  'Expense onboarding stijgt sterk als klantprobleem.':'Expenses onboarding is rapidly increasing as a customer problem.',
  'Goedkeuring veroorzaakt meer supportvragen.':'Approval flows generate more support requests.',
  'HR beoordelingen laten sterke groei zien.':'HR performance reviews show strong adoption growth.',
  'Expanding signal':'Expanding signal','Versneld':'Accelerating','Positieve adoptie':'Positive adoption',
  '7 bronnen verbonden':'7 sources connected','Beheer en controleer de bronnen achter customer intelligence.':'Manage and validate the sources behind customer intelligence.',
  'Test verbindingen':'Test connections','Mock data-omgeving':'Mock data environment',
  'Alle databronnen, records, syncmomenten en klanten in deze portal zijn fictief. De architectuur ondersteunt later echte read-only connectoren zonder wijziging aan de analyseweergave.':'All data sources, records, sync times and customers in this portal are fictitious. The architecture can support real read-only connectors later without changing the analysis experience.',
  'Bronstatus en datakwaliteit':'Source status and data quality',
  'Elke bron blijft traceerbaar tot op record-, persona- en domeinniveau':'Every source remains traceable to record, persona and domain level',
  '7/7 gezond':'7/7 healthy','Datapijplijn':'Data pipeline','Van bronsignaal naar onderbouwde productbeslissing':'From source signal to evidence-based product decision',
  'Ingest':'Ingest','Read-only connectoren':'Read-only connectors','Normaliseren':'Normalize','PII-filter + deduplicatie':'PII filter + deduplication',
  'Clustering + confidence':'Clustering + confidence','Besluit':'Decision','Trend + roadmapadvies':'Trend + roadmap advice',
  'Eigenschappen van de demo-integraties':'Properties of the demo integrations','Omgeving':'Environment','Fictief / Demo':'Fictitious / Demo',
  'Bewaartermijn':'Retention period','24 maanden':'24 months','Syncfrequentie':'Sync frequency','Elke 15 minuten':'Every 15 minutes',
  'PII-verwerking':'PII processing','Geanonimiseerd':'Anonymized','Connector API':'Connector API','Bekijk schema':'View schema',
  'Bronnen gesynchroniseerd':'Sources synchronized','Records in 24 maanden':'Records over 24 months','Laatste sync':'Last sync',
  'nieuwe deze periode':'new this period','Demo connectoren':'Demo connectors',
  'Groei en roadmapverzoeken':'Growth and roadmap requests','Intent en vraagthema’s':'Intent and question topics',
  'Cases, probleemtype en herhaalcontact':'Cases, issue type and repeat contact','Adoptie, funnels en feature gebruik':'Adoption, funnels and feature usage',
  'Persona’s, usability en klantquotes':'Personas, usability and customer quotes','Sentiment en follow-upvragen':'Sentiment and follow-up questions',
  'Segment, gedrag en productportfolio':'Segment, behavior and product portfolio','3.000 ideeën':'3,000 ideas',
  '10.000 AI-vragen':'10,000 AI questions','5.000 supportcases':'5,000 support cases','1.284 interviews':'1,284 interviews',
  '864 reacties':'864 responses','500 klanten':'500 customers','2,4M events':'2.4M events',
  'Alle verbindingen gezond':'All connections healthy','Synchroniseren...':'Synchronizing...',
  'Samengevatte patronen over Entrepreneurs en Accountants, gemaakt door Pulse AI.':'Summarized Entrepreneurs and Accountants patterns, created by Pulse AI.',
  'Cross-domein intelligentie':'Cross-domain intelligence','Entrepreneurs zoeken eenvoud. Accountants zoeken schaal en controle.':'Entrepreneurs seek simplicity. Accountants seek scale and control.',
  'Sluiten':'Close','Kopieer pagina-HTML':'Copy page HTML','Vernieuw bronnen':'Refresh sources',
  'Data van 1 jun – 8 dec 2026':'Data from 1 June – 8 December 2026','Hoog':'High','Middel':'Medium','Laag':'Low'
};
const translate = text => currentLanguage === 'en' ? (translations[text.trim()] || text) : text;
function applyLanguage() {
  document.documentElement.lang=currentLanguage;
  persistBasePreferences();
  document.querySelectorAll('#language-toggle span').forEach(span=>span.classList.toggle('selected',span.textContent.toLowerCase()===currentLanguage));
  const profileLanguage=document.querySelector('.profile-language-value');
  if(profileLanguage)profileLanguage.textContent=currentLanguage.toUpperCase();
  localizeInterface(document);
  const search=document.getElementById('global-search');
  if(search) search.placeholder=currentLanguage==='en'?'Search signals, trends, products...':'Zoek signalen, trends, producten...';
  syncAgentControls();
}
function syncAgentControls(){
  const level=document.getElementById('agent-level');
  const role=document.getElementById('agent-role');
  if(level)level.value=currentAgentLevel;
  if(role)role.value=currentAgentRole;
  const levelLabel=agentLevelLabels[currentAgentLevel]?.[currentLanguage]||agentLevelLabels[3][currentLanguage];
  const roleLabel=agentRoleProfiles[currentAgentRole]?.label||'CPO';
  const persona=document.getElementById('agent-persona-label');
  if(persona)persona.textContent=`${levelLabel} · ${roleLabel}`;
  level?.querySelectorAll('option').forEach(option=>{
    option.textContent=currentLanguage==='en'
      ? `${option.value} · ${agentLevelLabels[option.value].en}`
      : `${option.value} · ${agentLevelLabels[option.value].nl}`;
  });
}
function localizeInterface(root=document) {
  if(currentLanguage==='nl'){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while(node=walker.nextNode()) if(originalText.has(node)) node.nodeValue=originalText.get(node);
    root.querySelectorAll?.('[placeholder]').forEach(input=>{
      if(input.dataset.nlPlaceholder) input.placeholder=input.dataset.nlPlaceholder;
    });
    return;
  }
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while(node=walker.nextNode()){
    if(!node.nodeValue.trim())continue;
    if(!originalText.has(node))originalText.set(node,node.nodeValue);
    const original=originalText.get(node);
    const translated=translate(original);
    if(translated!==original){
      node.nodeValue=original.replace(original.trim(),translated);
    }
  }
  root.querySelectorAll?.('input[placeholder]').forEach(input=>{
    if(!input.dataset.nlPlaceholder)input.dataset.nlPlaceholder=input.placeholder;
    const translated=translate(input.dataset.nlPlaceholder);
    input.placeholder=translated===input.dataset.nlPlaceholder&&currentLanguage==='en' ? input.placeholder : translated;
  });
}
function applyTheme() {
  document.documentElement.dataset.theme=currentTheme;
  persistBasePreferences();
  const button=document.getElementById('theme-toggle');
  if(button){
    button.innerHTML=svg(currentTheme==='light'?'moon':'sun');
    button.setAttribute('aria-label',currentLanguage==='en' ? (currentTheme==='light'?'Enable dark mode':'Enable light mode') : (currentTheme==='light'?'Schakel donkere modus in':'Schakel lichte modus in'));
    button.title=currentLanguage==='en' ? (currentTheme==='light'?'Dark mode':'Light mode') : (currentTheme==='light'?'Donkere modus':'Lichte modus');
  }
  const profileSwitch=document.querySelector('.profile-switch');
  profileSwitch?.classList.toggle('on',currentTheme==='dark');
  const profileThemeIcon=document.getElementById('profile-theme-icon');
  if(profileThemeIcon)profileThemeIcon.innerHTML=svg(currentTheme==='dark'?'sun':'moon');
}

const productMeta = {
  Finance: { group:'Entrepreneurs', color:'#db8420', icon:'chart', score:88, users:143000, questions:1398, support:567, ideas:321, trend:14, onboarding:82, customers:18420, active:128400, description:'Realtime inzicht in boekhouding, facturatie, cashflow en betalingen.', areas:['Boekhouding','Facturatie','Cashflow','Betalingen'] },
  CRM: { group:'Entrepreneurs', color:'#1a9e7a', icon:'briefcase', score:81, users:76000, questions:1372, support:517, ideas:254, trend:7, onboarding:76, customers:11780, active:68400, description:'Bouw sterke relaties, stuur sales en maak offerteprocessen voorspelbaar.', areas:['Relatiebeheer','Sales','Offertes'] },
  HR: { group:'Entrepreneurs', color:'#8456cc', icon:'users', score:92, users:98000, questions:1840, support:426, ideas:288, trend:19, onboarding:87, customers:12670, active:91300, description:'Een samenhangend platform voor medewerkers, verlof, performance en documenten.', areas:['Medewerkers','Verlof','Performance','Documenten'] },
  Payroll: { group:'Entrepreneurs', color:'#d05a78', icon:'wallet', score:89, users:82000, questions:1120, support:398, ideas:207, trend:17, onboarding:84, customers:9420, active:73400, description:'Betrouwbare salarisverwerking met controle, compliance en duidelijke begeleiding.', areas:['Salarisverwerking'] },
  Projects: { group:'Entrepreneurs', color:'#507ac7', icon:'target', score:84, users:64000, questions:1188, support:441, ideas:263, trend:13, onboarding:79, customers:8150, active:57200, description:'Plan projecten, leg uren vast en stuur budgetten in één omgeving.', areas:['Projectbeheer','Urenregistratie'] },
  Expenses: { group:'Entrepreneurs', color:'#0b7bc7', icon:'wallet', score:86, users:125000, questions:4332, support:682, ideas:412, trend:11, onboarding:72, customers:15740, active:112600, description:'Van declaratie tot verrekening: eenvoudig indienen, controleren en goedkeuren.', areas:['Declaraties','Goedkeuringen'] },
  Manufacturing: { group:'Entrepreneurs', color:'#327c72', icon:'chart', score:79, users:41200, questions:1385, support:523, ideas:346, trend:22, onboarding:68, customers:3840, active:34800, description:'Verbind productie, werkorders, planning, voorraad, BOM en inkoop.', areas:['Productie','Werkorders','Planning','Voorraad','Productstructuren (BOM)','Inkoop'] },
  Commerce: { group:'Entrepreneurs', color:'#e17e34', icon:'briefcase', score:83, users:51300, questions:968, support:374, ideas:226, trend:24, onboarding:78, customers:6280, active:46100, description:'Synchroniseer e-commerce, producten en orderverwerking met de administratie.', areas:['E-commerce','Orderverwerking'] },
  'Accounting Practice': { group:'Accountants', color:'#2d63a7', icon:'briefcase', score:90, users:54700, questions:1670, support:422, ideas:294, trend:16, onboarding:86, customers:2180, active:49300, description:'Bestuur de accountancypraktijk, dossiers, capaciteit en klantwerk.', areas:['Accounting Practice'] },
  'Client Management': { group:'Accountants', color:'#168aa1', icon:'users', score:87, users:48100, questions:1426, support:356, ideas:241, trend:18, onboarding:83, customers:2010, active:43200, description:'Beheer klantportfolio’s, wensen, acties en samenwerking centraal.', areas:['Client Management'] },
  Reporting: { group:'Accountants', color:'#6f60bf', icon:'chart', score:91, users:47600, questions:1288, support:318, ideas:218, trend:15, onboarding:85, customers:1970, active:42800, description:'Bouw betrouwbare rapportages voor meerdere klanten en consolidaties.', areas:['Reporting','Consolidation'] },
  Compliance: { group:'Accountants', color:'#b47728', icon:'onboarding', score:93, users:59100, questions:1053, support:286, ideas:176, trend:9, onboarding:91, customers:2240, active:55300, description:'Bewaak aangiften, deadlines, controles en auditsporen.', areas:['Compliance','Automation'] },
  Advisory: { group:'Accountants', color:'#5d7590', icon:'bulb', score:85, users:38900, questions:1174, support:334, ideas:203, trend:21, onboarding:80, customers:1840, active:34700, description:'Ondersteun advies, klantcollaboratie en vooruitkijkende dienstverlening.', areas:['Advisory Services','Client Collaboration'] }
};

const rawProblems = [
  ['Expense Onboarding', 'Nieuwe klanten begrijpen de goedkeuringsflows en eerste setup niet', 'Expense', 43, 96, 134, 582, 81, 72, 'Hoog'],
  ['Declaratiegoedkeuring', 'Managers missen overzicht van openstaande declaraties en escalaties', 'Expense', 37, 94, 213, 512, 83, 89, 'Hoog'],
  ['HR Evaluaties', 'Teams starten sneller met cycli maar missen templates voor verschillende rollen', 'HR', 19, 86, 91, 411, 34, 61, 'Hoog'],
  ['Contract Management', 'Contractverlengingen en ondertekening worden niet tijdig zichtbaar', 'CRM', 15, 82, 118, 329, 67, 53, 'Hoog'],
  ['Bankreconciliatie', 'Oude boekingsregels veroorzaken handmatige correcties bij bankmutaties', 'Finance', 28, 91, 97, 446, 72, 68, 'Hoog'],
  ['Mobiele bonnetjesscan', 'Scanresultaten verschillen bij lange kassabonnen en scheef licht', 'Expense', 22, 78, 82, 306, 55, 47, 'Middel'],
  ['CSV-import medewerkers', 'Importfouten verklaren niet duidelijk welke veldwaarden ongeldig zijn', 'HR', 31, 84, 76, 388, 62, 58, 'Hoog'],
  ['Verkoopforecast', 'Forecastcategorieën sluiten niet aan op teamworkflows in CRM', 'CRM', 12, 71, 44, 194, 29, 43, 'Middel'],
  ['Factuurnummering', 'Bedrijven met meerdere entiteiten zoeken meer flexibiliteit in reeksen', 'Finance', 9, 79, 71, 278, 41, 36, 'Middel'],
  ['eHerkenning login', 'Sessies verlopen onverwacht tijdens administratieve handelingen', 'All', 17, 90, 62, 398, 76, 80, 'Hoog'],
  ['Bulkgoederen goedkeuren', 'Goedkeurders kunnen grote batches nog niet stap voor stap verwerken', 'Expense', 25, 76, 109, 241, 38, 42, 'Middel'],
  ['Verlofbalans', 'Per 1 januari worden carry-over regels onduidelijk gepresenteerd', 'HR', -6, 69, 39, 161, 19, 31, 'Middel'],
  ['Dubbele CRM-contacten', 'Relaties uit meerdere teams worden gedupliceerd zonder merge-advies', 'CRM', 11, 75, 84, 260, 44, 50, 'Middel'],
  ['Debiteurenherinnering', 'Gebruikers willen communicatiekanalen en escalaties per segment instellen', 'Finance', 21, 83, 67, 212, 49, 45, 'Middel'],
  ['Reisprojecten', 'Projectkosten zijn moeilijk te koppelen aan specifieke klantreizen', 'Expense', -9, 62, 46, 139, 27, 32, 'Laag'],
  ['Organigram aanpassen', 'Wijzigingen in rapportagelijnen zijn niet direct zichtbaar in HR', 'HR', 8, 67, 53, 147, 21, 26, 'Middel'],
  ['Activiteitenlog', 'Uitbreiding van mail- en belactiviteiten vraagt betere filters', 'CRM', 34, 81, 74, 303, 46, 48, 'Hoog'],
  ['BTW-periode afsluiten', 'Controlelijsten missen context bij correcties na het sluiten van een periode', 'Finance', 16, 87, 59, 356, 63, 57, 'Hoog'],
  ['Notificatie-instellingen', 'Klanten willen dezelfde voorkeuren vaker delen met hun team', 'All', -4, 64, 73, 186, 22, 29, 'Laag'],
  ['Meertalige export', 'Rapporten volgen de interface-taal, maar niet de taal van de ontvanger', 'All', 13, 73, 95, 221, 35, 40, 'Middel']
];

const personas = [
  ['Starter', '1–10 medewerkers', 'Wil snel starten, minimale inrichting en duidelijke defaults.', 84, '#168a68', '#e8f6f1', 'ST'],
  ['Groeiende MKB', '11–50 medewerkers', 'Zoekt schaalbaarheid en controle bij groeiende teams.', 76, '#0057b8', '#eaf3ff', 'GM'],
  ['Middelgrote Organisatie', '51–250 medewerkers', 'Koppelingen, governance en auditability zijn cruciaal.', 68, '#7856d8', '#f0ecfb', 'MO'],
  ['Accountant', 'Extern adviseur', 'Werkt efficiënt voor meerdere administratieklanten.', 91, '#db8420', '#fff5e8', 'AC'],
  ['HR Manager', 'People Operations', 'Stuurt op adoptie, compliance en medewerkerservaring.', 79, '#1b9ca5', '#e7f7f7', 'HR'],
  ['Finance Manager', 'Financieel besluitvormer', 'Wil betrouwbaar forecasten en processen versnellen.', 87, '#476b96', '#edf2f8', 'FM']
];

const problems = rawProblems.map((p, i) => ({
  id: i + 1, title: p[0], description: p[1], product: p[2] === 'Expense' ? 'Expenses' : p[2], trend: p[3], confidence: p[4],
  ideas: p[5], questions: p[6], support: p[7], customers: p[8], impact: p[9],
  score: Math.round((p[4] + Math.abs(p[3]) + p[8]) / 3),
  age: 3 + (i % 18)
}));

let seed = 83021;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const pick = arr => arr[Math.floor(random() * arr.length)];

const companies = ['Administratiekantoor De Vries', 'Stadswerf Techniek', 'Noord & Partners', 'Bloom Recruitment', 'MKB Diensten Groep', 'Van Leeuwen Bouwadvies', 'Bluebird Creative', 'Lumen Logistiek', 'Aster Zorgdiensten', 'Kade Consulting', 'Faber Retail', 'Horizon Accountants', 'Meander Projecten', 'Dalton Facility', 'Tandem Energie', 'Cobalt Media'];
const products = Object.keys(productMeta);
const questionTemplates = [
  'Hoe keur ik een declaratie goed?', 'Waarom kan mijn manager mijn declaratie niet zien?', 'Hoe stel ik een tweede goedkeurder in?',
  'Waar stel ik een beoordelingsgesprek in?', 'Hoe importeer ik medewerkers?', 'Waarom is mijn voorraadmutatie niet meegenomen?',
  'Kan ik meerdere entiteiten onder één dashboard zien?', 'Hoe maak ik een template voor jaarcontracten?',
  'Waarom wordt de BTW in mijn rapport anders getoond?', 'Hoe voeg ik een verkoopkans toe?', 'Waar vind ik afgewezen declaraties?',
  'Kan ik een beoordelingscyclus dupliceren?', 'Hoe exporteer ik alle open facturen?', 'Waarom voldoet mijn bon niet aan de regels?',
  'Hoe koppel ik een medewerker aan een andere manager?', 'Hoe maak ik een rapport voor contractverlengingen?',
  'Welke toestemming is nodig om rapporten te delen?', 'Hoe los ik een dubbele CRM-relatie op?', 'Hoe wijzig ik een actief workflowschema?',
  'Waarom zie ik een notificatie niet in mijn dashboard?'
];

function generateSignals() {
  const questions = Array.from({ length: 10000 }, (_, i) => {
    const problem = problems[i % problems.length];
    const persona = personas[i % personas.length];
    return { id: i + 1, type: 'question', product: problem.product === 'All' ? pick(products) : problem.product, problemId: problem.id, topic: problem.title, text: pick(questionTemplates), persona: persona[0], day: 1 + Math.floor(random() * 730) };
  });
  const support = Array.from({ length: 5000 }, (_, i) => {
    const problem = problems[Math.floor(random() * problems.length)];
    return { id: i + 1, type: 'support', product: problem.product === 'All' ? pick(products) : problem.product, problemId: problem.id, topic: problem.title, text: `Case ${10000 + i}: ${problem.description}`, company: pick(companies), day: 1 + Math.floor(random() * 730) };
  });
  const ideas = Array.from({ length: 3000 }, (_, i) => {
    const problem = problems[Math.floor(random() * problems.length)];
    return { id: i + 1, type: 'idea', product: problem.product === 'All' ? pick(products) : problem.product, problemId: problem.id, topic: problem.title, text: `Zou u ${problem.title.toLowerCase()} kunnen verbeteren met ${pick(['duidelijkere status', 'betere filters', 'een teamoverzicht', 'automatische suggesties', 'een snelle bulkactie'])}?`, votes: 1 + Math.floor(random() ** 2 * 260), company: pick(companies), day: 1 + Math.floor(random() * 730) };
  });
  const customers = Array.from({ length: 500 }, (_, i) => ({
    id: i + 1, company: companies[i % companies.length] + (i > 15 ? ` ${Math.floor(i / 16) + 1}` : ''), persona: personas[i % personas.length][0], product: pick(products), health: 55 + Math.floor(random() * 44), activeUsers: 3 + Math.floor(random() * 500), sessions: 4 + Math.floor(random() * 60)
  }));
  return { questions, support, ideas, customers };
}
const data = generateSignals();
window.PulseAPI = {
  async getSignals({ type = 'all', product = 'all', query = '', limit = 100 } = {}) {
    await Promise.resolve();
    const pool = type === 'all' ? [...data.questions, ...data.support, ...data.ideas] : data[type === 'question' ? 'questions' : type === 'support' ? 'support' : 'ideas'];
    const q = query.toLowerCase();
    return pool.filter(item => (product === 'all' || item.product === product) && (!q || `${item.text} ${item.topic}`.toLowerCase().includes(q))).slice(0, limit);
  },
  async getProblems({ product = 'all' } = {}) {
    return problems.filter(problem => product === 'all' || problem.product === product);
  },
  async getRecommendations() { return recommendations; },
  async getCustomers() { return data.customers; }
};

function getDomainProblems(product) {
  if (product === 'Manufacturing') {
    const manufacturingIndex = products.indexOf('Manufacturing');
    return [
      { id:100+manufacturingIndex*10, title:'Werkorderplanning en capaciteit', description:'Klanten verliezen tijd bij het combineren van capaciteit, materieel en meerdere productielijnen; 73% van de signalen verwijst naar planningsoptimalisatie.', product:'Manufacturing', trend:37, confidence:89, ideas:127, questions:382, support:48, customers:86, impact:'Hoog', score:94, age:5, usage:16000, usageDrop:14 },
      { id:101+manufacturingIndex*10, title:'Stuklijsten inrichten', description:'Nieuwe klanten hebben moeite met BOM-versies, niveaus en materiaalvervangingen tijdens de onboarding.', product:'Manufacturing', trend:31, confidence:91, ideas:94, questions:267, support:41, customers:63, impact:'Hoog', score:90, age:9, usage:11200, usageDrop:9 },
      { id:102+manufacturingIndex*10, title:'Geavanceerde planning adoptie', description:'Een groeiende groep planners gebruikt scenario-, capaciteits- en constraint-based planning intenser dan verwacht.', product:'Manufacturing', trend:42, confidence:87, ideas:76, questions:219, support:22, customers:48, impact:'Hoog', score:88, age:12, usage:9400, usageDrop:-18 },
      { id:103+manufacturingIndex*10, title:'Materiaalbehoefteplanning', description:'Materiaaltekorten worden te laat zichtbaar waardoor expedities en productievolgorde worden aangepast.', product:'Manufacturing', trend:24, confidence:85, ideas:83, questions:196, support:36, customers:59, impact:'Middel', score:84, age:16, usage:8200, usageDrop:7 },
      { id:104+manufacturingIndex*10, title:'Shop Floor statusverwerking', description:'Operators willen sneller registreren en planners missen realtime voortgang over meerdere lijnen.', product:'Manufacturing', trend:19, confidence:83, ideas:68, questions:173, support:29, customers:44, impact:'Middel', score:80, age:21, usage:7100, usageDrop:5 }
    ];
  }
  const direct = problems.filter(p => p.product === product);
  const existing = [...direct, ...problems.filter(p => p.product === 'All')].slice(0, 5);
  if (direct.length >= 3) return existing;
  const meta = productMeta[product];
  const idx = products.indexOf(product);
  return meta.areas.slice(0, 5).map((area, i) => ({
    id: 100 + idx * 10 + i, title: `${area}: gebruikersflow`,
    description: `Klanten zoeken meer voorspelbaarheid en duidelijkheid in ${area.toLowerCase()}.`,
    product, trend: 8 + ((idx * 7 + i * 5) % 24), confidence: 80 + ((idx + i) % 16),
    ideas: 42 + ((idx * 29 + i * 17) % 140), questions: 120 + ((idx * 71 + i * 43) % 480),
    support: 24 + ((idx * 11 + i * 9) % 70), customers: 28 + ((idx * 7 + i * 13) % 65),
    impact: i < 2 ? 'Hoog' : 'Middel', score: 74 + ((idx + i) % 18), age: 4 + i * 3
  }));
}
function problemById(id) {
  if (Number(id) >= 100) {
    const domain = products[Math.floor((Number(id) - 100) / 10)];
    return domain ? getDomainProblems(domain).find(p => p.id === Number(id)) : undefined;
  }
  return problems.find(p => p.id === Number(id));
}
const recommendations = problems.slice().sort((a, b) => b.score - a.score).slice(0, 8).map((p, i) => ({
  ...p,
  title: i === 0 ? 'Verbeter Expense Onboarding' : p.id === 2 ? 'Vereenvoudig declaratiegoedkeuring' : `Optimaliseer ${p.title}`,
  rationale: `${p.support} supportcases en ${fmt(p.questions)} AI-vragen wijzen op hetzelfde frictiepunt. ${p.customers} klanten zijn direct geraakt.`,
  impact: i === 0 ? '+8,4%' : `+${(7.8 - i * .55).toFixed(1)}%`
}));

const emailIntros = [
  'Wij gebruiken {product} al enige tijd. Het valt ons op dat {issue}. Hierdoor loopt ons dagelijkse proces vertraging op.',
  'Onze collega’s lopen vast op {issue}. We verwachten dat {topic} intuïtiever werkt, vooral voor nieuwe gebruikers.',
  'Sinds de laatste organisatie-uitbreiding krijgen meerdere teams vragen over {issue}. Kunt u hier naar kijken?',
  'We werken nu drie maanden met {product}. Het team heeft nog onduidelijkheid over {issue}.',
  'Bij het controleren van onze maandelijkse administratie viel op dat {issue}. Er zijn geen duidelijke instructies beschikbaar.'
];

function exampleEmails(problem, count = 10) {
  return Array.from({ length: count }, (_, i) => {
    const intro = emailIntros[i % emailIntros.length];
    return {
      subject: `${i % 3 === 0 ? 'Probleem met' : i % 3 === 1 ? 'Vraag over' : 'Frustratie rond'} ${problem.title.toLowerCase()}`,
      company: companies[(problem.id * 3 + i) % companies.length],
      body: `Beste PMpulse,\n\n${intro.replace('{product}', problem.product === 'All' ? 'de PMpulse-domeinen' : problem.product).replace('{issue}', problem.description.toLowerCase()).replace('{topic}', problem.title.toLowerCase())}\n\n${i % 2 ? 'Kunt u aangeven wat de juiste werkwijze is, of wanneer hier een productverbetering voor komt?' : 'Dit kost ons elke week tijd en zorgt bij managers voor onzekerheid. Graag ontvangen we een voorstel.'}\n\nMet vriendelijke groet,\n${pick(['Marieke Jansen', 'Thomas van Dijk', 'Sanne de Groot', 'Jeroen Willems', 'Anouk Bakker'])}\n${companies[(problem.id + i) % companies.length]}`
    };
  });
}

function sourceConfig(type) {
  return {
    question: { label: 'AI-vragen', icon: 'message', color: '#7655d8', bg: '#f1edfb' },
    support: { label: 'Support', icon: 'ticket', color: '#dd8420', bg: '#fff5e8' },
    idea: { label: 'Idea Board', icon: 'bulb', color: '#168a68', bg: '#e9f7f1' }
  }[type];
}

const mainNav = {
  dashboard: ['Dashboard','dashboard'],
  sources: ['Databronnen','database'],
  signals: ['Customer Signals','signal'],
  roadmap: ['Roadmap Advisor','roadmap'],
  trends: ['Trends','trends'],
  insights: ['AI Insights','spark'],
  knowledge: ['Knowledge Hub','book']
};
function setupNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    const page = link.dataset.page;
    if (page.startsWith('product/')) {
      const slug = page.split('/')[1];
      const name = productName(slug);
      link.innerHTML = `<i class="nav-product-dot" style="--dot:${productMeta[name]?.color || '#6b7c90'}"></i><span>${name === 'Accounting Practice' ? 'Practice Management' : name}</span>`;
    } else {
      const item = mainNav[page];
      if (!item) return;
      const [label, icon] = item;
      link.innerHTML = `${svg(icon)}<span>${label}</span>${page === 'signals' ? '<i class="nav-badge">17.4k</i>' : ''}`;
    }
  });
  document.getElementById('notifications').innerHTML = svg('bell');
  document.getElementById('agent-toggle').innerHTML = svg('help');
  document.getElementById('profile-icon').innerHTML = svg('user');
  document.getElementById('profile-theme-icon').innerHTML = svg('moon');
  document.getElementById('profile-settings-icon').innerHTML = svg('settings');
  document.getElementById('profile-logout-icon').innerHTML = svg('logout');
  document.getElementById('search-icon').innerHTML = svg('search');
  document.getElementById('search-toggle').innerHTML = svg('search');
  document.getElementById('context-app-icon').innerHTML = svg('signal');
  document.getElementById('menu-app-icon').innerHTML = svg('signal');
  applyTheme();
  applyLanguage();
  syncAgentControls();
}

function pageHeader(title, subtitle, actions = '') {
  return `<header class="page-header"><div><h1>${title}</h1><p>${subtitle}</p></div>${actions ? `<div class="page-header-actions">${actions}</div>` : ''}</header>`;
}
function trendPill(value, suffix = '%') {
  return `<span class="trend-pill ${value > 0 ? 'trend-up' : value < 0 ? 'trend-down' : 'trend-neutral'}">${pct(value)}${suffix === '' ? '' : ''}</span>`;
}
function sparkline(values, color = '#0b77c9') {
  const max = Math.max(...values), min = Math.min(...values);
  const points = values.map((v, i) => `${i * 12},${30 - ((v - min) / (max - min || 1)) * 25 + 2}`).join(' ');
  return `<svg class="sparkline" viewBox="0 0 ${((values.length - 1) * 12)} 38" preserveAspectRatio="none"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2"/><polyline points="0,38 ${points} ${((values.length - 1) * 12)},38" fill="${color}" opacity=".08" stroke="none"/></svg>`;
}
function miniChart(problem) {
  const vals = [16, 18, 17, 23, 25, 24, 28, 34].map((n, i) => n + Math.max(problem.trend, -5) * i / 18);
  const max = Math.max(...vals), min = Math.min(...vals);
  const points = vals.map((v, i) => `${i * 17},${40 - (v - min) / (max - min || 1) * 32}`).join(' ');
  return `<svg width="120" height="44" viewBox="0 0 120 44"><polyline points="${points}" fill="none" stroke="${problem.trend >= 0 ? '#168a68' : '#d04a56'}" stroke-width="2"/></svg>`;
}
function productTags(product) {
  const list = product === 'All' ? ['Expenses', 'HR', 'Finance'] : [product];
  return list.map(p => `<span class="product-tag"><i style="--color:${productMeta[p]?.color || '#6b7c90'}"></i>${p}</span>`).join('');
}
function route() {
  const hash = location.hash.slice(1) || 'dashboard';
  const [page, detail] = hash.split('/');
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.page === (page === 'product' ? `product/${detail}` : page)));
  document.querySelectorAll('[data-top-page]').forEach(link => link.classList.toggle('active', link.dataset.topPage === page));
  if (page === 'dashboard') renderDashboard();
  else if (page === 'sources') renderDataSources();
  else if (page === 'signals') renderSignals();
  else if (page === 'trends') renderTrends();
  else if (page === 'problems') renderProblems();
  else if (page === 'roadmap') renderRoadmap();
  else if (page === 'onboarding') renderOnboarding();
  else if (page === 'insights') renderAIInsights();
  else if (page === 'knowledge') renderKnowledgeHub();
  else if (page === 'product') renderProduct(detail);
  else renderDashboard();
  closeMegaMenu();
  closeProfileMenu();
  closeAppContextMenu();
  document.getElementById('app').focus({ preventScroll: true });
  localizeInterface(document.getElementById('app'));
  window.scrollTo(0, 0);
  closeSidebar();
}

function renderDataSources() {
  const sources=[
    ['Idea Board','Customer voice','3.000 ideeën','Groei en roadmapverzoeken','2026-12-08 11:45','99,8%', 'bulb','#168a68'],
    ['AI Agent Questions','Customer voice','10.000 AI-vragen','Intent en vraagthema’s','2026-12-08 11:44','99,5%','message','#7856d8'],
    ['Support Hub','Service','5.000 supportcases','Cases, probleemtype en herhaalcontact','2026-12-08 11:40','99,9%','ticket','#dd8420'],
    ['In-App Telemetry','Product usage','2,4M events','Adoptie, funnels en feature gebruik','2026-12-08 11:46','99,7%','chart','#0057b8'],
    ['Customer Research','Research','1.284 interviews','Persona’s, usability en klantquotes','2026-12-07 17:20','98,9%','users','#168aa1'],
    ['NPS & Surveys','Feedback','864 reacties','Sentiment en follow-upvragen','2026-12-08 09:15','98,6%','signal','#d05a78'],
    ['Account Intelligence','Customer 360','500 klanten','Segment, gedrag en productportfolio','2026-12-08 11:42','99,6%','briefcase','#5278a2']
  ];
  document.getElementById('app').innerHTML=`
    ${pageHeader('Databronnen','Beheer en controleer de bronnen achter customer intelligence.',`<button class="btn" id="test-connections">${svg('check')} Test verbindingen</button><button class="btn btn-primary" id="sync-sources">${svg('refresh')} Synchroniseren</button>`)}
    <section class="source-demo-banner"><span class="metric-icon" style="--accent:#9b670d;--tint:#fff4d4">${svg('database')}</span><div><strong>Mock data-omgeving</strong><p>Alle databronnen, records, syncmomenten en klanten in deze portal zijn fictief. De architectuur ondersteunt later echte read-only connectoren zonder wijziging aan de analyseweergave.</p></div><span class="priority priority-medium">Demo connectoren</span></section>
    <section class="kpi-grid">
      ${kpiCompact('Bronnen verbonden','7','7', 'database','#0057b8','#eaf3ff')}
      ${kpiCompact('Datakwaliteit','99,4%','+0,3','check','#168a68','#e9f7f1')}
      ${kpiCompact('Records in 24 maanden','2,42M','+12','chart','#7856d8','#f1edfb')}
      ${kpiCompact('Laatste sync','4 min','100','refresh','#168aa1','#e7f7f7')}
    </section>
    <section class="card" style="margin-bottom:20px"><div class="card-header"><div class="card-title"><h2>Bronstatus en datakwaliteit</h2><p>Elke bron blijft traceerbaar tot op record-, persona- en domeinniveau</p></div><span class="tiny-pill">7/7 gezond</span></div>
      <div class="table-card"><table><thead><tr><th>Bron</th><th>Type</th><th>Records</th><th>Laatste sync</th><th>Datakwaliteit</th><th>Status</th></tr></thead><tbody>${sources.map(s=>`<tr><td class="topic-cell"><strong style="display:flex;align-items:center;gap:8px"><span class="source-icon" style="--source-color:${s[7]};--source-bg:${s[7]}14;width:28px;height:28px">${svg(s[6])}</span>${s[0]}</strong><small>${s[3]}</small></td><td>${s[1]}</td><td><strong>${s[2]}</strong></td><td><span class="muted">${s[4]}</span></td><td><div class="confidence"><span>${s[5]}</span><div class="confidence-track"><i style="width:${s[5].replace(',','.').replace('%','')}%"></i></div></div></td><td><span class="connection-status"><i></i> Verbonden</span></td></tr>`).join('')}</tbody></table></div>
    </section>
    <section class="section-grid">
      <article class="card"><div class="card-header"><div class="card-title"><h2>Datapijplijn</h2><p>Van bronsignaal naar onderbouwde productbeslissing</p></div></div><div class="pipeline"><div><span>${svg('database')}</span><strong>Ingest</strong><small>Read-only connectoren</small></div><i>${svg('arrow')}</i><div><span>${svg('filter')}</span><strong>Normaliseren</strong><small>PII-filter + deduplicatie</small></div><i>${svg('arrow')}</i><div><span>${svg('spark')}</span><strong>Pulse AI</strong><small>Clustering + confidence</small></div><i>${svg('arrow')}</i><div><span>${svg('target')}</span><strong>Besluit</strong><small>Trend + roadmapadvies</small></div></div></article>
      <article class="card"><div class="card-header"><div class="card-title"><h2>Bronbeheer</h2><p>Eigenschappen van de demo-integraties</p></div></div><div class="source-settings"><div><span>Omgeving</span><strong>Fictief / Demo</strong></div><div><span>Bewaartermijn</span><strong>24 maanden</strong></div><div><span>Syncfrequentie</span><strong>Elke 15 minuten</strong></div><div><span>PII-verwerking</span><strong>Geanonimiseerd</strong></div><div><span>Connector API</span><strong>v2 mock adapter</strong></div><button class="btn btn-sm" id="source-schema">${svg('book')} Bekijk schema</button></div></article>
    </section>`;
  document.getElementById('sync-sources').addEventListener('click',async e=>{e.currentTarget.disabled=true;e.currentTarget.innerHTML=`${svg('refresh')} Synchroniseren...`;await sleep(900);e.currentTarget.disabled=false;e.currentTarget.innerHTML=`${svg('check')} Gesynchroniseerd`;toast('Bronnen gesynchroniseerd','Alle zeven fictieve connectors zijn bijgewerkt.');});
  document.getElementById('test-connections').addEventListener('click',()=>toast('Alle verbindingen gezond','Zeven mock connectoren reageerden binnen 340 ms.'));
  document.getElementById('source-schema').addEventListener('click',()=>modalShell('Mock connector schema','Voorbereid voor toekomstige live-integraties',[],`<div class="generated-page"><span class="eyebrow">API contract</span><h1>Pulse Source Adapter v2</h1><p>Elke toekomstige live connector levert alleen geanonimiseerde, read-only records aan dit vaste contract. De huidige portal gebruikt in-memory mock data.</p><pre style="background:var(--bg);padding:18px;border-radius:10px;overflow:auto;font-size:11px">signal_id\nsource_type\nproduct_domain\ncustomer_segment\noccurred_at\nmessage\ntopic_cluster\nvotes\nstatus\nmetadata</pre></div>`));
}

function renderDashboard() {
  const kpis = [
    ['Klantsignalen', '17.452', '+12%', 'signal', '#0057b8', '#eaf3ff', [12,14,13,18,20,18,24,28]],
    ['AI-vragen', '8.942', '+38%', 'message', '#7856d8', '#f1edfb', [9,11,14,13,19,23,27,31]],
    ['Supportcases', '2.192', '+8%', 'ticket', '#dd8420', '#fff5e8', [19,18,21,20,24,22,25,27]],
    ['Nieuwe ideeën', '346', '+27%', 'bulb', '#168a68', '#e9f7f1', [8,12,11,18,16,21,24,28]]
  ];
  const dashboardProblems = problems.slice().sort((a, b) => b.score - a.score).slice(0, 5);
  document.getElementById('app').innerHTML = `
    ${pageHeader('Goedemorgen Thom', 'Dit is wat uw klanten deze week belangrijk vinden.', `<button class="btn" data-action="export">${svg('download')} Exporteer overzicht</button>`)}
    <section class="ai-summary">
      <div>
        <div class="summary-eyebrow"><span></span> AI Weekoverzicht</div>
        <h2>Deze week zijn 14 belangrijke signalen gevonden.</h2>
        <p>Pulse AI analyseerde 17.452 signalen uit zeven bronnen. De drie belangrijkste verschuivingen vragen om aandacht van productteams.</p>
        <div class="summary-actions"><button class="btn btn-primary" data-action="open-roadmap">Bekijk aanbevelingen ${svg('arrow')}</button><button class="btn btn-ghost" data-action="explain" data-id="1">${svg('spark')} Hoe is dit berekend?</button></div>
      </div>
      <div class="summary-insights">
        <div class="summary-insight" data-open-problem="1" role="button" tabindex="0"><span class="insight-icon">${svg('onboarding')}</span><div><small>Expanding signal</small><strong>Expense onboarding stijgt sterk als klantprobleem.</strong></div><b>+43%</b></div>
        <div class="summary-insight" data-open-problem="2" role="button" tabindex="0"><span class="insight-icon">${svg('ticket')}</span><div><small>Versneld</small><strong>Goedkeuring veroorzaakt meer supportvragen.</strong></div><b>+37%</b></div>
        <div class="summary-insight" data-open-problem="3" role="button" tabindex="0"><span class="insight-icon">${svg('users')}</span><div><small>Positieve adoptie</small><strong>HR beoordelingen laten sterke groei zien.</strong></div><b>+19%</b></div>
      </div>
    </section>
    <section class="kpi-grid">${kpis.map(([label, value, trend, icon, accent, tint, values]) => `<article class="kpi-card"><div class="kpi-top"><span class="metric-icon" style="--accent:${accent};--tint:${tint}">${svg(icon)}</span><span>${label}</span></div><div class="kpi-value">${value}</div><div class="kpi-footer"><span class="trend-pill trend-up">↑ ${trend}</span> versus vorige week</div>${sparkline(values, accent)}</article>`).join('')}</section>
    <section class="section-grid">
      <article class="card">
        <div class="card-header"><div class="card-title"><div class="title-with-pill"><h2>Signaalontwikkeling</h2><span class="tiny-pill">Live</span></div><p>Volume over vier bronnen, afgelopen 12 weken</p></div><select class="chart-period" id="chart-period"><option>12 weken</option><option>6 weken</option><option>30 dagen</option></select></div>
        <div class="card-body"><div class="chart-wrap">${renderLineChart()}</div><div class="chart-legend"><span><i style="--dot:#0057b8"></i>AI-vragen</span><span><i style="--dot:#28a5d8"></i>Support</span><span><i style="--dot:#168a68"></i>Ideeën</span></div></div>
      </article>
      <article class="card">
        <div class="card-header"><div class="card-title"><h2>Top trends</h2><p>De snelst groeiende onderwerpen</p></div><a href="#trends" class="explain-btn">Alle trends ${svg('arrow')}</a></div>
        <div class="trend-list">${problems.slice().sort((a,b) => b.trend - a.trend).slice(0,7).map((p,i) => `<div class="trend-row" data-open-problem="${p.id}" role="button" tabindex="0"><span class="trend-rank">${i+1}</span><div class="trend-label"><strong>${p.title}</strong><small>${p.product === 'All' ? 'Alle producten' : p.product} · ${fmt(p.questions + p.support + p.ideas)} signalen</small></div><div class="mini-bar"><span style="width:${Math.min(100,p.trend*2.1)}%"></span></div>${trendPill(p.trend)}</div>`).join('')}</div>
      </article>
    </section>
    <section class="card table-card">
      <div class="card-header"><div class="card-title"><h2>Productprioriteiten</h2><p>AI-gescoorde thema's op impact, urgentie en bewijssterkte</p></div><a class="explain-btn" href="#roadmap">Open Roadmap Advisor ${svg('arrow')}</a></div>
      ${priorityTable(dashboardProblems)}
    </section>`;
  bindDashboard();
}

function renderLineChart(period = '12 weken') {
  const count = period === '6 weken' ? 7 : period === '30 dagen' ? 6 : 12;
  const series = {
    blue: [390,440,420,510,490,580,610,570,690,720,760,830],
    cyan: [260,280,270,320,310,350,330,390,410,400,440,470],
    green: [110,140,130,170,160,190,220,210,250,240,280,310]
  };
  const grid = [30,72,114,156,198].map(y => `<line x1="36" y1="${y}" x2="740" y2="${y}" stroke="#e9eef3"/><text x="3" y="${y+3}" font-size="9" fill="#91a0af">${900-(y-30)*4}</text>`).join('');
  const makePoints = vals => vals.slice(-count).map((v,i) => `${36 + i*(700/(count-1))},${207-(v/900)*175}`).join(' ');
  const labels = Array.from({length:count},(_,i)=>`<text x="${34+i*(700/(count-1))}" y="228" font-size="9" text-anchor="middle" fill="#91a0af">${period === '30 dagen' ? `${i*5+1} nov` : `W${period === '6 weken' ? i+7 : i+1}`}</text>`).join('');
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Lijngrafiek signalen"><defs><linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0057b8" stop-opacity=".13"/><stop offset="1" stop-color="#0057b8" stop-opacity="0"/></linearGradient></defs>${grid}<polygon points="36,220 ${makePoints(series.blue)} 736,220" fill="url(#areaBlue)"/><polyline points="${makePoints(series.blue)}" fill="none" stroke="#0057b8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${makePoints(series.cyan)}" fill="none" stroke="#28a5d8" stroke-width="2" stroke-dasharray="5 4"/><polyline points="${makePoints(series.green)}" fill="none" stroke="#168a68" stroke-width="2"/>${labels}</svg>`;
}
function priorityTable(list) {
  return `<div class="table-wrap"><table><thead><tr><th>Thema</th><th>Product</th><th>Prioriteit</th><th>Impact</th><th>Confidence</th><th></th></tr></thead><tbody>${list.map(p => `<tr data-open-problem="${p.id}"><td class="topic-cell"><strong>${p.title}</strong><small>${p.customers} betrokken klanten</small></td><td>${productTags(p.product)}</td><td><span class="priority priority-${p.impact.toLowerCase()}">${p.impact === 'Hoog' ? '●' : p.impact === 'Middel' ? '◐' : '○'} ${p.impact}</span></td><td>${trendPill(p.trend)}<span class="muted" style="font-size:9px; margin-left:6px">AI score ${p.score}</span></td><td><div class="confidence"><span>${p.confidence}%</span><div class="confidence-track"><i style="width:${p.confidence}%"></i></div></div></td><td><div class="row-actions"><button class="explain-btn" data-action="explain" data-id="${p.id}">${svg('eye')} Show Evidence</button><button class="icon-button" aria-label="Open ${p.title}">${svg('arrow')}</button></div></td></tr>`).join('')}</tbody></table></div>`;
}
function bindDashboard() {
  document.getElementById('chart-period')?.addEventListener('change', e => document.querySelector('.chart-wrap').innerHTML = renderLineChart(e.target.value));
}

function renderSignals(initialType = 'all') {
  const samples = [...data.questions.slice(0, 9), ...data.support.slice(0, 9), ...data.ideas.slice(0, 9)];
  document.getElementById('app').innerHTML = `
    ${pageHeader('Customer Signals', 'Alle klantstemmen, vragen en productbewijzen in één overzicht.', `<button class="btn" data-action="filters">${svg('filter')} Filters</button><button class="btn btn-primary" data-action="refresh">${svg('refresh')} Vernieuw bronnen</button>`)}
    <section class="stats-strip">
      <div><small>Afgelopen 30 dagen</small><strong>17.452</strong><span>↑ 12% t.o.v. vorige maand</span></div>
      <div><small>Actieve klanten</small><strong>500</strong><span>89% van klantbasis</span></div>
      <div><small>Bronnen gekoppeld</small><strong>7</strong><span>Alle bronnen gesynchroniseerd</span></div>
      <div><small>Onderwerpen herkend</small><strong>184</strong><span>20 met hoge prioriteit</span></div>
    </section>
    <section class="card">
      <div class="tabs" id="signal-tabs">
        <button class="tab active" data-type="all">Alles <span class="tab-count">18.000</span></button>
        <button class="tab" data-type="idea">Idea Board <span class="tab-count">3.000</span></button>
        <button class="tab" data-type="usage">In-App Usage <span class="tab-count">2.4M</span></button>
        <button class="tab" data-type="question">AI Questions <span class="tab-count">10.000</span></button>
        <button class="tab" data-type="support">Support <span class="tab-count">5.000</span></button>
      </div>
      <div class="table-tools">
        <div class="search-field">${svg('search')}<input id="signal-search" placeholder="Zoek in signalen, onderwerpen of klanten..."></div>
        <select class="filter-select" id="signal-product"><option value="all">Alle producten</option>${products.map(p=>`<option>${p}</option>`).join('')}</select>
        <select class="filter-select" id="signal-sort"><option value="recent">Meest recent</option><option value="impact">Hoogste impact</option><option value="volume">Meeste stemmen</option></select>
      </div>
      <div class="card-body" style="padding-top:18px"><div class="signal-feed" id="signal-feed"></div><div id="signal-empty"></div></div>
    </section>`;
  document.querySelectorAll('#signal-tabs .tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('#signal-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updateSignalFeed();
  }));
  ['signal-search', 'signal-product', 'signal-sort'].forEach(id => document.getElementById(id).addEventListener(id === 'signal-search' ? 'input' : 'change', updateSignalFeed));
  if (initialType !== 'all') {
    const tab = document.querySelector(`#signal-tabs [data-type="${initialType}"]`);
    tab?.click();
  } else updateSignalFeed();
}

function updateSignalFeed() {
  const type = document.querySelector('#signal-tabs .tab.active')?.dataset.type || 'all';
  const query = document.getElementById('signal-search').value.toLowerCase().trim();
  const product = document.getElementById('signal-product').value;
  const sort = document.getElementById('signal-sort').value;
  let entries;
  if (type === 'usage') {
    entries = problems.slice(0, 18).map((p, i) => ({ type: 'usage', topic: p.title, product: p.product === 'All' ? 'Finance' : p.product, problemId: p.id, id: `usage-${i}`, text: `${Math.max(30, p.score)}% activatie — ${fmt(800 + i * 143)} actieve gebruikers bekeken deze workflow.`, persona: personas[i % personas.length][0], day: 1 + i, adoption: 70 + (i * 3 % 25) }));
  } else {
    const pool = type === 'all' ? [...data.questions.slice(-700), ...data.support.slice(-400), ...data.ideas.slice(-400)] : [...data[type === 'question' ? 'questions' : type === 'support' ? 'support' : 'ideas']];
    entries = pool.filter(item => (!query || `${item.text} ${item.topic} ${item.company || ''}`.toLowerCase().includes(query)) && (product === 'all' || item.product === product));
  }
  if (sort === 'impact') entries.sort((a, b) => problemById(b.problemId).score - problemById(a.problemId).score);
  else if (sort === 'volume') entries.sort((a, b) => (b.votes || 0) - (a.votes || 0));
  else entries.sort((a, b) => a.day - b.day);
  const visible = entries.slice(0, 27);
  document.getElementById('signal-feed').innerHTML = visible.map((entry, i) => {
    const config = entry.type === 'usage' ? { label: 'In-App Usage', icon: 'chart', color: '#168a68', bg: '#e9f7f1' } : sourceConfig(entry.type);
    const problem = problemById(entry.problemId);
    return `<article class="signal-card" data-open-problem="${entry.problemId}">
      <div class="signal-card-top"><span class="source-icon" style="--source-color:${config.color};--source-bg:${config.bg}">${svg(config.icon)}</span><div><strong>${config.label}</strong><small>${entry.company || entry.persona || 'Pulse Intelligence'} · ${entry.day < 30 ? `${entry.day}d geleden` : entry.day < 365 ? `${Math.floor(entry.day/30)}m geleden` : `${Math.floor(entry.day/365)}j geleden`}</small></div></div>
      <h3>${entry.topic}</h3><p>${entry.text}</p>
      <div class="signal-meta"><span>${svg('eye')} ${fmt(problem.customers * (9 + i % 12))} weergaven</span><span>${svg(entry.type === 'idea' ? 'users' : 'message')} ${entry.votes || Math.floor(problem.questions/10+i)} ${entry.type === 'idea' ? 'stemmen' : 'reacties'}</span>${trendPill(problem.trend)}</div>
    </article>`;
  }).join('');
  document.getElementById('signal-empty').innerHTML = visible.length ? (entries.length > 27 ? `<p class="muted" style="text-align:center;margin-top:18px;font-size:10px">${fmt(entries.length)} resultaten · Eerste 27 weergegeven</p>` : '') : `<div class="empty-state">${svg('search')}<h3>Geen signalen gevonden</h3><p>Pas uw zoekterm of productfilter aan.</p></div>`;
}

function renderTrends() {
  const sorted = problems.slice().sort((a,b) => b.trend-a.trend);
  document.getElementById('app').innerHTML = `
    ${pageHeader('Trends', 'Zie welke klantbehoeften ontstaan, versnellen of afnemen.', `<button class="btn" data-action="export">${svg('download')} Exporteer analyse</button><select class="filter-select" id="trend-period"><option>Afgelopen 12 weken</option><option>Afgelopen 4 weken</option><option>Afgelopen 2 weken</option></select>`)}
    <section class="kpi-grid">
      ${kpiCompact('Actieve trends','143','+18', 'trends','#0057b8','#eaf3ff')}
      ${kpiCompact('Nieuwe onderwerpen','24','+9', 'bulb','#168a68','#e9f7f1')}
      ${kpiCompact('Snel stijgend','17','+5', 'arrowUp','#d06424','#fff1e8')}
      ${kpiCompact('Afnemend','8','-3', 'trends','#6b7b8e','#edf1f5')}
    </section>
    <section class="section-grid">
      <article class="card"><div class="card-header"><div class="card-title"><h2>Trendmomentum</h2><p>Indexcijfers voor de tien meest significante onderwerpen</p></div><span class="tiny-pill">AI-clustered</span></div><div class="card-body"><div class="chart-wrap">${renderLineChart()}</div></div></article>
      <article class="card"><div class="card-header"><div class="card-title"><h2>Nieuwe onderwerpen</h2><p>Voor het eerst gedetecteerd deze periode</p></div></div><div class="trend-list">${[problems[6],problems[16],problems[19],problems[14],problems[10]].map((p,i)=>`<div class="trend-row" data-open-problem="${p.id}" style="grid-template-columns:22px 1fr 48px"><span class="trend-rank">${svg(i%2?'bulb':'spark')}</span><div class="trend-label"><strong>${p.title}</strong><small>Nieuw · ${p.age} dagen actief</small></div>${trendPill(p.trend)}</div>`).join('')}</div></article>
    </section>
    <section class="card table-card">
      <div class="card-header"><div class="card-title"><h2>Trending topics</h2><p>Gesorteerd op groei, met onderliggend signaalvolume</p></div></div>
      <div class="table-tools"><div class="search-field">${svg('search')}<input id="trends-search" placeholder="Zoek een trend..."></div><select id="trends-product" class="filter-select"><option value="all">Alle producten</option>${products.map(p=>`<option>${p}</option>`).join('')}</select><select id="trends-direction" class="filter-select"><option value="growth">Snelst stijgend</option><option value="decline">Afnemend</option></select></div>
      <div id="trends-table">${trendTable(sorted)}</div>
    </section>`;
  ['trends-search','trends-product','trends-direction'].forEach(id=>document.getElementById(id).addEventListener(id === 'trends-search'?'input':'change',()=>{
    const q=document.getElementById('trends-search').value.toLowerCase();
    const p=document.getElementById('trends-product').value;
    const d=document.getElementById('trends-direction').value;
    const filtered=sorted.filter(x=>(!q||x.title.toLowerCase().includes(q))&&(p==='all'||x.product===p)&&(d==='growth'?x.trend>=0:x.trend<0));
    document.getElementById('trends-table').innerHTML=trendTable(d === 'growth' ? filtered : filtered.slice().sort((a,b)=>a.trend-b.trend));
  }));
}
function kpiCompact(label,value,trend,icon,accent,tint) {
  return `<article class="kpi-card"><div class="kpi-top"><span class="metric-icon" style="--accent:${accent};--tint:${tint}">${svg(icon)}</span><span>${label}</span></div><div class="kpi-value">${value}</div><div class="kpi-footer"><span class="trend-pill ${Number(trend)<0?'trend-down':'trend-up'}">${Number(trend)>=0?'↑':'↓'} ${trend.replace(/[+-]/,'')}</span> nieuwe deze periode</div></article>`;
}
function trendTable(list) {
  return `<table><thead><tr><th>#</th><th>Onderwerp</th><th>Product</th><th>Groei</th><th>Signalen</th><th>Patroon</th><th></th></tr></thead><tbody>${list.map((p,i)=>`<tr data-open-problem="${p.id}"><td class="muted">${String(i+1).padStart(2,'0')}</td><td class="topic-cell"><strong>${p.title}</strong><small>${p.description}</small></td><td>${productTags(p.product)}</td><td>${trendPill(p.trend)}</td><td><strong>${fmt(p.questions+p.support+p.ideas)}</strong><small class="muted" style="margin-left:5px">klantsignalen</small></td><td>${miniChart(p)}</td><td><button class="explain-btn" data-action="explain" data-id="${p.id}">${svg('spark')} Why is this trending?</button></td></tr>`).join('')}</tbody></table>`;
}

function renderProblems() {
  const sortProblems = () => {
    const q=document.getElementById('problems-search').value.toLowerCase();
    const impact=document.getElementById('problems-impact').value;
    const product=document.getElementById('problems-product').value;
    const sort=document.getElementById('problems-sort').value;
    const items=problems.filter(p=>(!q||`${p.title} ${p.description}`.toLowerCase().includes(q))&&(impact==='all'||p.impact===impact)&&(product==='all'||p.product===product));
    items.sort((a,b)=>sort==='trend'?b.trend-a.trend:sort==='customers'?b.customers-a.customers:b.score-a.score);
    document.getElementById('problems-list').innerHTML=items.map(p=>problemCard(p)).join('');
    document.getElementById('problems-count').textContent=`${items.length} klantproblemen gevonden`;
  };
  document.getElementById('app').innerHTML=`
    ${pageHeader('Customer Problems','Gestructureerde klantproblemen met impact, trend en betrokken bronnen.',`<button class="btn" data-action="export">${svg('download')} Exporteer lijst</button><button class="btn btn-primary" data-action="open-roadmap">${svg('spark')} Maak prioriteiten</button>`)}
    <section class="card" style="margin-bottom:18px"><div class="table-tools" style="border-top:0;border-bottom:0;border-radius:12px"><div class="search-field">${svg('search')}<input id="problems-search" placeholder="Zoek een klantprobleem..."></div><select id="problems-product" class="filter-select"><option value="all">Alle producten</option>${products.map(p=>`<option>${p}</option>`).join('')}</select><select id="problems-impact" class="filter-select"><option value="all">Alle impact</option><option>Hoog</option><option>Middel</option><option>Laag</option></select><select id="problems-sort" class="filter-select"><option value="score">AI score</option><option value="trend">Sterkste trend</option><option value="customers">Meeste klanten</option></select></div></section>
    <div style="display:flex;justify-content:space-between;margin:0 2px 13px"><span id="problems-count" class="muted" style="font-size:11px"></span><span class="muted" style="font-size:10px">Data van 1 jun – 8 dec 2026</span></div>
    <section class="problem-grid" id="problems-list"></section>`;
  ['problems-search','problems-impact','problems-product','problems-sort'].forEach(id=>document.getElementById(id).addEventListener(id==='problems-search'?'input':'change',sortProblems));
  sortProblems();
}
function problemCard(p) {
  return `<article class="problem-card" data-open-problem="${p.id}">
    <div class="problem-card-head"><span class="problem-number">${String(p.id).padStart(2,'0')}</span><div><h3>${p.title}</h3><p>${p.description}</p><div>${productTags(p.product)}<span class="priority priority-${p.impact.toLowerCase()}">${p.impact}e impact</span></div></div></div>
    <div class="problem-metrics"><div><small>BETROKKEN KLANTEN</small><strong>${p.customers}</strong></div><div><small>GEBRUIKSVOLUME</small><strong>${fmt(p.questions+p.support+p.ideas)}</strong></div><div><small>TREND</small>${trendPill(p.trend)}</div></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span class="muted" style="font-size:9px">${p.confidence}% AI-confidence</span><button class="explain-btn" data-action="explain" data-id="${p.id}">${svg('spark')} Why is this trending?</button></div>
  </article>`;
}

function renderRoadmap() {
  document.getElementById('app').innerHTML=`
    ${pageHeader('Roadmap Advisor','AI vertaalt klantsignalen naar concrete, onderbouwde productprioriteiten.',`<button class="btn" data-action="export">${svg('download')} Exporteer advies</button><button class="btn btn-primary" id="refresh-advice">${svg('spark')} Herbereken aanbevelingen</button>`)}
    <section class="ai-summary" style="grid-template-columns:1fr 360px">
      <div><div class="summary-eyebrow"><span></span> Roadmap Intelligence</div><h2>Focus op eenvoud in de eerste 30 dagen.</h2><p>De sterkste omzetkansen zitten niet in nieuwe functies, maar in het verwijderen van frictie rond onboarding en goedkeuring. De combinatie van 3 bronnen geeft ${recommendations.slice(0,2).reduce((a,p)=>a+p.confidence,0)/2|0}% confidence.</p><div class="summary-actions"><button class="btn btn-primary" data-action="explain" data-id="1">Bekijk AI-onderbouwing ${svg('arrow')}</button><button class="btn btn-ghost" id="advisor-chat">Discussieer met Pulse AI</button></div></div>
      <div class="summary-insights"><div class="summary-insight"><span class="insight-icon">${svg('target')}</span><div><small>Verwachte impact</small><strong>Meer activatie in het eerste kwartaal</strong></div><b>+8,4%</b></div><div class="summary-insight"><span class="insight-icon">${svg('ticket')}</span><div><small>Besparend potentieel</small><strong>Minder supportcases per maand</strong></div><b>−14%</b></div></div>
    </section>
    <div style="display:flex;align-items:center;justify-content:space-between;margin:0 2px 13px"><h2 style="font:700 15px 'Manrope';margin:0">Aanbevolen initiatieven</h2><span class="muted" style="font-size:10px">Laatste analyse vandaag 09:42</span></div>
    <section class="recommendation-list">${recommendations.map((r,i)=>`<article class="recommendation" data-open-problem="${r.id}"><div class="rec-rank">${i+1}</div><div><div style="display:flex;gap:7px;align-items:center;margin-bottom:6px"><h3>${r.title}</h3>${i<2?'<span class="tiny-pill">Top prioriteit</span>':''}</div><p><strong>Waarom:</strong> ${r.rationale}</p><div class="source-chips"><span class="source-chip">${r.ideas} ideeën</span><span class="source-chip">${fmt(r.questions)} AI-vragen</span><span class="source-chip">${r.support} supportcases</span>${productTags(r.product)}</div><button class="explain-btn" style="padding-left:0;margin-top:12px" data-action="explain" data-id="${r.id}">${svg('spark')} Why is this trending?</button></div><div class="rec-impact"><div><small>Verwachte activatieimpact</small><div class="impact-value">${r.impact}</div></div><div><small>Confidence score</small><span class="confidence-value">${r.confidence}%</span></div><button class="btn btn-sm" style="margin-top:12px" data-action="explain" data-id="${r.id}">${svg('eye')} Show Evidence</button></div></article>`).join('')}</section>`;
  document.getElementById('advisor-chat').addEventListener('click',()=>{openChat();sendChat('Waarom adviseren jullie onboarding te verbeteren?');});
  document.getElementById('refresh-advice').addEventListener('click',async e=>{const old=e.currentTarget.innerHTML;e.currentTarget.disabled=true;e.currentTarget.innerHTML=`${svg('refresh')} Analyseert 17.452 signalen...`;await sleep(1300);e.currentTarget.disabled=false;e.currentTarget.innerHTML=old;toast('Aanbevelingen herberekend','Prioriteiten zijn bijgewerkt met de laatste klantdata.');});
}

function renderProduct(slug) {
  const key=productName(slug);
  const p=productMeta[key] || productMeta.Expenses;
  const relevant=getDomainProblems(key);
  const featureGrowth=p.areas.map((area,i)=>({name:area,trend:p.trend+((i*5)%13)-3,users:Math.round(p.active*(.58-i*.055))}));
  const aiQuestions=key==='Manufacturing'?[
    'Hoe plan ik meerdere werkorders tegelijk?',
    'Waarom verschuift mijn planning automatisch?',
    'Hoe bereken ik productiecapaciteit?',
    'Welke materialen blokkeren mijn werkorder?'
  ]:[
    `Hoe configureer ik ${p.areas[0].toLowerCase()} voor mijn organisatie?`,
    `Waarom is ${p.areas[Math.min(1,p.areas.length-1)].toLowerCase()} niet direct zichtbaar?`,
    `Kan ik ${p.areas[p.areas.length-1].toLowerCase()} voor meerdere teams instellen?`,
    `Welke rol heeft toegang tot ${p.areas[0].toLowerCase()}?`
  ];
  const color=p.color;
  document.getElementById('app').innerHTML=`
    <section class="product-hero" style="--product-color:${color}"><div><div class="product-heading"><span class="product-icon">${svg(p.icon)}</span><div><h1>${key}</h1><p>${p.group} · ${p.areas.join(' · ')}</p></div></div><p class="product-description">${p.description} Pulse AI combineert adoptiedata, onboardingcohorten en klantsignalen uit zeven bronnen.</p><div style="margin-top:17px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" id="product-chat">${svg('spark')} Vraag over ${key}</button><button class="btn generate-page" data-product="${key}">${svg('book')} ${key==='Manufacturing'?'Generate Opportunity Report':'Generate Product Page'}</button></div></div><div class="health-ring"><div class="health-circle" style="--score:${p.score}"><div style="text-align:center;position:relative"><strong>${p.score}</strong><small style="display:block">DOMEIN HEALTH</small></div></div><p>${p.score>=90?'Uitstekend':'Gezond'} · <span style="color:var(--green)">↑ ${p.trend}% deze maand</span></p></div></section>
    <section class="stats-strip">
      <div><small>Actieve klanten</small><strong>${fmt(p.customers)}</strong><span>↑ ${p.trend}% maand-op-maand</span></div>
      <div><small>Actieve gebruikers</small><strong>${fmt(p.active)}</strong><span>${Math.round(p.active/p.users*100)}% regelmatige adoptie</span></div>
      <div><small>Onboarding success rate</small><strong>${p.onboarding}%</strong><span>actief binnen 30 dagen</span></div>
      <div><small>Productadoptie</small><strong>${Math.round(p.active/p.users*100)}%</strong><span>van gelicenseerde gebruikers</span></div>
    </section>
    <section class="section-grid">
      <article class="card"><div class="card-header"><div class="card-title"><h2>Productadoptie</h2><p>Actieve gebruikersindex over de afgelopen 12 weken</p></div><span class="tiny-pill">${p.areas.length} oplossingsgebieden</span></div><div class="card-body"><div class="chart-wrap">${renderLineChart()}</div></div></article>
      <article class="card"><div class="card-header"><div class="card-title"><h2>Belangrijkste trends</h2><p>Snelst groeiende functionaliteit binnen ${key}</p></div></div><div class="trend-list">${featureGrowth.slice().sort((a,b)=>b.trend-a.trend).slice(0,6).map((f,i)=>`<div class="trend-row" style="grid-template-columns:22px 1fr 58px 42px"><span class="trend-rank">${i+1}</span><div class="trend-label"><strong>${f.name}</strong><small>${fmt(f.users)} actieve gebruikers</small></div><div class="mini-bar"><span style="width:${Math.min(100,f.trend*3)}%;background:${color}"></span></div>${trendPill(f.trend)}</div>`).join('')}</div></article>
    </section>
    <section class="section-grid">
      <article class="card"><div class="card-header"><div class="card-title"><h2>Top AI-vragen</h2><p>Meest voorkomende vragen over ${key}</p></div><span class="tiny-pill">${fmt(p.questions)} vragen</span></div><div class="trend-list">${aiQuestions.map((q,i)=>`<div class="trend-row" style="grid-template-columns:28px 1fr 35px"><span class="source-icon" style="--source-color:#7856d8;--source-bg:#f1edfb;width:27px;height:27px">AI</span><div class="trend-label"><strong>${q}</strong><small>${[892,614,488,327][i]} keer gesteld</small></div><button class="explain-btn" id="domain-question-${i}">${svg('arrow')}</button></div>`).join('')}</div></article>
      <article class="card"><div class="card-header"><div class="card-title"><h2>Meest gevraagde verbeteringen</h2><p>Gewogen op ideeën, vragen en stemvolume</p></div></div><div class="trend-list">${relevant.slice(0,4).map((r,i)=>`<div class="trend-row" data-open-problem="${r.id}" style="grid-template-columns:28px 1fr 44px"><span class="rec-rank" style="width:27px;height:27px;border-radius:7px;font-size:10px">${i+1}</span><div class="trend-label"><strong>${r.title}</strong><small>${r.ideas} ideeën · ${r.support} cases</small></div>${trendPill(r.trend)}</div>`).join('')}</div></article>
    </section>
    <section class="card table-card" style="margin-bottom:18px"><div class="card-header"><div class="card-title"><h2>Top klantproblemen</h2><p>Geprioriteerd op trend, impact en aantallen</p></div><button class="btn btn-sm" data-action="signals">Bekijk alle signalen</button></div>${priorityTable(relevant)}</section>
    <section class="card"><div class="card-header"><div class="card-title"><h2>Roadmap aanbevelingen</h2><p>Automatisch onderbouwde adviezen voor ${key}</p></div><span class="tiny-pill">${relevant.length} aanbevelingen</span></div><div class="recommendation-list card-body">${relevant.slice(0,3).map((r,i)=>`<article class="recommendation" data-open-problem="${r.id}" style="box-shadow:none"><div class="rec-rank">${i+1}</div><div><h3>${key==='Manufacturing'&&i===0?'Manufacturing Planning Assistant':`Vereenvoudig ${p.areas[i%p.areas.length]}`}</h3><p>${r.description} Pulse AI verwacht hiermee ${4+i*1.5}% hogere ${i===0?'activatie':'adoptie'}.</p><div class="source-chips"><span class="source-chip">${r.ideas} ideeën</span><span class="source-chip">${r.questions} AI-vragen</span><span class="source-chip">${r.support} supportcases</span>${r.usage?`<span class="source-chip">${fmt(r.usage)} sessies</span>`:''}</div></div><div class="rec-impact"><small>AI confidence</small><div class="confidence-value">${r.confidence}%</div><button class="explain-btn" data-action="explain" data-id="${r.id}" style="margin-top:10px">${svg('eye')} Show Evidence</button></div></article>`).join('')}</div></section>`;
  document.getElementById('product-chat').addEventListener('click',()=>{openChat();sendChat(`Wat zijn de belangrijkste problemen in ${key}?`);});
  aiQuestions.forEach((question,i)=>document.getElementById(`domain-question-${i}`)?.addEventListener('click',()=>{openChat();sendChat(question);}));
}

function renderOnboarding() {
  const funnel=[['Account aangemaakt','100%','100'],['Eerste gebruiker uitgenodigd','84%','84'],['Bron gekoppeld','71%','71'],['Eerste kernflow afgerond','58%','58'],['Geactiveerd na 30 dagen','46%','46']];
  document.getElementById('app').innerHTML=`
    ${pageHeader('Onboarding Analyse','Begrijp waar klanten afhaken en welke ervaringen activatie versnellen.',`<select class="filter-select" id="onboarding-product"><option value="all">Alle producten</option>${products.map(p=>`<option>${p}</option>`).join('')}</select><button class="btn btn-primary" id="onboarding-advice">${svg('spark')} Verbeteradvies</button>`)}
    <section class="kpi-grid">
      ${kpiCompact('Activatie in 30 dagen','46%','+3','target','#0057b8','#eaf3ff')}
      ${kpiCompact('Median time-to-value','8,2d','−1,4d','clock','#168a68','#e9f7f1')}
      ${kpiCompact('Drop-off grootste stap','13%','+2','problem','#d04a56','#fff0f1')}
      ${kpiCompact('Onboarding NPS','41','+6','users','#7856d8','#f1edfb')}
    </section>
    <section class="section-grid">
      <article class="card"><div class="card-header"><div class="card-title"><h2>Activatiefunnel</h2><p>Van account naar geactiveerde klant · 4.128 cohorts</p></div><span class="tiny-pill">Afgelopen 90 dagen</span></div><div class="funnel">${funnel.map(([label,percent,width],i)=>`<div class="funnel-step" style="--width:${width}%"><strong>${label}</strong><small>${percent}${i?' · '+(Math.round(parseInt(funnel[i-1][1])-parseInt(percent)))+'% drop-off':''}</small></div>`).join('')}</div></article>
      <article class="card"><div class="card-header"><div class="card-title"><h2>Afhaakpunten</h2><p>Flowstappen met de hoogste frictie</p></div></div><div class="trend-list">${[problems[0],problems[6],problems[1],problems[4],problems[9]].map((p,i)=>`<div class="trend-row" data-open-problem="${p.id}" style="grid-template-columns:20px 1fr 50px"><span class="trend-rank">${i+1}</span><div class="trend-label"><strong>${p.title}</strong><small>${Math.round(16-i*1.8)}% drop-off · ${p.customers} klanten</small></div>${trendPill(p.trend)}</div>`).join('')}</div></article>
    </section>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:5px 0 13px"><div class="card-title"><h2>Activatie per klantpersona</h2><p>Waar behoefte en begeleiding verschillen</p></div></div>
    <section class="persona-grid">${personas.map(p=>`<article class="persona"><div class="persona-icon" style="--tint:${p[5]};--accent:${p[4]}">${p[6]}</div><h3>${p[0]}</h3><p><strong>${p[1]}</strong> · ${p[2]}</p><div style="display:flex;justify-content:space-between;font-size:9px;color:var(--muted)"><span>Activatie na 30 dagen</span><strong style="color:${p[4]}">${p[3]}%</strong></div><div class="persona-progress"><i style="--accent:${p[4]};width:${p[3]}%"></i></div></article>`).join('')}</section>`;
  document.getElementById('onboarding-advice').addEventListener('click',()=>openProblemModal(problems[0],'insights'));
  document.getElementById('onboarding-product').addEventListener('change',e=>{
    const product=e.target.value;
    document.querySelector('.page-header p').textContent=`${product==='all'?'Alle producten':product}: onboardinggedrag en activatie over de afgelopen 90 dagen.`;
    toast('Analyse gefilterd',product==='all'?'Alle productcohorten worden weergegeven.':`${product}-cohorten worden weergegeven.`);
  });
}

function renderAIInsights() {
  const insights=problems.slice().sort((a,b)=>b.score-a.score).slice(0,9);
  document.getElementById('app').innerHTML=`
    ${pageHeader('AI Insights','Samengevatte patronen over Entrepreneurs en Accountants, gemaakt door Pulse AI.',`<button class="btn" data-action="refresh">${svg('refresh')} Vernieuw inzichten</button><button class="btn btn-primary" id="insights-chat">${svg('spark')} Vraag Pulse AI</button>`)}
    <section class="ai-summary">
      <div><div class="summary-eyebrow"><span></span> Cross-domein intelligentie</div><h2>Entrepreneurs zoeken eenvoud. Accountants zoeken schaal en controle.</h2><p>Entrepreneurs geven +31% meer signalen over onboarding en goedkeuring. Accountants vragen vooral om portfolio-overzicht, complianceautomation en multi-client reporting.</p><div class="summary-actions"><button class="btn btn-primary" data-action="open-roadmap">Open roadmapprioriteiten ${svg('arrow')}</button></div></div>
      <div class="summary-insights"><div class="summary-insight"><span class="insight-icon">${svg('users')}</span><div><small>Entrepreneurs</small><strong>Sterkste vraag: eenvoudiger starten en goedkeuren</strong></div><b>8 domeinen</b></div><div class="summary-insight"><span class="insight-icon">${svg('briefcase')}</span><div><small>Accountants</small><strong>Sterkste vraag: multi-client schaal en compliance</strong></div><b>5 domeinen</b></div></div>
    </section>
    <section class="signal-feed">${insights.map((p,i)=>`<article class="signal-card" data-open-problem="${p.id}"><div class="signal-card-top"><span class="source-icon" style="--source-color:#0057b8;--source-bg:#eaf3ff">${svg('spark')}</span><div><strong>Pulse AI Insight ${String(i+1).padStart(2,'0')}</strong><small>${p.product==='All'?'Cross-domein':p.product} · ${p.confidence}% confidence</small></div></div><h3>${i%3===0?'Beginnende frictie in ':i%3===1?'Snelle versnelling rond ':'Productkans in '}${p.title}</h3><p>${p.description}. De signalen uit ideeën, AI-vragen en support wijzen in dezelfde richting.</p><div class="signal-meta"><span>${svg('signal')} ${fmt(p.ideas+p.questions+p.support)} signalen</span><button class="explain-btn" data-action="explain" data-id="${p.id}">Why is this trending?</button>${trendPill(p.trend)}</div></article>`).join('')}</section>`;
  document.getElementById('insights-chat').addEventListener('click',openChat);
}

function renderKnowledgeHub() {
  const collections=[
    ['Domain Playbooks','Finance','Boekhouding, cashflow, betalingen en facturatie begrijpen vanuit klantgedrag.','chart'],
    ['Entrepreneurs Onboarding','Cross-domein','Actief maken, eerste waarde realiseren en afhaken voorkomen.','onboarding'],
    ['Accountants Playbook','Accounting Practice','Klantportfolio, reporting, compliance en advies in samenhang.','briefcase'],
    ['Manufacturing Guide','Manufacturing','BOM, werkorders, planning, voorraad en inkoop.','target'],
    ['Signal Taxonomy','Intelligence','Hoe ideeën, supportcases, vragen en gebruiksdata worden geclusterd.','signal'],
    ['Roadmap Methodology','Roadmap','AI-scores, confidence, impact en besluitvorming.','roadmap']
  ];
  document.getElementById('app').innerHTML=`
    ${pageHeader('Knowledge Hub','Gestructureerde playbooks, methodieken en domeinkennis voor productteams.',`<div class="search-field" style="min-width:260px">${svg('search')}<input id="knowledge-search" placeholder="Zoek in playbooks..."></div>`)}
    <section class="ai-summary" style="grid-template-columns:1fr 300px;margin-bottom:22px"><div><div class="summary-eyebrow"><span></span> Gedeeld productbegrip</div><h2>Van klanttaal naar consistente producttaal.</h2><p>Ontdek de oplossingsdomeinen, meetmethoden en interpretatiekaders achter PMpulse. Alle inhoud is opgebouwd uit twee jaar fictieve klantobservaties.</p></div><div class="summary-insights"><div class="summary-insight"><span class="insight-icon">${svg('book')}</span><div><small>Kennisbasis</small><strong>13 domeinen · 6 playbooks · 184 onderwerpen</strong></div></div></div></section>
    <div class="signal-feed" id="knowledge-list">${collections.map((c,i)=>`<article class="signal-card" data-knowledge-title="${c[0].toLowerCase()}"><div class="signal-card-top"><span class="source-icon" style="--source-color:${productMeta[c[1]]?.color||'#0057b8'};--source-bg:#edf5ff">${svg(c[3])}</span><div><strong>${c[1]}</strong><small>Bijgewerkt ${i+1} ${i?'dagen':'dag'} geleden</small></div></div><h3>${c[0]}</h3><p>${c[2]}</p><div class="signal-meta"><span>${svg('book')} Playbook</span><span>${svg('clock')} ${8+i*2} min lezen</span><button class="explain-btn" data-knowledge-open="${i}">Open playbook ${svg('arrow')}</button></div></article>`).join('')}</div>`;
  document.getElementById('knowledge-search').addEventListener('input',e=>{
    document.querySelectorAll('[data-knowledge-title]').forEach(card=>card.style.display=card.dataset.knowledgeTitle.includes(e.target.value.toLowerCase())?'':'none');
  });
  document.querySelectorAll('[data-knowledge-open]').forEach(button=>button.addEventListener('click',()=>{
    const c=collections[Number(button.dataset.knowledgeOpen)];
    modalShell(c[0],`${c[1]} · Product Intelligence Playbook`,[],`<div class="generated-page"><span class="eyebrow">Knowledge Hub</span><h1>${c[0]}</h1><p>${c[2]}</p><div class="generated-columns"><section><h3>Kernvragen</h3><ul><li>Welk klantgedrag is representative voor waarde?</li><li>Welke signalen wijzen op frictie of adoptiekans?</li><li>Welke klantgroep vraagt om een andere aanpak?</li></ul></section><section><h3>Signalen gebruiken</h3><ul><li>Combineer volume met trend en impact.</li><li>Valideer bronclusters en persona-overlap.</li><li>Gebruik confidence naast de AI-prioriteit.</li></ul></section><section><h3>Belangrijkste domeinen</h3><ul>${products.slice(0,6).map(p=>`<li>${p}: ${productMeta[p].description}</li>`).join('')}</ul></section><section><h3>Volgende stap</h3><ul><li>Open Roadmap Advisor voor onderbouwde initiatieven.</li><li>Gebruik Why is this trending? voor bronbewijs.</li><li>Bespreek impact met productmanagers en UX.</li></ul></section></div></div>`);
  }));
}

function modalShell(title, subtitle, tabs, body, active = 'insights') {
  document.getElementById('modal').innerHTML=`
    <header class="modal-header"><div><h2 id="modal-title">${title}</h2><p>${subtitle}</p></div><button class="icon-button" data-action="close-modal" aria-label="Sluit venster">${svg('x')}</button></header>
    ${tabs.length?`<nav class="tabs modal-tabs">${tabs.map(t=>`<button class="tab ${t[0]===active?'active':''}" data-modal-tab="${t[0]}">${t[1]}</button>`).join('')}</nav>`:''}
    <div class="modal-body">${body}</div>`;
  document.getElementById('modal-backdrop').hidden=false;
  if(!document.getElementById('journey-layer')?.hidden) document.getElementById('modal-backdrop').classList.add('journey-modal');
  document.body.style.overflow='hidden';
  document.querySelector('[data-action="close-modal"]').focus();
  localizeInterface(document.getElementById('modal'));
}
let activeModalProblem = null;
function openProblemModal(problem, tab = 'insights') {
  activeModalProblem=problem;
  const allEmails=exampleEmails(problem);
  let body='';
  if(tab==='insights') {
    body=`<div class="modal-summary"><strong>${svg('spark')} AI samenvatting</strong><p>${problem.description}. Het patroon is zichtbaar bij ${problem.customers} klanten en versnelt met ${Math.abs(problem.trend)}% ${problem.trend>=0?'per maand':'afname ten opzichte van vorige maand'}. Het sterkste bewijs komt uit ${problem.questions} vragen en ${problem.support} supportcases rond dezelfde workflow. Aanbevolen wordt om de flow te herschikken, expliciete status uit te leggen en proactieve begeleiding aan de zwaarst getroffen klantpersona's te testen.</p>    <button class="btn btn-sm" style="margin-top:13px;background:#fff;color:var(--blue);border-color:#fff" data-modal-tab="sources">${svg('eye')} Show Evidence</button></div>
      <div class="modal-stats"><div class="modal-stat"><small>Ideeën</small><strong>${fmt(problem.ideas)}</strong></div><div class="modal-stat"><small>AI-vragen</small><strong>${fmt(problem.questions)}</strong></div><div class="modal-stat"><small>Supportcases</small><strong>${fmt(problem.support)}</strong></div><div class="modal-stat"><small>Betrokken klanten</small><strong>${fmt(problem.customers)}</strong></div>${problem.usage?`<div class="modal-stat"><small>Gebruikerssessies</small><strong>${fmt(problem.usage)}</strong></div>`:''}</div>
      <div class="explanation-grid"><section><h3 style="font:700 13px 'Manrope';margin-top:0">Waarom deze trend?</h3><div class="breakdown"><div><span>Signaalvolume</span><b>${fmt(problem.ideas+problem.questions+problem.support)} bronnen</b></div><div><span>Recente groei</span><b>${pct(problem.trend)}</b></div><div><span>Productimpact</span><b>${problem.impact}</b></div><div><span>Meest geraakte persona's</span><b>${problem.id%2?'Groeiende MKB':'Finance Manager'}</b></div><div><span>Primaire producten</span><b>${problem.product==='All'?'Cross-product':problem.product}</b></div><div><span>Dataperiode</span><b>24 maanden</b></div></div></section><section class="confidence-panel"><h3>Vertrouwen van de analyse</h3><div class="confidence-large">${problem.confidence}% <div class="confidence-track"><i style="width:${problem.confidence}%;height:100%"></i></div></div><p>Pulse AI combineert semantische clustering, volumeverschuivingen en persona-overlap. De confidence is hoog doordat alle drie primaire bronnen dezelfde oorzaak aanwijzen.</p><span class="priority priority-${problem.impact.toLowerCase()}">${problem.impact}e roadmap-impact</span><div style="margin-top:16px">${miniChart(problem)}</div></section></div>`;
  } else if(tab==='sources') {
    body=`<p class="muted" style="font-size:11px;margin-top:0">Onderliggende signalen zijn uniform geclusterd en gededupliceerd. Selecteer een bron om realistische voorbeelden te bekijken.</p><div class="explanation-grid">
      <article class="card" style="box-shadow:none"><div class="card-header"><div class="card-title"><h3>${problem.ideas} ideevoorstellen</h3><p>Idea Board · gewicht door stemmen</p></div><span class="source-icon" style="--source-color:#168a68;--source-bg:#e9f7f1">${svg('bulb')}</span></div><div class="card-body"><ol style="padding-left:18px;margin:0;color:var(--muted);font-size:10px;line-height:1.8"><li>Maak het statusoverzicht per rol eenvoudiger.</li><li>Voeg een begeleide checklist toe voor ${problem.title.toLowerCase()}.</li><li>Toon welke actie de gebruiker als volgende moet doen.</li><li>Geef teambeheerders een proactief risico-overzicht.</li></ol><button class="btn btn-sm" style="margin-top:13px" data-open-signal-type="idea">Open 3.000 ideeën ${svg('arrow')}</button></div></article>
      <article class="card" style="box-shadow:none"><div class="card-header"><div class="card-title"><h3>${problem.support} supportcases</h3><p>Verkorte handleiding + caseanalyse</p></div><span class="source-icon" style="--source-color:#dd8420;--source-bg:#fff5e8">${svg('ticket')}</span></div><div class="card-body"><p style="font-size:10px;color:var(--muted)">Veel cases draaien om status, rolrechten of ontbrekende context. 61% wordt opgelost na één uitleg, maar 28% keert binnen 30 dagen terug.</p><div class="breakdown"><div><span>Eerste antwoordtijd</span><b>2u 14m</b></div><div><span>Repeat contacts</span><b>28%</b></div><div><span>Escalaties</span><b>14</b></div></div><button class="btn btn-sm" style="margin-top:13px" data-open-signal-type="support">Open 5.000 cases ${svg('arrow')}</button></div></article>
      <article class="card" style="grid-column:1/-1;box-shadow:none"><div class="card-header"><div class="card-title"><h3>${problem.questions} AI-vragen</h3><p>Cluster van natuurlijke taalvragen</p></div><span class="source-icon" style="--source-color:#7856d8;--source-bg:#f1edfb">${svg('message')}</span></div><div class="card-body">${questionList(problem,3)}</div></article>
      ${problem.usage?`<article class="card" style="box-shadow:none"><div class="card-header"><div class="card-title"><h3>${fmt(problem.usage)} gebruikssessies</h3><p>${problem.usageDrop>=0?'Daling':'Groei'} succesvolle flowvoltooiing: ${Math.abs(problem.usageDrop)}%</p></div><span class="source-icon" style="--source-color:#0057b8;--source-bg:#eaf3ff">${svg('chart')}</span></div><div class="card-body"><div class="breakdown"><div><span>Planningssessies</span><b>${fmt(problem.usage)}</b></div><div><span>Succesvolle sessies</span><b>${100-Math.abs(problem.usageDrop)}%</b></div><div><span>Gemiddeld herplannen</span><b>3,8 keer</b></div></div></div></article><article class="card" style="box-shadow:none"><div class="card-header"><div class="card-title"><h3>Klantmails als bewijs</h3><p>Directe stem van geraakte klanten</p></div><span class="source-icon" style="--source-color:#d05a78;--source-bg:#fff0f4">${svg('mail')}</span></div><div class="card-body"><p style="font-size:10px;color:var(--muted);white-space:pre-line">${exampleEmails(problem,1)[0].body}</p><button class="btn btn-sm" data-modal-tab="emails">Bekijk alle voorbeeldmails</button></div></article>`:''}</div>`;
  } else if(tab==='emails') {
    body=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:13px"><span class="muted" style="font-size:10px">10 representatieve klantmails uit ${fmt(problem.support)} cases</span><button class="btn btn-sm" id="copy-emails">${svg('mail')} Kopieer voorbeelden</button></div><div class="email-list">${allEmails.map(email=>`<article class="email-item"><h4>${email.subject}</h4><small>${email.company} · Klantmail</small><p>${email.body}</p></article>`).join('')}</div>`;
  } else {
    body=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:13px"><span class="muted" style="font-size:10px">250 representatieve voorbeelden uit ${fmt(problem.questions)} gestelde agentvragen</span><button class="btn btn-sm" data-open-signal-type="question">Bekijk 10.000 vragen</button></div>${questionList(problem,250)}`;
  }
  modalShell(problem.title,`${productTags(problem.product)} · ${fmt(problem.ideas+problem.questions+problem.support)} gerelateerde signalen`,[
    ['insights','AI Samenvatting'],['sources','Show Evidence'],['emails','Voorbeeldmails'],['questions','AI Agent Vragen']
  ],body,tab);
  document.getElementById('copy-emails')?.addEventListener('click',()=>{navigator.clipboard?.writeText(allEmails.map(e=>`${e.subject}\n${e.body}`).join('\n\n---\n\n'));toast('Voorbeelden gekopieerd','De tien klantmails staan op het klembord.');});
}

function questionList(problem, count=10) {
  const base=[
    ...(problem.product==='Manufacturing'&&problem.title.includes('Werkorderplanning')?['Hoe plan ik meerdere werkorders tegelijk?','Waarom verschuift mijn planning automatisch?','Hoe bereken ik capaciteit?','Welke functie helpt mij met meerdere productielijnen?']:[]),
    `Hoe los ik dit op bij ${problem.title.toLowerCase()}?`,
    `Waarom zien mijn collega’s niet dezelfde status bij ${problem.title.toLowerCase()}?`,
    `Kan ik ${problem.title.toLowerCase()} in één keer voor het hele team instellen?`,
    `Welke rol heb ik nodig om ${problem.title.toLowerCase()} aan te passen?`,
    `Waar vind ik een uitleg over ${problem.title.toLowerCase()}?`,
    `Waarom wordt mijn wijziging in ${problem.title.toLowerCase()} nog niet getoond?`,
    `Hoe voorkom ik een fout bij ${problem.title.toLowerCase()}?`,
    `Bestaat er een bulkactie voor ${problem.title.toLowerCase()}?`,
    `Hoe deel ik een rapport over ${problem.title.toLowerCase()}?`,
    `Wat is de beste werkwijze voor ${problem.title.toLowerCase()}?`,
    ...questionTemplates
  ];
  return `<div class="question-list">${Array.from({length:count},(_,i)=>`<article class="question-item"><span class="source-icon" style="--source-color:#7856d8;--source-bg:#f1edfb">AI</span><p>“${base[i%base.length]}”<small style="display:block;margin-top:4px">${personas[i%personas.length][0]} · ${products[i%products.length]} · ${i+1} ${i%3===0?'uur':'dagen'} geleden</small></p><button data-copy-question="${i}">kopieer</button></article>`).join('')}</div>`;
}

function generateProductPage(product) {
  const key=productMeta[product] ? product : productName(product);
  const p=productMeta[key]||productMeta.Expenses;
  const related=key==='Manufacturing'?getDomainProblems(key).slice(0,3):problems.filter(x=>x.product===key||x.product==='All').slice(0,3);
  const isManufacturing=key==='Manufacturing';
  modalShell(isManufacturing?'Product Opportunity Report — Manufacturing':`${key} productpagina genereren`, 'Gegenereerd met Pulse AI uit de actuele customer intelligence',[],`
    <div class="generated-page">
      <span class="eyebrow">${isManufacturing?'Product Opportunity Report · Concept':'AI-Gegenereerde productpagina'}</span>
      <h1>${isManufacturing?'Manufacturing Planning Assistant':'PMpulse '+key+': meer grip, minder handwerk'}</h1>
      <p>${p.description} Built around customer evidence from ${fmt(p.users)} active users, ${fmt(p.questions)} recent AI questions and ${fmt(p.support)} support interactions.</p>
      <div style="display:flex;gap:10px;margin:17px 0 5px"><span class="tiny-pill">${p.score}/100 health score</span><span class="tiny-pill">${pct(p.trend)} adoptiegroei</span><span class="tiny-pill">${p.ideas} ideeën</span></div>
      <div class="generated-columns">
        <section><h3>Probleembeschrijving</h3><p>${isManufacturing?'Klanten ervaren niet het werkorder zelf als probleem, maar capaciteit en handmatig herplannen. 73% van de signalen verwijst naar planningsoptimalisatie.':'Het grootste klantprobleem wordt gedragen door meerdere onafhankelijke signaalbronnen.'}</p><ul>${related.map(x=>`<li>${x.description} (${x.trend>0?'+':''}${x.trend}%)</li>`).join('')}</ul></section>
        <section><h3>Bewijsmateriaal</h3><ul><li>${isManufacturing?'127 ideeën, 382 AI-vragen en 48 supportcases':`${p.ideas} ideeën, ${p.questions} AI-vragen`}</li><li>${isManufacturing?'16.000 productiesessies; 14% minder succesvolle planningen':fmt(p.users)+' actieve gebruikers'}</li><li>${isManufacturing?'89% AI confidence en 86 betrokken klanten':'Cross-bron validatie uitgevoerd'}</li></ul></section>
        <section><h3>Opkomende trends</h3><ul>${related.map(x=>`<li>${x.title}: ${x.ideas+x.support+x.questions} gerelateerde signalen</li>`).join('')}</ul></section>
        <section><h3>Klantsegmenten</h3><ul><li>Groeiende MKB-productie: hoogste planningsfrictie</li><li>Middelgrote organisaties: meerdere lijnen en scenarios</li><li>Geavanceerde planners: sterke vraag naar capaciteitsadvies</li></ul></section>
        <section><h3>Roadmap voorstel</h3><ul><li>${isManufacturing?'Manufacturing Planning Assistant met capaciteitsconflicten en scenarioherplanning':'Vereenvoudig de eerste configuratie.'}</li><li>Toon de impact vóór het verplaatsen van een werkorder.</li><li>Start met 12 designpartners en meet succesratio.</li></ul></section>
        <section><h3>ROI indicatie</h3><ul><li>Verwachte besparing: 2,5 uur per planner per week</li><li>18% minder handmatige herplanningen</li><li>Geschatte jaarlijkse waarde: €1,8M</li><li>Terugverdientijd: 6–9 maanden</li></ul></section>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:20px"><button class="btn" data-action="close-modal">Sluiten</button><button class="btn" data-action="explain" data-id="${isManufacturing?related[0].id:1}">${svg('eye')} Show Evidence</button><button class="btn btn-primary" id="copy-product-page">${svg('download')} ${isManufacturing?'Kopieer opportunity report':'Kopieer pagina-HTML'}</button></div>
    </div>`);
  document.getElementById('copy-product-page').addEventListener('click',()=>{navigator.clipboard?.writeText(document.querySelector('.generated-page').innerText);toast('Productpagina gekopieerd','De inhoud staat klaar voor uw CMS.');});
}
function closeModal() {
  document.getElementById('modal-backdrop').hidden=true;
  document.getElementById('modal-backdrop').classList.remove('journey-modal');
  document.getElementById('modal-backdrop').classList.remove('welcome-backdrop');
  document.getElementById('modal').classList.remove('welcome-modal');
  document.body.style.overflow='';
  activeModalProblem=null;
}
function showWelcomeModal(){
  const english=currentLanguage==='en';
  modalShell(english?'Welcome to PMpulse':'Welkom bij PMpulse','Customer Intelligence workspace',[],`
    <div class="welcome-hero">
      <span class="welcome-logo">${svg('signal')}</span>
      <span class="welcome-kicker">${english?'PMpulse is ready':'PMpulse is klaar'}</span>
      <h1>${english?'Good morning Thom.':'Goedemorgen Thom.'}</h1>
      <p>${english?'Your dashboard has been updated with the latest customer questions, trends, evidence and roadmap priorities. PMpulse found 14 important signals that deserve attention today.':'Uw dashboard is bijgewerkt met de nieuwste klantvragen, trends, evidence en roadmapprioriteiten. PMpulse heeft 14 belangrijke signalen gevonden die vandaag aandacht verdienen.'}</p>
      <div class="welcome-highlights">
        <div><strong>17.452</strong><span>${english?'customer signals':'klantsignalen'}</span></div>
        <div><strong>14</strong><span>${english?'important insights':'belangrijke inzichten'}</span></div>
        <div><strong>13</strong><span>${english?'active domains':'domeinen actief'}</span></div>
      </div>
      <div class="welcome-actions">
        <button class="btn btn-primary" data-action="close-modal">${english?'Start on Dashboard':'Start op Dashboard'} ${svg('arrow')}</button>
        <button class="btn" id="welcome-journey">${svg('target')} ${english?'View Mark walkthrough':'Bekijk walkthrough Mark'}</button>
      </div>
    </div>`);
  document.getElementById('modal-backdrop').classList.add('welcome-backdrop');
  document.getElementById('modal').classList.add('welcome-modal');
  document.getElementById('welcome-journey').addEventListener('click',()=>{closeModal();startJourney();});
}

const cannedAnswers = {
  problems: '<strong>De drie grootste klantproblemen nu</strong><br>1. <b>Expense onboarding</b> groeit 43% en raakt 72 klanten.<br>2. <b>Declaratiegoedkeuring</b> groeit 37%, met 512 AI-vragen en 83 supportcases.<br>3. <b>Activiteitenlog in CRM</b> groeit 34% door behoefte aan betere filters.<br><br>Pulse AI scoort onboarding het hoogst omdat drie bronnen tegelijk stijgen.',
  onboarding: 'Pulse AI adviseert <strong>Expense Onboarding te verbeteren</strong> omdat support 47% groeide, AI-vragen 53% stijgen en activatie 12% daalt. De oorzaak is vooral onduidelijkheid over rollen, goedkeuring en de eerstvolgende actie. Een begeleide configuratiechecklist kan de activatie naar verwachting met 8,4% verhogen.',
  trends: '<strong>De snelst stijgende onderwerpen</strong><br>• Expense Onboarding: +43%<br>• Declaratiegoedkeuring: +37%<br>• Activiteitenlog: +34%<br>• CSV-import medewerkers: +31%<br>• Bankreconciliatie: +28%<br><br>Deze onderwerpen hebben ook een stijgende vraag uit ten minste twee onafhankelijke bronnen.',
  adoption: '<strong>HR heeft de hoogste productadoptie</strong> met een health score van 92 en 19% groei. Finance volgt met 143.000 actieve gebruikers en score 88. Expense heeft de meeste AI-vragen (4.332) en dus een duidelijke behoefte aan onboardingverbetering.',
  expense: '<strong>Expense heeft health score 86.</strong> Er zijn 125.000 actieve gebruikers, 4.332 AI-vragen, 682 supportcases en 412 ideeën deze maand. De twee grootste frictiepunten zijn onboarding en declaratiegoedkeuring. Ik adviseer om de eerste 30-minuten setup te vereenvoudigen.',
  default: 'Op basis van de actuele 17.452 signalen zie ik dat onboarding, goedkeuringsflows en statusduidelijkheid de meeste frictie veroorzaken. Vraag gerust om een specifiek product, klantprobleem of onderwerp; ik vergelijk volume, trend, impact en confidence voor u.'
};
function detectAgentDomain(query){
  const q=query.toLowerCase();
  const exactMatch=products.find(product=>q.includes(product.toLowerCase())||product.toLowerCase().split(' ').every(word=>q.includes(word)));
  if(exactMatch)return exactMatch;
  const route=location.hash.split('/')[1];
  if(route){
    const routed=productName(route);
    if(productMeta[routed])return routed;
  }
  return agentRoleProfiles[currentAgentRole]?.domain || 'Manufacturing';
}
function enhancedAgentAnswer(query){
  const role=agentRoleProfiles[currentAgentRole]||agentRoleProfiles.cpo;
  const domain=detectAgentDomain(query);
  const meta=productMeta[domain]||productMeta.Manufacturing;
  const candidates=domain?getDomainProblems(domain):problems;
  const top=candidates.slice().sort((a,b)=>b.score-a.score)[0];
  const second=candidates.slice().sort((a,b)=>b.trend-a.trend)[0];
  const evidence=top?top.ideas+top.questions+top.support:0;
  const confidence=top?.confidence||meta.score;
  const domainName=domain=== 'Accounting Practice'?'Practice Management':domain;
  const asksRoadmap=/roadmap|advies|aanbevel|item|priorit/i.test(query);
  const asksAdoption=/adoptie|gebruik|actief/i.test(query);
  const asksEvidence=/bewijs|evidence|waarom|betrouw|bron/i.test(query);
  const action=asksRoadmap
    ? (currentLanguage==='nl'?`Prioriteer “${domain==='Manufacturing'?'Manufacturing Planning Assistant':'Vereenvoudig '+(meta.areas?.[0]||domain)}” als eerstvolgende initiatief.`:`Prioritize “${domain==='Manufacturing'?'Manufacturing Planning Assistant':'Simplify '+(meta.areas?.[0]||domain)}” as the next initiative.`)
    : asksAdoption
      ? (currentLanguage==='nl'?`Verhoog adoptie door de frictie rond ${top?.title.toLowerCase()} eerst op te lossen en daarna de activatiecohort te meten.`:`Increase adoption by first solving friction around ${top?.title.toLowerCase()} and then measuring the activation cohort.`)
      : (currentLanguage==='en'?`Focus now on ${top?.title} and validate the recommendation with the affected customer cohort.`:`Focus nu op ${top?.title} en valideer de aanbeveling met de geraakte klantcohort.`);
  const nl=currentLanguage==='nl';
  const metricLine=nl
    ? `Health ${meta.score}/100 · ${fmt(meta.active)} actieve gebruikers · ${fmt(meta.questions)} AI-vragen · ${meta.support} supportcases · ${pct(meta.trend)} trend.`
    : `Health ${meta.score}/100 · ${fmt(meta.active)} active users · ${fmt(meta.questions)} AI questions · ${meta.support} support cases · ${pct(meta.trend)} trend.`;
  const evidenceLine=nl
    ? `${top?.title} wordt gedragen door ${top?.ideas||0} ideeën, ${fmt(top?.questions||0)} AI-vragen en ${top?.support||0} supportcases (${confidence}% confidence).`
    : `${top?.title} is supported by ${top?.ideas||0} ideas, ${fmt(top?.questions||0)} AI questions and ${top?.support||0} support cases (${confidence}% confidence).`;
  const roleLine=nl
    ? `Ik beantwoord dit vanuit het perspectief van <strong>${role.label}</strong>, met aandacht voor ${role.lens}.`
    : `I answer this from the perspective of a <strong>${role.label}</strong>, focusing on ${role.lens}.`;
  const level=Number(currentAgentLevel);
  if(level===1)return nl
    ? `<strong>${role.label} · ${domainName}</strong><br>${action}`
    : `<strong>${role.label} · ${domainName}</strong><br>${action}`;
  if(level===2)return nl
    ? `<strong>${domainName}: direct advies</strong><br>${roleLine}<br><br>${action}<br><br><strong>Eerstvolgende stappen</strong><br>1. Valideer met ${top?.customers||40} geraakte klanten.<br>2. Richt één meetbare cohort in.<br>3. Deel de Show Evidence-link met product en development.`
    : `<strong>${domainName}: direct advice</strong><br>${roleLine}<br><br>${action}<br><br><strong>Next steps</strong><br>1. Validate with ${top?.customers||40} affected customers.<br>2. Create one measurable cohort.<br>3. Share the Show Evidence link with product and development.`;
  if(level===3)return nl
    ? `<strong>${domainName}: analyse</strong><br>${roleLine}<br><br>${metricLine}<br>${evidenceLine}<br><br><strong>Conclusie</strong><br>${action}<br><br><strong>Sterkste indicator</strong><br>${second?.title||top?.title} groeit met ${pct(second?.trend||top?.trend||0)} en bevestigt de richting.`
    : `<strong>${domainName}: analysis</strong><br>${roleLine}<br><br>${metricLine}<br>${evidenceLine}<br><br><strong>Conclusion</strong><br>${action}<br><br><strong>Strongest indicator</strong><br>${second?.title||top?.title} grows ${pct(second?.trend||top?.trend||0)} and confirms the direction.`;
  if(level===4)return nl
    ? `<strong>${domainName}: strategische duiding</strong><br>${roleLine}<br><br><strong>Signaal</strong><br>${evidenceLine} ${metricLine}<br><br><strong>Kans</strong><br>${action}<br><br><strong>Roadmaprichting</strong><br>• Verwijder de grootste frictie in de eerste workflow.<br>• Valideer met een designpartnercohort van 12 klanten.<br>• Meet activatie, supportdruk en time-to-value binnen 30 dagen.<br><br><strong>Risico</strong><br>Niet sneller bouwen, maar eerst bronoverlap en persona-overlap bevestigen.`
    : `<strong>${domainName}: strategic interpretation</strong><br>${roleLine}<br><br><strong>Signal</strong><br>${evidenceLine} ${metricLine}<br><br><strong>Opportunity</strong><br>${action}<br><br><strong>Roadmap direction</strong><br>• Remove the largest friction in the first workflow.<br>• Validate with a 12-customer design partner cohort.<br>• Measure activation, support load and time-to-value within 30 days.<br><br><strong>Risk</strong><br>Do not build faster; first confirm source and persona overlap.`;
  return nl
    ? `<strong>Executive besluitvoorstel · ${domainName}</strong><br>${roleLine}<br><br><strong>Besluit</strong><br>${action}<br><br><strong>Bewijs</strong><br>${fmt(evidence)} onderliggende signalen · ${top?.customers||0} betrokken klanten · ${confidence}% confidence.<br><br><strong>Verwachte waarde</strong><br>Hogere activatie, minder supportdruk en een eenvoudiger investeringsverhaal voor CPO, MT en development.<br><br><strong>Vraag aan het MT</strong><br>Keur een discovery-sprint goed met ${meta.areas?.[0]||domain}, laat development de technische randvoorwaarden toetsen en rapporteer binnen vier weken met Show Evidence.`
    : `<strong>Executive decision proposal · ${domainName}</strong><br>${roleLine}<br><br><strong>Decision</strong><br>${action}<br><br><strong>Evidence</strong><br>${fmt(evidence)} underlying signals · ${top?.customers||0} affected customers · ${confidence}% confidence.<br><br><strong>Expected value</strong><br>Higher activation, lower support load and a clearer investment story for the CPO, leadership and development.<br><br><strong>Ask to leadership</strong><br>Approve a discovery sprint for ${meta.areas?.[0]||domain}, validate technical constraints with development and report within four weeks using Show Evidence.`;
}
function answerChat(text) {
  const roleAwareAnswer=enhancedAgentAnswer(text);
  if(roleAwareAnswer)return roleAwareAnswer;
  if(currentLanguage==='en'){
    const q=text.toLowerCase();
    if(q.includes('onboarding')) return '<strong>Improve onboarding first.</strong><br>Support requests rose 47%, AI questions 53%, while activation fell 12%. The core causes are unclear roles, approvals and the next action. A guided checklist could increase activation by an estimated 8.4%.';
    if(q.includes('trend')||q.includes('fastest')||q.includes('rising')) return '<strong>Fastest-rising topics</strong><br>• Expenses onboarding: +43%<br>• Expense approval: +37%<br>• CRM activity log: +34%<br>• Employee CSV import: +31%<br>• Bank reconciliation: +28%';
    if(q.includes('adoption')||q.includes('highest')) return '<strong>HR has the strongest adoption profile</strong>, with a health score of 92 and 19% growth. Finance follows with 143,000 active users. Expenses receives the most AI questions and should prioritize onboarding.';
    if(q.includes('problem')||q.includes('important')||q.includes('priority')) return '<strong>The three largest customer problems now</strong><br>1. Expenses onboarding (+43%, 72 customers)<br>2. Expense approval (+37%, 89 customers)<br>3. CRM activity log (+34%, 48 customers)<br><br>Onboarding ranks first because three independent sources accelerate together.';
    for(const p of Object.keys(productMeta)) if(q.includes(p.toLowerCase())){const m=productMeta[p];return `<strong>${p} summary</strong><br>Health ${m.score}/100, ${fmt(m.active)} active users, ${fmt(m.questions)} AI questions and ${m.support} support cases. Adoption changed ${pct(m.trend)}. ${m.description}`;}
    return '<strong>Current portfolio view</strong><br>Onboarding, approval flows and status clarity create the most friction. Ask about a domain, customer problem, trend, recommendation or adoption level and I will compare volume, trend, impact and confidence.';
  }
  const q=text.toLowerCase();
  if(q.includes('waarom')&&(q.includes('onboarding')||q.includes('advis'))) return cannedAnswers.onboarding;
  if(q.includes('trend')||q.includes('stijg')||q.includes('snelst')) return cannedAnswers.trends;
  if(q.includes('adoptie')||q.includes('hoogste')) return cannedAnswers.adoption;
  if(q.includes('expense')) return cannedAnswers.expense;
  for(const p of Object.keys(productMeta)) if(q.includes(p.toLowerCase())) {
    const meta=productMeta[p];return `<strong>${p} samenvatting</strong><br>Health ${meta.score}/100, ${fmt(meta.users)} actieve gebruikers, ${fmt(meta.questions)} AI-vragen en ${meta.support} supportcases. Adoptie veranderde ${pct(meta.trend)}. ${problems.find(x=>x.product===p)?.description || 'Klantverwachtingen zijn stabiel.'}`;
  }
  if(q.includes('proble')||q.includes('belangrijk')||q.includes('priorit')) return cannedAnswers.problems;
  return cannedAnswers.default;
}
function openChat() {
  const panel=document.getElementById('chat-panel');
  panel.classList.add('open');
  document.body.classList.add('agent-docked');
  document.getElementById('agent-toggle').classList.add('active');
  document.getElementById('chat-input').focus();
  if(!document.querySelector('.chat-message')) {
    document.getElementById('chat-messages').innerHTML=currentLanguage==='en' ? `<div class="chat-message ai agent-welcome"><span class="agent-welcome-glyph">✦</span><strong>Hello! I am Pulse Agent.</strong><p>I have 17,452 recent customer signals available. Ask me about trends, problems, evidence or roadmap priorities.</p></div>` : `<div class="chat-message ai agent-welcome"><span class="agent-welcome-glyph">✦</span><strong>Hallo! Ik ben Pulse Agent.</strong><p>Ik heb 17.452 recente klantsignalen beschikbaar. Vraag naar trends, klantproblemen, bewijs of roadmapprioriteiten.</p></div>`;
    const roleSuggestions={
      cpo:['Welke roadmapitems adviseer je?','Grootste klantproblemen?','Welke producten hebben hoogste impact?','Toon bewijs.'],
      accountant:['Welke compliance-risico’s zijn het grootst?','Welke rapportagevragen stijgen?','Hoe wordt multi-client beheer gebruikt?','Toon bewijs.'],
      payroll:['Wat blokkeert salarisverwerking?','Welke deadlines veroorzaken support?','Welke payroll-verbetering adviseer je?','Toon bewijs.'],
      hr:['Welke HR-processen groeien het snelst?','Wat blokkeert HR-adoptie?','Welke performance-verbetering adviseer je?','Toon bewijs.'],
      finance:['Welke cashflow- en factuurproblemen stijgen?','Waar ervaren klanten frictie?','Welke finance-roadmap adviseer je?','Toon bewijs.'],
      crm:['Welke salestrends zie je?','Wat blokkeert offerte-adoptie?','Welke CRM-roadmap adviseer je?','Toon bewijs.'],
      projects:['Welke project- en urenproblemen stijgen?','Waar gaat marge verloren?','Welke projects-roadmap adviseer je?','Toon bewijs.'],
      expenses:['Waarom stijgen goedkeuringsvragen?','Wat blokkeert onboarding?','Welke expense-roadmap adviseer je?','Toon bewijs.'],
      manufacturing:['Welke productieproblemen stijgen het snelst?','Waarom adviseren jullie een Planning Assistant?','Welke planners worden geraakt?','Toon bewijs.'],
      commerce:['Welke orderproblemen stijgen?','Waar lekt commerce-adoptie?','Welke commerce-roadmap adviseer je?','Toon bewijs.']
    };
    const suggestions=currentLanguage==='en'
      ? ['Which roadmap items should lead?','Largest domain problems?','Where is adoption strongest?','Show evidence.']
      : (roleSuggestions[currentAgentRole]||roleSuggestions.cpo);
    document.getElementById('chat-suggestions').innerHTML=suggestions.map(q=>`<button>${q}</button>`).join('');
  }
  localizeInterface(document.getElementById('chat-panel'));
}
function closeChat(){
  document.getElementById('chat-panel').classList.remove('open');
  document.body.classList.remove('agent-docked');
  document.getElementById('agent-toggle').classList.remove('active');
}
async function sendChat(value) {
  const input=document.getElementById('chat-input');
  const text=(value||input.value).trim();
  if(!text)return;
  input.value='';
  const messages=document.getElementById('chat-messages');
  messages.insertAdjacentHTML('beforeend',`<div class="chat-message user">${text}</div>`);
  messages.insertAdjacentHTML('beforeend','<div class="chat-message ai" id="typing">Pulse AI analyseert...</div>');
  messages.scrollTop=messages.scrollHeight;
  await sleep(480);
  document.getElementById('typing')?.remove();
  messages.insertAdjacentHTML('beforeend',`<div class="chat-message ai">${answerChat(text)}</div>`);
  messages.scrollTop=messages.scrollHeight;
}

let journeyIndex=0;
let activeJourneyTarget=null;
const journeySteps=[
  {
    time:'08:00', title:'Open Dashboard', target:()=>document.querySelector('.ai-summary'), hash:'#dashboard',
    text:'Mark de Jong, Senior Product Manager Manufacturing, opent PMpulse. Eén cockpit toont de belangrijkste signalen, prioriteiten en kansen zonder losse rapporten of tabbladen.',
    en:'Mark de Jong, Senior Product Manager Manufacturing, opens PMpulse. One cockpit shows the most important signals, priorities and opportunities without disconnected reports or tabs.'
  },
  {
    time:'08:03', title:'Domeinnavigatie', target:()=>document.querySelector('#exact-mega-menu .mega-menu-columns section:last-child')||document.getElementById('exact-mega-menu'), hash:'#dashboard', mega:true,
    text:'Mark navigeert via Entrepreneurs rechtstreeks naar Finance, HR, Projects, Expenses, Manufacturing en Commerce. De portal spreekt de taal van productdomeinen, niet van losse tools.',
    en:'Mark navigates through Entrepreneurs directly to Finance, HR, Projects, Expenses, Manufacturing and Commerce. The portal speaks the language of product domains, not disconnected tools.'
  },
  {
    time:'08:06', title:'Zoek & vind', target:()=>document.getElementById('search-popover'), hash:'#dashboard', search:true,
    text:'Met globale zoek vindt Mark meteen Manufacturing, werkorderplanning en alle onderliggende signalen. Eén vraag brengt hem zonder handmatig filterschillen naar het juiste bewijs.',
    en:'Global search immediately brings Mark to Manufacturing, work order planning and all underlying signals. One query takes him to the evidence without manually rebuilding filters.'
  },
  {
    time:'08:09', title:'Trend Analyse', target:()=>document.querySelectorAll('#app .section-grid')[0]?.querySelectorAll('.card')[1], hash:'#product/manufacturing',
    text:'Werkorderplanning stijgt met 37%. De trend valt op omdat ideeën, supportvragen, AI-vragen én de afname in succesvolle planningssessies dezelfde richting laten zien.',
    en:'Work order planning rises 37%. The trend stands out because ideas, support, AI questions and a decline in successful planning sessions all point in the same direction.'
  },
  {
    time:'08:12', title:'Klantbewijs', target:()=>document.querySelector('#modal .explanation-grid .card')||document.getElementById('modal'), hash:'#product/manufacturing', evidence:true,
    text:'Show Evidence koppelt 127 ideeën, 48 supportcases, 382 AI-vragen, 16.000 gebruikssessies en echte klantmails rechtstreeks aan de conclusie.',
    en:'Show Evidence connects 127 ideas, 48 support cases, 382 AI questions, 16,000 usage sessions and customer emails directly to the conclusion.'
  },
  {
    time:'08:17', title:'Vraag Pulse Agent', target:()=>document.getElementById('chat-panel'), hash:'#product/manufacturing', agent:true,
    text:'Mark vraagt Pulse Agent welke roadmapitems voorgaan. De agent combineert PMpulse-context, trends en bewijs tot een direct antwoord — zonder promptkennis of extra export.',
    en:'Mark asks Pulse Agent which roadmap items should lead. The agent combines PMpulse context, trends and evidence into a direct answer without prompt expertise or exports.'
  },
  {
    time:'08:21', title:'AI Analyse', target:()=>document.querySelectorAll('#app .section-grid')[1]?.querySelector('.card'), hash:'#product/manufacturing',
    text:'Pulse AI concludeert: het probleem zit niet zozeer in werkorders, maar in capaciteit en herplanning. 73% van alle Manufacturing-signalen verwijst naar planningsoptimalisatie.',
    en:'Pulse AI concludes that the issue is capacity and replanning rather than work orders themselves. 73% of Manufacturing signals refer to planning optimization.'
  },
  {
    time:'08:25', title:'Roadmap Advies', target:()=>document.querySelector('#app .recommendation-list.card-body .recommendation'), hash:'#product/manufacturing',
    text:'Aanbeveling: Manufacturing Planning Assistant. Hoge impact en 89% confidence, onderbouwd met ideeën, AI-vragen, supportcases en 16.000 productiesessies.',
    en:'Recommendation: Manufacturing Planning Assistant. High impact and 89% confidence, supported by ideas, AI questions, support cases and 16,000 production sessions.'
  },
  {
    time:'08:28', title:'Databronnen & vertrouwen', target:()=>document.querySelector('#app .kpi-grid .kpi-card:nth-child(2)')||document.querySelector('#app .card'), hash:'#sources',
    text:'Mark controleert bronkwaliteit, laatste synchronisatie en traceerbaarheid. Zo blijft de route van een AI-aanbeveling tot de oorspronkelijke signaalbron controleerbaar.',
    en:'Mark validates source quality, latest synchronization and traceability. The path from AI recommendation to original source remains auditable.'
  },
  {
    time:'08:32', title:'Intelligence overzicht', target:()=>document.querySelector('#app .signal-feed .signal-card')||document.querySelector('#app .card'), hash:'#insights',
    text:'In AI Insights ziet Mark cross-domeinpatronen en samenhang die een individuele dashboardkaart niet toont. Dat maakt portfolio-keuzes en investeringen beter vergelijkbaar.',
    en:'AI Insights shows cross-domain patterns and relationships that one dashboard card cannot reveal. This makes portfolio choices and investments easier to compare.'
  },
  {
    time:'08:36', title:'Persoonlijke instellingen', target:()=>document.getElementById('profile-menu'), hash:'#dashboard', profile:true,
    text:'Taal, donkere modus en profielvoorkeuren blijven bewaard. PMpulse start hierdoor elke ochtend in de gewenste werkwijze, zonder opnieuw in te richten.',
    en:'Language, dark mode and profile preferences persist. PMpulse starts every morning in the preferred way of working without setup.'
  },
  {
    time:'08:40', title:'Product Opportunity Report', target:()=>document.querySelector('#modal .generated-columns section')||document.getElementById('modal'), hash:'#product/manufacturing', report:true,
    text:'Mark genereert een concept report voor CPO, MT en development: probleem, bewijs, trends, klantsegmenten, roadmap, impact en een ROI-indicatie van €1,8M.',
    en:'Mark generates a concept report for the CPO, leadership and development: problem, evidence, trends, customer segments, roadmap, impact and €1.8M annual value.'
  }
];
async function startJourney(index=0) {
  journeyIndex=Math.max(0,Math.min(index,journeySteps.length-1));
  document.body.classList.add('journey-active');
  document.getElementById('journey-layer').hidden=false;
  document.getElementById('journey-balloon').hidden=false;
  closeChat();
  await showJourneyStep(journeyIndex);
}
function setJourneyRoute(hash) {
  if(location.hash!==hash){
    location.hash=hash;
    return sleep(90);
  }
  return Promise.resolve();
}
async function showJourneyStep(index) {
  journeyIndex=index;
  document.querySelectorAll('.journey-highlight').forEach(el=>el.classList.remove('journey-highlight'));
  const step=journeySteps[index];
  await setJourneyRoute(step.hash);
  closeModal();
  closeMegaMenu();
  closeSearchPopover();
  if(!step.agent)closeChat();
  if(step.mega)toggleMegaMenu('entrepreneurs',document.getElementById('open-entrepreneurs'));
  if(step.search){
    openSearchPopover();
    document.getElementById('global-search').value='Werkorderplanning';
    searchGlobal('Werkorderplanning');
  }
  if(step.evidence)openProblemModal(getDomainProblems('Manufacturing')[0],'sources');
  if(step.report)generateProductPage('Manufacturing');
  if(step.agent){
    openChat();
    await sendChat('Welke roadmap items adviseer je voor Manufacturing?');
  }
  if(step.profile)toggleProfileMenu();
  await sleep(40);
  const target=step.target();
  if(!target)return finishJourney();
  target.classList.add('journey-highlight');
  const previousScrollBehavior=document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior='auto';
  target.scrollIntoView({block:'center',behavior:'auto'});
  document.documentElement.style.scrollBehavior=previousScrollBehavior;
  activeJourneyTarget=target;
  const balloon=document.getElementById('journey-balloon');
  const en=currentLanguage==='en';
  balloon.innerHTML=`
    <div class="journey-persona"><span class="avatar">MJ</span><div><strong>Mark de Jong</strong><small>Senior Product Manager Manufacturing</small></div><span class="journey-time">${step.time}</span></div>
    <div class="journey-progress">${journeySteps.map((_,i)=>`<i class="${i<=index?'active':''}"></i>`).join('')}</div>
    <span class="journey-step">${en?'Step':'Stap'} ${index+1} / ${journeySteps.length}</span>
    <h3>${step.title}</h3><p>${en?step.en:step.text}</p>
    <div class="journey-controls">${index?`<button class="btn btn-sm" id="journey-back">${en?'Back':'Vorige'}</button>`:'<span></span>'}<button class="btn btn-sm btn-ghost" id="journey-exit">${en?'Exit journey':'Journey sluiten'}</button><button class="btn btn-sm btn-primary" id="journey-next">${index===journeySteps.length-1?(en?'Finish':'Afronden'):(en?'Next':'Volgende')} ${svg('arrow')}</button></div>`;
  positionJourneyBalloon(target);
  document.getElementById('journey-back')?.addEventListener('click',()=>showJourneyStep(index-1));
  document.getElementById('journey-exit').addEventListener('click',finishJourney);
  document.getElementById('journey-next').addEventListener('click',()=>index===journeySteps.length-1?finishJourney():showJourneyStep(index+1));
  localizeInterface(balloon);
}
function positionJourneyBalloon(target) {
  const balloon=document.getElementById('journey-balloon');
  balloon.classList.remove('journey-compact');
  const width=Math.min(370,innerWidth-24);
  let height=balloon.offsetHeight;
  const margin=16;
  const clamp=(value,min,max)=>Math.max(min,Math.min(value,max));
  const fits=candidate=>candidate.left>=12&&candidate.left+width<=innerWidth-12&&candidate.top>=58&&candidate.top+height<=innerHeight-12;
  const candidatesFor=rect=>[
    {name:'right',left:rect.right+margin,top:rect.top+(rect.height-height)/2},
    {name:'left',left:rect.left-width-margin,top:rect.top+(rect.height-height)/2},
    {name:'bottom',left:rect.left+(rect.width-width)/2,top:rect.bottom+margin},
    {name:'top',left:rect.left+(rect.width-width)/2,top:rect.top-height-margin}
  ];
  let rect=target.getBoundingClientRect();
  let candidates=candidatesFor(rect);
  let selected=candidates.find(fits);
  if(!selected&&rect.width>innerWidth*.58&&!target.closest('.modal')){
    balloon.classList.add('journey-compact');
    height=balloon.offsetHeight;
    candidates=candidatesFor(rect);
    selected=candidates.find(fits);
  }
  if(!selected){
    const horizontalSpaceRight=innerWidth-rect.right;
    const horizontalSpaceLeft=rect.left;
    selected=horizontalSpaceRight>=horizontalSpaceLeft
      ? {left:innerWidth-width-12,top:clamp(rect.top,58,innerHeight-height-12)}
      : {left:12,top:clamp(rect.top,58,innerHeight-height-12)};
  }
  const left=selected.left;
  const top=selected.top;
  balloon.style.width=`${width}px`;
  balloon.style.left=`${left}px`;
  balloon.style.top=`${top}px`;
  balloon.dataset.placement=selected.name||'fallback';
}
function finishJourney() {
  activeJourneyTarget=null;
  document.body.classList.remove('journey-active');
  document.getElementById('journey-layer').hidden=true;
  document.getElementById('journey-balloon').hidden=true;
  document.querySelectorAll('.journey-highlight').forEach(el=>el.classList.remove('journey-highlight'));
  closeModal();
  closeMegaMenu();
  closeSearchPopover();
  closeProfileMenu();
  closeChat();
}
window.addEventListener('resize',()=>{if(activeJourneyTarget&&document.getElementById('journey-balloon').hidden===false)positionJourneyBalloon(activeJourneyTarget);});

function searchGlobal(query) {
  const el=document.getElementById('search-results');
  if(!query.trim()){el.classList.remove('open');return;}
  const q=query.toLowerCase();
  const results=[
    ...problems.filter(p=>`${p.title} ${p.description}`.toLowerCase().includes(q)).slice(0,5).map(p=>({type:'problem',id:p.id,title:p.title,sub:`Klantprobleem · ${p.product} · ${pct(p.trend)}`,icon:'problem'})),
    ...products.filter(p=>p.toLowerCase().includes(q)).map(p=>({type:'product',id:p,title:`PMpulse ${p}`,sub:'Productpagina · Customer intelligence',icon:'briefcase'})),
    ...['Dashboard','Roadmap Advisor','Onboarding Analyse','Customer Signals'].filter(p=>p.toLowerCase().includes(q)).map(p=>({type:'page',id:p,title:p,sub:'Navigatie',icon:'dashboard'}))
  ].slice(0,8);
  el.innerHTML=results.length?results.map(r=>`<button class="search-result" data-search-type="${r.type}" data-search-id="${r.id}"><span class="result-icon">${svg(r.icon)}</span><span style="flex:1"><strong style="font-size:11px">${r.title}</strong><small>${r.sub}</small></span>${svg('arrow')}</button>`).join(''):`<div class="empty-state" style="padding:25px"><strong>Geen resultaten</strong><p>Probeer een productnaam of onderwerp.</p></div>`;
  el.classList.add('open');
  localizeInterface(el);
}
function openSearchPopover(){
  closeMegaMenu();
  closeProfileMenu();
  const popover=document.getElementById('search-popover');
  popover.hidden=false;
  document.getElementById('search-toggle').classList.add('active');
  setTimeout(()=>document.getElementById('global-search').focus(),0);
}
function closeSearchPopover(){
  const popover=document.getElementById('search-popover');
  if(!popover)return;
  popover.hidden=true;
  document.getElementById('search-results').classList.remove('open');
  document.getElementById('search-toggle')?.classList.remove('active');
}
function toast(title,message) {
  const t=document.createElement('div');t.className='toast';t.innerHTML=`<strong>${title}</strong><p>${message}</p>`;
  document.getElementById('toasts').appendChild(t);
  setTimeout(()=>t.remove(),3700);
}
function exportInsights() {
  const rows = [
    ['Onderwerp','Product','Trend','Ideeën','AI-vragen','Supportcases','Klanten','Confidence','Impact'],
    ...problems.map(p => [p.title,p.product,`${p.trend}%`,p.ideas,p.questions,p.support,p.customers,`${p.confidence}%`,p.impact])
  ];
  const csv = '\ufeff' + rows.map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(';')).join('\r\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  link.download='pmpulse-customer-intelligence.csv';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  toast('Overzicht geëxporteerd','De CSV met twintig klantproblemen is gedownload.');
}
function closeSidebar(){document.getElementById('sidebar')?.classList.remove('open');}
const megaMenuData={
  entrepreneurs:[
    ['Finance & CRM',[['Finance','#product/finance'],['CRM','#product/crm']]],
    ['People & delivery',[['HR','#product/hr'],['Payroll','#product/payroll'],['Projects','#product/projects']]],
    ['Operations & Commerce',[['Expenses','#product/expenses'],['Manufacturing','#product/manufacturing'],['Commerce','#product/commerce']]]
  ],
  accountants:[
    ['Practice & clients',[['Practice Management','#product/accounting-practice'],['Client Management','#product/client-management']]],
    ['Control & reporting',[['Reporting','#product/reporting'],['Compliance','#product/compliance']]],
    ['Advisory',[['Advisory','#product/advisory']]]
  ],
  intelligence:[
    ['Signal analysis',[['Databronnen','#sources'],['Customer Signals','#signals'],['Trends','#trends']]],
    ['Decision support',[['Roadmap Advisor','#roadmap'],['AI Insights','#insights']]],
    ['Knowledge',[['Knowledge Hub','#knowledge']]]
  ]
};
const megaMenuLabels={
  entrepreneurs:['Entrepreneurs','Onze Entrepreneur-domeinen'],
  accountants:['Accountants','Onze Accountant-domeinen'],
  intelligence:['Intelligence','Signalen, inzichten en roadmapbesluitvorming']
};
function closeMegaMenu(){
  const menu=document.getElementById('exact-mega-menu');
  if(menu)menu.hidden=true;
  document.querySelectorAll('.exact-menu-trigger').forEach(button=>button.classList.remove('active'));
}
function toggleMegaMenu(kind,trigger){
  closeAppContextMenu();
  const menu=document.getElementById('exact-mega-menu');
  const reopening=!menu.hidden&&menu.dataset.kind===kind;
  closeMegaMenu();
  if(reopening)return;
  menu.dataset.kind=kind;
  const [menuTitle,menuSubtitle]=megaMenuLabels[kind];
  menu.innerHTML=`<div class="mega-menu-heading"><span>${menuTitle}</span><small>${menuSubtitle}</small><button class="icon-button" id="mega-menu-close" aria-label="Sluit menu">${svg('x')}</button></div><div class="mega-menu-columns" style="grid-template-columns:repeat(${megaMenuData[kind].length},minmax(180px,1fr))">${megaMenuData[kind].map(([title,items])=>`<section><h3>${title}</h3>${items.map(([label,href],i)=>href==='journey'?`<button class="mega-journey-link ${i===0?'mega-main-link':''}" type="button" data-mega-journey>${label}${svg('arrow')}</button>`:`<a href="${href}" class="${i===0?'mega-main-link':''}">${label}${i===0?svg('arrow'):''}</a>`).join('')}</section>`).join('')}</div>`;
  menu.hidden=false;
  trigger.classList.add('active');
  document.getElementById('mega-menu-close').addEventListener('click',closeMegaMenu);
}
function closeProfileMenu(){
  const menu=document.getElementById('profile-menu');
  if(menu)menu.hidden=true;
  document.getElementById('profile-button')?.classList.remove('active');
  document.getElementById('profile-button')?.setAttribute('aria-expanded','false');
}
function closeAppContextMenu(){
  const menu=document.getElementById('app-context-menu');
  if(menu)menu.hidden=true;
  document.getElementById('exact-context')?.classList.remove('active');
  document.getElementById('exact-context')?.setAttribute('aria-expanded','false');
}
function toggleAppContextMenu(){
  const menu=document.getElementById('app-context-menu');
  const reopening=!menu.hidden;
  closeMegaMenu();
  closeProfileMenu();
  closeAppContextMenu();
  closeSidebar();
  if(reopening)return;
  menu.hidden=false;
  document.getElementById('exact-context').classList.add('active');
  document.getElementById('exact-context').setAttribute('aria-expanded','true');
}
function toggleProfileMenu(){
  closeMegaMenu();
  closeAppContextMenu();
  closeSidebar();
  const menu=document.getElementById('profile-menu');
  menu.hidden=!menu.hidden;
  document.getElementById('profile-button').classList.toggle('active',!menu.hidden);
  document.getElementById('profile-button').setAttribute('aria-expanded',String(!menu.hidden));
}
function openProfileModal(settings=false){
  modalShell(settings?'Accountinstellingen':'Mijn profiel',settings?'Voorkeuren voor de PMpulse-werkruimte':'Persoonlijke gegevens en werkruimte',[],`
    <div class="profile-dialog">
      <section class="profile-dialog-identity"><div class="avatar profile-dialog-avatar">TF</div><div><h3>Thom Fielder</h3><p>Chief Product Officer</p><span class="tiny-pill">PMpulse workspace</span></div></section>
      <div class="generated-columns">
        <section><h3>Gebruikersgegevens</h3><ul><li>Naam: Thom Fielder</li><li>Rol: Chief Product Officer</li><li>Organisatie: PMpulse</li><li>Werkruimte: CPO Customer Intelligence</li></ul></section>
        <section><h3>Voorkeuren</h3><ul><li>Taal: ${currentLanguage==='nl'?'Nederlands':'English'}</li><li>Thema: ${currentTheme==='light'?'Licht':'Donker'}</li><li>Agentniveau: ${agentLevelLabels[currentAgentLevel][currentLanguage]}</li><li>Reageert als: ${agentRoleProfiles[currentAgentRole].label}</li><li>Agent: Gedockt</li></ul></section>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px"><button class="btn" data-action="close-modal">Sluiten</button><button class="btn btn-primary" id="save-profile-preferences">${svg('check')} Voorkeuren opslaan</button></div>
    </div>`);
  document.getElementById('save-profile-preferences').addEventListener('click',()=>{closeModal();toast('Voorkeuren opgeslagen','Uw taal, thema en agentinstelling zijn behouden.');});
}
function openLogoutModal(){
  modalShell('Uitloggen','Bevestig het beëindigen van deze demo sessie',[],`<div class="generated-page"><h2 style="margin-top:0">Demo sessie beëindigen?</h2><p>PMpulse gebruikt een fictieve omgeving zonder echte login. Er gaan geen klantdata verloren; uw taal- en themavoorkeur worden lokaal bewaard.</p><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:20px"><button class="btn" data-action="close-modal">Annuleren</button><button class="btn btn-primary" id="confirm-logout">Uitloggen</button></div></div>`);
  document.getElementById('confirm-logout').addEventListener('click',()=>{closeModal();toast('Demosessie beëindigd','PMpulse blijft beschikbaar in deze lokale omgeving.');});
}

document.addEventListener('click', e=>{
  const profileAction=e.target.closest('[data-profile-action]');
  if(profileAction){
    e.preventDefault();
    closeProfileMenu();
    if(profileAction.dataset.profileAction==='profile')openProfileModal(false);
    if(profileAction.dataset.profileAction==='settings')openProfileModal(true);
    if(profileAction.dataset.profileAction==='logout')openLogoutModal();
    return;
  }
  if(!e.target.closest('#profile-menu')&&!e.target.closest('#profile-button'))closeProfileMenu();
  if(!e.target.closest('#app-context-menu')&&!e.target.closest('#exact-context'))closeAppContextMenu();
  if(e.target.closest('.exact-mega-menu a'))closeMegaMenu();
  if(!e.target.closest('.exact-mega-menu')&&!e.target.closest('.exact-menu-trigger'))closeMegaMenu();
  if(e.target.closest('.nav-link'))closeSidebar();
  const problemClick=e.target.closest('[data-open-problem]');
  if(problemClick&&!e.target.closest('button')&& !e.target.closest('a')) openProblemModal(problemById(problemClick.dataset.openProblem));
  const explain=e.target.closest('[data-action="explain"]');
  if(explain){e.stopPropagation();openProblemModal(problemById(explain.dataset.id));return;}
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(action){
    if(action==='close-modal')closeModal();
    if(action==='open-roadmap')location.hash='roadmap';
    if(action==='signals')location.hash='signals';
    if(action==='export')exportInsights();
    if(action==='refresh'){const b=e.target.closest('button');b.innerHTML=`${svg('check')} Bronnen gesynchroniseerd`;toast('Data vernieuwd','Alle zeven bronnen zijn zojuist gesynchroniseerd.');}
    if(action==='filters')toast('Filters beschikbaar','Gebruik de bron-, product- en zoekfilters hieronder.');
  }
  const generate=e.target.closest('.generate-page');
  if(generate){generateProductPage(generate.dataset.product);return;}
  const tab=e.target.closest('[data-modal-tab]');
  if(tab&&activeModalProblem){openProblemModal(activeModalProblem,tab.dataset.modalTab);return;}
  const source=e.target.closest('[data-open-signal-type]');
  if(source){closeModal();location.hash='signals';setTimeout(()=>renderSignals(source.dataset.openSignalType),0);return;}
  const search=e.target.closest('[data-search-type]');
  if(search){
    const {searchType,searchId}=search.dataset;
    document.getElementById('search-results').classList.remove('open');
    closeSearchPopover();
    document.getElementById('global-search').value='';
    if(searchType==='problem')openProblemModal(problemById(searchId));
    if(searchType==='product')location.hash=`product/${searchId.toLowerCase().replace(/\s+/g,'-')}`;
    if(searchType==='page')location.hash=({Dashboard:'dashboard','Roadmap Advisor':'roadmap','Onboarding Analyse':'onboarding','Customer Signals':'signals'})[searchId];
  }
  const suggestion=e.target.closest('.chat-suggestions button');
  if(suggestion)sendChat(suggestion.textContent);
  const copy=e.target.closest('[data-copy-question]');
  if(copy){const p=copy.closest('.question-item').querySelector('p').childNodes[0].textContent; navigator.clipboard?.writeText(p);toast('Vraag gekopieerd','De AI-vraag staat op het klembord.');}
  if(!e.target.closest('.global-search'))document.getElementById('search-results').classList.remove('open');
  if(!e.target.closest('.search-popover')&&!e.target.closest('#search-toggle'))closeSearchPopover();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeModal();closeChat();closeSidebar();closeMegaMenu();closeProfileMenu();closeAppContextMenu();closeSearchPopover();}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearchPopover();}
  if(e.key==='Enter'&&e.target.matches('[data-open-problem]'))openProblemModal(problemById(e.target.dataset.openProblem));
});
document.getElementById('modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')closeModal();});
document.getElementById('exact-context').addEventListener('click',e=>{e.stopPropagation();toggleAppContextMenu();});
document.querySelector('[data-context-action="about"]').addEventListener('click',()=>{closeAppContextMenu();modalShell('Over PMpulse','CPO Customer Intelligence in een fictieve enterprise-omgeving',[],`<div class="generated-page"><span class="eyebrow">Demoplatform</span><h1>PMpulse</h1><p>PMpulse combineert fictieve klantvragen, supportcases, ideeën en gebruiksdata voor Entrepreneurs en Accountants. De portal is volledig interactief; de databronnen zijn mockadapters die later door echte read-only connectoren kunnen worden vervangen.</p><div class="generated-columns"><section><h3>Productgebieden</h3><p>13 domeinen verspreid over Entrepreneurs en Accountants.</p></section><section><h3>AI & evidence</h3><p>Iedere aanbeveling kan worden teruggevoerd naar bronnen, voorbeelden en confidence.</p></section></div></div>`);});
document.getElementById('open-entrepreneurs').classList.add('exact-menu-trigger');
document.getElementById('open-accountants').classList.add('exact-menu-trigger');
document.getElementById('open-intelligence').classList.add('exact-menu-trigger');
document.getElementById('open-entrepreneurs').addEventListener('click',e=>{e.stopPropagation();toggleMegaMenu('entrepreneurs',e.currentTarget);});
document.getElementById('open-accountants').addEventListener('click',e=>{e.stopPropagation();toggleMegaMenu('accountants',e.currentTarget);});
document.getElementById('open-intelligence').addEventListener('click',e=>{e.stopPropagation();toggleMegaMenu('intelligence',e.currentTarget);});
document.getElementById('agent-toggle').addEventListener('click',()=>document.getElementById('chat-panel').classList.contains('open')?closeChat():openChat());
document.getElementById('chat-close').addEventListener('click',closeChat);
document.getElementById('chat-form').addEventListener('submit',e=>{e.preventDefault();sendChat();});
document.getElementById('agent-level').addEventListener('change',e=>{currentAgentLevel=e.target.value;persistBasePreferences();syncAgentControls();});
document.getElementById('agent-role').addEventListener('change',e=>{currentAgentRole=e.target.value;persistBasePreferences();syncAgentControls();});
document.getElementById('global-search').addEventListener('input',e=>searchGlobal(e.target.value));
document.getElementById('search-toggle').addEventListener('click',e=>{e.stopPropagation();document.getElementById('search-popover').hidden?openSearchPopover():closeSearchPopover();});
document.getElementById('search-close').addEventListener('click',closeSearchPopover);
document.getElementById('notifications').addEventListener('click',()=>toast('3 nieuwe inzichten','Expense onboarding en declaratiegoedkeuring vragen om aandacht.'));
document.getElementById('profile-button').addEventListener('click',e=>{e.stopPropagation();toggleProfileMenu();});
document.getElementById('profile-theme-toggle').addEventListener('click',e=>{e.stopPropagation();currentTheme=currentTheme==='light'?'dark':'light';applyTheme();});
document.getElementById('profile-language-toggle').addEventListener('click',e=>{e.stopPropagation();currentLanguage=currentLanguage==='nl'?'en':'nl';applyLanguage();applyTheme();route();toast(currentLanguage==='en'?'Language changed':'Taal gewijzigd',currentLanguage==='en'?'The portal is now displayed in English.':'De portal wordt nu in het Nederlands weergegeven.');});
document.getElementById('start-mark-journey').addEventListener('click',()=>{closeAppContextMenu();startJourney();});
window.addEventListener('hashchange',route);

setupNavigation();
history.replaceState(null,'','#dashboard');
route();
setTimeout(showWelcomeModal,180);
