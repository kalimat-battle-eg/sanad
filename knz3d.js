/* KNZ3D — المشهد المشترك لكل ألعاب القرآن (سماء، قمر، رمل، مشاعل) */
window.KNZ3D=(function(){
var LAST=null;
/* ===== إصلاح العرض: عمود واحد (آية فوق / إجابات تحت) + ضغط الخط لو الكلام طويل ===== */
var UI_CSS=[
'.ui{padding-top:30px!important}',
'#knzStage{position:fixed;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:96px 12px 8px;pointer-events:none;z-index:6}',
'#knzStage>*{pointer-events:auto}',
'#book{order:1;position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;flex:1 1 auto;min-height:0;width:100%!important;max-width:100%!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:2px 4px}',
'#book div{max-width:100%!important}',
'#track{order:2;position:static!important;flex:0 0 auto;width:100%!important;max-width:430px;margin:0 auto!important}',
'#chips,#strips{order:3;position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;flex:0 0 auto;width:100%!important;max-width:430px;max-height:52vh;overflow-y:auto;-webkit-overflow-scrolling:touch;margin:0 auto!important;padding:0 2px!important;gap:8px}',
'#chips.knz-tight .strip,#strips.knz-tight .strip{font-size:15px!important;min-height:42px!important;padding:6px 4px!important}',
'.dots{order:4;position:static!important;left:auto!important;bottom:auto!important;transform:none!important;flex:0 0 auto;margin:2px auto 0!important}',
'.card{z-index:30!important}',
'#surahSheet{z-index:40!important}'
].join('\n');
function injectUI(){
  if(document.getElementById('knzUiFix'))return;
  var st=document.createElement('style');st.id='knzUiFix';st.textContent=UI_CSS;
  (document.head||document.documentElement).appendChild(st);
}
function stageTop(){
  var ui=document.querySelector('.ui');
  if(!ui)return 96;
  var last=ui.lastElementChild||ui;
  var b=last.getBoundingClientRect().bottom;
  if(!b)return 96;
  return Math.max(34,Math.round(b)+6);
}
function buildStage(){
  var book=document.getElementById('book'),
      chips=document.getElementById('chips')||document.getElementById('strips'),
      dots=document.querySelector('.dots'),
      track=document.getElementById('track');
  if(!book&&!chips)return null;
  var st=document.getElementById('knzStage');
  if(!st){
    st=document.createElement('div');st.id='knzStage';
    document.body.appendChild(st);
    [book,track,chips,dots].forEach(function(el){if(el)st.appendChild(el)});
  }
  st.style.paddingTop=stageTop()+'px';
  return st;
}
function fitBook(){
  var b=document.getElementById('book');if(!b)return;
  var kids=[].slice.call(b.children);if(!kids.length)return;
  var avail=b.clientHeight-2;if(avail<=0)return;
  var size=16,n=0;
  for(var i=0;i<kids.length;i++)kids[i].style.fontSize=size+'px';
  while(b.scrollHeight>avail&&size>11&&n++<14){size--;for(var j=0;j<kids.length;j++)kids[j].style.fontSize=size+'px'}
}
function tighten(){
  var c=document.getElementById('chips')||document.getElementById('strips');
  if(!c)return;
  c.classList.toggle('knz-tight',c.scrollHeight>c.clientHeight+2);
}
function relayout(){buildStage();fitBook();tighten()}
function wireUI(){
  injectUI();
  relayout();
  var book=document.getElementById('book');
  var chips=document.getElementById('chips')||document.getElementById('strips');
  try{
    var mo=new MutationObserver(function(){
      requestAnimationFrame(function(){
        fitBook();tighten();
        if(chips&&LAST){
          if(chips.children.length>0)LAST.freeze();
          else if(!document.hidden)LAST.resume();
        }
      });
    });
    if(book)mo.observe(book,{childList:true,subtree:true,characterData:true});
    if(chips)mo.observe(chips,{childList:true,subtree:true});
  }catch(e){}
  window.addEventListener('resize',function(){relayout()});
  window.addEventListener('orientationchange',function(){setTimeout(relayout,220)});
  setTimeout(relayout,600);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){relayout()});
  document.addEventListener('visibilitychange',function(){
    if(!LAST)return;
    if(document.hidden)LAST.freeze();else if(!chips||chips.children.length===0)LAST.resume();
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wireUI);else setTimeout(wireUI,0);

function build(cv,opt){
  opt=opt||{};
  var W=window.innerWidth,H=window.innerHeight;
  var renderer=null,scene,cam,moon,dust,dunes=[],cbs=[],lightL,lightR;
  try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:false,powerPreference:'high-performance'})}catch(e){renderer=null}
  if(!renderer)return null;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,(W<420?1.3:1.6)));
  renderer.setSize(W,H,false);
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0x070a16);
  scene.fog=new THREE.Fog(0x0a0d1c,7,20);
  cam=new THREE.PerspectiveCamera(46,W/H,0.1,60);
  cam.position.set(0,1.05,8.9);cam.lookAt(0,-0.05,0);
  var sc=document.createElement('canvas');sc.width=8;sc.height=256;
  var sctx=sc.getContext('2d');var sg=sctx.createLinearGradient(0,0,0,256);
  sg.addColorStop(0,'#05070f');sg.addColorStop(.42,'#0c1330');sg.addColorStop(.68,'#1d2140');
  sg.addColorStop(.84,'#3b2a33');sg.addColorStop(1,'#5a3620');
  sctx.fillStyle=sg;sctx.fillRect(0,0,8,256);
  var sky=new THREE.Mesh(new THREE.SphereGeometry(26,16,12),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),side:THREE.BackSide,fog:false}));
  scene.add(sky);
  var sg2=new THREE.BufferGeometry(),pos=[];
  for(var i=0;i<420;i++){var a=Math.random()*Math.PI*2,b=Math.random()*0.62+0.05,r=22;
    pos.push(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r*0.9+1.2,Math.sin(a)*Math.cos(b)*r)}
  sg2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  scene.add(new THREE.Points(sg2,new THREE.PointsMaterial({color:0xfff3d0,size:0.09,sizeAttenuation:true,transparent:true,opacity:.85,fog:false})));
  moon=new THREE.Mesh(new THREE.CircleGeometry(0.62,42),new THREE.MeshBasicMaterial({color:0xfff2cf,fog:false,transparent:true,opacity:.96}));
  moon.position.set(2.35,3.15,-12);scene.add(moon);
  var hc=document.createElement('canvas');hc.width=128;hc.height=128;var hx=hc.getContext('2d');
  var hg=hx.createRadialGradient(64,64,6,64,64,64);
  hg.addColorStop(0,'rgba(255,244,214,.95)');hg.addColorStop(.2,'rgba(255,226,160,.5)');
  hg.addColorStop(.5,'rgba(255,206,130,.18)');hg.addColorStop(1,'rgba(255,190,110,0)');
  hx.fillStyle=hg;hx.fillRect(0,0,128,128);
  var halo=new THREE.Mesh(new THREE.PlaneGeometry(7.2,7.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(hc),fog:false,transparent:true,depthWrite:false}));
  halo.position.copy(moon.position);halo.position.z-=0.1;scene.add(halo);
  function dune(y,z,col,amp,seed){
    var g=new THREE.PlaneGeometry(30,7,48,10);var p=g.attributes.position;
    for(var i=0;i<p.count;i++){var x=p.getX(i),yy=p.getY(i);p.setZ(i,Math.sin((x+seed)*0.55)*amp+Math.cos((yy+seed)*0.9)*amp*0.5)}
    g.computeVertexNormals();
    var m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:col,roughness:1,metalness:0}));
    m.rotation.x=-Math.PI/2.15;m.position.set(0,y,z);scene.add(m);dunes.push(m);return m;
  }
  dune(-1.35,-4,0x2a1c14,0.42,1.2);dune(-1.1,-2.2,0x3a2617,0.30,3.4);dune(-0.92,-0.6,0x4a2f1b,0.18,5.1);
  var fc=document.createElement('canvas');fc.width=256;fc.height=256;var fx=fc.getContext('2d');
  fx.fillStyle='#6a4526';fx.fillRect(0,0,256,256);
  for(var q=0;q<2600;q++){fx.fillStyle='rgba('+(150+Math.random()*90|0)+','+(110+Math.random()*70|0)+',70,'+(0.05+Math.random()*0.16)+')';fx.fillRect(Math.random()*256,Math.random()*256,1.6,1.6)}
  var floor=new THREE.Mesh(new THREE.PlaneGeometry(16,10,1,1),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(fc),roughness:1}));
  floor.rotation.x=-Math.PI/2;floor.position.set(0,-1.02,1.4);scene.add(floor);
  function torch(x){
    var g=new THREE.Group();g.position.set(x,-0.55,1.35);scene.add(g);
    var pole=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.06,0.95,8),new THREE.MeshStandardMaterial({color:0x3a2a1a,roughness:1}));
    pole.position.y=-0.48;g.add(pole);
    var cup=new THREE.Mesh(new THREE.CylinderGeometry(0.10,0.06,0.10,10),new THREE.MeshStandardMaterial({color:0x8a6a3a,roughness:.6,metalness:.5}));g.add(cup);
    var flame=new THREE.Mesh(new THREE.SphereGeometry(0.115,10,8),new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.95,fog:false}));
    flame.position.y=0.16;g.add(flame);
    var l=new THREE.PointLight(0xffa74d,1.6,7,2);l.position.set(x*0.8,0.5,1.9);scene.add(l);
    return {flame:flame,light:l};
  }
  lightL=torch(-1.62);lightR=torch(1.62);
  var gg=document.createElement('canvas');gg.width=128;gg.height=128;var gx=gg.getContext('2d');
  var rg=gx.createRadialGradient(64,64,4,64,64,64);rg.addColorStop(0,'rgba(255,196,110,.55)');rg.addColorStop(.5,'rgba(255,170,80,.16)');rg.addColorStop(1,'rgba(255,160,70,0)');
  gx.fillStyle=rg;gx.fillRect(0,0,128,128);
  var glow=new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gg),transparent:true,depthWrite:false,fog:false}));
  glow.rotation.x=-Math.PI/2;glow.position.set(0,-1.0,0.9);scene.add(glow);
  scene.add(new THREE.AmbientLight(0x33406b,0.85));
  var ml=new THREE.DirectionalLight(0x9fb6ff,0.55);ml.position.set(3,4,-2);scene.add(ml);
  var warm=new THREE.DirectionalLight(0xffb066,0.85);warm.position.set(-2,1.5,3);scene.add(warm);
  var rim=new THREE.DirectionalLight(0xffd08a,0.5);rim.position.set(0,2.4,-3);scene.add(rim);
  var fill=new THREE.DirectionalLight(0xffc98a,0.42);fill.position.set(0,-0.6,4);scene.add(fill);
  var dg=new THREE.BufferGeometry(),dp=[];
  for(var d2=0;d2<90;d2++)dp.push((Math.random()-.5)*4.2,(Math.random()-.5)*3.2+0.2,(Math.random()-.5)*2.2+1);
  dg.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));
  dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xffe0a8,size:0.026,transparent:true,opacity:.55,depthWrite:false}));
  scene.add(dust);
  function resize(){
    W=window.innerWidth;H=window.innerHeight;
    renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
    for(var i=0;i<cbs.length;i++)if(cbs[i].place)cbs[i].place();
  }
  window.addEventListener('resize',resize);
  var T0=performance.now(),tweak=null,frozen=false,lastFrame=0,FRAME_MIN=1000/30;
  function animate(ts){
    requestAnimationFrame(animate);
    if(frozen||document.hidden)return;
    ts=ts||performance.now();
    if(ts-lastFrame<FRAME_MIN)return;
    lastFrame=ts;
    var t=(performance.now()-T0)/1000;
    if(lightL){lightL.light.intensity=1.35+Math.sin(t*7.3)*0.22+Math.sin(t*13.1)*0.10;
      lightL.flame.scale.setScalar(1+Math.sin(t*9)*0.16);
      lightR.light.intensity=1.30+Math.sin(t*6.1+1.7)*0.20+Math.sin(t*11.7)*0.09;
      lightR.flame.scale.setScalar(1+Math.sin(t*8.2+2)*0.15)}
    if(dust){dust.rotation.y=t*0.03;dust.position.y=Math.sin(t*0.5)*0.05}
    cam.position.x=Math.sin(t*0.16)*0.12;cam.position.y=1.05+Math.sin(t*0.21)*0.05;cam.lookAt(0,-0.05,0);
    for(var i=0;i<cbs.length;i++)if(cbs[i].frame)cbs[i].frame(t);
    renderer.render(scene,cam);
  }
  animate();
  var api={THREE:THREE,scene:scene,cam:cam,renderer:renderer,dunes:dunes,moon:moon,
    freeze:function(){frozen=true},
    resume:function(){if(frozen){frozen=false;lastFrame=0}},
    frozen:function(){return frozen},
    renderOnce:function(){try{renderer.render(scene,cam)}catch(e){}},
    add:function(o){cbs.push(o);if(o.place)o.place();return o},
    place:function(el,x,y,z){
      if(!el)return;cam.updateMatrixWorld();
      var v=new THREE.Vector3(x,y,z).project(cam);
      el.style.left=((v.x*0.5+0.5)*W)+'px';el.style.top=((-v.y*0.5+0.5)*H)+'px';
    }};
  LAST=api;
  return api;
}

