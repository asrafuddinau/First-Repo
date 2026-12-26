const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
const menus=[...document.querySelectorAll('.nav-drop')];
menus.forEach(m=>m.addEventListener('toggle',()=>{if(m.open)menus.filter(x=>x!==m).forEach(x=>x.open=false)}));
document.addEventListener('click',e=>{if(!e.target.closest('.nav-drop'))menus.forEach(x=>x.open=false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menus.forEach(x=>x.open=false);if(nav?.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus()}}});
const form=document.getElementById('contact-form');
form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=['Name: '+d.get('name'),'Email: '+d.get('email'),'Website: '+d.get('website'),'Service: '+form.querySelector('select').selectedOptions[0].text,'','Goals:',d.get('message')].join('\n');document.getElementById('form-status').textContent='Your email draft is ready to open. Please send it from your email application.';location.href='mailto:admin@asrafuddin.com?subject='+encodeURIComponent('Digital marketing enquiry: '+form.querySelector('select').selectedOptions[0].text)+'&body='+encodeURIComponent(body)});

const topButton=document.querySelector('.back-top');
if(topButton){let pending=false;const state=()=>{topButton.hidden=scrollY<650;pending=false};window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(state)}},{passive:true});state();topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}
document.querySelectorAll('#main-nav > a').forEach(a=>{if(a.pathname===location.pathname)a.setAttribute('aria-current','page')});
const serviceSelect=document.querySelector('#contact-form select[name="service"]');
if(serviceSelect){const requested=new URLSearchParams(location.search).get('service');if([...serviceSelect.options].some(o=>o.value===requested))serviceSelect.value=requested;}
if('IntersectionObserver' in window){const tocLinks=[...document.querySelectorAll('.toc a[href^="#"]')];const headings=tocLinks.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){tocLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-100px 0px -65% 0px'});headings.forEach(x=>observer.observe(x))}
