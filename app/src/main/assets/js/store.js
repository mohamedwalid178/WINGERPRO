var $=function(id){return document.getElementById(id)};
var S;try{S=JSON.parse(localStorage.getItem('wpro'))}catch(e){}
S=Object.assign({name:'',vib:true,snd:true,done:{}},S||{});
function save(){try{localStorage.setItem('wpro',JSON.stringify(S))}catch(e){}}

function ds(dt){return dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(t){if(t<60)return t+' ث';var m=Math.floor(t/60),s=t%60;return m+' د'+(s?' '+s+' ث':'')}
function buzz(p){if(S.vib&&navigator.vibrate){try{navigator.vibrate(p)}catch(e){}}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('show')},2300)}
function awake(on){try{if(window.Android&&Android.keepAwake)Android.keepAwake(on)}catch(e){}}

var AC=null;
function beep(f,d,v){
 if(!S.snd)return;
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  var o=AC.createOscillator(),g=AC.createGain();
  o.type='sine';o.frequency.value=f;
  g.gain.value=v||0.15;
  o.connect(g);g.connect(AC.destination);
  var t=AC.currentTime;
  g.gain.setValueAtTime(v||0.15,t);
  g.gain.exponentialRampToValueAtTime(0.001,t+d);
  o.start(t);o.stop(t+d);
 }catch(e){}
                 }
