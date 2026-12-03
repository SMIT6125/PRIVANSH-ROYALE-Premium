const menuBtn=document.querySelector('.menu'), nav=document.querySelector('nav');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.textContent=open?'✕':'☰';});}
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active');});
const box=document.getElementById('modelBox'), frame=document.getElementById('modelFrame');
document.querySelectorAll('[data-model]').forEach(btn=>btn.addEventListener('click',()=>{frame.src=btn.dataset.model;box.classList.add('open');box.setAttribute('aria-hidden','false');}));
function close3D(){if(box){box.classList.remove('open');box.setAttribute('aria-hidden','true');frame.src='';}}
document.getElementById('closeModel')?.addEventListener('click',close3D);
box?.addEventListener('click',e=>{if(e.target===box)close3D();});
const form=document.getElementById('enquiryForm');
if(form){const params=new URLSearchParams(location.search);const interest=params.get('interest');if(interest)form.elements.interest.value=interest.replaceAll('%20',' ');form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('formMessage').textContent='Thank you! This is a demo enquiry form. Connect a backend to receive real enquiries.';form.reset();});}
