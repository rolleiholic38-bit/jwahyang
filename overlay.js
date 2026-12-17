
(function(){
if(window.__jh)return;window.__jh=true;
var NAMES=[["자","子"],["계","癸"],["축","丑"],["간","艮"],["인","寅"],["갑","甲"],["묘","卯"],["을","乙"],["진","辰"],["손","巽"],["사","巳"],["병","丙"],["오","午"],["정","丁"],["미","未"],["곤","坤"],["신","申"],["경","庚"],["유","酉"],["신","辛"],["술","戌"],["건","乾"],["해","亥"],["임","壬"]];
var MAPKIND=/kakao\.com|daum\.net/i.test(location.hostname)?'daum':'naver';
var origin=null,cur=null,dragging=false,measure=false,flipped=false,lastTrue=null,adj=0,conv=0;

var st=document.createElement('style');
st.textContent='#jh-panel{position:fixed;top:84px;right:12px;width:310px;max-height:calc(100vh - 96px);overflow:auto;padding:12px 14px;background:#fff;color:#1d2a24;border:1px solid #cfd8d2;border-radius:10px;z-index:2147483647;font:13px/1.5 "Malgun Gothic",sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.3)}'
+'#jh-panel button{padding:6px 10px;margin:3px 3px 0 0;border:1px solid #9fb0a6;background:#f6f9f7;border-radius:6px;cursor:pointer;font:inherit}'
+'#jh-panel button:hover{background:#e8f1ec}'
+'#jh-panel button.on{background:#1f6b4f;color:#fff;border-color:#1f6b4f}'
+'#jh-panel input[type=number],#jh-panel select{padding:3px;border:1px solid #b9c5bd;border-radius:4px}'
+'#jh-panel summary{cursor:pointer;color:#1f6b4f}'
+'#jh-big{font-size:34px;font-weight:800;margin-top:10px;line-height:1.15;color:#14442f}'
+'#jh-hanja{font-size:18px;color:#4a5a52;margin-bottom:6px;letter-spacing:2px}'
+'#jh-gm{margin-top:8px;padding:8px 10px;border-radius:6px;border:1px solid #c9d1c6;font-weight:600}'
+'#jh-gm.bad{background:#fde8e5;border-color:#d23b2e;color:#7a1d14}'
+'#jh-gm.warn{background:#fff4dc;border-color:#d9a21b;color:#6b4a00}'
+'#jh-gm.ok{background:#e6f3ec;border-color:#1f6b4f;color:#14442f}'
+'#jh-hint{font-size:12px;color:#5b6b63;margin-top:8px}'
+'#jh-bar{position:fixed;top:0;left:0;right:0;height:74px;z-index:2147483647;background:#f4f6f9;color:#1c2b3a;font:600 14px "Malgun Gothic","Noto Sans KR","Apple SD Gothic Neo",sans-serif;-webkit-font-smoothing:antialiased;white-space:nowrap;overflow:hidden;border-bottom:1px solid #b9c2cf;box-shadow:0 1px 4px rgba(20,40,70,.12)}'
+'#jh-menu{height:32px;display:flex;gap:0;padding:0 8px;background:#1f3a5f;overflow-x:auto;white-space:nowrap}'
+'#jh-menu .mi{padding:0 22px;line-height:32px;height:32px;color:#c9d6e8;cursor:pointer;font-weight:700;font-size:15px;user-select:none;border-radius:0;background:transparent;letter-spacing:.3px}'
+'#jh-menu .mi:hover{background:#2a4a78;color:#fff}@media(max-width:600px){#jh-menu .mi{padding:0 7px;font-size:13px;flex:0 0 auto}}'
+'#jh-menu .mi.on,#jh-menu .mi.on:hover{color:#1f3a5f;background:#f4f6f9;font-weight:800}'
+'#jh-info{height:42px;display:flex;align-items:center;gap:8px;padding:0 10px}'
+'#jh-bar .c{display:flex;align-items:center;gap:6px;background:transparent;padding:0 10px 0 0;height:28px;border-radius:0;border-right:1px solid #c7cfda;color:#3a4a5e;font-size:13px}'
+'#jh-bar .c b{font-weight:700;color:#3a4a5e}'
+'#jh-bar .v{background:#fff;color:#0f1d2c;font-weight:700;font-size:15px;padding:2px 8px;border:1px solid #aeb8c6;border-radius:3px;min-width:44px;text-align:center}'
+'#jh-bar .adr{display:flex;align-items:center;gap:6px;margin-right:6px;padding-right:12px;border-right:2px solid #1f3a5f;height:30px}'
+'#jh-bar .adr b{color:#1f3a5f;font-weight:800}'
+'#jh-bar .adr input{width:300px;height:26px;padding:0 8px;font:600 14px "Malgun Gothic",sans-serif;border:2px solid #1f3a5f;border-radius:3px;background:#fff;color:#0f1d2c;outline:none}'
+'#jh-bar .adr input:focus{border-color:#2a6fd6;box-shadow:0 0 0 2px rgba(42,111,214,.25)}'
+'#jh-bar .adr button{height:30px;padding:0 14px;font:700 14px "Malgun Gothic",sans-serif;color:#fff;background:#1f3a5f;border:0;border-radius:3px;cursor:pointer}'
+'#jh-bar .adr button:hover{background:#2a4a78}'
+'#jh-bar .r{color:#b3261e;font-weight:800}'
+'#jh-bar .g{background:#fff;color:#14442f;font-weight:700}'
+'#jh-bar .w{background:#fff3cd;color:#6b4a00;font-weight:700}'
+'#jh-bar .x{background:#fde8e5;color:#a01d12;font-weight:700}';
document.head.appendChild(st);

var cv=document.createElement('canvas');
cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483646;pointer-events:none;touch-action:none';
document.body.appendChild(cv);
var ctx=cv.getContext('2d');
function resize(){var d=window.devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);draw()}
window.addEventListener('resize',resize);

var p=document.createElement('div');p.id='jh-panel';
p.innerHTML='<b>좌향 측정기</b><br>'
+'<button id="jh-mode">측정 모드 켜기</button><button id="jh-flip">앞뒤 반전</button><button id="jh-fold" type="button">왼쪽 패널 접기/펴기</button><button id="jh-swmap" type="button"></button>'
+'<div id="jh-big">-</div><div id="jh-hanja"></div>'
+'<div>향 진북 <span id="jh-t1">-</span> / 자북 <span id="jh-t2">-</span></div>'
+'<div id="jh-gm">측정 전</div>'
+'<div id="jh-geo" style="font-size:12px;color:#4a5a52;margin-top:4px"></div>'
+'<div style="margin-top:6px">미세조정 <span id="jh-adj">0.0°</span><br><button id="jh-m1">-1°</button><button id="jh-m01">-0.1°</button><button id="jh-p01">+0.1°</button><button id="jh-p1">+1°</button></div>'
+'<div style="margin-top:6px">입주 년도 <input type="number" id="jh-year" style="width:70px"></div>'
+'<div id="jh-chart" style="margin-top:6px;font-size:12px"></div>'
+'<details style="margin-top:8px;border-top:1px solid #ddd;padding-top:6px"><summary><b>위치·보정 설정</b></summary>'
+'<div>위도 <input type="number" id="jh-lat" value="37.5665" step="0.0001" style="width:82px"> 경도 <input type="number" id="jh-lon" value="126.9780" step="0.0001" style="width:88px"></div>'
+'<label><input type="checkbox" id="jh-auto" checked> 지도 주소에서 위치 자동 읽기</label>'
+'<div>지도 투영 <select id="jh-proj" style="max-width:170px"><option value="127.5" selected>네이버 TM · UTM-K (127.5°E)</option><option value="none">웹 메르카토르 (도편각 0)</option><option value="125">서부원점 (125°E)</option><option value="127">중부원점 (127°E)</option><option value="129">동부원점 (129°E)</option><option value="131">동해원점 (131°E)</option></select></div>'
+'<label><input type="checkbox" id="jh-autodec" checked> 자편각 자동 계산 (WMM2025)</label>'
+'<div>자편각 기준 시점 <input type="number" id="jh-dy" step="0.1" placeholder="오늘" style="width:80px"> (비우면 오늘 · 2020.9면 옛 프로그램 값)</div>'
+'<div>자편각(서쪽 +) <input type="number" id="jh-decl" value="9.03" step="0.01" style="width:70px" disabled>°</div>'
+'<label><input type="checkbox" id="jh-mag" checked> 자북 기준 24방위</label>'
+'<div>귀갑공망 허용폭 ±<input type="number" id="jh-gui" value="0.5" step="0.1" min="0" style="width:56px">° (0이면 끔)</div>'
+'</details>'
+'<div id="jh-hint">측정 모드를 켜고 건물 중심에서 앞쪽으로 끌어주세요. 지도를 움직이거나 확대하려면 측정 모드를 끄세요. 지도는 북쪽이 위로 고정된 상태여야 해요.</div>';
var bar=document.createElement('div');bar.id='jh-bar';
bar.innerHTML='<div id="jh-menu"><span class="mi on" data-s="map">좌향측정</span><span class="mi" data-s="chart">비성반결과</span><span class="mi" data-s="plan">구궁분할</span><span class="mi" data-s="ng">나경</span><span class="mi" data-s="exp">해설</span><span class="mi" data-s="mv">이사시기</span></div><div id="jh-info"><span class="adr"><b>주소</b><input id="jh-addr" type="text" placeholder="주소 또는 위도,경도 입력 후 Enter"><button id="jh-ago">이동</button></span>'
+'<span class="c"><b>좌</b><span class="v" id="jb-z">-</span><b>坐</b><span class="v" id="jb-x">-</span><b>向</b><span class="v" id="jb-k">-</span></span>'
+'<span class="c"><b>자편각</b><span class="v" id="jb-d">-</span></span>'
+'<span class="c"><b>도편각</b><span class="v" id="jb-c">-</span></span>'
+'<span class="c"><b>도자각</b><span class="v r" id="jb-dc">-</span></span>'
+'<span class="c"><b>향도수</b><span class="v" id="jb-b">-</span></span>'
+'<span class="c"><b>四局</b><span class="v" id="jb-s" style="min-width:110px">-</span></span></div>';
document.body.appendChild(bar);
document.body.appendChild(p);
function $(id){return document.getElementById(id)}

$('jh-mode').onclick=function(){
  measure=!measure;
  $('jh-mode').classList.toggle('on',measure);
  $('jh-mode').textContent=measure?'측정 모드 끄기':'측정 모드 켜기';
  cv.style.pointerEvents=measure?'auto':'none';
  cv.style.cursor=measure?'crosshair':'';
  if(!measure){origin=null;cur=null;draw()}
};
$('jh-year').value=new Date().getFullYear();
$('jh-year').oninput=function(){if(lastTrue!==null)report(lastTrue)};
$('jh-flip').onclick=function(){flipped=!flipped;draw()};
function nudge(d){adj=Math.round((adj+d)*10)/10;$('jh-adj').textContent=(adj>0?'+':'')+adj.toFixed(1)+'°';draw()}
$('jh-m1').onclick=function(){nudge(-1)};
$('jh-m01').onclick=function(){nudge(-0.1)};
$('jh-p01').onclick=function(){nudge(0.1)};
$('jh-p1').onclick=function(){nudge(1)};
$('jh-decl').oninput=function(){updateGeo()};
$('jh-dy').oninput=function(){updateGeo()};
$('jh-lat').oninput=function(){updateGeo()};
$('jh-lon').oninput=function(){updateGeo()};
$('jh-proj').onchange=function(){updateGeo()};
$('jh-autodec').onchange=function(){$('jh-decl').disabled=$('jh-autodec').checked;updateGeo()};
$('jh-mag').onchange=function(){if(lastTrue!==null)report(lastTrue)};
$('jh-gui').oninput=function(){if(lastTrue!==null)report(lastTrue)};
window.addEventListener('keydown',function(e){if(e.key==='Escape'&&measure){origin=null;cur=null;draw()}});

cv.addEventListener('pointerdown',function(e){
  if(!measure||e.button!==0)return;
  e.preventDefault();e.stopPropagation();
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  origin={x:e.clientX,y:e.clientY};cur=origin;dragging=true;adj=0;$('jh-adj').textContent='0.0°';draw();
});
cv.addEventListener('pointermove',function(e){if(!dragging)return;cur={x:e.clientX,y:e.clientY};draw()});
function end(e){if(!dragging)return;dragging=false;try{cv.releasePointerCapture(e.pointerId)}catch(_){}}
cv.addEventListener('pointerup',end);
cv.addEventListener('pointercancel',end);

function line(x1,y1,x2,y2,color,w,dash){
  ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(dash||[]);
  ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
}
function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  if(!origin||!cur)return;
  var dx=cur.x-origin.x,dy=cur.y-origin.y,len=Math.hypot(dx,dy);
  if(len<3)return;
  if(flipped){dx=-dx;dy=-dy}
  var ux=dx/len,uy=dy/len;
  if(adj){var bb=Math.atan2(ux,-uy)+adj*Math.PI/180;ux=Math.sin(bb);uy=-Math.cos(bb)}
  var L=Math.max(len,30); // 십자선 한쪽 길이 = 끈 거리
  var ox=origin.x,oy=origin.y;
  var RED='#ff0000';
  line(ox-ux*L,oy-uy*L,ox+ux*L,oy+uy*L,RED,1);   // 측정선 (향 방향)
  line(ox-uy*L,oy+ux*L,ox+uy*L,oy-ux*L,RED,1);   // 직각선
  // 빨간 화살표: 향 쪽 끝(끌고 간 점)에서 향 방향을 가리킴
  var ex=ox+ux*L,ey=oy+uy*L,aw=13,ah=6;
  ctx.beginPath();ctx.setLineDash([]);ctx.fillStyle=RED;
  ctx.moveTo(ex,ey);
  ctx.lineTo(ex-ux*aw-uy*ah,ey-uy*aw+ux*ah);
  ctx.lineTo(ex-ux*aw+uy*ah,ey-uy*aw-ux*ah);
  ctx.closePath();ctx.fill();
  lastTrue=(Math.atan2(ux,-uy)*180/Math.PI+conv+720)%360;
  report(lastTrue);
  // 화살표 끝에 실시간 좌향 표시
  if(lastI!==null){
    var jj=(lastI+12)%24,kd=lookup(lastBase)[2];
    var fo=fanOf(chartFor(lastBase).c,kd);var t1=NAMES[jj][1]+'坐'+NAMES[lastI][1]+'向  '+KIND_NAME[kd]+(lastGui?' +귀갑':'')+(fo?' '+FAN_N[fo.k]:'')+'  '+lastBase.toFixed(2)+'°';
    ctx.font='bold 15px "Malgun Gothic",sans-serif';
    var tw=ctx.measureText(t1).width+16,bx=ex+ux*14-(ux<0?tw:0)+6,by=ey+uy*14-12;
    bx=Math.max(4,Math.min(innerWidth-tw-330,bx));by=Math.max(48,Math.min(innerHeight-30,by));
    ctx.fillStyle=fo?fo.bg:(kd==='대')?'rgba(160,29,18,.92)':(kd==='소'||kd==='체'||lastGui)?'rgba(150,100,0,.92)':'rgba(20,68,47,.92)';
    ctx.fillRect(bx,by,tw,24);ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.fillText(t1,bx+8,by+12);
  }
}

var lastSiju='-',lastBase=null,lastI=null,lastGui=null;
function updateBar(){
  var west=parseFloat($('jh-decl').value)||0;
  $('jb-d').textContent=(-west).toFixed(2);
  $('jb-c').textContent=conv.toFixed(4);
  $('jb-dc').textContent=(-west-conv).toFixed(4);
  if(lastI===null)return;
  var j=(lastI+12)%24;
  $('jb-z').textContent=NAMES[j][1];$('jb-x').textContent=NAMES[lastI][1];
  var r=lookup(lastBase),kd=r[2],k=$('jb-k');
  k.textContent=KIND_NAME[kd]+(lastGui?' +귀갑':'');
  k.className='v '+(kd==='하'&&!lastGui?'g':(kd==='대'?'x':'w'));
  var fo2=fanOf(chartFor(lastBase).c,kd);if(fo2){k.textContent+=' '+FAN_N[fo2.k];k.style.color=fo2.lcol;k.style.fontWeight='700'}else{k.style.color='';k.style.fontWeight=''}
  $('jb-b').textContent=lastBase.toFixed(2);
  $('jb-s').textContent=lastSiju;
}
function report(trueB){
  var decl=parseFloat($('jh-decl').value)||0;
  var mag=(trueB+decl+360)%360;
  var base=$('jh-mag').checked?mag:trueB;
  var i=lookup(base)[3],j=(i+12)%24;
  $('jh-big').textContent=NAMES[j][0]+'좌'+NAMES[i][0]+'향';
  $('jh-hanja').textContent=NAMES[j][1]+'坐'+NAMES[i][1]+'向';
  $('jh-t1').textContent=trueB.toFixed(1)+'°';
  $('jh-t2').textContent=mag.toFixed(1)+'°';
  var g=gongmang(base,i);
  showChart(base,i,g);
  lastBase=base;lastI=i;lastGui=(lookup(base)[2]==='하')?guiCheck(base):null;
  updateBar();
}
// 24좌향별 하괘·체괘·공망 도수표 (블로그 표 그대로). [시작°, 끝°, 구분, 산 인덱스]
// 구분: 하=하괘, 체=체괘, 소=소공망, 대=대공망. 산 인덱스: 0 子, 1 癸, 2 丑 ... 23 壬 (15°씩)
var GT=[[0,4.5,"하",0],[4.5,6.0,"체",0],[6.0,7.5,"소",0],[7.5,9.0,"소",1],[9.0,10.5,"체",1],[10.5,19.5,"하",1],[19.5,22.5,"대",1],[22.5,25.5,"대",2],[25.5,34.5,"하",2],[34.5,36.0,"체",2],[36.0,37.5,"소",2],[37.5,39.0,"소",3],[39.0,40.5,"체",3],[40.5,49.5,"하",3],[49.5,52.0,"체",3],[52.0,52.5,"소",3],[52.5,53.0,"소",4],[53.0,55.5,"체",4],[55.5,64.5,"하",4],[64.5,67.5,"대",4],[67.5,70.5,"대",5],[70.5,79.5,"하",5],[79.5,81.0,"체",5],[81.0,82.5,"소",5],[82.5,84.0,"소",6],[84.0,85.5,"체",6],[85.5,94.5,"하",6],[94.5,96.0,"체",6],[96.0,97.5,"소",6],[97.5,99.0,"소",7],[99.0,100.5,"체",7],[100.5,109.5,"하",7],[109.5,112.5,"대",7],[112.5,115.5,"대",8],[115.5,124.5,"하",8],[124.5,126.0,"체",8],[126.0,127.5,"소",8],[127.5,129.0,"소",9],[129.0,130.5,"체",9],[130.5,139.5,"하",9],[139.5,142.0,"체",9],[142.0,142.5,"소",9],[142.5,143.0,"소",10],[143.0,145.5,"체",10],[145.5,154.5,"하",10],[154.5,157.5,"대",10],[157.5,160.5,"대",11],[160.5,169.5,"하",11],[169.5,171.0,"체",11],[171.0,172.5,"소",11],[172.5,174.0,"소",12],[174.0,175.5,"체",12],[175.5,184.5,"하",12],[184.5,186.0,"체",12],[186.0,187.5,"소",12],[187.5,189.0,"소",13],[189.0,190.5,"체",13],[190.5,199.5,"하",13],[199.5,202.5,"대",13],[202.5,205.5,"대",14],[205.5,214.5,"하",14],[214.5,216.0,"체",14],[216.0,217.5,"소",14],[217.5,219.0,"소",15],[219.0,220.5,"체",15],[220.5,229.5,"하",15],[229.5,232.0,"체",15],[232.0,232.5,"소",15],[232.5,233.0,"소",16],[233.0,235.5,"체",16],[235.5,244.5,"하",16],[244.5,247.5,"대",16],[247.5,250.5,"대",17],[250.5,259.5,"하",17],[259.5,261.0,"체",17],[261.0,262.5,"소",17],[262.5,264.0,"소",18],[264.0,265.5,"체",18],[265.5,274.5,"하",18],[274.5,276.0,"체",18],[276.0,277.5,"소",18],[277.5,279.0,"소",19],[279.0,280.5,"체",19],[280.5,289.5,"하",19],[289.5,292.5,"대",19],[292.5,295.5,"대",20],[295.5,304.5,"하",20],[304.5,306.0,"체",20],[306.0,307.5,"소",20],[307.5,309.0,"소",21],[309.0,310.5,"체",21],[310.5,319.5,"하",21],[319.5,322.0,"체",21],[322.0,322.5,"소",21],[322.5,323.0,"소",22],[323.0,325.5,"체",22],[325.5,334.5,"하",22],[334.5,337.5,"대",22],[337.5,340.5,"대",23],[340.5,349.5,"하",23],[349.5,351.0,"체",23],[351.0,352.5,"소",23],[352.5,354.0,"소",0],[354.0,355.5,"체",0],[355.5,360,"하",0]];
var KIND_NAME={'하':'하괘','체':'체괘','소':'소공망','대':'대공망'};
var lastKind='하';
function lookup(x){
  x=((x%360)+360)%360;
  for(var k=0;k<GT.length;k++){if(x>=GT[k][0]&&x<GT[k][1])return GT[k]}
  return GT[0];
}
// 귀갑공망(龜甲空亡): 子午卯酉乾坤艮巽 좌의 정중앙선 (0°,45°,...,315°)
function guiCheck(base){
  var tol=parseFloat($('jh-gui').value);if(!(tol>0))return null;
  var c=Math.round(base/45)*45,d=base-c;
  if(Math.abs(d)<=tol)return {n:NAMES[(((c/15)%24)+24)%24][1],d:d};
  return null;
}
function gongmang(base,i){
  var box=$('jh-gm'),r=lookup(base),kd=r[2];
  var rng=(r[3]===0&&kd==='하')?'355.5~4.5':r[0].toFixed(1)+'~'+r[1].toFixed(1);
  var nm=NAMES[r[3]][1]+' '+KIND_NAME[kd]+' ('+rng+'°)';
  lastKind=kd;
  if(kd==='대'){box.className='bad';box.textContent='⚠ 대공망 · '+nm;return true}
  if(kd==='소'){box.className='warn';box.textContent='⚠ 소공망 · '+nm;return true}
  if(kd==='체'){box.className='warn';box.textContent=nm+' → 替卦로 계산';return false}
  var gu=guiCheck(base);
  if(gu){box.className='warn';box.textContent=nm+' · ⚠ 귀갑공망(龜甲空亡) '+gu.n+' 정중앙선에서 '+Math.abs(gu.d).toFixed(2)+'°';return false}
  box.className='ok';box.textContent=nm;return false;
}

