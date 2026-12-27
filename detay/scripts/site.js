const screenRoot = document.querySelector('#screen');
const nav = '<nav><a href="#tickets">Tickets</a><a href="#table">Table</a></nav>';
const byId = Object.fromEntries(universities.map(u => [u.id, u]));
const order = ids => ids.split(' ').map(id => byId[id]);
const place = (x,y) => 'style="left:'+x+'px;top:'+y+'px"';
const link = (u,content,attrs='') => '<a href="'+u.id+'.html" '+attrs+'>'+content+'</a>';
const names = {table:'Table',tickets:'Tickets',about:'About',reviews:'Reviews',photo:'Photo review',thread:'Review',start:'İzmir University Lunch'};

function table() {
  // The original SVGs have opaque white backplates. Recover the #8f8c89
  // silhouettes from their blue channel before casting the shadow.
  const cutleryFilter = `<svg width="0" height="0" aria-hidden="true" style="position:absolute">
    <defs>
      <filter id="cutlery-alpha" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix values="0 0 0 0 0.560784
                               0 0 0 0 0.549020
                               0 0 0 0 0.537255
                               0 0 -2.161017 2.161017 0"/>
      </filter>
    </defs>
  </svg>`;
  const trays = universities.map(u => {
    const [x,y] = u.position;
    const tray = '<span>%'+u.change+'</span><span>'+u.days+'</span><span>'+u.price+'</span><i></i>';
    const description = u.name+', '+u.change+'% main course variety, '+u.days+' meat days, '+u.price;
    return link(u,tray,'class="tray" aria-label="'+description+'" '+place(x,y)) +
      link(u,u.name,'class="label" '+place(x-30,y<600?607:y<1300?1304:1966));
  });
  return cutleryFilter+trays.join('')+'<div class="choices"><a href="#tickets">Tickets</a><a href="#reviews">Reviews</a><a href="#about">About</a></div>';
}

