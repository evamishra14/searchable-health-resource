/* updates.js: load with <script src="updates.js"></script> just before </body>. */
(function(){
const CHECKED='Dec 27, 2026';
const A='Lake County resource list (rev. Aug 2025)';
const B='Lake County Health Dept list (updated Feb 2026)';
const C='Lake County crisis care pages';

/* ── FIXES to existing listings: [text in name, source, changes] ── */
const fixes=[
 ['Waukegan Clinic',B,{contact:'(847) 377-8800'}],
 ['Zion Clinic',B,{contact:'(847) 377-8800',address:'1911 27th St, Zion, IL 60099'}],
 ['Behavioral Health',C,{hours:'Office hours: call · Crisis line 24/7: (847) 377-8088 or 988'}],
 ['Crisis Care Program',C,{contact:'(847) 377-8088 or 988 (24/7)',address:'3002 Grand Ave, Waukegan, IL 60085'}],
 ['NAMI',A,{contact:'(847) 249-1515 · Español (224) 818-6264'}],
 ['Allendale',A,{contact:'(847) 356-3322'}],
 ['Youth & Family',A,{name_en:'Youth and Family Counseling (Libertyville)',contact:'(847) 367-5991',address:'1113 S. Milwaukee Ave #104, Libertyville, IL 60048',hours:'Call for hours',desc_en:'Counseling services. Medicaid and other insurance accepted.'}],
 ['COOL',A,{address:'800 W. Glen Flora Ave, Waukegan, IL 60085',hours:'Mon–Fri 10am–2pm',desc_en:'Food pantry. Bring a photo ID. No area restrictions.'}],
 ['Hope Food',A,{address:'125 W. Church St, Libertyville, IL 60048',hours:'2nd, 4th and 5th Saturdays, 8–10am',desc_en:'Food pantry for Lake County residents. Bring a photo ID.'}],
 ['Moraine',A,{address:'800 Central Ave, Highland Park, IL 60035',hours:'Tue 10–12; Wed 1:30–3:30; Thu 11:30–1:30',desc_en:'For Moraine Township residents. Bring photo ID, proof of address and proof of income.'}],
 ['Health Dept – Dental',B,{contact:'(847) 377-8800',address:'Call for the nearest health center'}],
 ['Immunization Clinics (Waukegan)',B,{contact:'(847) 377-8800',hours:'By appointment',desc_en:'Vaccines for current health department patients. Call to ask about eligibility and cost.',cost:'call'}],
 ['Catholic Charities',A,{address:'671 S. Lewis Ave, Waukegan, IL 60085'}],
 ['PADS',A,{}],
 ['Domestic Violence',A,{name_en:'A Safe Place – Domestic Violence Services',contact:'(847) 249-4450 (24/7)',address:'2710 17th St, Zion, IL 60099 (office)',url:'https://asafeplaceforhelp.org',desc_en:'24-hour crisis line, shelter, counseling and housing for domestic violence survivors.'}]
];
fixes.forEach(([key,src,ch])=>{
  const r=resources.find(x=>x.name_en.includes(key));
  if(!r) return console.warn('No listing matched',key);
  Object.assign(r,ch,{source:src});
  ['name','desc'].forEach(f=>{ if(ch[f+'_en']){delete r[f+'_es'];delete r[f+'_pl'];} });
});

/* ── 20 NEW listings: [category, cost, name, phone, address, description, source] ── */
[
['clinic','low','LCHD Belvidere Medical Building','(847) 377-8800','2400 Belvidere Rd, Waukegan, IL 60085','County health center.',B],
['clinic','low','LCHD North Chicago Health Center','(847) 377-8800','2215 Audrey Nixon Blvd, North Chicago, IL 60064','County health center.',B],
['clinic','low','LCHD North Shore Health Center','(847) 377-8800','1840 Green Bay Rd, Highland Park, IL 60035','County health center.',B],
['clinic','low','Erie HealthReach Waukegan','(847) 666-3494','2323 Grand Ave, Waukegan, IL 60085','Community health center with medical and dental care.',B],
['clinic','call','Fenix Family Health Center','(847) 909-2004','130 Washington Ave, Highwood, IL 60040','Family health center; also offers Vaccines for Children.',A],
['clinic','call','Planned Parenthood – Waukegan','(847) 672-2237','1601 N. Lewis Ave, Waukegan, IL 60085','Reproductive and sexual health care.',A],
['clinic','call','Lovell Federal Health Care Center','(847) 688-1900','3001 Green Bay Rd, North Chicago, IL 60064','Health care for veterans.',A],
['immun','call','Rosalind Franklin University Health Clinic','(847) 473-4357','3471 Green Bay Rd, North Chicago, IL 60064','Vaccines for Children provider for eligible kids.',B],
['immun','call','Tu Pharmacy','(224) 441-3008','2702 Grand Ave, Waukegan, IL 60085','Vaccines for Children provider for eligible kids.',B],
['dental','call','College of Lake County Dental Hygiene Clinic','(847) 543-2172','111 N. Genesee St, Waukegan, IL 60085','Dental hygiene clinic.',B],
['dental','call','Lind Memorial Dental Clinic','(847) 872-9277','1608 23rd St, Zion, IL 60099','Dental clinic serving Zion-Benton.',B],
['mental','call','NICASA','(847) 546-6450','1113 Greenwood Ave, Waukegan, IL 60087','Therapy and substance use services. Medicaid accepted.',A],
['mental','call','Zacharias Sexual Abuse Center','(847) 872-7799','Gurnee, IL','24-hour hotline for survivors of sexual abuse.',A],
['mental','call','Arden Shore Family Services','(847) 623-1730','329 N. Genesee St, Waukegan, IL 60085','Therapy. Medicaid accepted.',A],
['mental','low','Community Youth Network','(847) 548-6000','18640 Belvidere Rd, Grayslake, IL 60030','Sliding-scale therapy.',A],
['food','free','Libertyville Township Food Pantry','(847) 816-6800','359 Merrill Ct, Libertyville, IL 60048','Tuesdays 10am–3pm. Township residents; ID and proof of address.',A],
['food','free','Vernon Township Food Pantry','(847) 634-4600','3050 N. Main St, Buffalo Grove, IL 60089','2nd and 4th Tuesdays 9am–1pm. Township residents; ID and proof of address.',A],
['food','free','Avon Cares Food Pantry','(847) 912-9278','25519 W. Route 134, Ingleside, IL 60041','Mon, Wed, Fri 9am–1pm. Avon Township residents; ID and proof of address.',A],
['food','free','Warren Township Food Pantry','(847) 244-1101 ext. 101','17801 W. Washington St, Gurnee, IL 60031','By appointment. Township residents; ID, proof of address and income.',A],
['food','free','Open Arms Mission','(847) 395-0309','1548 S. Main St, Antioch, IL 60002','Tue–Thu 4:30–6:30pm. Antioch and Lake Villa area residents; ID and address.',A]
].forEach(([category,cost,name_en,contact,address,desc_en,source])=>
  resources.push({category,cost,name_en,contact,address,desc_en,source,hours:'',langs:[],url:''}));

/* ── CARDS with per-listing date and report link ── */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const badge={free:'FREE',low:'Sliding Scale',call:'Call about cost'};
buildCards=function(){
  document.getElementById('cards-grid').innerHTML=resources.map((r,i)=>`
  <div class="card" data-cat="${r.category}" data-cost="${r.cost}">
   <div class="card-top"><span class="cat-badge cat-${r.category}">${r.category==='senior'?'Senior & Family Support':catLabel[r.category]}</span>
    <span class="cost-badge ${r.cost==='free'?'cost-free':'cost-low'}">${badge[r.cost]}</span></div>
   <h3>${esc(r['name_'+currentLang]||r.name_en)}</h3>
   <p class="card-desc">${esc(r['desc_'+currentLang]||r.desc_en)}</p>
   <div class="card-details">
    <div class="drow">${ICONS.pin}<span>${esc(r.address)}</span></div>
    <div class="drow">${ICONS.phone}<span>${esc(r.contact)}</span></div>
    ${r.hours?`<div class="drow">${ICONS.clock}<span>${esc(r.hours)}</span></div>`:''}
    <div class="lang-tags">${r.langs.map(l=>`<span class="ltag">${l}</span>`).join('')}</div>
    <div class="drow">${r.source?`Last checked ${CHECKED} against ${r.source}. Not phone-verified.`:'⚠ Not yet re-verified. Call before visiting.'}</div>
   </div>
   ${r.url?`<a class="card-link" href="${r.url}" target="_blank" rel="noopener">Visit website</a>`:''}
   <a class="card-link" href="#" onclick="reportError(${i});return false;">Report an error</a>
  </div>`).join('');
  document.getElementById('stat-count').textContent=resources.length;
  filterCards();
};

/* Reuses your existing suggestion form and Firestore collection */
window.reportError=i=>{
  openSuggest();
  document.querySelector('#suggest-modal h3').textContent='Report an error';
  document.getElementById('sg-name').value=i==null?'Website':resources[i].name_en;
  document.getElementById('sg-cat').value='Other';
  document.getElementById('sg-notes').value='ERROR REPORT: ';
};
const oldClose=()=>{document.getElementById('suggest-modal').style.display='none';
  document.getElementById('suggest-form').reset();
  document.querySelector('#suggest-modal h3').textContent='Suggest a resource';};
document.querySelector('#suggest-form button[type=button]').onclick=oldClose;

/* ── DISCLAIMER, EMERGENCY, INDEPENDENCE ── */
const T3={
 en:'<strong>Emergency? Call 911. Mental health crisis? Call or text 988</strong>, or Lake County Crisis Care at (847) 377-8088.<br>This is an information directory, not medical advice. It is an independent student project, not run by, affiliated with or endorsed by Lake County government or the Lake County Health Department.',
 es:'<strong>¿Emergencia? Llame al 911. ¿Crisis de salud mental? Llame o envíe un texto al 988</strong>, o a Lake County Crisis Care: (847) 377-8088.<br>Este directorio es informativo y no ofrece consejo médico. Es un proyecto estudiantil independiente, sin afiliación ni aval del gobierno del condado de Lake ni de su Departamento de Salud.',
 pl:'<strong>Nagły wypadek? Zadzwoń pod 911. Kryzys psychiczny? Zadzwoń lub napisz na 988</strong> albo Lake County Crisis Care: (847) 377-8088.<br>To katalog informacyjny, a nie porada medyczna. Niezależny projekt uczniowski, niezwiązany z władzami hrabstwa Lake ani jego Wydziałem Zdrowia i przez nie niepopierany.'
};
const note=document.createElement('div');
note.setAttribute('role','note');
note.style.cssText='background:#FEF6E3;color:#002A45;border-bottom:2px solid #C8972B;padding:12px 24px;text-align:center;font-size:13px';
Object.keys(T3).forEach(k=>note.setAttribute('data-'+k,T3[k]));
note.innerHTML=T3.en;
document.querySelector('header').after(note);

document.querySelector('.logo-text').innerHTML='Community <span>Health Guide</span>';
document.querySelector('footer').innerHTML='<p><strong>Community Health Guide for Lake County, IL</strong>: an independent project by a student at Adlai E. Stevenson High School. Not a government website.</p><p>Emergencies: <strong>911</strong>. Mental health crisis: <strong>988</strong> or <strong>(847) 377-8088</strong>. Not medical advice.</p><p><a href="#" onclick="reportError(null);return false;">Contact us or report an error</a></p>';

const dates={en:'Listing check dates are shown on each card',es:'La fecha de revisión aparece en cada ficha',pl:'Data sprawdzenia widnieje na każdej karcie'};
const vn=document.querySelector('.verified-note');
Object.keys(dates).forEach(k=>vn.setAttribute('data-'+k,dates[k]));
vn.textContent=dates.en;
document.querySelector('.stats-inner .stat:last-child').lastChild.textContent=' see each listing';

buildCards();
buildSchemas();
const ld=document.getElementById('json-ld-schemas');
ld.textContent=ld.textContent.split('(800) 345-9049').join('(847) 377-8088').split('(847) 623-2735').join('(847) 249-1515');

/* ── MOVE likes and comments to the top (above the filters) ── */
const top=document.createElement('div');
top.className='engage-wrap';
top.style.cssText='padding-top:20px;padding-bottom:0;gap:12px';
const box=document.createElement('details');
box.innerHTML='<summary style="cursor:pointer;font-weight:600;padding:10px 4px" data-en="Read and add comments" data-es="Leer y añadir comentarios" data-pl="Czytaj i dodawaj komentarze">Read and add comments</summary>';
box.append(document.querySelector('.comments-card'));
top.append(document.querySelector('.metric-bar'),box);
document.querySelector('.stats-bar').after(top);
})();
