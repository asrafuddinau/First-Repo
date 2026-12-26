const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
const menus=[...document.querySelectorAll('.nav-drop')];
menus.forEach(m=>m.addEventListener('toggle',()=>{if(m.open)menus.filter(x=>x!==m).forEach(x=>x.open=false)}));
document.addEventListener('click',e=>{if(!e.target.closest('.nav-drop'))menus.forEach(x=>x.open=false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menus.forEach(x=>x.open=false);if(nav?.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus()}}});
const form=document.getElementById('contact-form');
form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=['Name: '+d.get('name'),'Email: '+d.get('email'),'Website: '+d.get('website'),'Service: '+d.get('service'),'','Goals:',d.get('message')].join('\n');document.getElementById('form-status').textContent='Your email draft is ready to open. Please send it from your email application.';location.href='mailto:admin@asrafuddin.com?subject='+encodeURIComponent('Digital marketing enquiry: '+d.get('service'))+'&body='+encodeURIComponent(body)});