function tickets() {
  const sorted = order('iyte ikcu demokrasi bakircay ege deu ekonomi yasar tinaztepe');
  const groups = [sorted,order('yasar tinaztepe ikcu bakircay iyte demokrasi ekonomi deu ege'),
    order('iyte demokrasi ikcu yasar ekonomi bakircay ege deu tinaztepe')];
  const titles = ['University Lunch Prices','How often do main courses change at universities?', 'How many days are meat, chicken and fish featured on the menu?'];
  const sheets = groups.map((group,i)=>{
    const rows = group.map(u=>{
      const value = [u.price,u.change+' %',u.days+' Day'][i];
      const detail = [u.items,u.repeat,u.meat][i];
      const caveat = i===0 && u.id==='tinaztepe' ? 'Unverified information' : '';
      return '<div class="row"><div>'+value+'<small>'+caveat+'</small></div><div>'+link(u,u.name)+'<small>'+ (detail||'')+'</small></div></div>';
    });
    return '<section class="ticket t'+i+'"><header><h2>'+titles[i]+'</h2><small>'+captions[i]+'</small></header><div class="rows">'+rows.join('')+'</div></section>';
  });
  const cols = ['Allergen information','Calorie information','Vegan options','Choice of daily meals','Weekend lunch menu','Operating procedures / rules'];
  const matrix = '<section class="ticket matrix"><table><thead><tr><th></th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
    sorted.map(u=>'<tr><th>'+link(u,u.name)+'</th>'+[...u.services].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+
    '</tbody></table><p>Available services: +　　 Unavailable services: -　　 Outdated or unverified information: ?</p></section>';
  return '<div class="rail"></div>'+sheets.join('')+matrix+
    '<section class="ticket directory"><h2>University Menus</h2>'+universities.map(u=>link(u,u.name)).join('')+'<p>'+captions[3]+'</p></section>';
}

function fixedControls(route) {
  if (route==='table') return '<div class="legend"><p><span>: How many days are meat, chicken, and fish featured on the menu?</span></p><p><span>: How often do the main courses change?</span></p><p><span>: Price</span></p></div>';
  return '<nav><a href="#about">About</a><a href="#reviews">Reviews</a><a href="#table">Table</a></nav>'+
    '<div class="hint"><img src="assets/images/c4df0987d8b382f5.png" alt="">No scrolling, just the trackpad or press and drag.</div>';
}

const back = target => '<a class="back" href="#'+target+'" aria-label="Back"><img src="assets/images/3eed5aeb08d90a5b.png" alt=""></a>';
function reviews(route) {
  const image = route==='photo';
  const opened = image || route==='thread';
  const feed = examples.map((entry,i)=>{
    const tag = entry.reply ? 'a' : 'article';
    const href = entry.reply ? ' href="#'+(i===3?'photo':'thread')+'"' : '';
    const thumb = i===3 ? '<img src="assets/images/review-thumb.png" alt="Meal in the sample review">' : '';
    return '<'+tag+href+'><h2>'+entry.title+'</h2>'+thumb+'<p>'+entry.body+'</p></'+tag+'>';
  }).join('');
  const entry = examples[image?3:4];
  const modal = opened ? '<div class="reviewDetail">'+
    (image?'<div class="food"><img src="assets/images/review-meal.png" alt="Meal in the sample review"></div>':'')+
    '<section class="conversation" tabindex="0"><div><p>'+entry.body+'</p><p>'+entry.reply+'</p>'+
    '<div class="placeholders" aria-hidden="true">'+ '<i></i>'.repeat(4)+'</div></div></section></div>' : '';
  const board = '<div class="reviewFrame"><div class="board" '+(opened?'inert':'')+'>'+nav+
    '<div class="feed">'+feed+'</div></div>';
  const bar = '<div class="compose" aria-disabled="true" title="Posting is disabled"><span>Write a review.</span><img src="assets/images/08f15dc4caa795e0.png" alt=""></div>';
  if (!opened) return board+bar+'</div>';
  return board+'</div><div class="shade">'+back('reviews')+
    '<div class="reviewFrame">'+modal+bar+'</div></div>';
}
function render(route) {
  if(route==='table') return table();
  if(route==='tickets') return tickets();
  if(route==='about') return nav+'<div class="rail"></div><section class="paper"><h1>About</h1><p>'+aboutText+'</p></section>';
  if(route==='start') return '<a class="start" href="#table"><section><i></i>No scrolling, just the trackpad or press and drag.<p>Press to start</p></section></a>';

  return reviews(route);
}

// The preview iframe maps pointer coordinates into this viewport before zoom.
let tableZoom = 2;
let minTableZoom = 1;
let tableScale = 1;
let gestureStart = null;
let touchPinch = null;
let wheelTarget = 2;
let zoomFrame = 0;
let tableBounds;
let viewportWidth, viewportHeight, closeScale, coverScale;
let anchorX, anchorY, lastZoomTime, directZoom;
let panUntil = 0;
function resetTable() {
  cancelAnimationFrame(zoomFrame);
  zoomFrame = panUntil = 0;
  gestureStart = touchPinch = drag = null;
  tableZoom = wheelTarget = 2;
}
function show() {
  resetTable();
  const id = location.hash.slice(1);
  const route = Object.hasOwn(names,id) ? id : 'start';
  document.title = names[route]+' · November 2026';
  document.body.className = route;
  const plane = ['tickets','table'].includes(route);
  screenRoot.innerHTML = plane ? '<div class="bounds"><div class="plane">'+render(route)+'</div></div>'+fixedControls(route) : render(route);
  screenRoot.tabIndex = plane ? 0 : -1;
  screenRoot.setAttribute('aria-label',names[route]);
  resize();
  // Start at the legend and first trays. Keep a narrow phone over the first tray.
  const firstTray = route==='table' && innerWidth<680;
  screenRoot.scrollTo(firstTray ? screenRoot.scrollWidth*890/3840-innerWidth/2 : 0,0);
  screenRoot.focus({preventScroll:true});
}
function resize() {
  const bounds = screenRoot.querySelector('.bounds');
  if (!bounds) {
    const frame = screenRoot.querySelector('.reviewFrame');
    if (frame) screenRoot.style.setProperty('--review-scale',Math.min(innerWidth/1920,innerHeight/1080));
    return;
  }
  if (document.body.className==='tickets') {
    const height = screenRoot.clientHeight;
    const scale = height/1080;
    bounds.style.width = 7680*scale+'px';
    bounds.style.height = height+'px';
    bounds.firstChild.style.transform = 'scale('+scale+')';
    return;
  }
  // Only viewport changes require new limits. The preview iframe owns its scale.
  tableBounds = bounds;
  viewportWidth = innerWidth;
  viewportHeight = innerHeight;
  const x = viewportWidth/3840, y = viewportHeight/2160;
  coverScale = Math.max(x,y);
  closeScale = Math.max(.57, 2*Math.min(x,y), coverScale);
  minTableZoom = 2*coverScale/closeScale;
  tableZoom = clampZoom(tableZoom);
  wheelTarget = clampZoom(wheelTarget);
  applyTableScale();
}
function applyTableScale() {
  tableScale = Math.max(coverScale, closeScale*tableZoom/2);
  // Keep fractional pixels outside the scrollable bounds at the far edges.
  tableBounds.style.width = Math.max(viewportWidth,Math.floor(3840*tableScale))+'px';
  tableBounds.style.height = Math.max(viewportHeight,Math.floor(2160*tableScale))+'px';
  tableBounds.firstChild.style.transform = 'scale('+tableScale+')';
}

const onTable = () => document.body.className === 'table';
const clampZoom = value => Math.max(minTableZoom, Math.min(2, value));
function zoomAt(value,x,y) {
  const next = clampZoom(value);
  if (next === tableZoom) return;
  const worldX = (screenRoot.scrollLeft+x)/tableScale;
  const worldY = (screenRoot.scrollTop+y)/tableScale;
  tableZoom = next;
  applyTableScale();
  // Native scroll limits clamp the anchor at all four edges.
  screenRoot.scrollTo(worldX*tableScale-x, worldY*tableScale-y);
}
function stopWheel() {
  cancelAnimationFrame(zoomFrame);
  zoomFrame = 0;
  wheelTarget = tableZoom;
}
// One pending frame for all input sources. Pinch follows the fingers directly.
function scheduleZoom(value,x,y,direct=true) {
  wheelTarget = clampZoom(value);
  anchorX = x;
  anchorY = y;
  directZoom = direct;
  if (!zoomFrame && wheelTarget!==tableZoom) {
    lastZoomTime = performance.now();
    zoomFrame = requestAnimationFrame(updateZoom);
  }
}
function updateZoom(now) {
  const elapsed = Math.max(1,now-lastZoomTime);
  lastZoomTime = now;
  const remaining = directZoom ? 0 : (wheelTarget-tableZoom)*Math.exp(-elapsed/42);
  const done = Math.abs(remaining)<.001;
  zoomAt(done ? wheelTarget : wheelTarget-remaining,anchorX,anchorY);
  zoomFrame = done ? 0 : requestAnimationFrame(updateZoom);
}
function zoomWheel(e) {
  if (e.ctrlKey) {
    e.preventDefault();
    if (gestureStart || touchPinch) return;
    const base = zoomFrame && directZoom ? wheelTarget : tableZoom;
    scheduleZoom(base*Math.exp(-e.deltaY*.01),e.clientX,e.clientY);
    return;
  }
  // WheelEvent has no device ID. Preserve continuous, fractional and mixed-axis
  // scroll streams, treating discrete wheel notches as zoom input.
  const dy = Math.abs(e.deltaY);
  const notch = e.deltaMode !== 0 || (Number.isInteger(dy) &&
    (dy%100===0 || dy%120===0 || (e.wheelDeltaY && e.wheelDeltaY%120===0 && dy>=40)));
  if (e.deltaX || !notch || e.shiftKey) {
    panUntil = e.timeStamp+140;
    stopWheel();
    return;
  }
  if (!dy || e.timeStamp < panUntil) return;
  e.preventDefault();
  const steps = e.deltaMode ? 1 : Math.max(1,Math.round(dy/120));
  const delta = -Math.sign(e.deltaY)*.125*steps;
  const continuing = zoomFrame && (wheelTarget-tableZoom)*delta>0;
  scheduleZoom((continuing ? wheelTarget : tableZoom)+delta,e.clientX,e.clientY,false);
}
// Safari trackpads emit gesture events instead of Ctrl+wheel.
for (const type of ['gesturestart','gesturechange','gestureend']) {
  screenRoot.addEventListener(type,e=>{
    if (!onTable()) return;
    e.preventDefault();
    if (touchPinch) return;
    if (type==='gesturestart') {
      stopWheel();
      gestureStart = tableZoom;
    } else if (type==='gestureend') gestureStart = null;
    else if (gestureStart && e.scale>0) {
      scheduleZoom(gestureStart*e.scale,e.clientX ?? viewportWidth/2,e.clientY ?? viewportHeight/2);
    }
  },{passive:false});
}
function pinch(e) {
  if (!onTable()) return;
  if (e.touches.length!==2) {
    touchPinch = null;
    return;
  }
  e.preventDefault();
  const [a,b] = e.touches;
  const distance = Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  if (!distance) return;
  if (!touchPinch) {
    stopWheel();
    gestureStart = null;
    touchPinch = tableZoom/distance;
  }
  scheduleZoom(distance*touchPinch,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2);
}
for (const type of ['touchstart','touchmove','touchend','touchcancel']) {
  screenRoot.addEventListener(type,pinch,{passive:false});
}
let drag;
screenRoot.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||e.button!==0||!e.target.closest('.plane'))return;
  if (onTable()) stopWheel();
  drag={x:e.clientX,y:e.clientY,left:screenRoot.scrollLeft,top:screenRoot.scrollTop};
});
screenRoot.addEventListener('pointermove',e=>{
  if(!drag||!(e.buttons&1))return;
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
  if(!drag.moved && Math.hypot(dx,dy)<6)return;
  drag.moved=true;
  screenRoot.setPointerCapture(e.pointerId);
  screenRoot.scrollTo(drag.left+dx,onTable() ? drag.top+dy : 0);
});
window.addEventListener('pointerup',()=>drag=null);
window.addEventListener('pointercancel',()=>drag=null);
screenRoot.addEventListener('dragstart',e=>e.preventDefault());
screenRoot.addEventListener('wheel',e=>{
  if (onTable()) return zoomWheel(e);
  if(document.body.className==='tickets'&&!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){
    e.preventDefault();
    screenRoot.scrollLeft+=e.deltaY*(e.deltaMode===1?18:1);
  }
},{passive:false});
if (!mountDesktopPreview()) {
  window.addEventListener('pageshow',e=>{
    if (e.persisted && onTable()) {
      resetTable();
      resize();
    }
  });
  window.addEventListener('hashchange',show);
  window.addEventListener('resize',resize);
  show();
}
