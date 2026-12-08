const d=window.PORTFOLIO;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#experience').innerHTML=d.experience.map((e,i)=>`<article class="job"><div class="job-date">${esc(e.date)}</div><div><h3>${esc(e.role)}</h3><div class="company">${esc(e.company)}</div></div><ul>${e.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
$('#project-title').textContent=d.project.title;$('#project-meta').textContent=`${d.project.type} · ${d.project.date}`;$('#project-supervisor').textContent=d.project.supervisor;$('#award-copy').textContent=d.award;
$('#skill-grid').innerHTML=Object.entries(d.skills).map(([name,items])=>`<article class="skill-card"><h3>${esc(name)}</h3><div class="chips">${items.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div></article>`).join('');
$('#education').innerHTML=d.education.map(e=>`<article class="education"><div><h4>${esc(e.degree)}</h4><p>${esc(e.school)} · ${esc(e.location)}${e.detail?' · '+esc(e.detail):''}</p></div><div class="date">${esc(e.date)}</div></article>`).join('');
$('#editorial').innerHTML=d.editorial.map(x=>`<li>${esc(x)}</li>`).join('');$('#reviewer').innerHTML=d.reviewer.map(x=>`<li>${esc(x)}</li>`).join('');
$('#email-link').href='mailto:'+d.email;$('#email-link').textContent=d.email+' ↗';$('#phone-link').href='tel:'+d.phone.replace(/[^+\d]/g,'');$('#phone-link').textContent=d.phone+' ↗';$('#linkedin-link').href=d.links.linkedin;$('#scholar-link').href=d.links.scholar;$('#orcid-link').href=d.links.orcid;$('#contact-location').textContent=d.location;$('#year').textContent=new Date().getFullYear();
const menu=$('.menu');menu.addEventListener('click',()=>{const nav=$('.topbar nav');nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'));});document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>$('.topbar nav').classList.remove('open')));

const pubs=d.publications||[];
$('#pub-count').textContent=`${pubs.length} publication records · selected from your public research profile`;
$('#publication-grid').innerHTML=pubs.map((p,i)=>`<a class="publication-card reveal" href="${esc(p.url)}" target="_blank" rel="noreferrer"><div class="pub-top"><span>${esc(p.year)}</span><span class="pub-tag">${esc(p.tag)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.venue)}</p><div class="pub-bottom"><span>OPEN PUBLICATION ↗</span><span class="pub-index">${String(i+1).padStart(2,'0')}</span></div></a>`).join('');
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.publication-card').forEach(el=>revealObserver.observe(el));
document.querySelectorAll('.section-head h2,.hero h1').forEach(el=>el.classList.add('text-reveal'));
document.querySelectorAll('.publication-card').forEach((card,i)=>card.style.setProperty('--delay',`${(i%4)*75}ms`));
