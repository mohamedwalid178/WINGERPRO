function render(){
 var m=$('main'),st=m.scrollTop;
 m.innerHTML=({today:vToday,plan:vPlan,stats:vStats,set:vSet})[tab]();
 m.scrollTop=st;
 var N=[['today','اليوم','<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'],
 ['plan','الخطة','<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'],
 ['stats','الإحصائيات','<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>'],
 ['set','الإعدادات','<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>']];
 $('nav').innerHTML=N.map(function(n){return '<button class="'+(n[0]===tab?'on':'')+'" onclick="setTab(\''+n[0]+'\')"><svg viewBox="0 0 24 24">'+n[2]+'</svg>'+n[1]+'</button>'}).join('');
}

function setTab(t){tab=t;render();$('main').scrollTop=0}
function go(d){sel=d;tab='today';render();$('main').scrollTop=0}
function mark(d,i){S.done[d]=S.done[d]||{};S.done[d][i]=ds(new Date());save()}

function tog(d,i){
 if(isDone(d,i)){delete S.done[d][i];if(!Object.keys(S.done[d]).length)delete S.done[d];save()}
 else{mark(d,i);beep(880,0.15);if(dayDone(d)){toast('🏆 اكتمل تدريب اليوم '+d);buzz([200,100,300])}}
 render();
}

function resetAll(){
 if(!rc){rc=true;render();setTimeout(function(){rc=false;if(tab==='set')render()},4000);return}
 S.done={};save();rc=false;sel=1;toast('تمت إعادة الضبط');render();
}

function startNext(){
 var d=sel,day=getDay(d);
 for(var i=0;i<day.ex.length;i++)if(!isDone(d,i)){startEx(d,i);return}
}

render();
setTimeout(function(){var s=$('splash');if(s){s.classList.add('out');setTimeout(function(){s.style.display='none'},700)}},1500);