//@@PURE
var PAL=[1,1,8,8,8,3,3,3,4,4,4,9,9,9,2,2,2,7,7,7,6,6,6,1];
var TI={0:1,1:1,5:1,16:1,18:7,19:7,2:7,3:7,11:7,23:2,6:2,7:2,14:2,15:2,4:9,12:9,17:9,13:9,21:6,22:6,8:6,9:6,10:6,20:6};
var SEQF=[6,7,8,9,1,2,3,4],SEQR=[4,3,2,1,9,8,7,6];
var RING=[1,8,3,4,9,2,7,6],HE={1:'수',6:'수',2:'화',7:'화',3:'목',8:'목',4:'금',9:'금'};
function YANGA(m){return Math.floor(m/3)%2===1}
function fly(c,fwd){var r={5:c},q=fwd?SEQF:SEQR;for(var k=0;k<8;k++)r[q[k]]=((c+k)%9)+1;return r}
function mtnOf(n,yu){for(var m=0;m<24;m++)if(PAL[m]===n&&(m+1)%3===yu)return m;return -1}
function enter(n,ref,ti){var m=(n===5)?ref:mtnOf(n,(ref+1)%3);return{put:(ti&&n!==5)?TI[m]:n,fwd:YANGA(m)}}
function chart(zi,un,ti){
  var xi=(zi+12)%24,base=fly(un,true),pz=PAL[zi],px=PAL[xi];
  var es=enter(base[pz],zi,ti),eh=enter(base[px],xi,ti);
  return{base:base,S:fly(es.put,es.fwd),H:fly(eh.put,eh.fwd),sf:es.fwd,hf:eh.fwd,pz:pz,px:px,zi:zi,xi:xi,un:un,ti:ti};
}
function sijuk(c){
  var ps=0,ph=0,n;
  for(n=1;n<=9;n++){if(c.S[n]===c.un)ps=n;if(c.H[n]===c.un)ph=n}
  if(ps===c.pz&&ph===c.px)return '旺山旺向';
  if(ps===c.px&&ph===c.px)return '雙星會向';
  if(ps===c.pz&&ph===c.pz)return '雙星會坐';
  if(ps===c.px&&ph===c.pz)return '上山下水';
  if(ps===c.pz)return '旺山';
  if(ph===c.px)return '旺向';
  if(ps===c.px)return '上山';
  if(ph===c.pz)return '下水';
  return '該當無';
}
function jiun(c,year,start,g){
  var tgt=(!g&&c.sf&&!c.hf)?c.H[c.pz]:c.H[5];
  var cnt=((tgt-c.un)%9+9)%9;if(cnt===0)cnt=9;
  return{tgt:tgt,years:cnt*20-(year-start)};
}
function cons(t){var s=t.slice().sort().join();for(var k=1;k<=9;k++){if([k,k%9+1,(k+1)%9+1].sort().join()===s)return true}return false}
function giguk(c){
  var o=[],ps=[1,2,3,4,5,6,7,8,9];
  if(ps.every(function(p){return c.base[p]+c.S[p]===10}))o.push('山星合十局');
  if(ps.every(function(p){return c.base[p]+c.H[p]===10}))o.push('向星合十局');
  var tr=function(p){return[c.base[p],c.S[p],c.H[p]]};
  if(ps.every(function(p){return cons(tr(p))}))o.push('聯珠三盤卦');
  if(ps.every(function(p){var t=tr(p);return t.every(function(x){return x%3===t[0]%3})}))o.push('父母三盤卦');
  return o;
}
var FAN_N={'복':'복음','반':'반음'};
function fanOf(c,kd){
  var o=null;if(!c)return null;
  if(c.S[5]===5)o={k:c.sf?'복':'반',t:'산성'};else if(c.H[5]===5)o={k:c.hf?'복':'반',t:'향성'};
  if(o){var red=(kd==='소'||kd==='대');o.col=red?'#c62828':'#b8860b';o.lcol=red?'#ff8a80':'#ffd54f';o.bg=red?'rgba(160,29,18,.92)':'rgba(150,100,0,.92)'}
  return o;
}

