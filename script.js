const body=document.body;
const themeToggle=document.getElementById('themeToggle');
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
const year=document.getElementById('year');
const savedTheme=localStorage.getItem('portfolio-theme');
if(savedTheme==='light') body.classList.add('light');
if(themeToggle) themeToggle.addEventListener('click',()=>{body.classList.toggle('light');localStorage.setItem('portfolio-theme',body.classList.contains('light')?'light':'dark');});
if(menuToggle&&nav){menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'Close ×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}));}
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));}
const filters=[...document.querySelectorAll('.filter')], projects=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{const selected=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));projects.forEach(card=>card.hidden=selected!=='All'&&card.dataset.category!==selected);}));
document.querySelectorAll('.expand').forEach(button=>button.addEventListener('click',()=>{const card=button.closest('.project');const open=card.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close case study −':'Read case study +';}));
document.querySelectorAll('.faq-q').forEach(button=>button.addEventListener('click',()=>{const item=button.closest('.faq-item');const open=item.classList.toggle('open');button.setAttribute('aria-expanded',String(open));const icon=button.querySelector('span');if(icon)icon.textContent=open?'−':'＋';}));
const email='ranjitsinh425gavali@gmail.com';const copyButton=document.getElementById('copyEmail');if(copyButton)copyButton.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(email);copyButton.textContent='Email copied ✓';}catch{window.prompt('Copy this email address:',email);}});
const messageForm=document.getElementById('messageForm');if(messageForm)messageForm.addEventListener('submit',event=>{event.preventDefault();if(!messageForm.reportValidity())return;const name=document.getElementById('senderName').value.trim();const sender=document.getElementById('senderEmail').value.trim();const message=document.getElementById('message').value.trim();const subject=encodeURIComponent('Portfolio enquiry from '+name);const mailBody=encodeURIComponent('Name: '+name+'\nEmail: '+sender+'\n\n'+message);window.location.href='mailto:'+email+'?subject='+subject+'&body='+mailBody;});
if(year)year.textContent=new Date().getFullYear();
