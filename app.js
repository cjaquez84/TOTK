'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=x=>String(x??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const key=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,''),txt=s=>esc(s).replace(/\[([^\]]+)\]/g,'<kbd>$1</kbd>'),pad=n=>String(n).padStart(2,'0'),time=s=>(s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60);
const paths={
book:'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',map:'M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22',log:'M8 4H5Q3 4 3 6V20Q3 22 5 22H19Q21 22 21 20V6Q21 4 19 4H16M8 2H16V6H8ZM8 14L11 17L16 11',vid:'M5 4H19Q22 4 22 7V17Q22 20 19 20H5Q2 20 2 17V7Q2 4 5 4ZM10 8L16 12L10 16Z',play:'M6 4L19 12L6 20Z',mark:'M6 3H18V22L12 17L6 22Z',search:'M17 17L22 22M19 10.5A8.5 8.5 0 1 1 2 10.5A8.5 8.5 0 0 1 19 10.5Z',arrow:'M3 12H21M14 5L21 12L14 19',left:'M20 12H3M10 5L3 12L10 19',right:'M9 5L16 12L9 19',down:'M5 9L12 16L19 9',check:'M5 12L10 17L20 6',close:'M5 5L19 19M5 19L19 5',bulb:'M9 18H15M10 22H14M9 16C9 12 5 13 5 8A7 7 0 0 1 19 8C19 13 15 12 15 16',bag:'M7 7V6A5 5 0 0 1 17 6V7M5 7H19L21 21H3ZM9 11V12M15 11V12',note:'M12 4H4V20H20V12M17 4L20 7M18 3L21 6L12 15L8 16L9 12Z',filter:'M3 6H21M6 12H18M9 18H15',open:'M10 5H4V20H19V14M13 3H21V11M10 14L21 3',expand:'M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15',clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 15',pin:'M12 22C9 18 4 13 4 9A8 8 0 0 1 20 9C20 13 15 18 12 22ZM15 9A3 3 0 1 0 9 9A3 3 0 0 0 15 9',list:'M3 5H4M3 12H4M3 19H4M8 5H21M8 12H21M8 19H21',download:'M4 16V21H20V16M12 3V15M7 10L12 15L17 10',upload:'M4 16V21H20V16M12 15V3M7 8L12 3L17 8',star:'M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z'
};
const icon=(name,cl='')=>`<svg aria-hidden="true" class="ico ${cl}" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const iconbtn=(a,n,l,attr='')=>`<button type="button" class="icon" data-action="${a}" aria-label="${esc(l)}" title="${esc(l)}" ${attr}>${icon(n)}</button>`;
const ext=(url,text,cl='link',ic='open')=>`<a class="${cl}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ${icon(ic,'sm')}</a>`;
const photo=n=>`<span aria-hidden="true" class="photo" style="--x:${n%3*50}%;--y:${Math.floor(n/3)*50}%"></span>`;
const tabs=[['guide','Walkthrough','book'],['atlas','Atlas','map'],['quests','Quest log','log'],['videos','Videos','vid']];
const numbers=(a,b)=>a+' / '+b, pct=(a,b)=>b?(a===b?100:a===0?0:Math.max(0.1,Math.min(99.9,+(a*100/b).toFixed(a*100<b||a*100>99*b?1:0)))):0;
const filmNames={start:'Great Sky Island',landing:'Lookout Landing & the paraglider',camera:'Camera Work in the Depths',auto:'A Mystery in the Depths',tulin:'Tulin of Rito Village & Colgera',wind:'All five Wind Temple locks',fire:'Yunobo & the Fire Temple',water:'Sidon & the Water Temple',lightning:'Riju & the Lightning Temple',castle:'The castle sightings',ring:'Secret of the Ring Ruins',spirit:'Construct Factory & Spirit Temple',tears:'All 12 Dragon’s Tears',sword:'The Master Sword',final:'Hyrule Castle Chasm route',ganon:'Final boss strategy',ending:'Destroy Ganondorf',towers:'All 15 Skyview Towers',fairies:'The four Great Fairies',roots:'All 120 Lightroots',koroks:'All 1,000 Korok Seeds',tech:'Purah Pad upgrades',armor:'Glide armor set',hestu:'Hestu & inventory upgrades',stables:'All 12 stable stories',shrines:'All 152 shrines',altshrine:'All 152 shrines · alternate guide',wells:'All 58 wells',kohga:'Master Kohga',battery:'Upgrade the Energy Cell',sages:'All 20 Sage’s Wills',bargainers:'Seven Bargainer Statues',yiga:'Yiga armor & Lightning Helm',gloom:'Gloom Hands'};
const orders=['Main Quest','Side Adventure','Side Quest','Shrine Quest'];
const logs=world.q.map(([title,area,coords,npc,group,url,shrine],i)=>({id:i>=230?'q'+(i-230):'a'+i,title,area,coords,npc,group,url,shrine}));
const mir=s=>{let r=[...s.toLowerCase()].reverse().join('');return r[0].toUpperCase()+r.slice(1)};
const atlas={
 Shrines:world.shrines.map(([n,x,y,z,region,layer,url,alt,t])=>({id:'s'+n,n,x,y,z,region,layer,url,alt,vid:'shrines',t})),
 Lightroots:world.shrines.filter(a=>a[5]==='Surface').map(([s,x,y,z,region])=>({id:'r'+mir(s),n:mir(s),x,y,region,layer:'Depths',paired:s,vid:'roots',t:0})).sort((a,b)=>a.n.localeCompare(b.n)),
 Towers:world.towers.map(([n,x,y,z,hint,t])=>({id:'t'+n,n,x,y,z,region:'Skyview Tower',layer:'Surface',hint,vid:'towers',t,url:world.refs[9]+'#:~:text='+encodeURIComponent(n)})),
 Caves:world.c.map(([n,x,y,z,region,url])=>({id:'c'+n,n,x,y,z,region,layer:region.includes('Sky')?'Sky':'Surface',url:url||world.refs[72]+'#:~:text='+encodeURIComponent(n)})),
 Wells:world.wells.map(([n,x,y,z,region,t])=>({id:'w'+n,n,x,y,z,region,layer:'Surface',vid:'wells',t})),
 Tears:[[-1410,963,124],[-2548,1888,319],[1828,734,90],[692,-1307,53],[-3175,-1700,419],[-3096,-80,211],[3322,-3565,5],[-1862,3623,237],[4467,-301,75],[-651,-2681,68],[889,2951,363],[4535,2144,2]].map(([x,y,z],i)=>({id:'d'+(i+1),n:pad(i+1)+' · '+['North Hyrule Plain','Tabantha Hills','Trilby Valley','Batrea Lake','Sapphia’s Table','Illumeni Plateau','Cape Cresia','North Tabantha Snowfield','Talus Plateau','Lake Hylia','Eldin Mountains','Rist Peninsula'][i],x,y,z,region:'Memory '+[3,4,5,6,7,8,9,10,12,13,15,17][i],layer:'Surface',vid:'tears',t:films.tears.times.find(x=>x[1]==='Tear '+(i+1))[0],url:world.refs.geos}))
};
const locations=[],steps=[], allIds=new Set(logs.map(o=>o.id));
for(const [group,rows] of Object.entries(atlas))for(const a of rows){a.group=group;locations.push(a);allIds.add(a.id)}
for(const [idx,c] of route.entries()){
 c.idx=idx;c.list=[];
 c.parts.forEach((p,j)=>{p.index=j;p.tasks=p.steps.map(([title,body,sync],n)=>{
   if(sync&&!allIds.has(sync))console.warn('Missing link',sync);
   const id=sync||c.id+'-'+j+'-'+n,s={id,title,body,idx,chapter:c.id,part:j,n};
   allIds.add(id);steps.push(s);c.list.push(s);return s
 })})
}
const byId=(rows,id)=>rows.find(a=>a.id===id),getChap=id=>byId(route,id)||route[0],stepById=id=>byId(steps,id);
const sideGoals=['Korok Seeds','Sage’s Wills','Addison signs'],limits=[1000,20,81];
const blankSave=()=>({version:1,done:[],marks:[],notes:{},pos:'dawn',goals:[0,0,0]});
const STORE='hyrule.totk.fieldguide.v1';
function clean(o){
 if(o?.version!==1||!Array.isArray(o.done)||!Array.isArray(o.marks)||!o.notes||typeof o.notes!=='object')throw Error('Use a Hyrule Field Guide backup.');
 const obj=blankSave();obj.done=[...new Set(o.done.filter(i=>allIds.has(i)))];obj.marks=[...new Set(o.marks.filter(i=>stepById(i)))];
 for(const c of route)if(typeof o.notes[c.id]==='string')obj.notes[c.id]=o.notes[c.id].slice(0,8000);
 obj.pos=getChap(o.pos).id;obj.goals=limits.map((v,i)=>Math.min(v,Math.max(0,Math.floor(Number(o.goals?.[i])||0))));
 return obj
}
let save=blankSave(),storageOK=true;function warn(){storageOK=false;$('#warning').hidden=false;$('#warning').textContent='This browser could not save changes. Export your progress before leaving.'}
try{let data=localStorage.getItem(STORE);if(data)save=clean(JSON.parse(data))}catch{warn()}
let done=new Set(save.done);
function persist(){save.done=[...done];try{localStorage.setItem(STORE,JSON.stringify(save))}catch{warn()}}
let toastTime;
function toast(msg){let t=$('#toast');clearTimeout(toastTime);t.textContent=msg;t.className='show';toastTime=setTimeout(()=>t.className='',2400)}
const pop=$('#pop'),main=$('#main');
function modal(title,content,mode=''){
 pop.className=mode;pop.innerHTML=`<div class="dialogtop"><h2 id="pop-title">${esc(title)}</h2>${iconbtn('close','close','Close dialog')}</div>`+content;
 if(!pop.open)pop.showModal();pop.scrollTop=0;
 const f=pop.querySelector('input[autofocus]');if(f)f.focus()
}
pop.addEventListener('close',()=>{if(!pop.open)pop.replaceChildren()});
pop.addEventListener('click',e=>{if(e.target===pop){const b=pop.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)pop.close()}});
const count=rows=>rows.reduce((s,x)=>s+done.has(x.id),0),percent=rows=>pct(count(rows),rows.length);
const meter=(rows,tag='')=>`<span class="progress" ${tag}><i style="width:${percent(rows)}%"></i></span>`;
const tracker=(r,k)=>`<span data-count="${k}">${numbers(count(r),r.length)}</span>`;
const check=(id,label,num='')=>`<button class="check" data-action="check" data-id="${esc(id)}" aria-label="Complete ${esc(label)}" aria-pressed="${done.has(id)}" data-num="${num}">${done.has(id)?icon('check'):num}</button>`;
let page='guide',chapter=getChap(save.pos),hide=false,kind='Shrines',mode='Main Quest',filter='',layer='All',pending=false,focusId='',showNotes=false;
const go=hash=>{if(pop.open)pop.close();if(location.hash==='#'+hash)render();else location.hash=hash};
const jump=(a,l,cl='link')=>`<button class="${cl}" data-action="go" data-id="${esc(a)}">${l}</button>`;
const labelCount=(n,s)=>n+' '+s+(n===1?'':'s');
const linkStep=(s,l)=>jump('guide/'+s.chapter+'/'+encodeURIComponent(s.id),l);
function bar(){
 $('#tabs').innerHTML=tabs.map(([id,name,ic])=>`<a href="#${id}${id==='guide'?'/'+save.pos:''}" ${page===id?'aria-current="page"':''}>${icon(ic)}${name}</a>`).join('');
 $('#tools').innerHTML=iconbtn('search','search','Search everything')+iconbtn('marks','mark','Saved steps and notes')+`<button class="secondary" data-action="saves" aria-label="Progress and backups"><span class="round" style="--p:${percent(steps)}%"></span><span class="desktop">My progress</span><span class="mobile" data-percent>${percent(steps)}%</span></button>`
}
function hero(){
 $('#hero').hidden=page!=='guide';if(page!=='guide')return;
 $('#hero').innerHTML=`<div class="wrap cover"><div><div class="kicker">The Legend of Zelda</div><h1>Tears of the Kingdom</h1><div class="meta"><strong data-total>${count(steps)} of ${steps.length} steps</strong><i class="dot"></i><span><span data-percent>${percent(steps)}%</span> complete</span></div>${meter(steps,'data-bar="total"')}<div class="heroact"><button class="primary gold" data-action="resume" id="resume">${resumeText()} ${icon('arrow')}</button></div></div></div>`
}
const resumeText=()=>count(steps)===steps.length?'Review progress':count(steps)||chapter.idx?'Resume walkthrough':'Start walkthrough';
const groups={0:'The beginning',3:'Central Hyrule & Hebra',7:'Eldin & Lanayru',11:'Gerudo Desert',13:'Castle & fifth sage',17:'Memories & the sword',19:'The finale',21:'Optional route'};
function menu(){
 return `<div class="chapters"><div class="titlebar"><h2>Chapters</h2><span class="count" data-chaps>${route.filter(c=>percent(c.list)===100).length} / ${route.length}</span></div>${route.map(c=>`${groups[c.idx]?'<div class="eyebrow">'+groups[c.idx]+'</div>':''}<a class="chapter-row ${c===chapter?'current':''}" href="#guide/${c.id}" data-ch="${c.id}" ${chapter===c?'aria-current="step"':''}>${photo(c.pic)}<span class="grow"><b>${esc(c.title)}</b><small>${pad(c.idx+1)} &nbsp; · &nbsp; ${tracker(c.list,c.id)} steps</small></span><span class="num" data-chmark="${c.id}">${percent(c.list)===100?icon('check','sm'):chapter===c?icon('right','sm'):''}</span></a>`).join('')}</div>`
}
const youtube=(f,s=0)=>'https://www.youtube.com/watch?v='+films[f].id+(s?'&t='+s+'s':'');
const watchBtn=(f,s,l,cl='link')=>`<button class="${cl}" data-action="watch" data-id="${f}" data-sec="${s}">${icon('vid','sm')}${esc(l)}</button>`;
const thumb=(f,s,pic,caption)=>`<button data-action="watch" data-id="${f}" data-sec="${s}" class="thumb" aria-label="Play ${esc(filmNames[f])} on YouTube">${photo(pic)}<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${films[f].id}/mqdefault.jpg" referrerpolicy="no-referrer"><strong>${icon('play')}</strong><small>${esc(caption)}</small></button>`;
document.addEventListener('error',ev=>{if(ev.target.matches?.('.thumb img'))ev.target.hidden=true},true);
function stepHTML(s){
 const active=save.marks.includes(s.id);
 return `<div class="step ${done.has(s.id)?'done':''}" id="task-${esc(s.id)}" data-step="${esc(s.id)}" ${done.has(s.id)&&hide?'hidden':''}>${check(s.id,s.title,s.n+1)}<div class="grow"><div class="between" style="align-items:flex-start"><h3>${esc(s.title)}</h3><button class="icon mark ${active?'saved':''}" aria-label="Bookmark ${esc(s.title)}" aria-pressed="${active}" data-action="mark" data-id="${esc(s.id)}">${icon('mark')}</button></div><p>${txt(s.body)}</p></div></div>`
}
function partHTML(p){
 const total=p.tasks.length,all=count(p.tasks)===total,fig=p.fig;
 return `<details class="part" id="part${p.index}" ${!all?'open':''}><summary><span class="number">${pad(p.index+1)}</span><h2 class="grow">${esc(p.head)}</h2><span class="count">${tracker(p.tasks,'p'+p.index)}</span>${icon('down','sm')}</summary>${fig?`<button class="figure" data-action="fig" data-id="${fig}" aria-label="Enlarge ${esc(diagrams[fig][0])}">${figure(fig)}<span class="enlarge">${icon('expand')}</span></button>`:''}${p.tasks.map(stepHTML).join('')}${p.tip?`<div class="tip">${icon('bulb')}<span>${txt(p.tip)}</span></div>`:''}<div class="step-links">${watchBtn(p.film,p.sec,'Watch segment'+(p.sec?' · '+time(p.sec):''))}${ext(youtube(p.film,p.sec),'YouTube')}<span class="spacer"></span><button class="link" data-action="finish" data-id="${p.index}">${icon('check','sm')}${all?'Uncheck section':'Complete section'}</button></div></details>`
}
function walkthrough(){
 let c=chapter,f=c.movies[0],firstPlay=c.parts.find(p=>p.film===f)?.sec||0;
 main.innerHTML=`<div class="layout"><aside>${menu()}</aside><article id="reading"><button class="chapterpick mobile" data-action="menu"><b>${icon('list')} Chapters</b><span class="row mini">${pad(c.idx+1)} of ${route.length} ${icon('down','sm')}</span></button>
 <div class="ch-lead"><div><div class="kicker">Chapter ${pad(c.idx+1)}<i class="dot"></i>${esc(c.place)}</div><h1>${esc(c.title)}</h1><p class="intro">${esc(c.intro)}</p><div class="kit">${icon('bag')}<span>${esc(c.kit)}</span></div></div>
 <div class="watchside">${thumb(f,firstPlay,c.pic,'Video walkthrough')}<button class="link" data-action="refs">${icon('book','sm')} More guides ${icon('right','sm')}</button></div></div>
 <div class="runline"><strong>${tracker(c.list,c.id)} steps</strong>${meter(c.list,'data-bar="chapter"')}<button class="push ${hide?'filterOn':''}" data-action="hide" aria-pressed="${hide}">${icon('filter','sm')}${hide?'Show all':'Hide done'}</button><button data-action="note" aria-expanded="${showNotes}" class="${showNotes?'filterOn':''}">${icon('note','sm')}Notes<span id="noteind">${save.notes[c.id]?' •':''}</span></button></div>
 <div class="note-box" id="notes" ${showNotes?'':'hidden'}><div class="between"><b>Chapter notes</b><small id="note-status">${storageOK?'Saved in this browser':'Session only'}</small></div><textarea maxlength="8000" aria-label="Chapter notes" placeholder="Where did you stop? Add a reminder, a recipe or coordinates…">${esc(save.notes[c.id])}</textarea></div>
 <div class="panel" id="allDone" ${percent(c.list)===100?'':'hidden'}><div class="between wrapit"><b>${icon('check')} Chapter complete</b>${nextBtn(c)}</div></div>
 ${c.parts.map(partHTML).join('')}
 <div class="panel"><div class="between wrapit"><h3>More help for this chapter</h3><button class="link" data-action="refs">All resources ${icon('right','sm')}</button></div><div class="itemtools">${c.movies.map(k=>watchBtn(k,k===f?firstPlay:0,filmNames[k])).join('')}${c.refs.slice(0,2).map(k=>ext(world.refs[k],refNames[k]||getSource(k))).join('')}</div></div>
 <div class="pager">${c.idx?jump('guide/'+route[c.idx-1].id,icon('left','sm')+' Previous','btn'):jump('atlas',icon('map','sm')+' Atlas','btn')}${nextBtn(c)}</div></article></div>`;
 const menuBox=$('aside .chapters'),row=menuBox.querySelector('.current');if(row.offsetTop>menuBox.clientHeight-83)menuBox.scrollTop=row.offsetTop-menuBox.clientHeight*.33;
 syncGuide()
}
function nextBtn(c){return c.idx<route.length-1?jump('guide/'+route[c.idx+1].id,(c.idx===20?'Optional chapter':'Next chapter')+' '+icon('arrow','sm'),'primary'):'<button class="primary" data-action="saves">My progress</button>'}
function syncGuide(){
 const lists=Object.fromEntries(route.map(c=>[c.id,c.list]));chapter.parts.forEach(p=>lists['p'+p.index]=p.tasks);
 $$('[data-count]').forEach(el=>{const v=lists[el.dataset.count];if(v)el.textContent=numbers(count(v),v.length)});
 $$('[data-chmark]').forEach(el=>{let c=getChap(el.dataset.chmark);el.innerHTML=percent(c.list)===100?icon('check','sm'):c===chapter?icon('right','sm'):''});
 $$('[data-chaps]').forEach(e=>e.textContent=numbers(route.filter(c=>percent(c.list)===100).length,route.length));
 $$('[data-bar] i').forEach(el=>el.style.width=percent(el.parentElement.dataset.bar==='total'?steps:chapter.list)+'%');
 if($('#resume'))$('#resume').innerHTML=resumeText()+' '+icon('arrow');
 if($('[data-total]'))$('[data-total]').textContent=count(steps)+' of '+steps.length+' steps';
 const next=chapter.list.find(s=>!done.has(s.id));
 $$('.step').forEach(el=>{
   const id=el.dataset.step,yes=done.has(id),b=el.querySelector('.check');
   el.classList.toggle('done',yes);el.classList.toggle('now',next?.id===id);el.hidden=hide&&yes;b.setAttribute('aria-pressed',yes);b.innerHTML=yes?icon('check'):b.dataset.num
 });
 chapter.parts.forEach(p=>{const el=$('#part'+p.index),yes=percent(p.tasks)===100;if(!el)return;el.hidden=hide&&yes;el.querySelector('[data-action="finish"]').innerHTML=icon('check','sm')+(yes?'Uncheck section':'Complete section')});
 if($('#allDone'))$('#allDone').hidden=percent(chapter.list)!==100
}
function focusStep(s){
 if(!s)return;
 let el=document.getElementById('task-'+s.id);if(!el)return;
 if(el.hidden){hide=false;walkthrough();el=document.getElementById('task-'+s.id)}
 el.closest('details').open=true;el.scrollIntoView({block:'start'});el.querySelector('.check').focus({preventScroll:true})
}