//숫자 조합 해석 (9運 기준)
var EL9={1:'水',2:'土',3:'木',4:'木',5:'土',6:'金',7:'金',8:'土',9:'火'};
var GEN9={'水':'木','木':'火','火':'土','土':'金','金':'水'},KE9={'水':'火','火':'金','金':'木','木':'土','土':'水'};
var SS9={
1:{g:'生氣',s:'문필·출세',l:'학자·교육가가 나고 출산·출세를 재촉합니다. 높은 문필봉이 있으면 더 좋습니다. (9運의 生氣·輔佐氣, 中吉)'},
2:{g:'次生氣',s:'위장·과부',l:'次生氣(小吉)지만 9運에는 복부 병·과부·오래가는 병이 따릅니다. 오한·발열과 귀신불안도 있습니다. 3運에는 旺丁·出貴합니다.'},
3:{g:'殺氣',s:'간담·도적',l:'간담병, 다리 부상, 도적과 관재를 조심합니다. 木이 9運 火를 生하지만 生旺氣가 아니라 흉으로 봅니다.'},
4:{g:'殺氣',s:'유방·간담',l:'유방·간담 질환, 전염병, 방탕한 자식을 조심합니다. 木이 9運 火를 生하지만 生旺氣가 아니라 흉으로 봅니다.'},
5:{g:'殺氣',s:'후사·암',l:'자손이 끊기거나 암·횡액이 따릅니다. 이 방위에 가까운 큰 산이나 첨탑이 있으면 특히 흉합니다. (大凶)'},
6:{g:'死氣',s:'두통·차사고',l:'두통·뇌진탕·차 사고, 관재, 부자간 불화가 생깁니다. (死氣, 大凶)'},
7:{g:'衰氣',s:'주색·폐',l:'주색 방탕, 폐·목 병, 도망, 화재를 조심합니다. (衰氣, 小凶)'},
8:{g:'退氣',s:'관절·근골',l:'사람 기운이 식고 식견이 얕으며 관절·근골 병이 생깁니다. 三吉數라 물이 멀고 작으면 재물만 小吉입니다.'},
9:{g:'旺氣',s:'경사·승진',l:'혼인·경사가 거듭되고 지위가 오릅니다. 當運의 旺氣(大吉)입니다. 큰 산이 바로 앞을 누르면 오히려 인정이 약해집니다.'}};
var HS9={
1:{g:'生氣',s:'오래가는 복',l:'복이 오래가고 부지런히 모아 부자가 됩니다. 길게 흐르는 물이 좋습니다. (9運의 生氣·輔佐氣, 中吉. 火를 극하나 合十이라 무시)'},
2:{g:'次生氣',s:'미신·한열',l:'次生氣(小吉)지만 9運에는 귀신불안, 오한·발열, 미신으로 재산을 잃습니다. 딸이 많습니다.'},
3:{g:'殺氣',s:'도적·관재',l:'도적, 관재, 차 사고, 손발 상처를 조심합니다. (殺氣, 大凶)'},
4:{g:'殺氣',s:'도박·여자',l:'도박 파산, 작은 것을 탐하다 큰 것을 잃음, 여자 일로 말썽이 생깁니다. (殺氣, 大凶)'},
5:{g:'殺氣',s:'파산·불법',l:'마약·밀수 등 불법, 파산, 가정 파괴를 조심합니다. (殺氣, 大凶)'},
6:{g:'死氣',s:'관재·불화',l:'관재, 두통, 부자간 원수가 됩니다. (死氣, 大凶)'},
7:{g:'衰氣',s:'주색 패가',l:'주색 패가, 여자 방탕, 사지 손상, 화재를 조심합니다. (衰氣, 小凶)'},
8:{g:'退氣',s:'퇴재·損丁',l:'재물과 인정이 줄어듭니다. 三吉數라 작고 먼 물이면 재물로는 小吉이고, 큰 물은 흉합니다.'},
9:{g:'旺氣',s:'當運 발재',l:'當運에 재물이 일고 복이 오래갑니다. 當運의 旺氣(大吉)입니다. 향성9에 가까운 큰 물이 세게 부딪히면 오히려 火根이 됩니다.'}};
var CB9={
'26':'2-6: 오행으로는 상생이지만 9運에는 둘 다 生旺氣가 아닙니다. 어두우면 미신·종교로 재산을 잃고 열병에 걸립니다.',
'62':'6-2: 오행으로는 상생이지만 9運에는 둘 다 生旺氣가 아닙니다. 어두우면 미신·종교로 재산을 잃고 열병에 걸립니다.',
'35':'3-5: 둘 다 흉성입니다. 높은 산이나 큰 물이 있으면 횡사와 암·불구를 조심합니다. (木이 土를 극하는 鬪牛殺, 3→5가 가장 흉)',
'53':'5-3: 둘 다 흉성이고 5가 3의 극을 받아 피해가 커집니다. 가까운 큰 산이면 인정(人丁)에 큰 문제가 생깁니다. (鬪牛殺)',
'99':'9-9: 산과 물이 있으면 當運에 速發하는 길한 조합입니다. 火가 몰려 있으니 화재는 조심합니다.',
'91':'9-1: 先天의 天地定位로 제왕에 이르는 조합입니다. 1水가 9火를 극하지만 得運에는 오히려 상생하고, 합십입니다.',
'19':'1-9: 先天의 天地定位로 제왕에 이르는 조합입니다. 1水가 9火를 극하지만 得運에는 오히려 상생하고, 합십입니다.',
'81':'8-1: 秀水가 굽이쳐 길게 흐르면 發福이 오래가고 근검창업으로 巨富·功名을 얻습니다. 큰 산이 바짝 닥치면 지능장애·결석·고창·농아·형제불목입니다.',
'36':'3-6: 死·殺之氣가 겹칩니다. 높은 산·큰 물이 있으면 전쟁(싸움), 다리 부상, 교통사고, 소송, 두통이 생깁니다.',
'63':'6-3: 死·殺之氣가 겹칩니다. 높은 산·큰 물이 있으면 전쟁(싸움), 다리 부상, 교통사고, 소송, 두통이 생깁니다.',
'72':'7-2: 先天의 火입니다. 높은 산·큰 물, 붉은색·뾰족한 것·험한 바위·험준한 계단은 피해야 합니다. 어기면 火災·血症입니다. 땅이 먼 산·暗水여야 합니다.',
'27':'2-7: 先天의 火입니다. 높은 산·큰 물, 붉은색·뾰족한 것·험한 바위·험준한 계단은 피해야 합니다. 어기면 火災·血症입니다.',
'52':'5-2: 病符라 질병 위험이 큽니다. 다만 병원·의료기관은 예외입니다.',
'25':'2-5: 病符라 질병 위험이 큽니다. 다만 병원·의료기관은 예외입니다.',
'45':'4-5: 높은 산·큰 물이 있으면 가파인망(家破人亡)·절사멸종입니다.'};
var PTRAIT9={
4:'현숙·정절·내조 / 방탕·도박·거지·떠돌이',9:'예절·미인·외향 / 낭비·사기·전쟁',2:'박애·은근 / 고집·인색·질병·과부',
3:'인자·정직 / 폭력·깡패·바보',5:'신용·통제 / 독·암·불구자·불치병',7:'의리·쾌활·보석 / 배반·강력범·질투',
8:'충효·평화·우애 / 불충불효·무능력·내분',1:'지혜·노력·내향 / 음란·음주·도둑·간첩',6:'권위·정력·중후 / 퇴물·치매·고독·홀아비'};
var YIN9={2:1,4:1,7:1,9:1},YANG9={1:1,3:1,6:1,8:1};
function palNotes(c,un,n){
  var o=[],s=c.S[n],h=c.H[n],b=c.base[n];
  if(n!==5){
    if(s===n)o.push({k:'單宮 伏吟·反吟(山星)',t:'산성이 본궁 숫자와 같습니다. 이 방위가 높거나 막히면 흉합니다.'});
    if(h===n)o.push({k:'單宮 伏吟·反吟(向星)',t:'향성이 본궁 숫자와 같습니다. 이 방위가 높거나 막히면 흉합니다.'});
    if(s===5)o.push({k:'山臨五黃 少人丁',t:'이 방위에 가까운 큰 산·첨탑은 인정(人丁)에 해롭습니다.'});
    if(Math.abs(s-n)===5)o.push({k:'變格 暗城門(山星)',t:'山星'+s+'과 본궁 '+n+'이 生成數를 이룹니다(小吉).'});
    if(Math.abs(h-n)===5)o.push({k:'變格 暗城門(向星)',t:'向星'+h+'와 본궁 '+n+'이 生成數를 이룹니다(小吉).'});
  }
  if((s===2&&h===7)||(s===7&&h===2))o.push({k:'27火',t:'火災·血症을 조심합니다. 붉은색·뾰족한 것·험한 바위·험준한 계단은 피합니다.'});
  if(Math.abs(s-h)===5&&Math.min(s,h)<=4){
    var lo=Math.min(s,h),hi=Math.max(s,h),ok=(lo===1&&hi===6)||(lo===4&&hi===9);
    o.push({k:'聯星(生成數 '+lo+hi+')',t:ok?'뜻밖의 기연이 생깁니다 (當運 9·生氣 1이 든 쌍).':'9運에는 當運 9와 生氣 1이 든 16·49만 좋고, 이 쌍은 쓰지 않습니다.'});
  }
  if(s!==5&&h!==5&&b!==5){
    if(YIN9[s]&&YIN9[h]&&YIN9[b])o.push({k:'陰神 滿地',t:'不姙·淫亂·고독, 화재·여아 출산을 조심합니다. 묘는 봉분을 높게 하지 않습니다.'});
    if(YANG9[s]&&YANG9[h]&&YANG9[b])o.push({k:'陽神 조합(孤陽不生)',t:'不姙·폭행·고독을 조심합니다.'});
  }
  return o;
}
var ZNOTE9={
'子':'雙星會坐 반음: 산지형(山地龍)에서는 반복음의 피해가 따릅니다.',
'癸':'雙星會坐 반음: 산지형(山地龍)에서는 반복음의 피해가 따릅니다.',
'丙':'雙星會坐 복음: 산지형(山地龍)에서는 피해가 따릅니다. 丙坐壬向은 山地龍不可입니다.',
'壬':'雙星會向 복음: 山向星 99가 있는 離宮 방위에 막힘이 없으면 피해가 없습니다.',
'午':'雙星會向 반음: 배산임수 지형이면 피해가 없습니다. 向宮에 큰 물은 오히려 火根입니다.',
'丁':'雙星會向 반음: 배산임수 지형이면 피해가 없습니다. 向宮에 큰 물이면 敗丁敗財이므로 논도랑·좁은 물이어야 합니다.',
'辰':'魁罡星: 合局이면 大好, 不合局이면 大壞입니다(吉上加吉·凶上加凶). 辰戌丑未는 財庫山이라 得運에는 財富이니 四墓라고 꺼리는 속설은 오해입니다. 入囚에서 벗어나려면 陽宅은 앞쪽에 空地·門路가 있거나, 口자 집의 마당으로 하늘이 보이는 구조(天光 下照)가 좋습니다.',
'戌':'魁罡星: 合局이면 大好, 不合局이면 大壞입니다(吉上加吉·凶上加凶). 辰戌丑未는 財庫山이라 得運에는 財富이니 四墓라고 꺼리는 속설은 오해입니다. 入囚에서 벗어나려면 陽宅은 앞쪽에 空地·門路가 있거나, 口자 집의 마당으로 하늘이 보이는 구조(天光 下照)가 좋습니다.',
'丑':'丑은 財庫山(辰戌丑未)이라 得運에는 財富입니다. 四墓라고 꺼리는 속설은 오해입니다.',
'未':'未는 財庫山(辰戌丑未)이라 得運에는 財富입니다. 四墓라고 꺼리는 속설은 오해입니다.'};
function chartNotes(c,d){
  var o=[],z=NAMES[c.zi][1],x=NAMES[c.xi][1];
  if(d&&(d.kind==='소'||d.kind==='대'))o.push('大·小空亡 좌향은 9運에 쓰지 않습니다(사용 절대불가).');
  if(ZNOTE9[z])o.push(ZNOTE9[z]);
  var yr={'坤艮':2037,'乾巽':2041,'艮坤':2043}[z+x];
  if(yr)o.push(yr+'년에는 五黃煞과 力士方이 겹쳐 '+z+'坐'+x+'向은 공사·입주를 피합니다(大凶).');
  return o;
}
function noteBadge(p){
  if(!p.notes||!p.notes.length)return '';
  return ' <span style="color:#a05000;font-size:11px">'+p.notes.map(function(q){return q.k}).join(' · ')+'</span>';
}
function noteLong(p){
  var h='';
  if(p.notes&&p.notes.length)p.notes.forEach(function(q){h+='<div style="color:#a05000"><b>'+q.k+'</b> '+q.t+'</div>'});
  if(p.sp&&p.sp.length)p.sp.forEach(function(q){h+='<div style="color:#8a5a00"><b>특이</b> '+q.t+'</div>'});
  if(p.y5)h+=p.y5;
  if(p.trait)h+='<div style="color:#555">궁 성격: '+p.trait+'</div>';
  return h;
}
var RINGP=[1,8,3,4,9,2,7,6];
function specialList(c){
  var o=[],R=RINGP,i;
  function nm(a){return a.map(function(n){return PALN[n]}).join('·')+'宮'}
  [['S','山星','산이 있으면 人丁이 매우 좋습니다.'],['H','向星','물이 있으면 재물이 넘쳐흐릅니다.']].forEach(function(t){
    for(i=0;i<8;i++){
      var w=[R[i],R[(i+1)%8],R[(i+2)%8]];
      if(w.map(function(n){return c[t[0]][n]}).sort().join('')==='168')
        o.push({pals:w,t:'<b>一六八 '+t[1]+'</b> '+nm(w)+' 연속 3궁에 '+t[1]+' 1·6·8(三吉數)이 모였습니다. 이 방위에 '+t[2]});
    }
    for(i=0;i<8;i++){
      var a=R[i],b=R[(i+1)%8],x=c[t[0]][a],y=c[t[0]][b],k=[x,y].sort().join('');
      if(x!==y&&(k==='16'||k==='49'))
        o.push({pals:[a,b],t:'<b>聯星 '+k+' ('+t[1]+')</b> '+nm([a,b])+'이 이웃해 生成數를 이룹니다. 합국이면 횡재, 불합국이면 뜻밖의 흉사가 있습니다.'});
    }
    for(var n=1;n<=9;n++){
      if(n===5)continue;
      var m=[c[t[0]][5],c[t[0]][n]].sort().join(''),hp=m==='19'?'合十':(m==='14'?'合五':'');
      if(hp)o.push({pals:[n],t:'<b>中宮 '+hp+' ('+t[1]+')</b> 中宮 '+t[1]+' '+c[t[0]][5]+'와 '+PALN[n]+'宮 '+t[1]+' '+c[t[0]][n]+'이 '+hp+'입니다. 더욱 좋습니다.'});
    }
  });
  return o;
}
function spFor(c,n){return specialList(c).filter(function(q){return q.pals.indexOf(n)>=0})}
var STEM9='甲乙丙丁戊己庚辛壬癸',BRN9='子丑寅卯辰巳午未申酉戌亥',MBR9='寅卯辰巳午未申酉戌亥子丑',MLON9=[315,345,15,45,75,105,135,165,195,225,255,285];
function sunLon(jd){
  var T=(jd-2451545)/36525,r=Math.PI/180,L0=280.46646+36000.76983*T+0.0003032*T*T,M=357.52911+35999.05029*T-0.0001537*T*T,
  C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M*r)+(0.019993-0.000101*T)*Math.sin(2*M*r)+0.000289*Math.sin(3*M*r),
  om=125.04-1934.136*T,lam=L0+C-0.00569-0.00478*Math.sin(om*r);return((lam%360)+360)%360;
}
function jdOf(y,m,d){if(m<=2){y--;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function jdDate(jd){
  var z=Math.floor(jd+0.5),A=z;
  if(z>=2299161){var al=Math.floor((z-1867216.25)/36524.25);A=z+1+al-Math.floor(al/4)}
  var B=A+1524,C=Math.floor((B-122.1)/365.25),D=Math.floor(365.25*C),E=Math.floor((B-D)/30.6001),day=B-D-Math.floor(30.6001*E),mon=E<14?E-1:E-13;
  return [mon>2?C-4716:C-4715,mon,day];
}
function termJD(y,k){
  var ap=[[2,4],[3,6],[4,5],[5,6],[6,6],[7,7],[8,7],[9,8],[10,8],[11,7],[12,7],[1,6]][k],yy=k===11?y+1:y,jd=jdOf(yy,ap[0],ap[1])+0.5,lon=MLON9[k];
  for(var i=0;i<6;i++){jd+=(((lon-sunLon(jd)+540)%360)-180)/0.9856}
  return jd;
}
function jdFmt(jd){var a=jdDate(jd+9/24);return a[1]+'/'+a[2]}
function palOf5(cc){var r=fly(cc,true);for(var n=1;n<=9;n++)if(n!==5&&r[n]===5)return n;return 0}
function moveAvoid(c,from,to){
  var o=[],now=Date.now()/86400000+2440587.5;
  for(var Y=from;Y<=to;Y++){
    var cy=((10-(Y%9))%9)+1;if(palOf5(cy)!==c.pz)continue;
    var b=(((Y-4)%12)+12)%12,c0=[8,5,2][b%3],ms=[];
    for(var m=0;m<12;m++){
      var cm=(((c0-1-m)%9)+9)%9+1;if(palOf5(cm)!==c.pz)continue;
      var s=termJD(Y,m),e=m===11?termJD(Y+1,0):termJD(Y,m+1);
      if(e+9/24<now)continue;
      ms.push(MBR9[m]+'月 '+jdFmt(s)+'~'+jdFmt(e));
    }
    if(ms.length)o.push({y:Y,gz:STEM9[((Y-4)%10+10)%10]+BRN9[b],ms:ms});
  }
  return o;
}
function mtnsOf(p){var a=[];for(var m=0;m<24;m++)if(PAL[m]===p)a.push(NAMES[m][1]);return a.join('·')}
var Y5WARN='연자백5(五黃)가 날아든 궁입니다. 이 궁을 사람이 쓰거나(침실·방·서재·거실·주방 등), 이 궁이 坐宮 또는 向宮이거나, 출입문이 있으면 좋지 않은 사고가 생길 수 있으니 조심하세요.';
function y5Warn(c,n,yy){
  if(!(yy>=1000&&yy<=3000))return '';
  var p=palOf5(((10-(yy%9))%9)+1);
  if(!p||p!==n)return '';
  var t=[];
  if(c&&n===c.pz)t.push('坐宮');
  if(c&&n===c.px)t.push('向宮');
  if(typeof PL!=='undefined'&&PL&&PL.door===n)t.push('출입문');
  return '<div style="color:#e00"><b>연자백5비림('+yy+'년)</b> '+Y5WARN+(t.length?' <b>※ 이 궁은 '+t.join('·')+'에 해당하여 특히 주의!</b>':'')+'</div>';
}
function y5Year(){var e=$('jh-year')||$('sc-year');return e?parseInt(e.value)||new Date().getFullYear():new Date().getFullYear()}
function y5Hap(un,a,b){
  var g=un%9+1;
  if(a+b===10&&(a===un||b===un))return '합십';
  if(a+b===5&&(a===g||b===g))return '합오';
  if(a+b===15&&(a===un||b===un)&&KE9[EL9[a]]!==EL9[b]&&KE9[EL9[b]]!==EL9[a])return '합십오';
  return '';
}
function y5Short(x){return x.replace(/\(연자백\d\+(山|向)星(\d)\)/,'($1$2)')}
function y5Pal(cy,k){var r=fly(cy,true);for(var n=1;n<=9;n++)if(n!==5&&r[n]===k)return n;return 5}
function y5Keys(un){return [un,un%9+1,5]}
function y5Hits(c,un,k,p){
  var o=[],h;
  h=y5Hap(un,k,c.S[p]);if(h)o.push(h+'(연자백'+k+'+山星'+c.S[p]+')');
  h=y5Hap(un,k,c.H[p]);if(h)o.push(h+'(연자백'+k+'+向星'+c.H[p]+')');
  return o;
}
function y5Label(n,yy,c,un){
  if(!(yy>=1000&&yy<=3000))return '';
  var cy=((10-(yy%9))%9)+1,k=fly(cy,true)[n],keys=un?y5Keys(un):[5];
  var nm='연자백'+k+(n===5?' 입중':'비림');
  if(keys.indexOf(k)<0)return '<div style="color:#555;font-weight:600">'+nm+'</div>';
  if(k===5)return '<div style="color:#e00">'+nm+'</div>';
  var hs=(c&&un)?y5Hits(c,un,k,n):[];
  return '<div style="color:#0a8a2a">'+nm+(hs.length?' ✔'+hs.map(function(x){return y5Short(x)}).join('·'):'')+'</div>';
}
function y5Apply(c,yy,un){
  var b=$('y5-body');if(b)b.innerHTML=y5BodyHtml(c,yy,un);
  for(var n=1;n<=9;n++){var e=$('y5c-'+n);if(e)e.innerHTML=y5Label(n,yy,c,un)}
}
function y5AllHtml(c,yr,un){
  var cy=((10-(yr%9))%9)+1,keys=y5Keys(un),h='<div style="margin:4px 0 2px;font-weight:700;color:#1f6b58">연자백 1~9 전체 위치 ('+yr+'년)</div>';
  for(var k=1;k<=9;k++){
    var p=y5Pal(cy,k),col=k===5?'#c00':(keys.indexOf(k)>=0?'#0a8a2a':'#333');
    h+='<div style="font-size:13px;line-height:1.5;color:'+col+(keys.indexOf(k)>=0?';font-weight:700':'')+'">연자백 '+k+' → '+(p===5?'中宮':PALN[p]+'宮 ('+mtnsOf(p)+')')+(p===c.pz?' [坐宮]':'')+(p===c.px?' [向宮]':'')+'</div>';
  }
  return h;
}
function y5KeyHtml(c,yr,un){
  var cy=((10-(yr%9))%9)+1,g=un%9+1,h='<div style="margin:4px 0 2px;font-weight:700;color:#1f6b58">연자백 중요 3수 (當運 '+un+' · 生氣 '+g+' · 五黃 5)</div>';
  y5Keys(un).forEach(function(k){
    var p=y5Pal(cy,k),hs=y5Hits(c,un,k,p),nm=k===5?'五黃':(k===un?'當運':'生氣');
    var fl=(p===c.pz?' <b style="color:#c00">[坐宮]</b>':'')+(p===c.px?' <b style="color:#d06000">[向宮]</b>':'');
    h+='<div style="font-size:13px;line-height:1.6;'+(k===5?'color:#c00':'color:#222')+'">· 연자백 <b>'+k+'</b>('+nm+') → <b>'+(p===5?'中宮':PALN[p]+'宮 ('+mtnsOf(p)+')')+'</b>'+fl
     +' · 山星 '+c.S[p]+' · 向星 '+c.H[p]
     +(hs.length?' <b style="color:#0a8a2a">✔ '+hs.join(', ')+'</b>':'')+'</div>';
  });
  return h;
}
function y5BodyHtml(c,yr,un){
  if(!(yr>=1000&&yr<=3000))return '<div style="font-size:13px;color:#a00">년도를 숫자로 입력하세요.</div>';
  var cy=((10-(yr%9))%9)+1,py=palOf5(cy),b=(((yr-4)%12)+12)%12,gz=STEM9[((yr-4)%10+10)%10]+BRN9[b];
  function where(p){
    if(!p)return '中宮 (5가 중궁에 들어 제자리를 지킵니다)';
    var t=PALN[p]+'宮 ('+mtnsOf(p)+')';
    if(p===c.pz)t+=' <b style="color:#c00">= 坐宮: 年五黃到山, 이사·입주를 가장 조심</b>';
    else if(p===c.px)t+=' <b style="color:#d06000">= 向宮</b>';
    return t;
  }
  var h='<div style="font-size:13px;line-height:1.6;border-top:1px solid #ddd;padding:3px 0"><b>'+yr+'년 ('+gz+')</b> 中宮수 '+cy+' → 年紫白 5는 <b style="color:#e00">'+where(py)+'</b></div>'
    +'<div style="font-size:13px;line-height:1.6;color:#e00;padding:2px 0"><b>해석</b> '+(py?Y5WARN+(py===c.pz||py===c.px?' <b>※ 이 궁이 '+(py===c.pz?'坐宮':'向宮')+'이므로 특히 주의!</b>':''):'5가 中宮에 있어 제자리를 지키므로 궁별 해석은 생략합니다.')+(py&&typeof PL!=='undefined'&&PL.door===py?' <b>※ 구궁분할에서 지정한 출입문이 이 궁에 있습니다!</b>':'')+'</div>';
  h+=y5KeyHtml(c,yr,un);
  h+='<details style="font-size:12px;margin:2px 0" open><summary style="cursor:pointer;font-weight:700">연자백 1~9 전체 위치</summary>'+y5AllHtml(c,yr,un)+'</details>';
  var now=new Date().getFullYear(),rows='',Y;
  for(Y=Math.min(now,yr);Y<=Math.max(2043,yr);Y++){
    var cc=((10-(Y%9))%9)+1,pp=palOf5(cc),bb=(((Y-4)%12)+12)%12,g=STEM9[((Y-4)%10+10)%10]+BRN9[bb];
    var st=pp===c.pz?'color:#c00;font-weight:700':(pp===c.px?'color:#d06000':'');
    rows+='<div style="font-size:12px;'+st+(Y===yr?';background:#fff3b0':'')+'">'+Y+'('+g+') 中宮 '+cc+' → 5: '+(pp?PALN[pp]+'宮':'中宮')+(pp===c.pz?' ← 坐':(pp===c.px?' ← 向':''))+'</div>';
  }
  h+='<details style="font-size:12px;margin:2px 0"><summary style="cursor:pointer">연도별 年紫白 5 위치표</summary>'+rows+'</details>';
  var c0=[8,5,2][b%3],mr='',m;
  for(m=0;m<12;m++){
    var cm=(((c0-1-m)%9)+9)%9+1,pm=palOf5(cm),s=termJD(yr,m),e=m===11?termJD(yr+1,0):termJD(yr,m+1);
    var st2=pm===c.pz?'color:#c00;font-weight:700':(pm===c.px?'color:#d06000':'');
    mr+='<div style="font-size:12px;'+st2+'">'+MBR9[m]+'月 '+jdFmt(s)+'~'+jdFmt(e)+' 中宮 '+cm+' → 5: '+(pm?PALN[pm]+'宮':'中宮')+(pm===c.pz?' ← 坐':(pm===c.px?' ← 向':''))+(pm===py&&pm?' (年5와 겹침)':'')+'</div>';
  }
  return h+'<details style="font-size:12px;margin:2px 0"><summary style="cursor:pointer">'+yr+'년 月紫白 5 위치표</summary>'+mr+'</details>';
}
function yearFiveHtml(c,yr,un){
  return '<div style="margin-top:10px;font-weight:700;color:#a01818">오황살 비림 (年紫白 5 위치)</div>'
   +'<div style="font-size:13px;margin:3px 0">연도 <button id="y5-m" style="font-size:16px;padding:2px 10px;cursor:pointer">◀</button> <input id="y5-in" type="number" value="'+yr+'" style="width:84px;padding:3px;font-size:15px;font-weight:700;text-align:center"> <button id="y5-p" style="font-size:16px;padding:2px 10px;cursor:pointer">▶</button> <span style="font-size:11px;color:#666">화살표(◀ ▶)로 1년씩, 또는 직접 입력 → 飛星盤 칸에 바로 표시</span></div>'
   +'<div id="y5-body">'+y5BodyHtml(c,yr,un)+'</div>';
}
function moveAvoidHtml(c){
  var y0=new Date().getFullYear(),a=moveAvoid(c,y0,2043);
  var h='<div style="margin-top:10px;font-weight:700;color:#a01818">이사·입주 피할 시기 (年月五黃 겹침)</div><div style="font-size:12px;color:#555;line-height:1.5">年白 5와 月白 5가 함께 坐宮('+PALN[c.pz]+'宮)에 이르는 때입니다. 이때 이사·입주는 가장 피하고, 불합국이면 더욱 흉합니다. (月은 절기 기준, 날짜는 양력)</div>';
  if(!a.length)return h+'<div style="font-size:13px;border-top:1px solid #ddd;padding:3px 0">2043년까지 해당 시기가 없습니다.</div>';
  return h+a.map(function(q){return '<div style="font-size:13px;line-height:1.6;border-top:1px solid #ddd;padding:3px 0"><b>'+q.y+'년 ('+q.gz+')</b> '+q.ms.join(' · ')+'</div>'}).join('');
}
function chartNotesHtml(c,d){
  var a=chartNotes(c,d),sp=specialList(c),h='';
  if(sp.length)h+='<div style="margin-top:10px;font-weight:700;color:#8a5a00">특이사항</div>'+sp.map(function(q){return '<div style="font-size:13px;line-height:1.6;border-top:1px solid #ddd;padding:3px 0;color:#6b4a00">'+q.t+'</div>'}).join('');
  if(!a.length)return h;
  return h+'<div style="margin-top:10px;font-weight:700">9運 참고</div>'+a.map(function(t){return '<div style="font-size:13px;line-height:1.6;border-top:1px solid #ddd;padding:3px 0">'+t+'</div>'}).join('');
}
function hapOf(un,b,x){
  if(un!==9)return null;
  if((b===9&&x===1)||(b===1&&x===9))return '합십';
  if((b===4&&x===1)||(b===1&&x===4))return '합오';
  return null;
}
function relOf(s,h){
  var a=EL9[s],b=EL9[h];
  if(a===b)return '산성·향성이 같은 오행('+a+')';
  if(GEN9[a]===b)return '산성('+a+')이 향성('+b+')을 生';
  if(GEN9[b]===a)return '향성('+b+')이 산성('+a+')을 生';
  if(KE9[a]===b)return '산성('+a+')이 향성('+b+')을 剋(약함)';
  return '향성('+b+')이 산성('+a+')을 剋(작용이 강함)';
}
function palInfo(c,un,n){
  if(!c||un!==9)return null;
  var s=c.S[n],h=c.H[n],b=c.base[n];
  var o={s:s,h:h,b:b,sd:SS9[s],hd:HS9[h],hap:[]};
  var a=hapOf(un,b,s);if(a)o.hap.push('山星'+s+' '+a);
  a=hapOf(un,b,h);if(a)o.hap.push('向星'+h+' '+a);
  o.cb=CB9[''+s+h]||'';o.rel=relOf(s,h);o.notes=palNotes(c,un,n);o.sp=spFor(c,n);o.trait=PTRAIT9[n];o.y5=y5Warn(c,n,y5Year());
  return o;
}
function seongmun(c){
  var r=RING.indexOf(c.px),a=[RING[(r+7)%8],RING[(r+1)%8]];
  var main=HE[a[0]]===HE[c.px]?a[0]:a[1],sub=main===a[0]?a[1]:a[0];
  function one(p){
    var m=mtnOf(p,(c.xi+1)%3),n=c.base[p],f=fly(n,YANGA(n===5?m:mtnOf(n,(c.xi+1)%3)));
    return{name:NAMES[m][1]+'方',ok:f[p]===c.un};
  }
  return{main:one(main),sub:one(sub)};
}
//@@END

function renderChart(c){
  var order=[4,9,2,3,5,7,8,1,6];
  var h='<div style="display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #888;background:#ffffc8;text-align:center">';
  order.forEach(function(p){
    var tag=(p===c.px?' 向':'')+(p===c.pz?' 坐':'');
    h+='<div style="border:1px solid #bbb;padding:2px"><span style="color:#d00;font-weight:700">'+c.S[p]+'</span>&nbsp;&nbsp;<span style="color:#00c;font-weight:700">'+c.H[p]+'</span><br><span style="font-size:11px">'+c.base[p]+tag+'</span></div>';
  });
  return h+'</div><div style="font-size:11px;color:#4a5a52">빨강 山星 · 파랑 向星 · 검정 運盤 (남쪽이 위)</div>';
}

var GCOL9={'旺氣':'#0a8a2a','生氣':'#2a9a2a','次生氣':'#6a9a00','退氣':'#d08000','衰氣':'#d05000','死氣':'#c02020','殺氣':'#8a0000'};
function interpHtml(c,un){
  if(un!==9)return '<div style="margin-top:8px;font-size:12px;color:#6b4a00">숫자 해석은 9運(2024~2043 입주)에만 있어요.</div>';
  var order=[9,2,7,6,1,8,3,4,5],h='<div style="margin-top:10px;font-weight:700">숫자 해석 (9運) <span style="font-weight:400;font-size:11px;color:#555">· 궁을 누르면 자세히</span></div>';
  order.forEach(function(n){
    var p=palInfo(c,un,n);if(!p)return;
    var hap=p.hap.length?' <b style="color:#b8860b">['+p.hap.join(', ')+']</b>':'';
    h+='<div style="border-top:1px solid #ddd;padding:3px 0;cursor:pointer;font-size:13px" onclick="var e=this.querySelector(\'.ld\');e.style.display=e.style.display===\'none\'?\'block\':\'none\'">'
      +'<b>'+PALN[n]+'宮</b> '
      +'<span style="color:#d00">山'+p.s+'</span> <span style="color:'+GCOL9[p.sd.g]+'">'+p.sd.g+' '+p.sd.s+'</span> / '
      +'<span style="color:#00c">向'+p.h+'</span> <span style="color:'+GCOL9[p.hd.g]+'">'+p.hd.g+' '+p.hd.s+'</span>'+hap+noteBadge(p)
      +'<div class="ld" style="display:none;font-size:12px;line-height:1.6;color:#333;background:#f6f6ee;padding:4px 6px;margin-top:3px">'
      +'<div><span style="color:#d00">山星'+p.s+'</span>: '+p.sd.l+'</div><div><span style="color:#00c">向星'+p.h+'</span>: '+p.hd.l+'</div>'
      +(p.cb?'<div style="color:#8a0000">'+p.cb+'</div>':'')
      +noteLong(p)+'<div style="color:#555">'+p.rel+'</div></div></div>';
  });
  return h;
}
function showChart(base,i,inGong){
  var box=$('jh-chart');
  var ti=(lastKind==='체'||!!inGong);
  var year=parseInt($('jh-year').value)||new Date().getFullYear();
  var idx=Math.floor((year-1864)/20),un=((idx%9)+9)%9+1,start=1864+20*idx;
  var c=chart((i+12)%24,un,ti);lastSiju=sijuk(c);var ji=jiun(c,year,start,!!inGong),gi=giguk(c),sm=seongmun(c);
  var yn=['上元','中元','下元'][Math.floor((un-1)/3)];
  box.innerHTML='<b>'+yn+' '+un+'運</b> · '+NAMES[c.zi][1]+'坐'+NAMES[c.xi][1]+'向 '+(inGong?KIND_NAME[lastKind]+' (替卦盤)':(ti?'替卦':'下卦'))
   +'<br>四局: '+sijuk(c)
   +(fanOf(c,lastKind)?'<br><b style="color:'+fanOf(c,lastKind).col+'">'+KIND_NAME[lastKind]+' '+FAN_N[fanOf(c,lastKind).k]+'</b> ('+fanOf(c,lastKind).t+' 5 입중 '+(fanOf(c,lastKind).k==='복'?'순행':'역행')+')':'')
   +'<br>入囚: '+ji.tgt+'運 入囚 / 地氣: '+ji.years+'年'
   +'<br>奇局: '+(gi.length?gi.join(', '):'없음')
   +'<br>城門訣: 正 '+sm.main.name+(sm.main.ok?'(해당)':'(비해당)')+' / 副 '+sm.sub.name+(sm.sub.ok?'(해당)':'(비해당)')
   +(ti?'<br><span style="color:#6b4a00">체괘는 입중수를 체괘구결로 바꿔 계산했어요.</span>':'')
   +renderChart(c);
}

//@@WMM
var WMM_EPOCH=2025.0;
var WMM_DATA='1 0 -29351.8 0.0 12.0 0.0;1 1 -1410.8 4545.4 9.7 -21.5;2 0 -2556.6 0.0 -11.6 0.0;2 1 2951.1 -3133.6 -5.2 -27.7;2 2 1649.3 -815.1 -8.0 -12.1;3 0 1361.0 0.0 -1.3 0.0;3 1 -2404.1 -56.6 -4.2 4.0;3 2 1243.8 237.5 0.4 -0.3;3 3 453.6 -549.5 -15.6 -4.1;4 0 895.0 0.0 -1.6 0.0;4 1 799.5 278.6 -2.4 -1.1;4 2 55.7 -133.9 -6.0 4.1;4 3 -281.1 212.0 5.6 1.6;4 4 12.1 -375.6 -7.0 -4.4;5 0 -233.2 0.0 0.6 0.0;5 1 368.9 45.4 1.4 -0.5;5 2 187.2 220.2 0.0 2.2;5 3 -138.7 -122.9 0.6 0.4;5 4 -142.0 43.0 2.2 1.7;5 5 20.9 106.1 0.9 1.9;6 0 64.4 0.0 -0.2 0.0;6 1 63.8 -18.4 -0.4 0.3;6 2 76.9 16.8 0.9 -1.6;6 3 -115.7 48.8 1.2 -0.4;6 4 -40.9 -59.8 -0.9 0.9;6 5 14.9 10.9 0.3 0.7;6 6 -60.7 72.7 0.9 0.9;7 0 79.5 0.0 -0.0 0.0;7 1 -77.0 -48.9 -0.1 0.6;7 2 -8.8 -14.4 -0.1 0.5;7 3 59.3 -1.0 0.5 -0.8;7 4 15.8 23.4 -0.1 0.0;7 5 2.5 -7.4 -0.8 -1.0;7 6 -11.1 -25.1 -0.8 0.6;7 7 14.2 -2.3 0.8 -0.2;8 0 23.2 0.0 -0.1 0.0;8 1 10.8 7.1 0.2 -0.2;8 2 -17.5 -12.6 0.0 0.5;8 3 2.0 11.4 0.5 -0.4;8 4 -21.7 -9.7 -0.1 0.4;8 5 16.9 12.7 0.3 -0.5;8 6 15.0 0.7 0.2 -0.6;8 7 -16.8 -5.2 -0.0 0.3;8 8 0.9 3.9 0.2 0.2;9 0 4.6 0.0 -0.0 0.0;9 1 7.8 -24.8 -0.1 -0.3;9 2 3.0 12.2 0.1 0.3;9 3 -0.2 8.3 0.3 -0.3;9 4 -2.5 -3.3 -0.3 0.3;9 5 -13.1 -5.2 0.0 0.2;9 6 2.4 7.2 0.3 -0.1;9 7 8.6 -0.6 -0.1 -0.2;9 8 -8.7 0.8 0.1 0.4;9 9 -12.9 10.0 -0.1 0.1;10 0 -1.3 0.0 0.1 0.0;10 1 -6.4 3.3 0.0 0.0;10 2 0.2 0.0 0.1 -0.0;10 3 2.0 2.4 0.1 -0.2;10 4 -1.0 5.3 -0.0 0.1;10 5 -0.6 -9.1 -0.3 -0.1;10 6 -0.9 0.4 0.0 0.1;10 7 1.5 -4.2 -0.1 0.0;10 8 0.9 -3.8 -0.1 -0.1;10 9 -2.7 0.9 -0.0 0.2;10 10 -3.9 -9.1 -0.0 -0.0;11 0 2.9 0.0 0.0 0.0;11 1 -1.5 0.0 -0.0 -0.0;11 2 -2.5 2.9 0.0 0.1;11 3 2.4 -0.6 0.0 -0.0;11 4 -0.6 0.2 0.0 0.1;11 5 -0.1 0.5 -0.1 -0.0;11 6 -0.6 -0.3 0.0 -0.0;11 7 -0.1 -1.2 -0.0 0.1;11 8 1.1 -1.7 -0.1 -0.0;11 9 -1.0 -2.9 -0.1 0.0;11 10 -0.2 -1.8 -0.1 0.0;11 11 2.6 -2.3 -0.1 0.0;12 0 -2.0 0.0 0.0 0.0;12 1 -0.2 -1.3 0.0 -0.0;12 2 0.3 0.7 -0.0 0.0;12 3 1.2 1.0 -0.0 -0.1;12 4 -1.3 -1.4 -0.0 0.1;12 5 0.6 -0.0 -0.0 -0.0;12 6 0.6 0.6 0.1 -0.0;12 7 0.5 -0.1 -0.0 -0.0;12 8 -0.1 0.8 0.0 0.0;12 9 -0.4 0.1 0.0 -0.0;12 10 -0.2 -1.0 -0.1 -0.0;12 11 -1.3 0.1 -0.0 0.0;12 12 -0.7 0.2 -0.1 -0.1';
function wmmDec(glat,glon,time){
  var N=12,a=6378.137,b=6356.7523142,re=6371.2,a2=a*a,b2=b*b,c2=a2-b2,a4=a2*a2,b4=b2*b2,c4=a4-b4;
  var c=[],cd=[],tc=[],dp=[],kk=[],i,j,m,n;
  for(i=0;i<13;i++){c.push(new Array(13).fill(0));cd.push(new Array(13).fill(0));tc.push(new Array(13).fill(0));dp.push(new Array(13).fill(0));kk.push(new Array(13).fill(0))}
  WMM_DATA.split(';').forEach(function(l){
    var v=l.trim().split(/\s+/).map(parseFloat);if(v.length<6)return;
    var nn=v[0],mm=v[1];c[mm][nn]=v[2];cd[mm][nn]=v[4];
    if(mm!==0){c[nn][mm-1]=v[3];cd[nn][mm-1]=v[5]}
  });
  var sn=new Array(169).fill(0),fn=[],fm=[0];
  sn[0]=1;
  for(n=1;n<=N;n++){
    sn[n]=sn[n-1]*(2*n-1)/n;j=2;
    for(m=0;m<=n;m++){
      kk[m][n]=((n-1)*(n-1)-m*m)/((2*n-1)*(2*n-3));
      if(m>0){
        var f=((n-m+1)*j)/(n+m);sn[n+m*13]=sn[n+(m-1)*13]*Math.sqrt(f);j=1;
        c[n][m-1]*=sn[n+m*13];cd[n][m-1]*=sn[n+m*13];
      }
      c[m][n]*=sn[n+m*13];cd[m][n]*=sn[n+m*13];
    }
    fn[n]=n+1;fm[n]=n;
  }
  kk[1][1]=0;
  var dt=time-WMM_EPOCH,dtr=Math.PI/180,rlon=glon*dtr,rlat=glat*dtr;
  var srlon=Math.sin(rlon),srlat=Math.sin(rlat),crlon=Math.cos(rlon),crlat=Math.cos(rlat);
  var srlat2=srlat*srlat,crlat2=crlat*crlat,sp=[0,srlon],cp=[1,crlon];
  var q=Math.sqrt(a2-c2*srlat2),q2=Math.pow(a2/b2,2);
  var ct=srlat/Math.sqrt(q2*crlat2+srlat2),st=Math.sqrt(1-ct*ct);
  var r2=(a4-c4*srlat2)/(q*q),r=Math.sqrt(r2);
  var d=Math.sqrt(a2*crlat2+b2*srlat2),ca=d/r,sa=c2*crlat*srlat/(r*d);
  for(m=2;m<=N;m++){sp[m]=sp[1]*cp[m-1]+cp[1]*sp[m-1];cp[m]=cp[1]*cp[m-1]-sp[1]*sp[m-1]}
  var aor=re/r,ar=aor*aor,br=0,bt=0,bp=0,P=new Array(169).fill(0);
  P[0]=1;
  for(n=1;n<=N;n++){
    ar*=aor;
    for(m=0;m<=n;m++){
      if(n===m){P[n+m*13]=st*P[n-1+(m-1)*13];dp[m][n]=st*dp[m-1][n-1]+ct*P[n-1+(m-1)*13]}
      else if(n===1&&m===0){P[n+m*13]=ct*P[n-1+m*13];dp[m][n]=ct*dp[m][n-1]-st*P[n-1+m*13]}
      else if(n>1&&n!==m){
        if(m>n-2){P[n-2+m*13]=0;dp[m][n-2]=0}
        P[n+m*13]=ct*P[n-1+m*13]-kk[m][n]*P[n-2+m*13];
        dp[m][n]=ct*dp[m][n-1]-st*P[n-1+m*13]-kk[m][n]*dp[m][n-2];
      }
      tc[m][n]=c[m][n]+dt*cd[m][n];
      if(m!==0)tc[n][m-1]=c[n][m-1]+dt*cd[n][m-1];
      var par=ar*P[n+m*13],t1,t2;
      if(m===0){t1=tc[m][n]*cp[m];t2=tc[m][n]*sp[m]}
      else{t1=tc[m][n]*cp[m]+tc[n][m-1]*sp[m];t2=tc[m][n]*sp[m]-tc[n][m-1]*cp[m]}
      bt-=ar*t1*dp[m][n];bp+=fm[m]*t2*par;br+=fn[n]*t1*par;
    }
  }
  bp/=st;
  return Math.atan2(bp,-bt*ca-br*sa)/dtr;
}
function convergence(lat,lon,lon0){return Math.atan(Math.tan((lon-lon0)*Math.PI/180)*Math.sin(lat*Math.PI/180))*180/Math.PI}
function decYear(d){d=d||new Date();var y=d.getUTCFullYear(),s=Date.UTC(y,0,1),e=Date.UTC(y+1,0,1);return y+(d.getTime()-s)/(e-s)}
//@@WMMEND

function updateGeo(){
  var lat=parseFloat($('jh-lat').value),lon=parseFloat($('jh-lon').value);
  if(isNaN(lat)||isNaN(lon))return;
  var note='';
  if($('jh-autodec').checked){
    var dyv=parseFloat($('jh-dy').value),D=wmmDec(lat,lon,isNaN(dyv)?decYear():dyv);
    $('jh-decl').value=(-D).toFixed(2);
  }
  var pv=$('jh-proj').value;
  conv=(pv==='none')?0:convergence(lat,lon,parseFloat(pv));
  var west=parseFloat($('jh-decl').value)||0;
  $('jh-geo').textContent='자편각 '+(-west).toFixed(2)+'° · 도편각 '+conv.toFixed(3)+'° · 도자각 '+(-west-conv).toFixed(3)+'°'+(locSrc?' · 위치: '+locSrc+'에서 읽음':' · 위치: 직접/기본값');
  updateBar();
  if(origin&&cur)draw();else if(lastTrue!==null)report(lastTrue);
}
function foldLeft(){
  var xs=[560,564,567,570,574],ys=[],h=window.innerHeight,i,j;
  for(i=0.35;i<=0.65;i+=0.03)ys.push(Math.round(h*i));
  for(j=0;j<ys.length;j++)for(i=0;i<xs.length;i++){
    var e=document.elementFromPoint(xs[i],ys[j]);
    while(e&&e!==document.body){
      if(e.id&&e.id.indexOf('jh-')===0)return;
      var t=(e.tagName||'').toLowerCase(),cl=String(e.className||'');
      if(t==='button'||e.getAttribute('role')==='button'||/fold|collapse|handle|toggle/i.test(cl)){e.click();return}
      e=e.parentElement;
    }
  }
  var st=$('jh-geo');st.textContent='접기 버튼을 못 찾았어요. 지도 왼쪽 패널 옆의 "<" 버튼을 직접 눌러 주세요.';
}
$('jh-fold').onclick=foldLeft;
(function(){var sw=$('jh-swmap');if(!sw)return;
  sw.textContent=(MAPKIND==='daum')?'네이버지도로 전환':'다음지도로 전환';
  sw.onclick=function(){location.href=(MAPKIND==='daum')?'https://map.naver.com/':'https://map.kakao.com/'};
})();
var lastLoc='',locSrc=false;
// ── 지도 타일 주소에서 현재 화면 중심 위치 추정 (주소창에 좌표가 없을 때) ──
var tiles=[];
function tileFromUrl(u){
  var z,x,y,m=u.match(/\/(\d{1,2})\/(\d{2,8})\/(\d{2,8})(?:[.\/?@]|$)/);
  if(m){z=+m[1];x=+m[2];y=+m[3]}
  else{
    var qz=u.match(/[?&](?:z|level|zoom)=(\d+)/),qx=u.match(/[?&]x=(\d+)/),qy=u.match(/[?&]y=(\d+)/);
    if(!(qz&&qx&&qy))return null;z=+qz[1];x=+qx[1];y=+qy[1];
  }
  if(z<7||z>20)return null;
  var n=Math.pow(2,z);if(x>=n||y>=n)return null;
  var lon=(x+0.5)/n*360-180,lat=Math.atan(Math.sinh(Math.PI*(1-2*(y+0.5)/n)))*180/Math.PI;
  if(lat<32||lat>39.5||lon<123||lon>133)return null;
  return{z:z,lat:lat,lon:lon};
}
// ── 다음(카카오)지도: WTM(=WCONGNAMUL/2.5) → 위도·경도 ──
function wtmToLL(x,y){
  var a=6378137,f=1/298.257222101,e2=2*f-f*f,ep2=e2/(1-e2),k0=1,R=Math.PI/180;
  var lat0=38*R,lon0=127;
  function arc(ph){return a*((1-e2/4-3*e2*e2/64-5*e2*e2*e2/256)*ph-(3*e2/8+3*e2*e2/32+45*e2*e2*e2/1024)*Math.sin(2*ph)+(15*e2*e2/256+45*e2*e2*e2/1024)*Math.sin(4*ph)-(35*e2*e2*e2/3072)*Math.sin(6*ph))}
  var M=arc(lat0)+(y-500000)/k0,mu=M/(a*(1-e2/4-3*e2*e2/64-5*e2*e2*e2/256));
  var e1=(1-Math.sqrt(1-e2))/(1+Math.sqrt(1-e2));
  var p1=mu+(3*e1/2-27*e1*e1*e1/32)*Math.sin(2*mu)+(21*e1*e1/16-55*e1*e1*e1*e1/32)*Math.sin(4*mu)+(151*e1*e1*e1/96)*Math.sin(6*mu)+(1097*e1*e1*e1*e1/512)*Math.sin(8*mu);
  var sn=Math.sin(p1),cs=Math.cos(p1),tn=Math.tan(p1);
  var C1=ep2*cs*cs,T1=tn*tn,N1=a/Math.sqrt(1-e2*sn*sn),R1=a*(1-e2)/Math.pow(1-e2*sn*sn,1.5),D=(x-200000)/(N1*k0);
  var lat=p1-(N1*tn/R1)*(D*D/2-(5+3*T1+10*C1-4*C1*C1-9*ep2)*Math.pow(D,4)/24+(61+90*T1+298*C1+45*T1*T1-252*ep2-3*C1*C1)*Math.pow(D,6)/720);
  var lon=lon0+(D-(1+2*T1+C1)*Math.pow(D,3)/6+(5-2*C1+28*T1-3*C1*C1+8*ep2+24*T1*T1)*Math.pow(D,5)/120)/cs/R;
  return{lat:lat/R,lon:lon};
}
function inKorea(q){return q&&q.lat>=32&&q.lat<=39.5&&q.lon>=123&&q.lon<=133}
function kakaoTile(u){
  var m=u.match(/(?:daumcdn|kakao)[^\/]*\/(?:[^\/]*\/)*?L(\d{1,2})\/(\d{1,7})\/(\d{1,7})(?:[.\/?]|$)/);
  if(!m)return null;
  var lv=+m[1],a1=+m[2],b1=+m[3],s=Math.pow(2,lv-3)*256,tries=[[b1,a1],[a1,b1]],i,q;
  for(i=0;i<2;i++){
    q=wtmToLL((tries[i][0]+0.5)*s-30000,(tries[i][1]+0.5)*s-60000);
    if(inKorea(q))return{z:30-lv,lat:q.lat,lon:q.lon};
  }
  return null;
}
function addEntry(e){
  var u=e&&e.name;if(!u||u.indexOf('http')!==0)return;
  if(MAPKIND==='daum'){var kt=kakaoTile(u);if(kt){kt.u=u;tiles.push(kt);if(tiles.length>60)tiles.shift()}return}
  if(!/naver|pstatic/i.test(u))return;
  var t=tileFromUrl(u);if(!t)return;
  t.u=u;tiles.push(t);if(tiles.length>60)tiles.shift();
}
try{
  performance.setResourceTimingBufferSize(2000);
  performance.getEntriesByType('resource').slice(-300).forEach(addEntry);
  new PerformanceObserver(function(l){l.getEntries().forEach(addEntry)}).observe({type:'resource',buffered:false});
}catch(_){}
function tileCenter(){
  if(!tiles.length)return null;
  var zm=0;tiles.forEach(function(t){if(t.z>zm)zm=t.z});
  var sa=0,so=0,c=0;tiles.forEach(function(t){if(t.z===zm){sa+=t.lat;so+=t.lon;c++}});
  return c?{lat:sa/c,lon:so/c}:null;
}
function autoLoc(){
  if(!$('jh-auto').checked)return;
  var lat=null,lon=null,src='';
  var m=location.href.match(/[?&]c=([^&#]+)/);
  if(MAPKIND==='daum'){
    var ux=location.href.match(/[?&]urlX=(-?\d+(?:\.\d+)?)/),uy=location.href.match(/[?&]urlY=(-?\d+(?:\.\d+)?)/);
    if(ux&&uy){var ll=wtmToLL(parseFloat(ux[1])/2.5,parseFloat(uy[1])/2.5);if(inKorea(ll)){lat=ll.lat;lon=ll.lon;src='주소(다음지도)'}}
    m=null;
  }
  if(m){
    var nums=decodeURIComponent(m[1]).split(',').map(parseFloat);
    nums.forEach(function(x){if(isNaN(x))return;if(lat===null&&x>=32&&x<=39.5)lat=x;else if(lon===null&&x>=123&&x<=133)lon=x});
    if(lat===null||lon===null){
      var big=nums.filter(function(x){return !isNaN(x)&&Math.abs(x)>100000});
      if(big.length>=2){lon=big[0]/20037508.34*180;lat=Math.atan(Math.sinh(big[1]/6378137))*180/Math.PI}
    }
    if(lat!==null&&lon!==null)src='주소';
  }
  if(src===''){
    var tc=tileCenter();
    if(tc){lat=tc.lat;lon=tc.lon;src='지도 타일'}
  }
  if(src===''||lat<32||lat>39.5||lon<123||lon>133){
    locSrc=false;$('jh-geo').textContent=(MAPKIND==='daum'?'다음지도 위치를 못 읽었어요. 지도를 한 번 움직이거나 확대·축소해 보세요. 안 되면 위치·보정 설정에 위도·경도를 직접 입력하세요. ':'위치를 못 읽었어요. 지도를 한 번 움직여 보세요. 안 되면 위도·경도를 직접 입력하세요.');return;
  }
  var key=lat.toFixed(3)+','+lon.toFixed(3);if(key===lastLoc)return;
  lastLoc=key;locSrc=src;
  $('jh-lat').value=lat.toFixed(4);$('jh-lon').value=lon.toFixed(4);updateGeo();
}
if(MAPKIND==='daum'){var _po=$('jh-proj');if(_po)_po.value='127'}
updateGeo();
setInterval(autoLoc,700);
autoLoc();

// ===== 상단 메뉴 · 화면 전환 · 비성반결과 · 구궁분할 =====
var PALN={1:'坎',2:'坤',3:'震',4:'巽',5:'中',6:'乾',7:'兌',8:'艮',9:'離'};
var PB={1:0,8:45,3:90,4:135,9:180,2:225,7:270,6:315};
var BPAL=[1,8,3,4,9,2,7,6];
var scr=document.createElement('div');scr.id='jh-scr';document.body.appendChild(scr);
var curScr='map';
var stl=document.createElement('style');
stl.textContent='#jh-scr{position:fixed;top:74px;left:0;right:0;bottom:0;background:#eef0ee;z-index:2147483645;display:none;overflow:auto;font:14px "Malgun Gothic",sans-serif;color:#111}'
+'#jh-scr.plan{overflow:hidden;display:none;flex-direction:column}'
+'#jh-scr button{padding:4px 9px;margin:0 2px;border:1px solid #9aa;background:#fff;border-radius:3px;cursor:pointer;font:inherit}'
+'#jh-scr button.on{background:#ffe9a8;border-color:#c90}'
+'#pg-tb{background:#d4d8d4;padding:4px 6px;display:flex;flex-wrap:wrap;align-items:center;gap:2px}'
+'#pg-st{background:#99cc00;padding:2px 8px;min-height:20px;font-size:13px}'
+'#pg-wrap{flex:1;position:relative;min-height:0}'
+'#pg-cv{position:absolute;left:0;top:0;cursor:grab}'
+'#jh-strip{position:fixed;left:0;top:74px;bottom:0;width:74px;background:#1b1f1c;z-index:2147483640}'
+'.sc-tb td{border:1px solid #888;padding:4px 8px;background:#fff}.sc-tb td:first-child{background:#e3ebe5;width:84px;font-weight:700}';
document.head.appendChild(stl);

function chartFor(base){
  var r=lookup(base),kd=r[2],i=r[3];
  var year=parseInt($('jh-year').value)||new Date().getFullYear();
  var idx=Math.floor((year-1864)/20),un=((idx%9)+9)%9+1,start=1864+20*idx;
  var o={base:base,i:i,kind:kd,year:year,un:un,r:r};
  if(kd==='소'||kd==='대')o.gong=true;
  o.ti=(kd==='체'||o.gong);
  o.c=chart((i+12)%24,un,o.ti);o.ji=jiun(o.c,year,start,o.gong);o.gi=giguk(o.c);o.sm=seongmun(o.c);o.sj=sijuk(o.c);
  return o;
}
function gongText(d){return NAMES[d.r[3]][1]+' '+KIND_NAME[d.kind]}

function setScreen(s){
  curScr=s;
  Array.prototype.forEach.call(document.querySelectorAll('#jh-menu .mi'),function(e){e.classList.toggle('on',e.getAttribute('data-s')===s)});
  if(measure)$('jh-mode').click();
  p.style.display=(s==='map')?'':'none';
  scr.style.display=(s==='map')?'none':(s==='plan'?'flex':'block');
  scr.className=(s==='plan')?'plan':'';
  if(s==='chart')renderChartScreen();
  if(s==='plan')openPlan();
  if(s==='ng')openNG();
  if(s==='exp')openExp();
  if(s==='mv'){MV.y=0;openMove()}
}
Array.prototype.forEach.call(document.querySelectorAll('#jh-menu .mi'),function(e){e.onclick=function(){setScreen(e.getAttribute('data-s'))}});
// 주소 입력칸: 주소면 네이버 지도에서 검색해 이동, 위도,경도면 위치만 적용
(function(){
  var a=$('jh-addr'),b=$('jh-ago');
  if(window.__jhNoFold){a.parentNode.style.display='none';return}
  function go(){
    var q=a.value.trim();if(!q)return;
    var m=q.match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);
    if(m){
      var la=parseFloat(m[1]),lo=parseFloat(m[2]);if(la>90){var t=la;la=lo;lo=t}
      $('jh-auto').checked=false;$('jh-lat').value=la.toFixed(4);$('jh-lon').value=lo.toFixed(4);
      $('jh-lat').dispatchEvent(new Event('input'));
      $('jh-geo').textContent='위치를 입력값으로 고정했어요 ('+la.toFixed(4)+', '+lo.toFixed(4)+'). 지도 읽기는 꺼졌어요.';
      return;
    }
    $('jh-auto').checked=true;
    location.href=(MAPKIND==='daum'?'https://map.kakao.com/?q=':'https://map.naver.com/p/search/')+encodeURIComponent(q);
  }
  b.onclick=go;
  ['keydown','keyup','keypress'].forEach(function(t){a.addEventListener(t,function(e){e.stopPropagation();if(t==='keydown'&&e.key==='Enter')go()})});
})();

function renderChartScreen(){
  var d=(lastBase===null)?null:chartFor(lastBase);
  var yr=parseInt($('jh-year').value)||new Date().getFullYear();
  var h='<div style="display:flex;gap:22px;padding:16px;align-items:flex-start;flex-wrap:wrap"><div style="width:380px">'
   +'<div style="font-weight:700;margin-bottom:6px;font-size:16px">坐向測定結果</div>';
  if(!d){h+='<div style="padding:12px;background:#fff;border:1px solid #999">먼저 "좌향측정" 화면에서 좌향을 재세요.</div>'}
  else{
    var c=d.c,yn=['上元','中元','下元'][Math.floor((d.un-1)/3)];
    var rows=[['運',yn+' '+d.un+'運'],['坐向',NAMES[c.zi][1]+'坐'+NAMES[c.xi][1]+'向 '+(d.gong?KIND_NAME[d.kind]:(d.ti?'替卦':'下卦'))],['四局',d.sj.replace(/旺山旺向/,'旺山旺向')],['向度數',d.base.toFixed(2)],
      ['入囚',d.ji.tgt+'運 入囚 / 地氣：'+d.ji.years+'年'],['奇局',d.gi.length?d.gi.join(' , '):'없음'],
      ['城門訣','正城門: '+(d.sm.main.ok?d.sm.main.name:'X')+' / 副城門: '+(d.sm.sub.ok?d.sm.sub.name:'X')]];
    var fo=fanOf(c,d.kind);if(fo)rows.splice(3,0,['복음·반음','<b style="color:'+fo.col+'">'+KIND_NAME[d.kind]+' '+FAN_N[fo.k]+'</b> ('+fo.t+' 5 입중 '+(fo.k==='복'?'순행':'역행')+')']);
    h+='<table class="sc-tb" style="border-collapse:collapse;width:100%">'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table>';
    if(d.kind==='체')h+='<div style="margin-top:6px;color:#6b4a00;font-size:12px">체괘는 입중수를 체괘구결로 바꿔 계산했어요.</div>';
    h+=yearFiveHtml(c,yr,d.un);
    h+=moveAvoidHtml(c);
    if(d.un===9)h+=chartNotesHtml(c,d);
    h+=interpHtml(c,d.un);
  }
  h+='<div style="margin-top:14px">입주 년도 <input id="sc-year" type="number" value="'+yr+'" style="width:80px;padding:3px"></div></div>';
  h+='<div><div style="font-weight:700;margin-bottom:6px;font-size:16px">飛星盤</div>';
  if(d&&d.c){
    var c2=d.c,order=[4,9,2,3,5,7,8,1,6];
    h+='<div style="background:#c9a96a;padding:46px 50px"><div style="display:grid;grid-template-columns:repeat(3,132px);border:1px solid #777;background:#ffffc8">';
    order.forEach(function(n){
      var tag=(n===c2.px?'向':'')+(n===c2.pz?'坐':'');
      h+='<div style="border:1px solid #999;height:158px;position:relative;text-align:center">'
       +'<div style="position:absolute;left:5px;top:3px;color:#7a2a9a;font-weight:700">'+PALN[n]+'</div>'
       +'<div style="position:absolute;right:5px;top:3px;color:#1a4fd0;font-weight:700">'+tag+'</div>'
       +'<div style="margin-top:34px;font-size:32px;font-weight:700"><span style="color:#d00">'+c2.S[n]+'</span>&nbsp;&nbsp;&nbsp;<span style="color:#00c">'+c2.H[n]+'</span></div>'
       +'<div style="font-size:20px;font-weight:700">'+c2.base[n]+'</div>'
       +(function(){var pi=palInfo(c2,d.un,n);return (pi&&pi.hap.length)?'<div style="font-size:12px;font-weight:700;color:#b8860b;line-height:1.2">'+pi.hap.map(function(t){return t.replace('星','')}).join(' · ')+'</div>':''})()
       +'<div id="y5c-'+n+'" style="position:absolute;left:0;right:0;bottom:1px;font-size:12px;line-height:1.2;font-weight:700">'+y5Label(n,yr,c2,d.un)+'</div></div>';
    });
    h+='</div></div><div style="font-size:12px;color:#444;margin-top:4px">빨강 山星 · 파랑 向星 · 검정 運盤 (남쪽이 위)</div>';
  }else h+='<div style="padding:12px;background:#fff;border:1px solid #999;width:300px">'+(d?'공망 구간이라 비성반이 없어요.':'측정 전')+'</div>';
  h+='</div></div>';
  scr.innerHTML=h;
  var yi=$('sc-year');if(yi)yi.onchange=function(){$('jh-year').value=this.value;if(lastTrue!==null)report(lastTrue);renderChartScreen()};
  var y5i=$('y5-in');if(y5i&&d&&d.c)y5i.oninput=function(){y5Apply(d.c,parseInt(this.value),d.un)};
    var y5st=function(dl){var v=(parseInt(y5i.value)||new Date().getFullYear())+dl;y5i.value=v;y5Apply(d.c,v,d.un)};
    if($('y5-m'))$('y5-m').onclick=function(){y5st(-1)};if($('y5-p'))$('y5-p').onclick=function(){y5st(1)};
}

// ───── 구궁분할 ─────
var PL={img:null,tx:0,ty:0,s:1,rot:0,fx:1,fy:1,pts:[],closed:false,ctr:null,door:0,mode:'view',built:false,drag:null,pcv:null,pctx:null,W:0,H:0};
function planHeading(){var v=parseFloat($('pg-h')?$('pg-h').value:'');if(!isNaN(v))return((v%360)+360)%360;return lastBase}
function pst(t){$('pg-st').textContent=t}
function toScr(u,v){var a=PL.rot*Math.PI/180,X=PL.fx*u*PL.s,Y=PL.fy*v*PL.s;return{x:PL.tx+X*Math.cos(a)-Y*Math.sin(a),y:PL.ty+X*Math.sin(a)+Y*Math.cos(a)}}
function toImg(x,y){var a=PL.rot*Math.PI/180,dx=x-PL.tx,dy=y-PL.ty,X=dx*Math.cos(a)+dy*Math.sin(a),Y=-dx*Math.sin(a)+dy*Math.cos(a);return{u:X/(PL.s*PL.fx),v:Y/(PL.s*PL.fy)}}
function buildPlan(){
  PL.built=true;
  scr.innerHTML='<div id="pg-tb">'
  +'<button id="pg-open">평면도 파일 열기</button><input id="pg-file" type="file" accept="image/*" style="display:none">'
  +'<button id="pg-ud">상하바꾸기</button><button id="pg-lr">좌우바꾸기</button>'
  +'<button id="pg-r90m">↺90°</button><button id="pg-r1m">↺1°</button><button id="pg-r1p">1°↻</button><button id="pg-r90p">90°↻</button>'
  +'<button id="pg-zi">확대</button><button id="pg-zo">축소</button>'
  +'<button id="pg-ol">외곽선체크</button><button id="pg-olf">외곽선체크완료</button><button id="pg-olc">외곽선취소</button><button id="pg-reset">초기화</button><button id="pg-save">구궁분할파일저장</button>'
  +' <span>향도수 <input id="pg-h" type="number" step="0.01" style="width:78px;padding:2px"></span>'
  +' <span style="margin-left:6px">연도 <button id="pg-ym" style="padding:2px 8px">◀</button><input id="pg-y" type="number" style="width:64px;padding:2px;font-weight:700;text-align:center"><button id="pg-yp" style="padding:2px 8px">▶</button></span></div>'
  +'<div id="pg-st"></div><div id="pg-wrap"><canvas id="pg-cv"></canvas></div>';
  PL.pcv=$('pg-cv');PL.pctx=PL.pcv.getContext('2d');
  $('pg-open').onclick=function(){$('pg-file').click()};
  $('pg-file').onchange=function(){if(this.files[0])loadPlan(this.files[0])};
  $('pg-ud').onclick=function(){PL.fy=-PL.fy;drawPlan()};
  $('pg-lr').onclick=function(){PL.fx=-PL.fx;drawPlan()};
  $('pg-r90m').onclick=function(){rotPlan(-90)};$('pg-r90p').onclick=function(){rotPlan(90)};
  $('pg-r1m').onclick=function(){rotPlan(-1)};$('pg-r1p').onclick=function(){rotPlan(1)};
  $('pg-zi').onclick=function(){zoomPlan(1.15,PL.W/2,PL.H/2)};$('pg-zo').onclick=function(){zoomPlan(1/1.15,PL.W/2,PL.H/2)};
  $('pg-ol').onclick=function(){
    if(!PL.img&&!PL.tx){PL.tx=PL.W/2;PL.ty=PL.H/2}
    PL.pts=[];PL.closed=false;PL.ctr=null;PL.door=0;PL.mode='outline';
    pst('테두리를 따라 클릭하세요. 외곽선을 따라 시작부분까지 돌아오면 자동으로 완료됩니다.');syncPlanBtn();drawPlan();
  };
  $('pg-olf').onclick=function(){
    if(PL.pts.length<3){pst('점을 3개 이상 찍어야 완료할 수 있어요.');return}
    if(!PL.closed)closeOutline();
  };
  $('pg-olc').onclick=function(){PL.pts=[];PL.closed=false;PL.ctr=null;PL.door=0;PL.mode='view';pst('');syncPlanBtn();drawPlan()};
  $('pg-reset').onclick=function(){PL.pts=[];PL.closed=false;PL.ctr=null;PL.door=0;PL.mode='view';PL.rot=0;PL.fx=1;PL.fy=1;fitPlan();pst('');syncPlanBtn();drawPlan()};
  $('pg-save').onclick=function(){
    try{var a=document.createElement('a');a.href=PL.pcv.toDataURL('image/png');a.download='구궁분할.png';document.body.appendChild(a);a.click();document.body.removeChild(a);pst('구궁분할.png 로 저장을 요청했어요 (다운로드 폴더를 확인하세요).')}
    catch(e){pst('저장하지 못했어요: '+e)}
  };
  $('pg-h').oninput=function(){this.dataset.touched='1';drawPlan()};
  (function(){
    var yi=$('pg-y');
    function setY(v){if(!(v>=1000&&v<=3000))return;yi.value=v;$('jh-year').value=v;var sy=$('sc-year');if(sy)sy.value=v;drawPlan()}
    yi.value=$('jh-year').value;
    yi.oninput=function(){setY(parseInt(this.value))};
    $('pg-ym').onclick=function(){setY((parseInt(yi.value)||new Date().getFullYear())-1)};
    $('pg-yp').onclick=function(){setY((parseInt(yi.value)||new Date().getFullYear())+1)};
  })();
  var cvp=PL.pcv;cvp.style.touchAction='none';
  var ptrs={},pinch=null;
  function npt(){return Object.keys(ptrs)}
  function pdist(){var k=npt(),a=ptrs[k[0]],b=ptrs[k[1]];return{d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
  cvp.addEventListener('pointerdown',function(e){
    var r0=cvp.getBoundingClientRect();ptrs[e.pointerId]={x:e.clientX-r0.left,y:e.clientY-r0.top};
    if(npt().length>=2){PL.drag=null;pinch=pdist();try{cvp.setPointerCapture(e.pointerId)}catch(_){}return}
    var r=cvp.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,dm='pan';
    if(PL.ctr&&PL.mode==='view'){var c=toScr(PL.ctr.u,PL.ctr.v);if(Math.hypot(x-c.x,y-c.y)<50)dm='ctr'}
    PL.drag={x:x,y:y,tx:PL.tx,ty:PL.ty,moved:false,m:dm};
    try{cvp.setPointerCapture(e.pointerId)}catch(_){}
  });
  cvp.addEventListener('pointermove',function(e){
    var r1=cvp.getBoundingClientRect();if(ptrs[e.pointerId])ptrs[e.pointerId]={x:e.clientX-r1.left,y:e.clientY-r1.top};
    if(pinch&&npt().length>=2){var n=pdist();zoomPlan(n.d/pinch.d,n.x,n.y);PL.tx+=n.x-pinch.x;PL.ty+=n.y-pinch.y;pinch=n;drawPlan();return}
    if(!PL.drag)return;var r=cvp.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(Math.hypot(x-PL.drag.x,y-PL.drag.y)>3)PL.drag.moved=true;
    if(!PL.drag.moved)return;
    if(PL.drag.m==='ctr'){PL.ctr=toImg(x,y)}
    else{PL.tx=PL.drag.tx+(x-PL.drag.x);PL.ty=PL.drag.ty+(y-PL.drag.y)}
    drawPlan();
  });
  function pend(e){delete ptrs[e.pointerId];if(npt().length<2)pinch=null}
  cvp.addEventListener('pointercancel',function(e){pend(e);PL.drag=null});
  cvp.addEventListener('pointerup',function(e){
    var wasPinch=!!pinch||npt().length>=2;pend(e);
    var d=PL.drag;PL.drag=null;if(wasPinch||!d||d.moved)return;
    var r=cvp.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(PL.mode==='outline'&&!PL.closed){
      if(PL.pts.length>=3){var f=toScr(PL.pts[0].u,PL.pts[0].v);if(Math.hypot(x-f.x,y-f.y)<14){closeOutline();return}}
      PL.pts.push(toImg(x,y));drawPlan();
    }else if(PL.mode==='view'&&PL.closed&&PL.ctr){
      var pn=palAtXY(x,y);clearTimeout(PL.clkT);PL.clkT=setTimeout(function(){if(pn)showPalBox(pn)},260);
    }
  });
  cvp.addEventListener('dblclick',function(e){clearTimeout(PL.clkT);
    if(PL.mode==='outline'&&!PL.closed&&PL.pts.length>=4){PL.pts.pop();closeOutline();return}
    if(PL.closed&&PL.ctr){var r=cvp.getBoundingClientRect();selectSector(e.clientX-r.left,e.clientY-r.top)}
  });
  cvp.addEventListener('wheel',function(e){e.preventDefault();var r=cvp.getBoundingClientRect();zoomPlan(e.deltaY<0?1.12:1/1.12,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  cvp.addEventListener('dragover',function(e){e.preventDefault()});
  cvp.addEventListener('drop',function(e){e.preventDefault();var f=e.dataTransfer&&e.dataTransfer.files[0];if(f)loadPlan(f)});
  document.addEventListener('keydown',function(e){if(curScr==='plan'&&e.key==='Enter'&&PL.mode==='outline'&&!PL.closed&&PL.pts.length>=3)closeOutline()});
  document.addEventListener('paste',function(e){
    if(curScr!=='plan')return;var it=(e.clipboardData||{}).items||[];
    for(var i=0;i<it.length;i++)if(it[i].type.indexOf('image')===0){loadPlan(it[i].getAsFile());break}
  });
  window.addEventListener('resize',function(){if(curScr==='plan'){sizePlan();drawPlan()}});
}
function syncPlanBtn(){$('pg-ol').classList.toggle('on',PL.mode==='outline')}
function sizePlan(){
  var w=$('pg-wrap');PL.W=w.clientWidth;PL.H=w.clientHeight;var d=window.devicePixelRatio||1;
  PL.pcv.style.width=PL.W+'px';PL.pcv.style.height=PL.H+'px';PL.pcv.width=PL.W*d;PL.pcv.height=PL.H*d;PL.pctx.setTransform(d,0,0,d,0,0);
}
function openPlan(){
  if(!PL.built||!$('pg-tb'))buildPlan();
  sizePlan();
  var h=$('pg-h');if(h&&!h.dataset.touched&&lastBase!==null)h.value=lastBase.toFixed(2);
  var py_=$('pg-y');if(py_&&document.activeElement!==py_)py_.value=$('jh-year').value;
  if(!PL.img){if(!PL.tx){PL.tx=PL.W/2;PL.ty=PL.H/2}pst('평면도 파일이 없어도 돼요. "외곽선체크"를 누르고 격자 위에 집 모양을 점으로 찍어 보세요. (파일은 "평면도 파일 열기")')}
  drawPlan();
}
function fitPlan(){if(!PL.img)return;PL.s=Math.min(PL.W/PL.img.width,PL.H/PL.img.height)*0.92;PL.tx=PL.W/2;PL.ty=PL.H/2}
function loadPlan(file){
  var u=URL.createObjectURL(file),im=new Image();
  im.onload=function(){PL.img=im;PL.pts=[];PL.closed=false;PL.ctr=null;PL.door=0;PL.mode='view';PL.rot=0;PL.fx=1;PL.fy=1;
    if(!PL.W)sizePlan();fitPlan();syncPlanBtn();
    pst('평면도를 불러왔어요. 집의 앞(향 쪽)이 위로 오게 돌린 뒤 "외곽선체크"로 테두리를 클릭하세요.');drawPlan()};
  im.src=u;
}
function rotPlan(dg){
  var cx=PL.W/2,cy=PL.H/2;
  if(PL.ctr){var c=toScr(PL.ctr.u,PL.ctr.v);cx=c.x;cy=c.y}
  var a=dg*Math.PI/180,dx=PL.tx-cx,dy=PL.ty-cy;
  PL.tx=cx+dx*Math.cos(a)-dy*Math.sin(a);PL.ty=cy+dx*Math.sin(a)+dy*Math.cos(a);PL.rot+=dg;drawPlan();
}
function zoomPlan(f,x,y){PL.tx=x+(PL.tx-x)*f;PL.ty=y+(PL.ty-y)*f;PL.s*=f;drawPlan()}
function closeOutline(){
  if(PL.pts.length<3)return;
  PL.closed=true;PL.mode='view';
  var A=0,cx=0,cy=0,n=PL.pts.length;
  for(var i=0;i<n;i++){var a=PL.pts[i],b=PL.pts[(i+1)%n],cr=a.u*b.v-b.u*a.v;A+=cr;cx+=(a.u+b.u)*cr;cy+=(a.v+b.v)*cr}
  if(Math.abs(A)<1e-6){var su=0,sv=0;PL.pts.forEach(function(q){su+=q.u;sv+=q.v});PL.ctr={u:su/n,v:sv/n}}
  else PL.ctr={u:cx/(3*A),v:cy/(3*A)};
  syncPlanBtn();pst('외곽선 지정이 완료되었습니다. 출입구가 있는 부분(섹터)을 더블클릭해 주세요.');drawPlan();
}
function rayHit(c,dx,dy,poly){
  var best=null;
  for(var i=0;i<poly.length;i++){
    var a=poly[i],b=poly[(i+1)%poly.length],ex=b.x-a.x,ey=b.y-a.y,den=dx*ey-dy*ex;
    if(Math.abs(den)<1e-9)continue;
    var t=((a.x-c.x)*ey-(a.y-c.y)*ex)/den,s=((a.x-c.x)*dy-(a.y-c.y)*dx)/den;
    if(t>1&&s>=0&&s<=1&&(best===null||t<best))best=t;
  }
  return best;
}

function palAtXY(x,y){
  var H=planHeading();if(H===null||!PL.ctr)return 0;
  var c=toScr(PL.ctr.u,PL.ctr.v);
  if(Math.hypot(x-c.x,y-c.y)<46)return 5;
  var al=Math.atan2(x-c.x,-(y-c.y))*180/Math.PI,b=(((H+al)%360)+360)%360;
  return BPAL[Math.floor(((b+22.5)%360)/45)];
}
function hidePalBox(){var e=document.getElementById('pg-pb');if(e)e.remove()}
function showPalBox(n){
  hidePalBox();
  var H=planHeading();if(H===null)return;
  var d=chartFor(H);if(!d||!d.c)return;
  var w=$('pg-wrap'),b=document.createElement('div');b.id='pg-pb';
  b.style.cssText='position:absolute;left:10px;bottom:10px;max-width:min(430px,92%);background:rgba(255,255,255,.97);border:1px solid #777;border-radius:8px;padding:8px 12px;font-size:14px;line-height:1.6;z-index:5;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  var p=palInfo(d.c,d.un,n),h='<div id="pg-pbh" style="display:flex;justify-content:space-between;gap:10px;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none"><b>⠿ '+PALN[n]+'宮 <span style="font-weight:400;font-size:11px;color:#777">(끌어서 이동)</span></b><span style="cursor:pointer;font-weight:700;padding:0 4px" onclick="hidePalBox()">✕</span></div>';
  if(!p){h+='<div style="font-size:13px;color:#6b4a00">숫자 해석은 9運(2024~2043 입주)에만 있어요.</div>'}
  else{
    h+='<div><span style="color:#d00;font-weight:700">山星'+p.s+'</span> <b style="color:'+GCOL9[p.sd.g]+'">'+p.sd.g+'</b> '+p.sd.l+'</div>'
      +'<div><span style="color:#00c;font-weight:700">向星'+p.h+'</span> <b style="color:'+GCOL9[p.hd.g]+'">'+p.hd.g+'</b> '+p.hd.l+'</div>'
      +(p.cb?'<div style="color:#8a0000">'+p.cb+'</div>':'')
      +noteLong(p)+'<div style="font-size:12px;color:#555">'+p.rel+'</div>'
      +(p.hap.length?'<div style="color:#b8860b;font-weight:700">'+p.hap.join(' · ')+(d.un===9?' (次生氣 1)':'')+'</div>':'');
  }
  b.innerHTML=h;w.appendChild(b);
  if(PL.pbPos){b.style.left=PL.pbPos.x+'px';b.style.top=PL.pbPos.y+'px';b.style.bottom='auto'}
  var hd=document.getElementById('pg-pbh'),dr=null;
  hd.addEventListener('pointerdown',function(e){
    if(e.target.textContent==='✕')return;
    var wr=w.getBoundingClientRect(),br=b.getBoundingClientRect();
    dr={dx:e.clientX-br.left,dy:e.clientY-br.top,wr:wr};
    b.style.left=(br.left-wr.left)+'px';b.style.top=(br.top-wr.top)+'px';b.style.bottom='auto';
    try{hd.setPointerCapture(e.pointerId)}catch(_){}
    e.stopPropagation();
  });
  hd.addEventListener('pointermove',function(e){
    if(!dr)return;
    var x=e.clientX-dr.wr.left-dr.dx,y=e.clientY-dr.wr.top-dr.dy;
    x=Math.max(0,Math.min(dr.wr.width-60,x));y=Math.max(0,Math.min(dr.wr.height-30,y));
    b.style.left=x+'px';b.style.top=y+'px';PL.pbPos={x:x,y:y};
  });
  hd.addEventListener('pointerup',function(){dr=null});
  hd.addEventListener('pointercancel',function(){dr=null});
}
function selectSector(x,y){
  var H=planHeading();if(H===null||!PL.ctr)return;
  var c=toScr(PL.ctr.u,PL.ctr.v),al=Math.atan2(x-c.x,-(y-c.y))*180/Math.PI;
  var b=(((H+al)%360)+360)%360,n=BPAL[Math.floor(((b+22.5)%360)/45)];
  PL.door=(PL.door===n)?0:n;drawPlan();sectorReport();
}
function doorGrade(d){if(!d||!d.c||!PL.door)return null;if(d.gong)return'下';var s=d.c.H[PL.door],u=d.un;return s===u?'上':(s===u%9+1||s===(u+1)%9+1)?'中':'下'}
function sectorReport(){
  if(!PL.door){pst('출입구 선택을 지웠어요. 출입구가 있는 부분(섹터)을 더블클릭해 주세요.');return}
  var H=planHeading(),d=(H===null)?null:chartFor(H),t='출입구: '+PALN[PL.door]+'宮';
  if(d&&d.sm){
    var hit=false;
    [['正城門',d.sm.main],['副城門',d.sm.sub]].forEach(function(q){
      if(!q[1].ok)return;
      for(var mi=0;mi<24;mi++)if(NAMES[mi][1]+'方'===q[1].name&&PAL[mi]===PL.door){t+=' · '+q[0]+'('+q[1].name+') 해당';hit=true}
    });
    if(!hit)t+=' · 正·副城門 방위가 아니에요';
  }
  var gr=doorGrade(d);if(gr)t+=d.gong?' · 공망 구간 → 下':' · 출입구 향성 '+d.c.H[PL.door]+' → '+gr;
  if(d&&d.c&&!d.gong){var dp=palInfo(d.c,d.un,PL.door);if(dp)t+=' · 향성'+dp.h+' '+dp.hd.s+(dp.hap.length?' ['+dp.hap.join(',')+']':'')}
  pst(t);
}
function drawPlan(){
  var g=PL.pctx;if(!g||!PL.W)return;
  g.setLineDash([]);g.fillStyle='#fff';g.fillRect(0,0,PL.W,PL.H);
  g.strokeStyle='#e4e4e4';g.lineWidth=1;g.beginPath();
  for(var x=0;x<PL.W;x+=20){g.moveTo(x+.5,0);g.lineTo(x+.5,PL.H)}
  for(var y=0;y<PL.H;y+=20){g.moveTo(0,y+.5);g.lineTo(PL.W,y+.5)}
  g.stroke();
  if(PL.img){g.save();g.translate(PL.tx,PL.ty);g.rotate(PL.rot*Math.PI/180);g.scale(PL.fx*PL.s,PL.fy*PL.s);g.drawImage(PL.img,-PL.img.width/2,-PL.img.height/2);g.restore()}
  var poly=PL.pts.map(function(q){return toScr(q.u,q.v)});
  if(poly.length){
    if(!PL.closed&&poly.length>=3){g.fillStyle='rgba(0,170,0,.30)';g.beginPath();g.moveTo(poly[0].x,poly[0].y);for(var j=1;j<poly.length;j++)g.lineTo(poly[j].x,poly[j].y);g.closePath();g.fill()}
    g.strokeStyle='#ff5a5a';g.lineWidth=3;g.beginPath();g.moveTo(poly[0].x,poly[0].y);
    for(var i=1;i<poly.length;i++)g.lineTo(poly[i].x,poly[i].y);
    if(PL.closed)g.closePath();g.stroke();
    if(!PL.closed){g.fillStyle='#ff5a5a';poly.forEach(function(q,i){g.beginPath();g.arc(q.x,q.y,i===0?6:3.5,0,7);g.fill()})}
  }
  if(!(PL.closed&&PL.ctr))return;
  var H=planHeading();
  if(H===null){pst('향도수가 없어요. 좌향측정 화면에서 먼저 재거나 위 칸에 향도수를 입력하세요.');return}
  var d=chartFor(H),c=toScr(PL.ctr.u,PL.ctr.v),R=4000,k,al,dx,dy;
  // 출입구 칸 (연두색)
  if(PL.door){
    var th=(PB[PL.door]-H-90)*Math.PI/180,w=22.5*Math.PI/180;
    g.fillStyle='rgba(70,190,70,.28)';g.beginPath();g.moveTo(c.x,c.y);g.arc(c.x,c.y,R,th-w,th+w);g.closePath();g.fill();
  }
  // 연자백5 황살궁: 붉게 칠하기
  {var yy5=parseInt($('jh-year').value)||new Date().getFullYear(),p5=palOf5(((10-(yy5%9))%9)+1);
   g.fillStyle='rgba(230,0,0,.30)';
   if(p5){var th5=(PB[p5]-H-90)*Math.PI/180,w5=22.5*Math.PI/180;g.beginPath();g.moveTo(c.x,c.y);g.arc(c.x,c.y,R,th5-w5,th5+w5);g.closePath();g.fill()}
   else{g.beginPath();g.arc(c.x,c.y,46,0,7);g.fill()}}
  // 대공망선 (8궁 경계)
  g.strokeStyle='#3a9a1a';g.lineWidth=1.5;g.beginPath();
  for(k=0;k<8;k++){al=(22.5+45*k-H)*Math.PI/180;g.moveTo(c.x,c.y);g.lineTo(c.x+Math.sin(al)*R,c.y-Math.cos(al)*R)}
  g.stroke();
  // 중심 원
  g.strokeStyle='#3a9a1a';g.lineWidth=2;g.beginPath();g.arc(c.x,c.y,46,0,7);g.stroke();
  g.lineWidth=1;g.setLineDash([3,3]);g.beginPath();g.moveTo(c.x-120,c.y);g.lineTo(c.x+120,c.y);g.moveTo(c.x,c.y-120);g.lineTo(c.x,c.y+120);g.stroke();g.setLineDash([]);
  // 향(위) 화살표, 좌(아래) 표시, 제목
  g.fillStyle='#ff3b3b';g.beginPath();g.moveTo(c.x,8);g.lineTo(c.x-12,34);g.lineTo(c.x+12,34);g.closePath();g.fill();g.fillRect(c.x-4,34,8,22);
  g.fillStyle='#2a2aff';g.fillRect(c.x-22,PL.H-66,44,8);g.fillRect(c.x-4,PL.H-82,8,18);
  if(d&&d.c){
    g.font='bold 26px "Malgun Gothic",serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#333';
    {var fo=fanOf(d.c,d.kind);if(fo)g.fillStyle=fo.col;var ttl=NAMES[d.c.zi][1]+'坐'+NAMES[d.c.xi][1]+'向 '+(d.gong?KIND_NAME[d.kind]:(d.ti?'替卦':'下卦'))+(fo?' '+FAN_N[fo.k]:'');PL.ttw=g.measureText(ttl).width;g.fillText(ttl,c.x,PL.H-28)}
    // 궁별 숫자
    for(var n=1;n<=9;n++){
      var px,py;
      if(n===5){px=c.x;py=c.y}
      else{
        al=(PB[n]-H)*Math.PI/180;dx=Math.sin(al);dy=-Math.cos(al);
        var hit=poly.length?rayHit(c,dx,dy,poly):null,rr=hit?hit*0.55:130;rr=Math.max(80,Math.min(280,rr));
        px=c.x+dx*rr;py=c.y+dy*rr;
      }
      g.textAlign='center';
      if(n!==5){g.font='bold 18px "Malgun Gothic"';g.fillStyle='#7a2a9a';g.fillText(PALN[n],px,py-30)}
      if(n===PL.door){var gg=doorGrade(d);g.font='bold 24px "Malgun Gothic"';g.fillStyle=gg==='上'?'#0a8a2a':gg==='中'?'#d08000':'#c02020';g.fillText(gg,px,py-54)}
      g.font='bold 26px "Malgun Gothic"';g.fillStyle='#ff0000';g.fillText(d.c.S[n],px-18,py);g.fillStyle='#0000ff';g.fillText(d.c.H[n],px+18,py);
      g.font='bold 18px "Malgun Gothic"';g.fillStyle='#111';g.fillText(d.c.base[n],px,py+24);{var pi=palInfo(d.c,d.un,n);if(pi&&pi.hap.length){g.font='bold 15px "Malgun Gothic"';g.fillStyle='#b8860b';g.fillText(pi.hap.map(function(t){return t.replace(/^.星\d /,'')}).join('·'),px,py+44)}}
    }
    {
      var yy=parseInt($('jh-year').value)||new Date().getFullYear(),cyy=((10-(yy%9))%9)+1,K2=(innerWidth<700)?0.8:1,ctrN=0,placed=[];
      g.save();g.textAlign='center';g.lineJoin='round';g.lineWidth=5;
      y5Keys(d.un).forEach(function(k){
        var kp=y5Pal(cyy,k),hs=y5Hits(d.c,d.un,k,kp),tx,ty,tt,col=(k===5)?'#e00':'#0a8a2a',ex=hs.length?' ✔'+hs.map(function(x){return y5Short(x)}).join('·'):'';
        g.font='bold '+Math.round(17*K2)+'px "Malgun Gothic"';
        if(kp===5){
          g.save();g.textAlign='left';
          var nm2='연자백'+k+'중궁비림',hp2=hs.length?' '+hs.map(function(x){return y5Short(x)}).join('·'):'';
          g.font='bold 24px "Malgun Gothic"';var w1=g.measureText(nm2).width;
          g.font='bold 14px "Malgun Gothic"';var w2=hp2?g.measureText(hp2).width:0;
          var tw0=PL.ttw||300,sx=c.x+tw0/2+22,sy=PL.H-28-ctrN*30;
          if(sx+w1+w2>PL.W-6){sx=Math.max(6,PL.W-6-w1-w2);if(sx<c.x+tw0/2)sy-=34}
          g.strokeStyle='#fff';g.fillStyle=col;
          g.font='bold 24px "Malgun Gothic"';g.strokeText(nm2,sx,sy);g.fillText(nm2,sx,sy);
          if(hp2){g.font='bold 14px "Malgun Gothic"';g.strokeText(hp2,sx+w1,sy);g.fillText(hp2,sx+w1,sy)}
          g.restore();ctrN++;return;
        }
        else{
          al=(PB[kp]-H)*Math.PI/180;dx=Math.sin(al);dy=-Math.cos(al);
          var hit5=poly.length?rayHit(c,dx,dy,poly):null,r5=hit5?hit5*0.95:230;r5=Math.max(200,Math.min(340,r5));
          tx=c.x+dx*r5;ty=c.y+dy*r5;tt='연자백'+k+(k===5?'황살':'')+' 비림'+ex;
          var tw=g.measureText(tt).width,hh=(k===5?38:20)*K2,tries=0;
          var hitR=function(){return placed.some(function(q){return Math.abs(q.x-tx)<(q.w+tw)/2+4&&Math.abs(q.y-ty)<(q.h+hh)/2+2})};
          while(hitR()&&tries<14){r5+=14*K2;tx=c.x+dx*r5;ty=c.y+dy*r5;tries++}
          placed.push({x:tx,y:ty,w:tw,h:hh});
        }
        g.strokeStyle='#fff';g.strokeText(tt,tx,ty);g.fillStyle=col;g.fillText(tt,tx,ty);
        if(k===5){g.font='bold '+Math.round(13*K2)+'px "Malgun Gothic"';g.strokeText(yy+'년',tx,ty+16*K2);g.fillText(yy+'년',tx,ty+16*K2)}
      });
      g.restore();
    }
  }else{
    g.font='bold 20px "Malgun Gothic"';g.fillStyle='#a01d12';g.textAlign='center';g.fillText(gongText(d)+' — 공망 구간이라 비성반이 없어요',c.x,PL.H-28);
  }
}


// ───── 나경으로 측정하기 (괘의 범위 확인) ─────
var NG={built:false,cv:null,g:null,org:null,cur:null,drag:false,S:640,ang:null};
var NGC={'하':'#e53935','체':'#f48fb1','소':'#3d8fe0','대':'#43a047'};
function expHtml(){
  var H=planHeading();
  var h='<div style="padding:16px 18px;max-width:880px;line-height:1.7;font-size:14px;color:#1c2b3a">';
  h+='<div style="font-weight:800;font-size:18px;color:#1f3a5f;margin-bottom:4px">구궁분할 해설</div>';
  if(H===null){return h+'<div>향도수가 없습니다. 좌향측정 화면에서 먼저 재거나 구궁분할 화면의 향도수 칸에 입력하세요.</div></div>'}
  var d=chartFor(H),yy=y5Year(),cyy=((10-(yy%9))%9)+1;
  h+='<div style="margin-bottom:8px">'+NAMES[d.c.zi][1]+'坐'+NAMES[d.c.xi][1]+'向 · '+['上元','中元','下元'][Math.floor((d.un-1)/3)]+' '+d.un+'運'+(d.gong?' · '+gongText(d):'')+' · 연도 '
    +'<button id="ex-ym" style="padding:2px 8px">◀</button> <input id="ex-y" type="number" value="'+yy+'" style="width:70px;padding:2px;font-weight:700;text-align:center"> <button id="ex-yp" style="padding:2px 8px">▶</button></div>';
  if(d.gong)return h+'<div style="color:#a01d12;font-weight:700">공망 구간이라 비성반 해설을 하지 않습니다.</div></div>';
  var c=d.c,un=d.un,keys=y5Keys(un),p5=palOf5(cyy)||5;
  function sec(t){return '<div style="margin:14px 0 4px;font-weight:800;font-size:15px;color:#1f3a5f;border-bottom:2px solid #1f3a5f;padding-bottom:2px">'+t+'</div>'}
  // 1 범례
  h+=sec('1. 도면 보는 법')
   +'<div><span style="background:rgba(70,190,70,.45);padding:0 8px">연두 칸</span> 출입구(문)가 있는 방위 · '
   +'<span style="background:rgba(230,0,0,.3);padding:0 8px">붉은 칸</span> 올해 연자백5(五黃) 황살궁 · '
   +'<b style="color:#0a8a2a">초록 글씨</b> 연자백 當運수·生氣수 비림 · <b style="color:#b8860b">금색 작은 글씨</b> 運盤과 山星·向星이 이룬 합십·합오 · 초록 선 8개 = 8궁 경계 · 出入口 上·中·下 = 문의 향성 등급</div>';
  // 2 출입구
  h+=sec('2. 출입문 해설');
  if(!PL.door){h+='<div>구궁분할 화면에서 출입구가 있는 부분을 더블클릭해 지정하면 이곳에 출입문 해설이 나옵니다.</div>'}
  else{
    var dn=PL.door,gr=doorGrade(d),dp=palInfo(c,un,dn),L=[];
    L.push('<b>출입문: '+PALN[dn]+'宮 ('+mtnsOf(dn)+')</b> · 山星 '+c.S[dn]+' · 向星 '+c.H[dn]+' · 運盤 '+c.base[dn]+(dn===c.pz?' · 坐宮':'')+(dn===c.px?' · 向宮':''));
    if(gr==='上')L.push('<b style="color:#0a8a2a">등급 上</b>: 출입문 향성이 當運수라 旺氣가 들어오는 문입니다. 가장 좋은 출입문 자리입니다.');
    else if(gr==='中')L.push('<b style="color:#d08000">등급 中</b>: 출입문 향성이 生氣·次生氣라 무난히 길한 문입니다.');
    else L.push('<b style="color:#c02020">등급 下</b>: 출입문 향성이 退氣·衰氣·死氣·殺氣 쪽이라 문 자리로는 불리합니다. 가능하면 다른 방위 문을 주로 쓰거나 제화를 고려하세요.');
    if(dp&&dp.hap.length)L.push('<b style="color:#0a8a2a">출입문에 '+dp.hap.map(function(t){return t.replace('星','')}).join(' · ')+'이 있어 좋습니다.</b> 運盤과 합을 이루어 재물과 사람이 들어오는 문으로 봅니다.');
    if(d.sm){[['正城門',d.sm.main],['副城門',d.sm.sub]].forEach(function(q){if(!q[1].ok)return;for(var mi=0;mi<24;mi++)if(NAMES[mi][1]+'方'===q[1].name&&PAL[mi]===dn)L.push('<b style="color:#0a8a2a">'+q[0]+'('+q[1].name+') 방위에 해당</b>합니다. 城門訣상 문을 내기 좋은 자리입니다.')})}
    if(dn===p5)L.push('<b style="color:#e00">'+yy+'년 연자백5(五黃)가 이 출입문 궁에 날아듭니다.</b> 문을 드나드는 사람에게 좋지 않은 사고가 생길 수 있으니 이 해에는 특히 조심하세요.');
    keys.forEach(function(k){if(k===5)return;if(y5Pal(cyy,k)!==dn)return;var hs=y5Hits(c,un,k,dn);L.push('<b style="color:#0a8a2a">'+yy+'년 연자백'+k+'('+(k===un?'當運':'生氣')+')가 출입문 궁에 비림합니다.</b>'+(hs.length?' '+hs.map(function(x){return y5Short(x)}).join(', ')+'를 이루어 <b>해당 연도에 엄청 좋습니다.</b>':' 좋은 기운이 들어오는 해입니다.'))});
    h+=L.map(function(t){return '<div>· '+t+'</div>'}).join('');
  }
  // 3 올해 연자백
  h+=sec('3. '+yy+'년 연자백 해설');
  keys.forEach(function(k){
    var p=y5Pal(cyy,k),hs=y5Hits(c,un,k,p),nm=k===5?'五黃':(k===un?'當運':'生氣'),where=(p===5?'中宮':PALN[p]+'宮 ('+mtnsOf(p)+')');
    if(k===5){
      h+='<div style="color:#c00">· <b>연자백5 五黃 → '+where+' (붉은 칸)</b>: 황살궁입니다. 이 궁을 사람이 쓰거나(침실·방·서재·거실·주방), 坐宮이나 向宮이거나, 출입문이 있으면 좋지 않은 사고가 생길 수 있으니 올해는 사용을 피하고 공사·이사·입주도 조심하세요.'+(p===c.pz?' <b>이 궁이 坐宮이라 특히 주의!</b>':'')+(p===c.px?' <b>이 궁이 向宮이라 특히 주의!</b>':'')+'</div>';
    }else{
      h+='<div style="color:#0a8a2a">· <b>연자백'+k+'('+nm+') → '+where+'</b>'+(hs.length?': '+hs.map(function(x){return y5Short(x)}).join(', ')+'를 이루어 <b>해당 연도에 엄청 좋습니다.</b> 이 궁을 침실·사무실·출입문으로 쓰면 유리합니다.':': 좋은 기운이 드는 궁입니다. 합이 겹치면 더 좋습니다.')+'</div>';
    }
  });
  // 4 궁별
  h+=sec('4. 궁별 활용 요약');
  [1,8,3,4,9,2,7,6,5].forEach(function(n){
    var dp=palInfo(c,un,n),t=[];
    if(n===p5)t.push('<b style="color:#e00">사용 금지 (연자백5 황살궁)</b>');
    keys.forEach(function(k){if(k===5||y5Pal(cyy,k)!==n)return;var hs=y5Hits(c,un,k,n);t.push('<b style="color:#0a8a2a">연자백'+k+' 비림'+(hs.length?' '+hs.map(function(x){return y5Short(x)}).join('·')+' → 올해 대길':'')+'</b>')});
    if(dp&&dp.hap.length)t.push('<b style="color:#b8860b">'+dp.hap.map(function(x){return x.replace('星','')}).join(' · ')+' → 길 (사용 권장)</b>');
    if(n===PL.door)t.push('출입문');
    if(n===c.pz)t.push('坐宮');if(n===c.px)t.push('向宮');
    h+='<div style="border-bottom:1px solid #e1e6ec;padding:3px 0"><b>'+(n===5?'中宮':PALN[n]+'宮 ('+mtnsOf(n)+')')+'</b> · 山'+c.S[n]+' 向'+c.H[n]+' · 運盤'+c.base[n]+(t.length?' · '+t.join(' · '):'')+'</div>';
  });
  h+='<div style="margin-top:14px;font-size:12px;color:#667">※ 현공풍수 일반 이론에 따른 참고 해설입니다. 실제 판단은 현장 상황과 함께 종합하세요.</div></div>';
  return h;
}
function openExp(){
  scr.innerHTML=expHtml();
  var yi=$('ex-y');
  function setY(v){if(!(v>=1000&&v<=3000))return;$('jh-year').value=v;var sy=$('sc-year');if(sy)sy.value=v;var py=$('pg-y');if(py)py.value=v;openExp()}
  if(yi){yi.onchange=function(){setY(parseInt(this.value))};$('ex-ym').onclick=function(){setY((parseInt(yi.value)||new Date().getFullYear())-1)};$('ex-yp').onclick=function(){setY((parseInt(yi.value)||new Date().getFullYear())+1)}}
}
var MV={y:0,m:0};
function mvMonthRows(yr){
  var b=(((yr-4)%12)+12)%12,c0=[8,5,2][b%3],o=[],m;
  for(m=0;m<12;m++){
    var cm=(((c0-1-m)%9)+9)%9+1,s=termJD(yr,m),e=m===11?termJD(yr+1,0):termJD(yr,m+1);
    o.push({m:m,cm:cm,p:palOf5(cm)||5,s:jdFmt(s),e:jdFmt(e)});
  }
  return o;
}
function mvGrid(c,py,pm,yr,mname){
  var order=[4,9,2,3,5,7,8,1,6],h='<div style="display:grid;grid-template-columns:repeat(3,112px);border:2px solid #1f3a5f;width:max-content;background:#fffbe6">';
  order.forEach(function(n){
    var tg='';
    if(n===c.pz)tg+='<span style="background:#1f3a5f;color:#fff;padding:0 5px;border-radius:3px">坐</span> ';
    if(n===c.px)tg+='<span style="background:#6a8ac0;color:#fff;padding:0 5px;border-radius:3px">向</span> ';
    var ys=n===py?'<div style="color:#fff;background:#d01010;border-radius:3px;margin:2px 6px;font-size:12px;padding:1px 0">'+yr+'년 5</div>':'';
    var ms=n===pm?'<div style="color:#fff;background:#e07a00;border-radius:3px;margin:2px 6px;font-size:12px;padding:1px 0">'+mname+' 5</div>':'';
    var bad=(n===c.pz&&n===py&&n===pm);
    h+='<div style="border:1px solid #b9a96a;height:104px;text-align:center;font-size:13px;line-height:1.3;'+(bad?'background:#ffc9c9;':(n===py?'background:#ffe3e3;':''))+'">'
      +'<div style="font-weight:800;color:#7a2a9a;font-size:17px">'+(n===5?'中':PALN[n])+'</div>'
      +'<div style="font-size:11px;color:#555">'+(n===5?'':mtnsOf(n))+'</div>'
      +'<div style="min-height:20px;margin-top:2px">'+tg+'</div>'+ys+ms+'</div>';
  });
  return h+'</div>';
}
function moveTabHtml(){
  var H=planHeading();
  var h='<div style="padding:16px 18px;max-width:900px;line-height:1.75;font-size:14px;color:#1c2b3a">';
  h+='<div style="font-weight:800;font-size:18px;color:#1f3a5f;margin-bottom:6px">이사·입주 피할 시기</div>';
  if(H===null)return h+'<div>향도수가 없습니다. 좌향측정 화면에서 먼저 재거나 구궁분할 화면의 향도수 칸에 입력하세요.</div></div>';
  var d=chartFor(H),c=d.c;
  if(!MV.y)MV.y=y5Year();
  var yr=MV.y,cy=((10-(yr%9))%9)+1,py=palOf5(cy)||5,rows=mvMonthRows(yr),mr=rows[MV.m]||rows[0],pm=mr.p;
  function sec(t){return '<div style="margin:16px 0 4px;font-weight:800;font-size:15px;color:#1f3a5f;border-bottom:2px solid #1f3a5f;padding-bottom:2px">'+t+'</div>'}
  h+='<div style="margin-bottom:6px">현재 좌향: <b>'+NAMES[c.zi][1]+'坐'+NAMES[c.xi][1]+'向</b> · 坐宮 <b>'+PALN[c.pz]+'宮 ('+mtnsOf(c.pz)+')</b> · 向宮 '+PALN[c.px]+'宮</div>';
  h+='<div style="background:#fff3cd;border:1px solid #d9a21b;border-radius:6px;padding:8px 12px;color:#5a3d00"><b>핵심</b> 그 해의 연자백5(年五黃)와 그 달의 월자백5(月五黃)가 <b>둘 다 坐宮</b>에 들어오는 달이 이사·입주를 가장 피해야 하는 때입니다. (年月五黃이 함께 山(坐)에 이른다 하여 年月五黃均到山이라 부릅니다.)</div>';
  h+=sec('1. 왜 이사하면 안 되나');
  h+='<div>· <b>五黃은 아홉 별 중 가장 흉한 살(煞)</b>입니다. 5가 날아든 궁은 사람이 쓰거나 문·침실로 삼으면 사고·질병이 생기기 쉽다고 봅니다.</div>'
   +'<div>· <b>坐宮은 건물의 뒤쪽, 기운이 모이고 사람이 머무는 중심 자리</b>입니다. 이사·입주는 그 집의 기운을 새로 받아들이는 때라서, 이때 坐宮에 흉살이 겹치면 영향이 가장 크게 나타난다고 봅니다.</div>'
   +'<div>· 年五黃 혼자서도 조심하지만, <b>그 해의 5(年)와 그 달의 5(月)가 같은 坐宮에서 만나면 살이 겹쳐</b> 해당 달에 이사·입주·큰 공사를 하는 것을 가장 크게 꺼립니다.</div>';
  h+=sec('2. 어떻게 보는가 (순서)');
  h+='<div><b>① 坐宮 찾기</b> – 건물의 앉은 방향(坐)이 어느 궁에 속하는지 봅니다. 위 현재 좌향에 표시됩니다. (예: 丑·艮·寅坐는 艮宮)</div>'
   +'<div><b>② 年紫白 5 위치</b> – 이사할 해의 中宮수를 구합니다. 中宮수 = ((10 − 연도를 9로 나눈 나머지) 를 다시 9로 나눈 나머지) + 1 이고, 이 수로 낙서 순서(中→乾→兌→艮→離→坎→坤→震→巽)로 순행하며 별을 배치하면 5가 들어간 궁이 나옵니다. (2024년 中宮3, 2025년 中宮2, 2026년 中宮1, 2027년 中宮9) 해의 경계는 입춘(2월 3~4일경)입니다.</div>'
   +'<div><b>③ 月紫白 5 위치</b> – 월은 절기로 나눕니다(寅月=입춘~경칩, 卯月=경칩~청명 … 丑月=소한~입춘). 寅月의 中宮수는 그 해 지지에 따라 子午卯酉年 8, 辰戌丑未年 5, 寅申巳亥年 2이고 달마다 1씩 줄어듭니다. 같은 방식으로 5의 궁을 찾습니다.</div>'
   +'<div><b>④ 겹침 확인</b> – ②와 ③의 5가 같은 궁이고 그 궁이 坐宮이면 그 달이 <b style="color:#c00">이사·입주를 피할 달</b>입니다.</div>'
   +'<div><b>⑤ 함께 볼 것</b> – 年五黃이 向宮에 올 때, 月五黃만 坐宮에 올 때도 조심하는 것이 좋습니다. 이 프로그램은 아래 그림과 표에서 모두 표시합니다.</div>';
  h+=sec('3. 그림으로 확인');
  h+='<div style="margin-bottom:6px">연도 <button id="mv-ym" style="padding:2px 8px">◀</button> <input id="mv-y" type="number" value="'+yr+'" style="width:72px;padding:2px;font-weight:700;text-align:center"> <button id="mv-yp" style="padding:2px 8px">▶</button> '
   +'&nbsp; 월 <select id="mv-m" style="padding:3px">'+rows.map(function(r){return '<option value="'+r.m+'"'+(r.m===MV.m?' selected':'')+'>'+MBR9[r.m]+'月 ('+r.s+'~'+r.e+')</option>'}).join('')+'</select></div>';
  var both=(py===c.pz&&pm===c.pz),vd;
  if(both)vd='<div style="background:#ffd6d6;border:2px solid #c00;color:#900;padding:6px 10px;border-radius:6px;font-weight:700">⚠ '+yr+'년 '+MBR9[MV.m]+'月: 年5와 月5가 모두 坐宮('+PALN[c.pz]+'宮)에 들어옵니다 → 이사·입주를 피하세요.</div>';
  else if(py===c.pz)vd='<div style="background:#fff0d6;border:1px solid #d08000;color:#7a4a00;padding:6px 10px;border-radius:6px;font-weight:700">'+yr+'년은 年五黃이 坐宮에 있습니다. 월5까지 겹치는 달은 특히 피하고, 겹치지 않아도 조심하세요.</div>';
  else if(pm===c.pz)vd='<div style="background:#fff8d6;border:1px solid #c9a000;color:#6b4a00;padding:6px 10px;border-radius:6px;font-weight:700">'+MBR9[MV.m]+'月의 月五黃이 坐宮에 있습니다. 年5가 겹치지는 않지만 조심하세요.</div>';
  else vd='<div style="background:#e1f3e8;border:1px solid #2a8a4a;color:#14442f;padding:6px 10px;border-radius:6px;font-weight:700">이 달은 年5·月5가 坐宮에 겹치지 않습니다.'+(py===c.px?' (단, 年5가 向宮에 있으니 조심)':'')+'</div>';
  h+=vd+'<div style="margin-top:8px;display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start">'+mvGrid(c,py,pm,yr,MBR9[MV.m]+'月')
   +'<div style="font-size:13px;line-height:1.7"><b>그림 보는 법</b><br><span style="background:#1f3a5f;color:#fff;padding:0 5px;border-radius:3px">坐</span> 坐宮 · <span style="background:#6a8ac0;color:#fff;padding:0 5px;border-radius:3px">向</span> 向宮<br><span style="background:#d01010;color:#fff;padding:0 5px;border-radius:3px">년 5</span> 그 해 연자백5 · <span style="background:#e07a00;color:#fff;padding:0 5px;border-radius:3px">월 5</span> 선택한 달 월자백5<br>분홍 칸 = 年5가 든 궁, 진한 분홍 칸 = 坐宮에서 年5·月5가 만난 궁<br>위쪽이 남쪽입니다.</div></div>';
  h+=sec('4. '+yr+'년 달별 五黃 위치');
  rows.forEach(function(r){
    var bd=(r.p===c.pz&&py===c.pz),st=bd?'color:#c00;font-weight:800;background:#ffe3e3':(r.p===c.pz?'color:#b06000;font-weight:700':'');
    h+='<div style="font-size:13px;padding:1px 4px;'+st+'">'+MBR9[r.m]+'月 '+r.s+'~'+r.e+' · 月中宮 '+r.cm+' → 5는 '+(r.p===5?'中宮':PALN[r.p]+'宮')+(r.p===c.pz?' [坐宮]':'')+(r.p===c.px?' [向宮]':'')+(bd?' ← 年5·月5 겹침: 이사 피함':'')+'</div>';
  });
  h+=sec('5. 앞으로 이사를 피할 시기 (이 좌향 기준)');
  h+=moveAvoidHtml(c);
  h+=sec('6. 사례로 이해하기');
  h+='<div>2025년(乙巳年)은 中宮수가 2라서 5가 <b>艮宮(丑·艮·寅)</b>에 들어옵니다. 坐가 丑·艮·寅인 집이라면 月5도 艮宮에 오는 <b>寅月(입춘 2/3경~경칩 3/5경)</b>과 <b>亥月(입동 11/7경~대설 12/7경)</b>에 年5와 月5가 坐宮에서 만나, 이 두 달이 이사·입주를 피할 시기가 됩니다. 프로그램의 달별 표도 같은 결과를 냅니다.</div>';
  h+='<div style="margin-top:14px;font-size:12px;color:#667">※ 날짜는 절기(입춘·경칩·청명 …)를 천문 계산으로 구한 값이라 실제 절기 시각과 ±1일 정도 다를 수 있습니다. 절기일에 걸치는 이사는 만세력으로 한 번 더 확인하세요. 현공풍수 일반 이론에 따른 참고 정보이며 현장 상황과 함께 종합해 판단하세요.</div></div>';
  return h;
}
function openMove(){
  scr.innerHTML=moveTabHtml();
  var yi=$('mv-y');if(!yi)return;
  function go(v){if(!(v>=1000&&v<=3000))return;MV.y=v;openMove()}
  yi.onchange=function(){go(parseInt(this.value))};
  $('mv-ym').onclick=function(){go((parseInt(yi.value)||new Date().getFullYear())-1)};
  $('mv-yp').onclick=function(){go((parseInt(yi.value)||new Date().getFullYear())+1)};
  $('mv-m').onchange=function(){MV.m=parseInt(this.value);openMove()};
}
function openNG(){
  if(!NG.built||!$('ng-cv')){
    NG.built=true;
    scr.innerHTML='<div style="display:flex;gap:22px;padding:12px;align-items:flex-start;flex-wrap:wrap"><canvas id="ng-cv" width="640" height="640" style="background:#fff;border:1px solid #999;cursor:crosshair;touch-action:none"></canvas><div id="ng-info" style="width:340px;font-size:14px;line-height:1.7"></div></div>';
    NG.cv=$('ng-cv');NG.g=NG.cv.getContext('2d');
    NG.cv.addEventListener('pointerdown',function(e){var r=NG.cv.getBoundingClientRect();NG.org={x:e.clientX-r.left,y:e.clientY-r.top};NG.cur=NG.org;NG.drag=true;try{NG.cv.setPointerCapture(e.pointerId)}catch(_){}drawNG()});
    NG.cv.addEventListener('pointermove',function(e){if(!NG.drag)return;var r=NG.cv.getBoundingClientRect();NG.cur={x:e.clientX-r.left,y:e.clientY-r.top};drawNG()});
    var up=function(){NG.drag=false};NG.cv.addEventListener('pointerup',up);NG.cv.addEventListener('pointercancel',up);
  }
  drawNG();
}
function ngInfo(a){
  var h='<div style="font-weight:700;font-size:16px;margin-bottom:6px">나경으로 측정하기</div>'
   +'<div style="font-size:12px;color:#444">나경 중앙을 누른 채 테두리 쪽으로 끌면 그 도수의 괘 범위가 나옵니다.</div>';
  h+='<div style="margin:8px 0">'+[['하','하괘'],['체','체괘'],['소','소공망'],['대','대공망']].map(function(q){return '<span style="display:inline-block;width:14px;height:14px;background:'+NGC[q[0]]+';vertical-align:middle"></span> '+q[1]+'&nbsp;&nbsp;'}).join('')+[['#b8860b','복음·반음'],['#c62828','복음·반음+공망']].map(function(q){return '<span style="display:inline-block;width:14px;height:6px;background:'+q[0]+';vertical-align:middle"></span> '+q[1]+'&nbsp;&nbsp;'}).join('')+'</div>';
  if(a===null){return h+'<div style="padding:10px;background:#fff;border:1px solid #aaa">측정 전</div>'}
  var r=lookup(a),i=r[3],j=(i+12)%24,kd=r[2],lo=r[0],hi=r[1],fo=fanOf(chartFor(a).c,kd);
  var rng=(i===0&&kd==='하')?'355.5° ~ 4.5°':lo.toFixed(1)+'° ~ '+hi.toFixed(1)+'°';
  var toLo=(i===0&&kd==='하')?((a>=355.5)?a-355.5:a+4.5):(a-lo),toHi=(i===0&&kd==='하')?((a>=355.5)?(360-a)+4.5:4.5-a):(hi-a);
  h+='<table class="sc-tb" style="border-collapse:collapse;width:100%">'
   +'<tr><td>도수</td><td><b>'+a.toFixed(2)+'°</b></td></tr>'
   +'<tr><td>좌향</td><td>'+NAMES[j][1]+'坐'+NAMES[i][1]+'向 ('+NAMES[j][0]+'좌'+NAMES[i][0]+'향)</td></tr>'
   +'<tr><td>구분</td><td style="font-weight:700;color:'+NGC[kd]+'">'+NAMES[i][1]+' '+KIND_NAME[kd]+'</td></tr>'
   +(fo?'<tr><td>복음·반음</td><td style="font-weight:700;color:'+fo.col+'">'+KIND_NAME[kd]+' '+FAN_N[fo.k]+' ('+fo.t+' 5 '+(fo.k==='복'?'순행':'역행')+')</td></tr>':'')
   +'<tr><td>범위</td><td>'+rng+'</td></tr>'
   +'<tr><td>위치</td><td>범위 시작에서 '+toLo.toFixed(2)+'° · 끝까지 '+toHi.toFixed(2)+'°</td></tr></table>';
  var gu=guiCheck(a);if(gu&&kd==='하')h+='<div style="margin-top:6px;color:#6b4a00">⚠ 귀갑공망 '+gu.n+' 정중앙선에서 '+Math.abs(gu.d).toFixed(2)+'°</div>';
  return h;
}
function drawNG(){
  var g=NG.g,S=NG.S,c=S/2,r1=170,r2=255,k;
  g.clearRect(0,0,S,S);g.fillStyle='#fff';g.fillRect(0,0,S,S);
  function ang(d){return (d-90)*Math.PI/180}
  GT.forEach(function(row){
    var lo=row[0],hi=row[1];
    g.beginPath();g.arc(c,c,r2,ang(lo),ang(hi));g.arc(c,c,r1,ang(hi),ang(lo),true);g.closePath();
    g.fillStyle=NGC[row[2]];g.fill();
  });
  var unN=chartFor(0).un;
  GT.forEach(function(row){var fo=fanOf(chart((row[3]+12)%24,unN,row[2]!=='하'),row[2]);if(!fo)return;g.beginPath();g.arc(c,c,r2+9,ang(row[0]),ang(row[1]));g.arc(c,c,r2+2,ang(row[1]),ang(row[0]),true);g.closePath();g.fillStyle=fo.col;g.fill()});
  g.strokeStyle='#fff';g.lineWidth=1;
  for(k=0;k<24;k++){var a0=ang(k*15-7.5);g.beginPath();g.moveTo(c+Math.cos(a0)*r1,c+Math.sin(a0)*r1);g.lineTo(c+Math.cos(a0)*r2,c+Math.sin(a0)*r2);g.stroke()}
  g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.font='bold 22px "Malgun Gothic",serif';
  for(k=0;k<24;k++){var a1=ang(k*15);g.fillText(NAMES[k][1],c+Math.cos(a1)*284,c+Math.sin(a1)*284)}
  g.font='12px "Malgun Gothic"';g.fillStyle='#333';
  for(k=0;k<24;k+=3){var a2=ang(k*15);g.fillText((k*15)+'°',c+Math.cos(a2)*r1-Math.cos(a2)*18,c+Math.sin(a2)*r1-Math.sin(a2)*18)}
  var a=null;
  if(NG.org&&NG.cur){
    var dx=NG.cur.x-NG.org.x,dy=NG.cur.y-NG.org.y,len=Math.hypot(dx,dy);
    if(len>3){
      a=((Math.atan2(dx,-dy)*180/Math.PI)%360+360)%360;NG.ang=a;
      var ux=dx/len,uy=dy/len,L=Math.max(len,40);
      g.strokeStyle='#ff0000';g.lineWidth=1;g.beginPath();g.moveTo(NG.org.x-ux*L,NG.org.y-uy*L);g.lineTo(NG.org.x+ux*L,NG.org.y+uy*L);g.moveTo(NG.org.x-uy*L,NG.org.y+ux*L);g.lineTo(NG.org.x+uy*L,NG.org.y-ux*L);g.stroke();
      var ex=NG.org.x+ux*L,ey=NG.org.y+uy*L;g.fillStyle='#ff0000';g.beginPath();g.moveTo(ex,ey);g.lineTo(ex-ux*13-uy*6,ey-uy*13+ux*6);g.lineTo(ex-ux*13+uy*6,ey-uy*13-ux*6);g.closePath();g.fill();
    }
  }
  $('ng-info').innerHTML=ngInfo(a===null?NG.ang:a);
}

// ───── 왼쪽 패널·광고 정리 (네이버 화면 구조를 직접 볼 수 없어 추측으로 처리해요) ─────
var folded=false,foldTries=0;
function tryFold(){
  var h=innerHeight,xs=[552,556,560,564,568,572,576,580],ys=[],f,a,b,up,e;
  for(f=0.3;f<=0.7;f+=0.025)ys.push(Math.round(h*f));
  for(a=0;a<ys.length;a++)for(b=0;b<xs.length;b++){
    e=document.elementFromPoint(xs[b],ys[a]);
    for(up=0;e&&e!==document.body&&up<5;up++,e=e.parentElement){
      if(e.id&&e.id.indexOf('jh-')===0)break;
      var rc=e.getBoundingClientRect(),t=(e.tagName||'').toLowerCase();
      if((t==='button'||e.getAttribute('role')==='button')&&rc.width<=70&&rc.height<=90){e.click();return true}
    }
  }
  return false;
}
function autoFold(){
  if(window.__jhNoFold||folded||foldTries>14)return;foldTries++;
  if(tryFold()){folded=true;var s=document.createElement('div');s.id='jh-strip';document.body.appendChild(s)}
}
setInterval(autoFold,1000);
function hideAds(){
  if(window.__jhNoFold)return;
  try{
    var W=innerWidth,H=innerHeight,i,j,els,k,e,up;
    for(i=0;i<6;i++)for(j=0;j<4;j++){
      els=document.elementsFromPoint(W*0.62+i*(W*0.34)/5,H*0.72+j*(H*0.24)/3);
      for(k=0;k<els.length;k++){
        e=els[k];
        for(up=0;e&&e!==document.body&&up<6;up++,e=e.parentElement){
          if(e.id&&e.id.indexOf('jh-')===0)break;
          var rc=e.getBoundingClientRect(),tx=e.innerText||'';
          if(rc.width>=150&&rc.width<=700&&rc.height>=60&&rc.height<=340&&/멤버십|가입하고|광고|쿠폰|혜택/.test(tx)&&tx.length<200){e.style.display='none';break}
        }
      }
    }
  }catch(_){}
}
setInterval(hideAds,1500);
var jfb=$('jh-fold');if(jfb)jfb.onclick=function(){if(!tryFold())$('jh-geo').textContent='접기 버튼을 못 찾았어요. 지도 왼쪽 패널 옆의 "<" 버튼을 직접 눌러 주세요.'};

/* ===== 폰(작은 화면) 전용: 패널을 숨겼다 켤 수 있는 떠 있는 버튼 ===== */
(function(){
  var small=Math.min(window.innerWidth,screen.width||9999)<900;
  if(!small)return;
  var css=document.createElement('style');
  css.textContent='#jh-panel.jh-hide{display:none!important}'
   +'#jh-panel{top:80px!important;right:6px!important;left:6px!important;width:auto!important;max-height:calc(100vh - 200px)!important}'
   +'#jh-tog{position:fixed;right:10px;bottom:84px;z-index:2147483647;width:58px;height:58px;border-radius:50%;border:0;background:#1f3a5f;color:#fff;font:800 14px "Malgun Gothic",sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.4)}';
  document.head.appendChild(css);
  var pn=document.getElementById('jh-panel');if(!pn)return;
  var tg=document.createElement('button');tg.id='jh-tog';tg.type='button';
  function sync(){tg.textContent=pn.classList.contains('jh-hide')?'메뉴':'닫기'}
  tg.onclick=function(){pn.classList.toggle('jh-hide');sync()};
  document.body.appendChild(tg);
  pn.classList.add('jh-hide');sync();           // 처음에는 지도가 보이게 숨김
  var mb=document.getElementById('jh-mode');
  if(mb)mb.addEventListener('click',function(){pn.classList.add('jh-hide');sync()}); // 측정 시작하면 자동으로 닫기
  var sw=document.getElementById('jh-swmap');
  if(sw)sw.addEventListener('click',function(){pn.classList.add('jh-hide');sync()});
})();

resize();
})();
