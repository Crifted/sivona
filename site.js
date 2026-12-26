document.documentElement.classList.add('js');
{
/* Contactgegevens: vul in en de hele site werkt bij. Vul het e-mailadres ook in bij verstuur.php. */
const CONTACT={email:'',telefoon:'',whatsapp:'',instagram:'',adres:'',kvk:'',btw:''};
const q=(s,e=document)=>e.querySelector(s),qa=(s,e=document)=>[...e.querySelectorAll(s)];
/* menu */
const nav=q('#nav'),menu=q('#menu'),zet=o=>{nav.classList.toggle('open',o);document.body.classList.toggle('dicht',o);menu.setAttribute('aria-expanded',String(o))};
menu.addEventListener('click',()=>zet(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))zet(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')zet(false)});
matchMedia('(min-width:1241px)').addEventListener('change',()=>zet(false));
/* voorbeeldversie: alle pagina's in een bestand */
const views=qa('.view');
if(views.length){
 const toon=()=>{const h=location.hash.slice(1),v=views.find(x=>x.id==='v-'+h)||views[0];views.forEach(x=>x.classList.toggle('aan',x===v));
  qa('a:not(.btn)',nav).forEach(a=>a.getAttribute('href')==='#'+v.id.slice(2)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)};
 addEventListener('hashchange',toon);document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash)scrollTo(0,0)});toon();
}
/* gekozen training meenemen naar het formulier */
const kies=k=>qa('input[name=training]').forEach(i=>{if(i.dataset.k===k)i.checked=true});
document.addEventListener('click',e=>{const a=e.target.closest('[data-kies]');if(a){kies(a.dataset.kies);try{sessionStorage.setItem('kies',a.dataset.kies)}catch{}}});
try{const k=sessionStorage.getItem('kies');if(k)kies(k)}catch{}
/* contactgegevens tonen zodra ze zijn ingevuld */
const wa=CONTACT.whatsapp.replace(/\D/g,'');
qa('[data-c]').forEach(d=>{const k=d.dataset.c,v=CONTACT[k];if(!v)return;d.parentNode.hidden=false;d.textContent='';const h={email:'mailto:'+v,telefoon:'tel:'+v.replace(/[^+\d]/g,''),whatsapp:'https://wa.me/'+wa,instagram:'https://www.instagram.com/'+v.replace('@','')}[k];if(!h){d.textContent=v;return}const a=document.createElement('a');a.textContent=v;a.href=h;d.append(a)});
/* aanvraag versturen */
qa('form').forEach(f=>{const kl=f.nextElementSibling,w=n=>f.elements[n].value.trim(),knop=q('button',f);
 const tekst=()=>['Aanvraag SIVONA','','Training: '+f.elements.training.value,...[['Naam','naam'],['Studio','studio'],['E-mail','email'],['Telefoon','telefoon'],['Plaats','plaats'],['Aantal instructeurs','aantal'],['Reformer','merkref'],['Periode en tijden','periode']].filter(x=>w(x[1])).map(x=>x[0]+': '+w(x[1])),...(w('bericht')?['',w('bericht')]:[])].join('\n');
 const klaar=(kop,uitleg,gelukt)=>{q('h3',kl).textContent=kop;q('.hoe',kl).textContent=uitleg;q('pre',kl).textContent=tekst();q('pre',kl).hidden=gelukt;q('.k',kl).hidden=gelukt;
  const m=q('[data-mail]',kl);m.hidden=!CONTACT.email;if(CONTACT.email)m.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('Aanvraag opleiding op maat')+'&body='+encodeURIComponent(tekst());
  f.hidden=true;kl.hidden=false;kl.focus();kl.scrollIntoView({block:'center'})};
 f.addEventListener('submit',async e=>{e.preventDefault();
  const mis=!w('naam')?['naam','Vul je naam in.']:!w('email')||!f.elements.email.checkValidity()?['email','Vul een geldig e-mailadres in, zodat we kunnen antwoorden.']:null;
  q('.fout',f).textContent=mis?mis[1]:'';if(mis){f.elements[mis[0]].focus();return}
  if(views.length||location.protocol==='file:'||location.hostname.endsWith('.github.io')){klaar('Dit is de voorbeeldversie','Er is niets verstuurd. Op de echte website komt dit bericht in de mailbox van SIVONA:',false);return}
  knop.disabled=true;knop.textContent='Bezig met versturen';
  try{const r=await fetch('verstuur.php',{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}),j=await r.json();if(!r.ok||!j.ok)throw 0;
   klaar('Je aanvraag is verstuurd','Bedankt '+w('naam')+'. We nemen contact met je op via '+w('email')+'.',true);f.reset()}
  catch{klaar('Versturen is niet gelukt',CONTACT.email?'Je tekst is niet weg. Open de aanvraag in je e-mail of kopieer hem en stuur hem naar '+CONTACT.email+'.':'Je tekst is niet weg. Ga terug en probeer het opnieuw, of kopieer je aanvraag.',false)}
  knop.disabled=false;knop.textContent='Verstuur aanvraag'});
 q('[data-terug]',kl).addEventListener('click',()=>{kl.hidden=true;f.hidden=false;f.elements.naam.focus()});
 q('[data-kopie]',kl).addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(q('pre',kl).textContent);b.textContent='Gekopieerd'}catch{getSelection().selectAllChildren(q('pre',kl));b.textContent='Tekst geselecteerd'}setTimeout(()=>b.textContent='Kopieer aanvraag',2500)})});
}