const dots=(s,cl='')=>`<span class="${cl}">${esc(s)}</span>`;
const searchBox=(name,place)=>`<label class="find">${icon('search')}<input id="${name}" type="search" aria-label="${esc(place)}" placeholder="${esc(place)}" autocomplete="off" value="${name==='filter'?esc(filter):''}" ${name==='omni'?'autofocus':''}></label>`;
function head(k,h,p){return `<div class="page-title"><div class="kicker">${k}</div><h1>${h}</h1><p class="intro">${p}</p></div>`}
function chips(items,selected,tab){return `<div class="chips">${items.map(([k,label,rows])=>`<button data-action="go" data-id="${tab}/${encodeURIComponent(k)}" class="chip ${k===selected?'chosen':''}" aria-pressed="${k===selected}">${esc(label)} ${rows?`<small data-listcount="${k}">${numbers(count(rows),rows.length)}</small>`:''}</button>`).join('')}</div>`}
function filterline(what,select=''){
 return `<div class="filters">${searchBox('filter',what)}${select}${page==='videos'?'':`<button class="chip ${pending?'chosen':''}" aria-pressed="${pending}" data-action="pending">${icon('filter','sm')}Hide done</button>`}<span class="mini" aria-live="polite" id="remaining"></span></div>`
}
const coordinate=n=>(n<0?'−':'')+String(Math.abs(n)).padStart(4,'0');
const coord=o=>[o.x,o.y,o.z].filter(i=>i!=null).map(coordinate).join(', ');
const find=(body,q=filter)=>q.trim().toLowerCase().split(/\s+/).every(s=>key(body).includes(key(s)));
const aFind=(o,q=filter)=>find([o.n,o.region,o.group,o.layer,o.paired||'',coord(o),o.hint||''].join(' '),q);
const qFind=(o,q=filter)=>find([o.title,o.area,o.npc,o.coords,o.shrine||''].join(' '),q);
let shown=[],pin='';
const atlasHead={Shrines:'Mark a shrine when you collect its Light of Blessing. For cave shrines the coordinates point to the shrine, not the cave mouth.',Lightroots:'Each Surface shrine has a Lightroot below it. These pins use the shrine’s horizontal coordinates. Depth and the nearest safe path can vary.',Towers:'Launch from the tower to reveal both map layers. Each entry includes the repair trick and a video shortcut.',Tears:'The pools are numbered in story order. The final pool appears after you collect the first eleven.',Caves:'Each entry shows one entrance. Check it off when you collect the Bubbul Gem and see a check on the cave icon in the game.',Wells:'Speak to Fera for Where Are the Wells? Mark each well when its name appears on the map. Use the video to see the approach.'};
function atlasPage(){
 main.innerHTML=head('Exploration','Hyrule atlas',atlasHead[kind])+chips(Object.keys(atlas).map(k=>[k,k,atlas[k]]),kind,'atlas')+
 filterline('Search names, regions or coordinates',kind==='Shrines'||kind==='Caves'?`<select id="layer" aria-label="Map layer">${['All','Surface','Sky'].map(t=>`<option value="${t}" ${layer===t?'selected':''}>${t==='All'?'All layers':t}</option>`).join('')}</select>`:'')+
 `<div class="atlas"><div class="side"><div class="map" id="map"></div><div class="mapfoot"><div class="between wrapit">${ext(world.refs.map,'Detailed world map') }${ext(world.refs.world,'Object finder')}</div><p class="mini">North is up. The first number increases eastward, the second northward. The third is elevation. Select a pin for its checklist entry.</p></div></div><div class="records" id="records"></div></div>`;
 paintResults()
}
function mapHTML(){
 const pos=o=>[260+o.x*.05,210-o.y*.05];
 let selected=byId(shown,pin);
 return `<div class="between"><b>${kind} · ${shown.length}</b><span class="mini"><i class="legend"></i>To find<i class="legend g"></i>Done</span></div>
 <svg viewBox="0 0 520 420" role="group" aria-label="Coordinate plot of ${kind}. Each location is also available in the list.">
 <defs><pattern id="grid" x="10" y="10" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#bbd9c8" opacity=".23" stroke-width="1"/></pattern></defs>
 <rect width="520" height="420" fill="url(#grid)"/><path d="M260 0V420M0 210H520" stroke="#c1e0c542" stroke-dasharray="4 5"/>
 ${[['HEBRA',88,62],['ELDIN',372,84],['AKKALA',463,57],['CENTRAL',240,194],['LANAYRU',433,185],['GERUDO',81,342],['FARON',285,360],['NECLUDA',411,306]].map(([s,x,y])=>`<text x="${x}" y="${y}" class="maptext">${s}</text>`).join('')}
 <path d="M26 27L19 49L26 44L33 49Z" fill="#dcceb0"/><text x="26" y="22" font-size="12" fill="#f5e9cd" text-anchor="middle">N</text>
 ${shown.map(o=>{let [x,y]=pos(o);return `<circle data-action="pin" data-id="${esc(o.id)}" r="${shown.length>75?5:shown.length>20?6:8}" cx="${x}" cy="${y}" fill="${done.has(o.id)?'#69d4ac':'#f0ce8c'}" stroke="#153731" stroke-width="1.4" class="mPin"><title>${esc(o.n)} · ${coord(o)}</title></circle>`}).join('')}
 ${selected?`<circle cx="${pos(selected)[0]}" cy="${pos(selected)[1]}" r="10" fill="none" stroke="white" stroke-width="2" pointer-events="none"/>`:''}
 </svg>${selected?`<div class="anchor between"><b>${esc(selected.n)}</b><small>${coord(selected)}</small></div>`:''}`
}
function placeRow(o){
 const link=stepById(o.id),matched=logs.find(q=>q.shrine===o.n);
 return `<div class="record ${done.has(o.id)?'done':''} ${pin===o.id?'selected':''}" id="item-${esc(o.id)}">${check(o.id,o.n)}<div class="grow"><b>${esc(o.n)}${kind==='Shrines'?' Shrine':kind==='Lightroots'?' Lightroot':''}</b><div class="where">${esc(o.region)} · ${o.layer}${o.paired?' · Below '+esc(o.paired)+' Shrine':''}</div><div class="coords">${coord(o)}</div>${o.hint?`<p class="bodytext">${esc(o.hint)}</p>`:''}<div class="itemtools">
 ${o.vid?watchBtn(o.vid,o.t,kind==='Lightroots'?'Video map':'Watch · '+time(o.t)):''}
 ${o.url?ext(o.url,'Guide'):''}${o.alt!=null?ext(youtube('altshrine',o.alt),'2nd video','link','vid'):''}
 ${link?linkStep(link,'Route step'):''}${matched?jump('quests/Shrine%20Quest/'+matched.id,'Quest'):''}${o.paired?jump('atlas/Shrines/'+encodeURIComponent('s'+o.paired),'Shrine above'):''}${o.layer==='Surface'&&kind==='Shrines'?jump('atlas/Lightroots/'+encodeURIComponent('r'+mir(o.n)),'Lightroot below'):''}</div></div><button class="icon" data-action="locate" aria-label="Show ${esc(o.n)} on plot" data-id="${esc(o.id)}">${icon('pin')}</button></div>`
}
function questPage(){
 main.innerHTML=head('Adventure Log','Quest log','Tick a quest after the game marks it complete. Matching route steps update automatically. The last two story quests stay checked here after the credits.')+chips(orders.map(k=>[k,({'Side Adventure':'Side adventures','Main Quest':'Main quests','Shrine Quest':'Shrine quests','Side Quest':'Side quests'})[k],logs.filter(o=>o.group===k)]),mode,'quests')+
 filterline('Search by quest, character or location')+`<div class="quest"><div class="records" id="records"></div></div>`;
 paintResults()
}
function questRow(o){
 const s=stepById(o.id);
 return `<div class="record ${done.has(o.id)?'done':''} ${o.id===focusId?'selected':''}" id="item-${o.id}">${check(o.id,o.title)}<div class="grow"><b>${esc(o.title)}</b><div class="where">${esc([o.area,o.npc].filter(Boolean).join(' · '))}</div>${o.coords?`<span class="coords">${esc(o.coords)}</span>`:''}<div class="itemtools">${s?linkStep(s,'Chapter '+pad(s.idx+1)):''}${o.shrine?jump('atlas/Shrines/'+encodeURIComponent('s'+o.shrine),esc(o.shrine)+' Shrine'):''}${ext(o.url,'Walkthrough')}</div></div></div>`
}
function moviePage(){
 main.innerHTML=head('YouTube library','Video walkthroughs','Choose a video for its chapter list, or search for a specific shrine, well, tower or boss. Titles and thumbnails may reveal later encounters.')+filterline('Search video chapters or creators')+'<div class="video-grid" id="records"></div>';
 paintResults()
}
function videoRow(f){
 const v=films[f],t=(filter.trim()&&v.times?.find(a=>find(a[1])))||null,sec=t?t[0]:0;
 return `<div class="video-card">${thumb(f,sec,route.find(c=>c.movies.includes(f))?.pic??1,t?time(sec)+' · '+t[1]:'YouTube')}<div class="video-body"><h3>${esc(filmNames[f])}</h3><span class="mini">${esc(v.channel)}</span><div class="row between">${watchBtn(f,sec,v.times?v.times.length+' chapters':'Play guide')}${ext(youtube(f,sec),'YouTube')}</div></div></div>`
}
function paintResults(){
 let rows;if(page==='atlas'){
  rows=atlas[kind].filter(o=>(layer==='All'||o.layer===layer)&&(!pending||!done.has(o.id))&&aFind(o));shown=rows;$('#map').innerHTML=mapHTML()
 }else if(page==='quests'){
  rows=logs.filter(o=>o.group===mode&&(!pending||!done.has(o.id))&&qFind(o));
  if(mode==='Main Quest')rows.sort((a,b)=>steps.indexOf(stepById(a.id))-steps.indexOf(stepById(b.id)))
 }else rows=Object.keys(films).filter(k=>find([filmNames[k],films[k].title,films[k].channel,...(films[k].times||[]).map(t=>t[1])].join(' ')));
 $('#remaining').textContent=rows.length+' shown';$('#records').innerHTML=rows.map(page==='atlas'?placeRow:page==='quests'?questRow:videoRow).join('')||'<div class="panel blank">No matches. <button class="link" data-action="clear">Clear filters</button></div>';
 $$('[data-listcount]').forEach(el=>{const k=el.dataset.listcount,group=atlas[k]||logs.filter(o=>o.group===k);el.textContent=numbers(count(group),group.length)})
}
function videoModal(f,sec=0){
 const v=films[f];if(!v)return;
 modal(filmNames[f],`<div class="between wrapit"><span class="muted">${esc(v.channel)}</span>${ext(youtube(f,sec),'Open on YouTube','btn','open')}</div>
 <div style="margin:14px 0"><iframe title="${esc(filmNames[f])}" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture" src="https://www.youtube-nocookie.com/embed/${v.id}?start=${sec}&autoplay=1&rel=0&playsinline=1"></iframe></div>
 <p class="mini">If playback is blocked, use “Open on YouTube” to start at ${time(sec)}. Video routes can use a different puzzle order.</p>
 ${v.times?.length?`<div class="dline"><h3>Jump to a moment</h3>${v.times.length>20?searchBox('moments','Filter video chapters'):''}<div class="jumpgrid">${v.times.map(([t,label])=>`<button class="jump ${t===sec?'active':''}" data-action="watch" data-id="${f}" data-sec="${t}"><time>${time(t)}</time>${esc(label)}</button>`).join('')}</div></div>`:''}`,'wide')
}
function showRecord(id,top=true){
 const el=document.getElementById('item-'+id);if(!el)return;
 $$('.record.selected').forEach(r=>r.classList.remove('selected'));el.classList.add('selected');
 if(top){el.scrollIntoView({block:'start'});el.querySelector('.check')?.focus({preventScroll:true})}
}
function refreshStats(){
 $$('.round').forEach(r=>r.style.setProperty('--p',percent(steps)+'%'));$$('[data-percent]').forEach(e=>e.textContent=percent(steps)+'%')
}
function toggle(ids,flag){
 if(ids.includes('q8')||ids.includes('d1'))ids=[...new Set([...ids,'d1','q8'])];
 ids.forEach(id=>{if(!allIds.has(id))return;if(flag)done.add(id);else done.delete(id)});
 persist();refreshStats();
 if(page==='guide')syncGuide();else if(page==='quests'||page==='atlas'){
  let id=ids[0],before=document.getElementById('item-'+id),y=before?.getBoundingClientRect().top;
  paintResults();let row=document.getElementById('item-'+id);
  if(row&&y!=null){window.scrollBy(0,row.getBoundingClientRect().top-y);row.querySelector('.check').focus({preventScroll:true})}
 }
 if(ids.length===1&&flag){const s=stepById(ids[0]);if(s&&percent(route[s.idx].list)===100)toast('Chapter '+pad(s.idx+1)+' complete');else if(s&&byId(logs,s.id))toast('Quest recorded · '+byId(logs,s.id).title);else if(s&&byId(locations,s.id))toast('Atlas updated · '+byId(locations,s.id).n)}
}

