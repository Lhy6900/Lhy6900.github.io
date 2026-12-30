const v=document.querySelector('video');
new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause()}).observe(v);
document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause()});
const button=document.getElementById('copy'),bib=document.getElementById('bib');
button.onclick=async()=>{
 try{await navigator.clipboard.writeText(bib.textContent);button.textContent='Copied'}
 catch{getSelection().selectAllChildren(bib);button.textContent=document.execCommand('copy')?'Copied':'Selected, press copy'}
 setTimeout(()=>button.textContent='Copy BibTeX',2000)
};
