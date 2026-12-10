/* Aggregate interaction events only. No form text, search queries, or terminal commands. */
(()=>{
const allowedEvents=new Set(['section_view','paper_click','pdf_click','game_start','game_complete','game_over','level_complete']);
const fields=new Set(['section','game','paper_id','paper_title','source','moves','shortest_moves','hints','score','total','level','seconds','timed_out']);
const pending=[];const validSections=['home','research','publications','about','play','map'];let previousSection='';
function clean(data){const result={};for(const [key,value]of Object.entries(data||{})){if(!fields.has(key))continue;if(typeof value==='string')result[key]=value.slice(0,250);else if(typeof value==='boolean')result[key]=value;else if(typeof value==='number'&&Number.isFinite(value))result[key]=Math.max(0,Math.round(value))}return result}
function send(name,data){try{const call=window.umami.track(name,data);if(call&&typeof call.catch==='function')call.catch(()=>{});}catch{}}
function flush(){if(typeof window.umami?.track!=='function')return;while(pending.length){const [name,data]=pending.shift();send(name,data)}}
function track(name,data={}){if(!allowedEvents.has(name))return false;const props=clean(data);if(typeof window.umami?.track==='function'){flush();send(name,props)}else if(pending.length<100)pending.push([name,props]);return true}
window.siteAnalytics=Object.freeze({track});
function section(){const hash=location.hash.slice(1),name=location.pathname?.startsWith('/papers/')?'publications':validSections.includes(hash)?hash:'home';if(name!==previousSection){previousSection=name;track('section_view',{section:name})}}
window.addEventListener('hashchange',section);
document.addEventListener('click',event=>{const anchor=event.target.closest?.('a[data-paper-id]');if(!anchor)return;track(anchor.dataset.paperAction==='pdf'?'pdf_click':'paper_click',{paper_id:anchor.dataset.paperId,paper_title:anchor.dataset.paperTitle,source:anchor.dataset.paperSource||'publications'})});
const script=document.querySelector('script[data-website-id="155e8e32-a4d8-4c7e-9034-f9c872d28e15"]');script?.addEventListener('load',flush);window.addEventListener('load',flush);section();flush();
})();
