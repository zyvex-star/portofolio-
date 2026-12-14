const $=(s,root=document)=>root.querySelector(s);
const body=document.body;
const savedTheme=localStorage.getItem('zyvex-theme');
if(savedTheme) body.dataset.theme=savedTheme;
$('.theme-toggle')?.addEventListener('click',()=>{body.dataset.theme=body.dataset.theme==='light'?'dark':'light';localStorage.setItem('zyvex-theme',body.dataset.theme)});
$('.menu-toggle')?.addEventListener('click',e=>{const open=body.classList.toggle('menu-open');e.currentTarget.setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>body.classList.remove('menu-open')));
$('#year') && ($('#year').textContent=new Date().getFullYear());
const translations={
en:{
navHome:'Home',navAbout:'About',navProjects:'Projects',navContact:'Contact',eyebrow:'INDEPENDENT DEVELOPER · DIGITAL EXPLORER',
heroTitle:'Ideas into<br><em>digital reality.</em>',heroLead:'I’m ZYVEX — building digital products, developer tools, and technology experiments, fueled by curiosity.',
exploreWork:'Explore work',moreAbout:'More about me',featuredTitle:'Things in<br><em>progress.</em>',allProjects:'All projects ↗',
cliDesc:'An AI-powered command-line assistant for developer workflows.',designDesc:'Exploring workflows that connect design and implementation.',storeDesc:'A concept for digital services and technology solutions.',
manifesto:'Technology is not just about making things work. It is about finding better ways to <em>bring ideas to life.</em>',
ctaTitle:'Let’s make<br><em>something real.</em>',getInTouch:'Get in touch',footer:'Made with curiosity.',
aboutTitle:'Curious by nature.<br><em>Builder by choice.</em>',aboutLead:'ZYVEX is a personal identity for exploring technology, building digital products, and turning ideas into things people can use.',
aboutBody:'I’m interested in the intersection of software, design, and user experience. Every project is a space to learn, experiment, and improve the quality of the work — one iteration at a time.',
projectsTitle:'Selected work<span class="accent">.</span><br><em>Ongoing curiosity.</em>',projectsLead:'A collection of products, experiments, and ideas in progress. Project status will evolve as the work moves forward.',
cliLong:'An AI-powered command-line assistant designed to support developer workflows through a focused terminal experience.',
designLong:'A CLI experiment exploring a workflow from design references to code implementation. Currently in the planning stage.',
storeLong:'A digital and technology services concept spanning website development, software, and other digital solutions.',
contactTitle:'Have a good<br><em>idea in mind?</em>',contactLead:'Open to conversations about projects, collaborations, or simply exchanging ideas.',contactSub:'Let’s start<br>something interesting.'
}};
let lang=localStorage.getItem('zyvex-lang')||'id';
function setLang(next){lang=next;localStorage.setItem('zyvex-lang',lang);document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(lang==='en'&&translations.en[key])el.innerHTML=translations.en[key];else location.reload()});document.querySelectorAll('.lang-toggle').forEach(b=>b.textContent=lang==='id'?'EN':'ID')}
document.querySelectorAll('.lang-toggle').forEach(b=>b.addEventListener('click',()=>setLang(lang==='id'?'en':'id')));
if(lang==='en') setLang('en');
