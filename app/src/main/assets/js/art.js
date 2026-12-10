/* رسوم توضيحية لكل نوع تمرين، مرسومة بالكود (SVG) ودون إنترنت */
var ART={};
var A_HEAD='<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">';
var A_PITCH='<rect x="6" y="6" width="308" height="158" rx="10" fill="#0a1410" stroke="#1e2822" stroke-width="2"/>';
function cone(x,y){return '<polygon points="'+x+','+(y-9)+' '+(x-7)+','+(y+7)+' '+(x+7)+','+(y+7)+'" fill="#ffb020"/>'}
function ball(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="7" fill="#f1f5f3" stroke="#00ff88" stroke-width="2"/>'}
function man(x,y){return '<circle cx="'+x+'" cy="'+(y-10)+'" r="6" fill="#00ff88"/><rect x="'+(x-5)+'" y="'+(y-3)+'" width="10" height="16" rx="4" fill="#00ff88"/>'}
var ARW='<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#00ff88"/></marker></defs>';
function path(d){return '<path d="'+d+'" fill="none" stroke="#00ff88" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#ah)"/>'}

ART.sprint=A_HEAD+ARW+A_PITCH+man(40,85)+cone(40,130)+cone(280,130)+path('M62,85 L270,85')+'<text x="160" y="70" fill="#85918a" font-size="14" text-anchor="middle">أقصى سرعة</text></svg>';

ART.cones=A_HEAD+ARW+A_PITCH+cone(60,85)+cone(110,60)+cone(160,110)+cone(210,60)+cone(260,85)+ball(40,100)+path('M45,100 C75,125 90,60 120,85 S185,120 205,85 S245,55 285,95')+'</svg>';

ART.cut=A_HEAD+ARW+A_PITCH+man(40,130)+cone(170,80)+path('M62,125 L160,90 L270,40')+'<text x="230" y="140" fill="#85918a" font-size="14" text-anchor="middle">غيّر الاتجاه</text></svg>';

ART.shoot='<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">'+ARW+A_PITCH+'<rect x="90" y="14" width="140" height="48" fill="none" stroke="#f1f5f3" stroke-width="3"/><line x1="90" y1="14" x2="230" y2="14" stroke="#f1f5f3" stroke-width="3"/>'+ball(60,135)+man(40,145)+path('M70,128 L100,28')+'<circle cx="104" cy="26" r="5" fill="#ffb020"/></svg>';

ART.cross=A_HEAD+ARW+A_PITCH+'<rect x="110" y="8" width="100" height="44" fill="none" stroke="#1e2822" stroke-width="2"/>'+man(30,140)+ball(50,140)+path('M60,135 C100,150 180,110 195,45')+'<text x="260" y="100" fill="#85918a" font-size="14" text-anchor="middle">إلى القائم البعيد</text></svg>';

ART.wall=A_HEAD+ARW+A_PITCH+'<rect x="262" y="20" width="14" height="130" fill="#1e2822"/>'+man(60,95)+ball(100,100)+path('M110,98 L252,98')+path('M252,108 L120,108')+'</svg>';

ART.strength=A_HEAD+A_PITCH+'<circle cx="160" cy="45" r="14" fill="#00ff88"/><path d="M160,60 L160,100 M160,70 L130,90 M160,70 L190,90 M160,100 L135,140 M160,100 L185,140" stroke="#00ff88" stroke-width="8" stroke-linecap="round" fill="none"/></svg>';

ART.plank=A_HEAD+A_PITCH+'<circle cx="80" cy="105" r="12" fill="#00ff88"/><path d="M95,112 L250,125 M95,112 L100,140" stroke="#00ff88" stroke-width="9" stroke-linecap="round" fill="none"/><line x1="40" y1="145" x2="285" y2="145" stroke="#1e2822" stroke-width="3"/></svg>';

ART.run=A_HEAD+ARW+A_PITCH+man(50,85)+path('M75,85 C140,40 200,130 275,85')+'</svg>';

ART.stretch=A_HEAD+A_PITCH+'<circle cx="130" cy="60" r="12" fill="#00ff88"/><path d="M135,72 L150,115 M145,85 L205,60 M150,115 L120,148 M150,115 L195,148" stroke="#00ff88" stroke-width="8" stroke-linecap="round" fill="none"/></svg>';

ART.rest=A_HEAD+A_PITCH+'<circle cx="160" cy="85" r="34" fill="none" stroke="#00ff88" stroke-width="4"/><path d="M146,85 L156,96 L176,72" stroke="#00ff88" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function art(k){return '<div class="art">'+(ART[k]||ART.rest)+'</div>'}