function archFn(W3,opt){
  opt=opt||{};
  var THREE=window.THREE,scene=W3.scene;
  var grp=new THREE.Group();grp.position.set(opt.x||0,opt.y==null?-0.30:opt.y,opt.z==null?0:opt.z);
  grp.scale.setScalar(opt.scale||0.94);scene.add(grp);
  var tc=document.createElement('canvas');tc.width=256;tc.height=320;var tx=tc.getContext('2d');
  tx.fillStyle='#2e1f13';tx.fillRect(0,0,256,320);
  var rows=9,rh=320/rows;
  for(var ry=0;ry<rows;ry++){
    var cols=4+(ry%2),cw=256/cols,off=(ry%2)?cw*0.5:0;
    for(var cx2=-1;cx2<cols+1;cx2++){
      var bx=cx2*cw+off+2,by=ry*rh+2,bw=cw-4,bh=rh-4;
      var g2=tx.createLinearGradient(bx,by,bx,by+bh);
      var v=88+Math.random()*38;
      g2.addColorStop(0,'rgb('+(v+26|0)+','+(v+8|0)+','+(v-24|0)+')');
      g2.addColorStop(.55,'rgb('+(v|0)+','+(v-16|0)+','+(v-42|0)+')');
      g2.addColorStop(1,'rgb('+(v-26|0)+','+(v-40|0)+','+(v-60|0)+')');
      tx.fillStyle=g2;
      tx.beginPath();
      var r3=3;
      tx.moveTo(bx+r3,by);tx.lineTo(bx+bw-r3,by);tx.quadraticCurveTo(bx+bw,by,bx+bw,by+r3);
      tx.lineTo(bx+bw,by+bh-r3);tx.quadraticCurveTo(bx+bw,by+bh,bx+bw-r3,by+bh);
      tx.lineTo(bx+r3,by+bh);tx.quadraticCurveTo(bx,by+bh,bx,by+bh-r3);
      tx.lineTo(bx,by+r3);tx.quadraticCurveTo(bx,by,bx+r3,by);
      tx.fill();
      tx.strokeStyle='rgba(255,226,180,.10)';tx.lineWidth=1;tx.stroke();
      for(var sp2=0;sp2<26;sp2++){tx.fillStyle='rgba('+(140+Math.random()*70|0)+','+(110+Math.random()*50|0)+',70,'+(0.03+Math.random()*0.08)+')';
        tx.fillRect(bx+Math.random()*bw,by+Math.random()*bh,1.5,1.5)}
    }
  }
  var stoneTex=new THREE.CanvasTexture(tc);stoneTex.wrapS=stoneTex.wrapT=THREE.RepeatWrapping;stoneTex.repeat.set(0.46,0.34);
  var stoneMat=new THREE.MeshStandardMaterial({map:stoneTex,color:0x9d7d55,roughness:.92,metalness:.05});
  function archShape(hw,topY,botY,arcY){
    var s=new THREE.Shape();
    s.moveTo(-hw,botY);s.lineTo(-hw,arcY);s.absarc(0,arcY,hw,Math.PI,0,true);s.lineTo(hw,botY);s.closePath();
    return s;
  }
  var archGeo=new THREE.ExtrudeGeometry(archShape(1.12,0,-1.55,0.42),{depth:0.34,bevelEnabled:true,bevelSize:0.035,bevelThickness:0.035,bevelSegments:2,curveSegments:26});
  var slab=new THREE.Mesh(archGeo,stoneMat);slab.position.z=-0.17;grp.add(slab);
  var frameGeo=new THREE.ExtrudeGeometry(archShape(1.34,0,-1.62,0.42),{depth:0.16,bevelEnabled:false,curveSegments:26});
  var archFrame=new THREE.Mesh(frameGeo,new THREE.MeshStandardMaterial({map:stoneTex,color:0x6b5238,roughness:1}));
  archFrame.position.z=-0.34;grp.add(archFrame);
  var bandMat=new THREE.MeshStandardMaterial({color:0x5c4128,roughness:1});
  [-1.18].forEach(function(by){var bd=new THREE.Mesh(new THREE.BoxGeometry(2.16,0.055,0.06),bandMat);bd.position.set(0,by,0.19);grp.add(bd)});
  var gold=new THREE.MeshStandardMaterial({color:0xd8a850,roughness:.38,metalness:.55,emissive:0x4a2e08,emissiveIntensity:.75});
  function archBand(hwOut,hwIn,arcY,botY){
    var s=new THREE.Shape();
    s.moveTo(-hwOut,botY);s.lineTo(-hwOut,arcY);s.absarc(0,arcY,hwOut,Math.PI,0,true);s.lineTo(hwOut,botY);s.lineTo(hwIn,botY);
    s.lineTo(hwIn,arcY);s.absarc(0,arcY,hwIn,0,Math.PI,false);s.lineTo(-hwIn,botY);s.closePath();
    return s;
  }
  var bandGeo=new THREE.ExtrudeGeometry(archBand(1.11,1.045,0.42,-1.50),{depth:0.05,bevelEnabled:true,bevelSize:0.012,bevelThickness:0.012,bevelSegments:1,curveSegments:30});
  var band=new THREE.Mesh(bandGeo,gold);band.position.z=0.14;grp.add(band);
  for(var k=0;k<7;k++){var a2=Math.PI*(k/6);var stud=new THREE.Mesh(new THREE.SphereGeometry(0.040,10,8),gold);
    stud.position.set(Math.cos(a2)*1.078,0.42+Math.sin(a2)*1.078,0.20);grp.add(stud)}
  
  return grp;
};
return {build:build,arch:archFn};
})();
