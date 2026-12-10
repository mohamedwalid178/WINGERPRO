var tab='today',sel=Math.min(cur(),90),rc=false;

function ring(p,size,sw){var r=(size-sw)/2,c=2*Math.PI*r,h=size/2;return '<svg width="'+size+'" height="'+size+'" style="transform:rotate(-90deg)"><circle cx="'+h+'" cy="'+h+'" r="'+r+'" fill="none" stroke="#1e2822" stroke-width="'+sw+'"/><circle cx="'+h+'" cy="'+h+'" r="'+r+'" fill="none" stroke="#00ff88" stroke-width="'+sw+'" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+c*(1-p)+'"/></svg>'}

function vToday(){
 var d=sel,day=getDay(d),tot=day.ex.length,c=cur(),n=0;
 day.ex.forEach(function(_,i){if(isDone(d,i))n++});
 var h='<div class="top"><div class="logo">WINGER <b>PRO</b></div><div class="chip g">🔥 '+streak()+' يوم</div></div>';
 if(S.name)h+='<div class="sub" style="margin:-6px 2px 14px">أهلاً يا '+esc(S.name)+'، جاهز؟</div>';
 h+='<div class="hero"><div class="row"><div><span class="badge">المرحلة '+day.ph+' · '+PH[day.ph]+'</span><div class="big">اليوم <span>'+d+'</span> / 90</div><div class="sub">'+day.th+' · نحو '+day.min+' دقيقة</div></div><div class="rw">'+ring(n/tot,84,8)+'<b>'+n+'/'+tot+'</b></div></div>';
 if(n===tot){h+='<button class="btn dis">اليوم مكتمل ✓</button>';if(d<90)h+='<button class="btn sec" onclick="go('+(d+1)+')">الانتقال لليوم التالي</button>'}
 else h+='<button class="btn" onclick="startNext()">'+(n?'تابع التدريب':'ابدأ التدريب')+'</button>';
 h+='</div>';
 if(c===91)h+='<div class="set" style="margin-top:12px;text-align:center"><b style="color:var(--g)">🏆 أنهيت خطة الـ 90 يوماً!</b></div>';
 else if(d!==c)h+='<button class="btn sec" onclick="go('+c+')">العودة ليومك الحالي (اليوم '+c+')</button>';
 h+='<div class="sec-t">تمارين اليوم</div>';
 day.ex.forEach(function(e,i){var dn=isDone(d,i);
  h+='<div class="ex'+(dn?' done':'')+'"><div class="num">'+(i+1)+'</div><div class="inf"><div class="n">'+e.n+'</div><div class="d">'+e.d+'</div><div class="m">'+meta(e)+'</div></div><div class="actions"><button class="ic" onclick="startEx('+d+','+i+')">▶</button><button class="ic'+(dn?' on':'')+'" onclick="tog('+d+','+i+')">✓</button></div></div>'});
 h+='<div class="set" style="margin-top:14px"><b style="color:var(--g)">نصيحة اليوم</b><div class="sub" style="margin-top:6px;line-height:1.7">'+TIPS[d%TIPS.length]+'</div></div>';
 return h;
}

function vPlan(){
 var c=cur(),h='<div class="top"><div class="logo">الخطة</div><div class="chip g">'+doneDays()+' / 90</div></div>';
 [[1,30],[31,60],[61,90]].forEach(function(r,i){
  h+='<div class="sec-t">المرحلة '+(i+1)+' · '+PH[i+1]+' <span style="color:var(--mut);font-weight:500;font-size:12px">(أيام '+r[0]+'–'+r[1]+')</span></div><div class="grid">';
  for(var d=r[0];d<=r[1];d++){var cl=dayDone(d)?' done':d===c?' cur':'';h+='<button class="cell'+cl+(d%7===0?' rest':'')+'" onclick="go('+d+')">'+d+'</button>'}
  h+='</div>'});
 return h+'<div class="sub" style="margin-top:16px">الخط المتقطع = يوم راحة نشطة. اضغط أي يوم لعرض تمارينه.</div>';
}

function card(v,l){return '<div class="card"><div class="v">'+v+'</div><div class="l">'+l+'</div></div>'}

function vStats(){
 var mb=minsByDate(),tot=0,ex=0,k,d;
 for(k in mb)tot+=mb[k];
 for(d in S.done)ex+=Object.keys(S.done[d]).length;
 var dd=doneDays(),WD=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'],wk=[];
 for(var i=6;i>=0;i--){var dt=new Date();dt.setDate(dt.getDate()-i);wk.push({l:WD[dt.getDay()],m:Math.round((mb[ds(dt)]||0)/60)})}
 var mx=Math.max.apply(null,[30].concat(wk.map(function(x){return x.m})));
 var lv=dd>=90?'أسطورة':dd>=60?'محترف':dd>=30?'متقدم':dd>=10?'صاعد':'مبتدئ';
 var h='<div class="top"><div class="logo">الإحصائيات</div><div class="chip g">'+lv+'</div></div><div class="cards">'+card(dd,'يوم مكتمل')+card(streak(),'سلسلة حالية 🔥')+card(best(),'أفضل سلسلة')+card(Math.round(tot/60),'دقيقة تدريب')+card(ex,'تمرين منجز')+card(Math.round(dd/90*100)+'%','من الخطة')+'</div>';
 h+='<div class="sec-t">آخر 7 أيام (بالدقائق)</div><div class="set"><div class="bars">'+wk.map(function(x){return '<div class="bar"><small>'+x.m+'</small><i style="height:'+Math.round(x.m/mx*90)+'px"></i><span>'+x.l+'</span></div>'}).join('')+'</div></div>';
 h+='<div class="sec-t">تقدم المراحل</div>';
 [[1,30],[31,60],[61,90]].forEach(function(r,i){var c=0;for(var d=r[0];d<=r[1];d++)if(dayDone(d))c++;
  h+='<div class="set"><div class="line" style="margin-bottom:10px;font-weight:700;font-size:14px"><span>المرحلة '+(i+1)+' · '+PH[i+1]+'</span><span style="color:var(--g)">'+c+' / 30</span></div><div class="pb"><i style="width:'+(c/30*100)+'%"></i></div></div>'});
 return h;
}

function vSet(){
 return '<div class="top"><div class="logo">الإعدادات</div></div>'+
 '<div class="set"><b>اسمك</b><input class="txt" id="nm" value="'+esc(S.name)+'" placeholder="اكتب اسمك" oninput="S.name=this.value;save()"></div>'+
 '<div class="set line"><div><b>الاهتزاز</b><div class="sub">عند بدء الراحة وانتهاء التمرين</div></div><div class="sw'+(S.vib?' on':'')+'" onclick="S.vib=!S.vib;save();render()"></div></div>'+
 '<div class="set line"><div><b>الصوت</b><div class="sub">صفارات العد التنازلي والبدء والانتهاء</div></div><div class="sw'+(S.snd?' on':'')+'" onclick="S.snd=!S.snd;save();render();beep(660,0.2)"></div></div>'+
 '<button class="btn sec red" onclick="resetAll()">'+(rc?'اضغط مرة أخرى للتأكيد':'إعادة ضبط كل التقدم')+'</button>'+
 '<div class="sub" style="text-align:center;margin-top:22px;line-height:1.8">WINGER PRO · الإصدار 1.0<br>يعمل دون إنترنت، وبياناتك محفوظة على هاتفك فقط.</div>';
}
