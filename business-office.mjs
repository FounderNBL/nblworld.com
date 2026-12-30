const RECIPIENT = 'founder@newbeansland.org';
export const routes = Object.freeze({
 hire: {title:'Hire NBL',subject:'NBL World Project Inquiry',note:'Tell us what you want built and your preferred outcome. No quote or project acceptance yet.', kinds:['Website or branding','Media or content','Business support','Other project']},
 join: {title:'Join NBL',subject:'NBL World Collaborator Interest',note:'Introduce your strengths. This is an expression of interest, not an application for an advertised paid position.', kinds:['Paid work interest','Independent contractor interest','Volunteer interest','Creative collaborator interest']},
 partner: {title:'Partner with NBL',subject:'NBL World Partnership Inquiry',note:'Share what your organization does and what collaboration you have in mind.', kinds:['Local business','Community organization','Creative partnership','Other partnership']},
 music: {title:'NBL Music',subject:'NBL World Artist Introduction',note:'Tell us about your work. Include only a public portfolio link you have the right to share.', kinds:['Artist introduction','Production inquiry','Licensing inquiry','Collaboration inquiry']},
 agreement: {title:'Agreement Requests',subject:'NBL World Agreement Request',note:'Describe the agreement you want to discuss. Never include private contractual terms, files or signatures in this initial draft.',kinds:['New project agreement','Existing agreement question','Creative rights or licensing','Partnership agreement']}
});
function clean(value,max){if(typeof value!=='string'||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(value))throw new Error('Please use a brief, plain-text message within the displayed limit.');return value.trim()}
export function buildDraft(key,{name='',kind,details,consent}){
 if(!Object.hasOwn(routes,key))throw new Error('Choose an office door.');const route=routes[key];
 if(consent!==true||!route.kinds.includes(kind))throw new Error('Choose a valid inquiry type and acknowledge the notice.');
 const description=clean(details,1000);if(!description)throw new Error('Please provide a short description.');const display=clean(name,80).replace(/[\r\n]/g,' ');
 const body=`Hello NBL,\r\n\r\nOffice: ${route.title}\r\nInquiry: ${kind}\r\n${display?`Name or business: ${display}\r\n`:''}\r\n${description}\r\n\r\nI understand this is an inquiry only. Please let me know the next step.\r\n`;
 return {recipient:RECIPIENT,subject:route.subject,body,href:`mailto:${RECIPIENT}?subject=${encodeURIComponent(route.subject)}&body=${encodeURIComponent(body)}`};
}
export function initOffice(document){
 const intake=document.getElementById('intake'),form=document.getElementById('office-form'),title=document.getElementById('intake-title'),note=document.getElementById('route-note'),kind=document.getElementById('inquiry-kind'),draft=document.getElementById('draft'),draftBody=document.getElementById('draft-body'),open=document.getElementById('open-email'),draftNote=document.getElementById('draft-note');let selected=null;
 const resetDraft=()=>{draft.hidden=true;draftBody.textContent='';open.href='mailto:'+RECIPIENT;};
 const selectDoor=(key)=>{if(!Object.hasOwn(routes,key))return;selected=key;const route=routes[key];form.reset();resetDraft();title.textContent=`${route.title}: prepare a message`;note.textContent=route.note;kind.replaceChildren();for(const label of route.kinds){const option=document.createElement('option');option.value=label;option.textContent=label;kind.append(option)}intake.hidden=false;title.focus();intake.scrollIntoView({block:'start',behavior:'auto'});};
 for(const door of document.querySelectorAll('[data-door]'))door.addEventListener('click',event=>{event.preventDefault();selectDoor(door.dataset.door)});
 form.addEventListener('input',resetDraft);form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;try{const result=buildDraft(selected,{name:document.getElementById('display-name').value,kind:kind.value,details:document.getElementById('details').value,consent:document.getElementById('consent').checked});draftBody.textContent=`To: ${result.recipient}\nSubject: ${result.subject}\n\n${result.body}`;open.href=result.href;draftNote.textContent='Nothing has been sent. Review the message in your email app and choose whether to send it.';draft.hidden=false;open.focus()}catch(error){resetDraft();draftNote.textContent=error.message;draft.hidden=false;open.removeAttribute('href')}});
}
if(typeof document!=='undefined')initOffice(document);