const getSource=k=>{const host=new URL(world.refs[k]).host.replace(/^www\./,'');return ({'powerpyx.com':'PowerPyx','nintendolife.com':'Nintendo Life','thonky.com':'Thonky','gamesradar.com':'GamesRadar+','digitaltrends.com':'Digital Trends','zeldacentral.com':'Zelda Central','zeldacollection.de':'ZeldaCollection','gamertw.com':'GamerTW'})[host]||host};
const refNames={9:'Skyview Towers',10:'Prologue',11:'Find Princess Zelda',12:'The Closed Door',14:'To the Kingdom of Hyrule',15:'Crisis at Hyrule Castle',16:'Camera Work in the Depths',17:'Regional Phenomena',18:'Tulin of Rito Village',20:'Yunobo of Goron City',22:'The Sludge-Covered Statue',23:'Sidon of the Zora',24:'The Broken Slate',25:'Restoring the Zora Armor',26:'Clues to the Sky',29:'Riju of Gerudo Town',32:'A Mystery in the Depths',33:'Impa and the Geoglyphs',34:'The Dragon’s Tears',35:'Find the Fifth Sage',36:'Secret of the Ring Ruins',37:'Guidance from Ages Past',38:'Trail of the Master Sword',39:'Recovering the Hero’s Sword',40:'Destroy Ganondorf',46:'Completion checklist',70:'Quest names and starting points',72:'Cave entrances',73:'Well locations',w:'Wind Temple puzzles',f:'Fire Temple puzzles',wa:'Water Temple puzzles',l:'Lightning Temple puzzles',l2:'Mirror rooms and batteries',t:'Tear coordinates',geos:'Geoglyphs and maps',tower:'Tower locations',end:'The extra ending',ger:'Gerudo route',queen:'Queen Gibdo',cas:'Castle sightings',mineru:'Factory and Spirit Temple',seized:'Seized Construct',finish:'The final descent',boss:'The final boss',q37:'Tera',q40:'Mija',q39:'Kaysa',q38:'Cotera',q:'Side quests',adv:'Side adventures',shq:'Shrine quests',shrines:'Shrines and coordinates',coords:'Shrine locations',map:'Interactive map',world:'Hyrule object map',all:'All story quests',rootref:'Surface shrine and Lightroot pairs'};
const sourceList=ids=>`<div class="reflist">${ids.map(k=>`<a href="${esc(world.refs[k])}" target="_blank" rel="noopener noreferrer"><b>${esc(refNames[k]||getSource(k))}</b><small>${esc(getSource(k))} ${icon('open','sm')}</small></a>`).join('')}</div>`;
function refs(credits=false){
 if(credits)modal('References & credits',`<p class="bodytext">An independent, unofficial companion to Nintendo’s The Legend of Zelda™: Tears of the Kingdom. Game names and characters belong to Nintendo. This guide has no connection to your Nintendo account or save file.</p>
 <div class="dline"><h3>How this guide works</h3><p>The 22 chapters follow one suggested route, including optional upgrades. The percentage measures the 347 steps here. The in-game map percentage uses different criteria. Complete the side quest log and exploration lists separately.</p><p>Scenic illustrations are AI-generated interpretations. The instructional diagrams are original schematics, not scale maps. Gameplay thumbnails, videos and chapter timings are provided by the linked YouTube creators. A video’s route or puzzle order may differ.</p>
 <p>Progress, bookmarks and notes stay in this browser. No personal progress is committed to GitHub. The site loads YouTube preview images. Opening the player loads a third-party embed. Notes are included in exports.</p></div><h3>Maps and guide data</h3><p class="bodytext">Coordinates are approximate. Lightroot positions are projected from Surface shrines. Additional quest and shrine references are linked at each entry.</p>${sourceList(['all',70,'q','adv','shq','shrines','coords','rootref',72,73,'t','tower','map','world',46])}`);
 else modal(chapter.title,`<div class="subhead">Video walkthroughs</div>${chapter.movies.map((k,i)=>`<button class="result" data-action="watch" data-id="${k}" data-sec="${i===0&&k===chapter.parts[0].film?chapter.parts[0].sec:0}">${icon('play')}<span><b>${esc(filmNames[k])}</b><small>${esc(films[k].channel)}</small></span>${icon('right')}</button>`).join('')}<div class="eyebrow">Written guides and maps</div>${sourceList([...chapter.refs,'map'])}`)
}
const resultRow=(dest,title,caption,pic)=>`<button class="result" data-action="go" data-id="${esc(dest)}">${typeof pic==='number'?photo(pic):icon(pic)}<span><b>${esc(title)}</b><small>${esc(caption)}</small></span>${icon('right','sm')}</button>`;
function searchAll(q=''){
 let r=[];const tasks=[],where=[],quests=[],video=[];
 if(!q.trim())return '<p class="muted" style="margin:15px 0">Search by chapter, puzzle, character or location. Try “ice wall”, “Ukouh” or “fire temple”.</p>'+route.filter(c=>['wind','flame','water','light','factory'].includes(c.id)).map(c=>resultRow('guide/'+c.id,c.title,c.place,c.pic)).join('');
 for(const c of route){
  if(find(c.title+' '+c.place,q))r.push(resultRow('guide/'+c.id,c.title,'Chapter '+pad(c.idx+1),c.pic));
  c.parts.forEach(p=>{if(find(p.head,q))r.push(resultRow('guide/'+c.id+'/'+encodeURIComponent(p.tasks[0].id),p.head,c.title,c.pic))})
 }
 for(const s of steps)if(find(s.title+' '+s.body,q))tasks.push(resultRow('guide/'+s.chapter+'/'+encodeURIComponent(s.id),s.title,route[s.idx].title,route[s.idx].pic));
 for(const o of locations)if(aFind(o,q))where.push(resultRow('atlas/'+o.group+'/'+encodeURIComponent(o.id),o.n,o.group+' · '+o.region,'map'));
 for(const o of logs)if(qFind(o,q))quests.push(resultRow('quests/'+encodeURIComponent(o.group)+'/'+o.id,o.title,o.group+' · '+o.area,'log'));
 for(const [k,f] of Object.entries(films))if(find(filmNames[k]+' '+f.channel,q))video.push(watchBtn(k,0,filmNames[k],'result'));
 let html=[['Chapters',r],['Quest log',quests],['Atlas',where],['Walkthrough steps',tasks],['YouTube',video]].filter(([,a])=>a.length).map(([n,a])=>`<div class="eyebrow">${n} · ${a.length}${a.length>15?' · first 15 shown':''}</div>${a.slice(0,15).join('')}`).join('');
 return html||'<div class="blank">No results. Try a shorter name.</div>'
}
function marks(){
 const marked=save.marks.map(i=>stepById(i)).filter(Boolean),notes=route.filter(c=>save.notes[c.id]?.trim());
 modal('Bookmarks & notes',`<p class="muted">Use the bookmark beside a step to save it here. Notes belong to the chapter where you wrote them.</p><div class="eyebrow">Saved steps · ${marked.length}</div>${marked.map(s=>resultRow('guide/'+s.chapter+'/'+encodeURIComponent(s.id),s.title,route[s.idx].title,route[s.idx].pic)).join('')||'<p class="muted">No bookmarks yet.</p>'}<div class="eyebrow">Chapter notes · ${notes.length}</div>${notes.map(c=>resultRow('guide/'+c.id+'/notes',c.title,save.notes[c.id].slice(0,145),c.pic)).join('')||'<p class="muted">No notes yet.</p>'}`)
}
function saves(){
 let grouped=[['Walkthrough',steps,'guide/'+save.pos],...orders.map(k=>[({ 'Main Quest':'Main quests','Side Adventure':'Side adventures','Side Quest':'Side quests','Shrine Quest':'Shrine quests' })[k],logs.filter(o=>o.group===k),'quests/'+encodeURIComponent(k)]),...Object.entries(atlas).map(([k,items])=>[k,items,'atlas/'+k])];
 modal('My progress',`<p class="muted">${storageOK?'Saved automatically in this browser.':'Local saving is unavailable.'} Export a backup before switching browsers, clearing site data or changing devices.</p>
 <div class="itemtools"><button class="primary" data-action="export">${icon('download')}Export backup</button><button class="btn" data-action="import">${icon('upload')}Import backup</button></div>
 <div class="savegrid">${grouped.map(([label,rows,link])=>jump(link,`<span class="between wrapit"><b>${label}</b><small>${numbers(count(rows),rows.length)}</small></span>${meter(rows)}`,'')).join('')}<button class="link" data-action="marks">${icon('mark','sm')} ${labelCount(save.marks.length,'bookmark')}</button></div>
 <div class="dline"><h3>Extra collections</h3><p>Enter your totals from the game. The Korok count is lifetime seeds found, including those spent.</p>${sideGoals.map((s,i)=>`<label class="between" style="margin:12px 0"><span>${s}</span><span class="row"><input type="number" inputmode="numeric" style="width:85px;padding:7px;border:1px solid #bcc8b9;border-radius:6px;background:white" min="0" max="${limits[i]}" data-goal="${i}" value="${save.goals[i]}"><small style="width:46px">/ ${limits[i]}</small></span></label>`).join('')}<div class="itemtools">${watchBtn('koroks',0,'Koroks by region')}${watchBtn('sages',0,'Sage’s Wills')}</div></div>
 <div class="dline"><p>Walkthrough progress counts this guide’s steps, including optional upgrades. It is separate from the map completion percentage on your console.</p><button class="btn danger" data-action="reset">Reset local progress…</button></div>`)
}
function exportFile(){
 const data=JSON.stringify({...save,done:[...done]},null,2);
 const url=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='Hyrule-progress-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
let candidate=null;
$('#restore').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  if(file.size>1e6)throw Error('File too large');
  candidate=clean(JSON.parse(await file.text()));
  let n=steps.filter(a=>candidate.done.includes(a.id)).length;
  modal('Restore this backup?',`<p>This file contains ${labelCount(n,'walkthrough step')}, ${labelCount(candidate.marks.length,'bookmark')} and ${labelCount(Object.values(candidate.notes).filter(Boolean).length,'note')}. Replace the current progress on this browser?</p><div class="itemtools"><button class="primary" data-action="replace">Restore backup</button><button class="btn" data-action="saves">Cancel</button></div>`)
 }catch{candidate=null;modal('Backup could not be read','<p>Choose a JSON backup exported by this guide. Your progress is unchanged.</p><div class="itemtools"><button class="btn" data-action="saves">Go back</button></div>')}
 e.target.value=''
};
function render(){
 if(pop.open)pop.close();
 let bits=location.hash.slice(1).split('/').map(x=>{try{return decodeURIComponent(x)}catch{return ''}});
 let [tab,k,id]=bits;page=tabs.some(t=>t[0]===tab)?tab:'guide';focusId=id||'';filter='';layer='All';pin='';pending=false;showNotes=id==='notes';
 if(tab==='main'){main.focus();main.scrollIntoView();return}
 if(page==='guide'){chapter=k?getChap(k):getChap(save.pos);if(save.pos!==chapter.id){save.pos=chapter.id;persist()}}
 else if(page==='atlas'){kind=Object.hasOwn(atlas,k)?k:'Shrines';if(byId(atlas[kind],id))pin=id}
 else if(page==='quests')mode=orders.includes(k)?k:orders[0];
 bar();hero();main.className='wrap';({guide:walkthrough,atlas:atlasPage,quests:questPage,videos:moviePage})[page]();
 document.title=(page==='guide'?chapter.title:tabs.find(t=>t[0]===page)[1])+' · Tears of the Kingdom';
 window.scrollTo(0,0);
 if(page==='guide'&&tab==='guide'){
  if(id==='notes'){$('#notes').scrollIntoView();$('#notes textarea').focus({preventScroll:true})}
  else if(stepById(id)?.chapter===chapter.id)focusStep(stepById(id));
  else $('#reading').scrollIntoView()
 }else if(id)showRecord(id);
 const chosen=$('.chips .chosen');if(chosen)chosen.parentElement.scrollLeft=Math.max(0,chosen.offsetLeft-55)
}
document.addEventListener('input',e=>{
 let el=e.target;
 if(el.id==='filter'){filter=el.value;paintResults()}
 else if(el.id==='omni')$('#hits').innerHTML=searchAll(el.value);
 else if(el.id==='moments')$$('.jump').forEach(b=>b.hidden=!find(b.textContent,el.value));
 else if(el.closest('#notes')){save.notes[chapter.id]=el.value;if(!el.value)delete save.notes[chapter.id];persist();$('#noteind').textContent=el.value?' •':'';$('#note-status').textContent=storageOK?'Saved in this browser':'Session only'}
});
document.addEventListener('change',e=>{
 const el=e.target;if(el.id==='layer'){layer=el.value;paintResults()}
 if(el.dataset.goal!=null){const i=Number(el.dataset.goal);save.goals[i]=Math.max(0,Math.min(limits[i],Math.floor(Number(el.value)||0)));el.value=save.goals[i];persist()}
});
document.addEventListener('keydown',e=>{if((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'))&&!pop.open){e.preventDefault();$('[data-action="search"]').click()}});
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-action],[data-ch]');if(!el)return;
 const {action:a,id,ch}=el.dataset;
 if(ch){if(!ev.metaKey&&!ev.ctrlKey){ev.preventDefault();go('guide/'+ch)}return}
 switch(a){
 case 'go':go(id);break;
 case 'close':pop.close();break;
 case 'watch':videoModal(id,+el.dataset.sec||0);break;
 case 'menu':modal('Chapters',menu());pop.querySelector('.current')?.scrollIntoView({block:'center'});break;
 case 'resume':{
  const s=chapter.list.find(s=>!done.has(s.id))||steps.find(s=>s.idx>chapter.idx&&!done.has(s.id))||steps.find(s=>!done.has(s.id));
  if(!s)saves();else if(s.chapter===chapter.id){if(!count(chapter.list)){$('#reading').scrollIntoView();$('#part0').open=true}else focusStep(s)}else go('guide/'+s.chapter+'/'+encodeURIComponent(s.id));
  break}
 case 'search':modal('Search the guide',searchBox('omni','Search everything')+'<div id="hits">'+searchAll()+'</div>');break;
 case 'marks':marks();break;
 case 'mark':{let on=save.marks.includes(id);save.marks=on?save.marks.filter(k=>k!==id):[id,...save.marks];el.setAttribute('aria-pressed',!on);el.classList.toggle('saved',!on);persist();toast(on?'Bookmark removed':'Step bookmarked');break}
 case 'note':showNotes=!showNotes;$('#notes').hidden=!showNotes;el.classList.toggle('filterOn',showNotes);el.setAttribute('aria-expanded',showNotes);if(showNotes)$('#notes textarea').focus();break;
 case 'check':toggle([id],!done.has(id));break;
 case 'finish':{let p=chapter.parts[+id];toggle(p.tasks.map(s=>s.id),percent(p.tasks)!==100);break}
 case 'hide':hide=!hide;el.classList.toggle('filterOn',hide);el.setAttribute('aria-pressed',hide);el.innerHTML=icon('filter','sm')+(hide?'Show all':'Hide done');syncGuide();break;
 case 'pending':pending=!pending;el.classList.toggle('chosen',pending);el.setAttribute('aria-pressed',pending);paintResults();break;
 case 'clear':filter='';pending=false;layer='All';({atlas:atlasPage,quests:questPage,videos:moviePage})[page]();break;
 case 'locate':case 'pin':pin=id;$('#map').innerHTML=mapHTML();showRecord(id,a==='pin');if(a==='locate')$('#map').scrollIntoView({block:'nearest'});break;
 case 'fig':modal(diagrams[id][0],'<div class="pan">'+figure(id)+'</div><p class="bodytext">'+esc(diagrams[id][1])+'</p>','figureview');break;
 case 'refs':refs();break;
 case 'sources':refs(true);break;
 case 'saves':saves();break;
 case 'export':exportFile();break;
 case 'import':$('#restore').click();break;
 case 'reset':candidate=blankSave();modal('Reset this browser?',`<p>All checks, notes, bookmarks and extra counters on this browser will be removed. Save a backup first if you want to keep them.</p><div class="itemtools"><button class="btn" data-action="export">Export backup</button><button class="btn" data-action="saves">Cancel</button><button class="btn danger" data-action="replace">Reset everything</button></div>`);break;
 case 'replace':if(candidate){save=candidate;done=new Set(save.done);candidate=null;persist();hide=false;go('home');toast('Progress updated')}break
 }
});
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{if(e.key===STORE&&e.newValue&&!pop.open&&!document.querySelector('textarea:focus')){try{save=clean(JSON.parse(e.newValue));done=new Set(save.done);refreshStats();if(page==='guide'){const y=scrollY;walkthrough();scrollTo(0,y)}else if(page!=='videos')paintResults()}catch{}}});
if('scrollRestoration' in history)history.scrollRestoration='manual';
render();
