/* المؤقت: يعتمد على الوقت الحقيقي، فيبقى دقيقاً حتى لو توقفت الشاشة لحظة */
var T=null;

function startEx(d,i){
 if(T)clearInterval(T.iv);
 var e=getDay(d).ex[i];
 T={d:d,i:i,e:e,rd:1,ph:'w',tot:e.t,end:Date.now()+e.t*1000,pause:false,rem:0,last:-1};
 $('tm').hidden=false;
 awake(true);
 buildT();buzz(80);beep(660,0.25);
 T.iv=setInterval(tick,250);
}

function left(){
 if(!T)return 0;
 if(T.pause)return T.rem;
 return Math.max(0,Math.ceil((T.end-Date.now())/1000));
}

function buildT(){
 var e=T.e,w=T.ph==='w',col=w?'#00ff88':'#ffb020',C=2*Math.PI*115;
 $('tm').innerHTML='<span class="badge" style="color:'+col+';background:'+(w?'rgba(0,255,136,.12)':'rgba(255,176,32,.12)')+'">'+(w?'وقت التمرين':'وقت الراحة')+'</span>'+
 '<div style="font-size:22px;font-weight:900;text-align:center">'+e.n+'</div>'+
 (e.r>1?'<div class="sub">الجولة '+T.rd+' من '+e.r+'</div>':'')+
 '<div class="tring"><svg viewBox="0 0 250 250"><circle cx="125" cy="125" r="115" fill="none" stroke="#1e2822" stroke-width="12"/><circle id="tc" cx="125" cy="125" r="115" fill="none" stroke="'+col+'" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="0"/></svg><div class="c"><div class="t" id="tt" style="color:'+col+'"></div></div></div>'+
 (w?art(e.a):'')+
 '<div class="set" style="width:100%"><div style="font-size:14px;line-height:1.8;color:var(--mut)">'+(w?e.d:'اشرب قليلاً من الماء وتنفس بعمق. الجولة القادمة تبدأ بعد انتهاء الوقت.')+'</div></div>'+
 '<div style="width:100%;margin-top:auto"><div class="tbtns"><button class="btn sec" id="tp" onclick="pauseT()">إيقاف مؤقت</button><button class="btn sec" onclick="skipT()">تخطي</button></div><button class="btn sec" onclick="endT(false)">إنهاء التمرين</button></div>';
 updT();
}

function updT(){
 var C=2*Math.PI*115,l=left(),m=Math.floor(l/60),s=l%60;
 $('tt').textContent=m+':'+(s<10?'0':'')+s;
 $('tc').setAttribute('stroke-dashoffset',C*(1-l/T.tot));
 $('tp').textContent=T.pause?'متابعة':'إيقاف مؤقت';
}

function tick(){
 if(!T||T.pause)return;
 var l=left();
 if(l!==T.last){
  T.last=l;
  if(l>0&&l<=3)beep(880,0.12);
  if(l<=0){stepT();return}
  updT();
 }
}

function stepT(){
 var e=T.e;
 if(T.ph==='w'){
  if(T.rd>=e.r){endT(true);return}
  if(e.rest>0){T.ph='r';T.tot=e.rest}else{T.rd++;T.tot=e.t}
  buzz([150,60,150]);beep(520,0.3);
 }else{
  T.rd++;T.ph='w';T.tot=e.t;
  buzz([300]);beep(880,0.35);
 }
 T.end=Date.now()+T.tot*1000;T.last=-1;
 buildT();
}

function pauseT(){
 if(!T)return;
 if(T.pause){T.pause=false;T.end=Date.now()+T.rem*1000}
 else{T.rem=left();T.pause=true}
 updT();
}

function skipT(){if(T)stepT()}

function endT(ok){
 if(!T)return;
 clearInterval(T.iv);
 var t=T;T=null;
 $('tm').hidden=true;
 awake(false);
 if(ok){
  buzz([300,100,300,100,500]);
  beep(660,0.2);setTimeout(function(){beep(880,0.2)},200);setTimeout(function(){beep(1100,0.4)},400);
  if(!isDone(t.d,t.i))mark(t.d,t.i);
  toast(dayDone(t.d)?'🏆 اكتمل تدريب اليوم '+t.d:'أحسنت! تم التمرين ✓');
 }
 render();
}
