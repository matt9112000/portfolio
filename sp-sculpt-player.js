function makePlayer(){
 const pivot=new T.Group(),grip=new T.Group();
 scene.add(pivot);pivot.add(rig);base.add(grip);
 const V=(...v)=>new T.Vector3(...v);
 const bust=sculptPortrait(T,draw);
 const sleeveFabric=bust.cloth.clone();sleeveFabric.map=bust.cloth.map.clone();sleeveFabric.map.repeat.set(4.1,2.75);
 const flesh=bust.skin.clone();flesh.vertexColors=true;flesh.color.setHex(0xe9a785);flesh.roughness=.98;flesh.envMapIntensity=.7;
 flesh.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 cell=floor(gl_FragCoord.xy/2.);
    float dither=fract(dot(mod(cell,4.),vec2(.5,.75)))-.5;
    outgoingLight=floor(outgoingLight*70.+.5+dither*.32)/70.;
    #include <opaque_fragment>
  `);
 };
 function tint(g,levels){
  const colors=[];
  for(let i=0;i<g.attributes.position.count;i++){
   const f=levels(i);colors.push(f,Math.pow(f,1.36),Math.pow(f,1.68))
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 }
 // A common palm grid splits at the interdigital webs into four curved, tapered digits.
 function palm(parent,s){
  const pts=[],faces=[];
  function vertex(x,y,z){pts.push(s*x,y,z);return pts.length/3-1}
  function quad(a,b,c,d){faces.push(a,b,c,a,c,d)}
  const layers=[];
  for(const [x,y,z,width,depth] of [[5.08,-.24,7.72,1.22,.91],[4.84,-.42,6.81,1.4,.98],[4.65,-.85,5.8,1.73,.99],[4.49,-1.37,4.86,1.95,.78],[4.31,-1.83,4.35,1.97,.54]]){
   const sides=[[],[]];
   for(let side=0;side<2;side++)for(let k=0;k<=16;k++){
    const u=k/8-1,round=Math.sqrt(1-.985*u*u);
    sides[side].push(vertex(x+(side?1:-1)*depth*round+.11*u,y+.31*u*u,z+width*u+.32*Math.pow(u,6)))
   }
   const prev=layers.at(-1);
   if(prev){
    for(let k=0;k<16;k++){
     quad(prev[0][k],sides[0][k],sides[0][k+1],prev[0][k+1]);
     quad(prev[1][k+1],sides[1][k+1],sides[1][k],prev[1][k])
    }
    for(const k of [0,16]){const r=[prev[0][k],prev[1][k],sides[1][k],sides[0][k]];quad(...(k?r.reverse():r))}
   }
   layers.push(sides)
  }
  const root=layers.at(-1);
  for(let j=0;j<4;j++){
   const start=j*4,mid=4.35+(j-1.5)*.985,tip=[1.27,.89,1.23,1.91][j],r=[.48,.49,.46,.41][j];
   let prev=[...root[0].slice(start,start+5),...root[1].slice(start,start+5).reverse()];
   const bend=[0,-.07,.015,.13][j];
   const path=[[4.04,-2.12,1,.93],[3.73,-2.32,.99,.52],[3.34,-2.4,.93,.18],[3.34+(tip-3.34)*.30,-2.42,.99,.07],[3.34+(tip-3.34)*.4,-2.42,.91,0],[3.34+(tip-3.34)*.63,-2.4,.86,0],[3.34+(tip-3.34)*.71,-2.4,.89,0],[tip+.22,-2.37,.79,0],[tip+.065,-2.35,.56,0],[tip,-2.34,.21,0]];
   path.forEach(([x,y,width,angle],l)=>{
    const ring=[];
    for(let q=0;q<10;q++){
     const a=(q-2)*Math.PI/5,h=r*width*Math.cos(a),u=l/9;
     ring.push(vertex(x-h*Math.sin(angle),y+h*Math.cos(angle)*.89,mid+Math.sin(a)*r*width+bend*u+(j-1.5)*.07*u))
    }
    for(let q=0;q<10;q++){const k=(q+1)%10;quad(prev[q],ring[q],ring[k],prev[k])}
    prev=ring
   });
   for(let q=1;q<9;q++)faces.push(prev[0],prev[q+1],prev[q])
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(faces);tint(geo,i=>i<170?1-.35*Math.abs((i%17)-8)/8:[.72,.89,.8,1,.77,.93,.8,.96,1,.95][Math.floor((i-170)%100/10)]);geo.computeVertexNormals();parent.add(new T.Mesh(geo,flesh))
 }
 function articulatedThumb(parent,s){
  const geom=new T.BufferGeometry(),v=new T.BufferAttribute(new Float32Array(11*12*3),3),ix=[];
  for(let j=0;j<10;j++)for(let k=0;k<12;k++){const a=j*12+k,b=j*12+(k+1)%12;ix.push(a,b,a+12,b,b+12,a+12)}
  geom.setAttribute('position',v);geom.setIndex(ix);tint(geom,i=>[.82,.93,1,.98,.97,.62,.91,.98,1,.96,.88][Math.floor(i/12)]);
  const nailMat=flesh.clone();nailMat.onBeforeCompile=flesh.onBeforeCompile;nailMat.color.setHex(0xf2bfa7);
  const mesh=new T.Mesh(geom,[flesh,nailMat]);mesh.frustumCulled=false;parent.add(mesh);
  let start=0,material=0;
  for(let i=0;i<120;i++){
   const j=Math.floor(i/12),k=i%12;
   const next=Number(j>=7&&j<=8&&k>=2&&k<=3);
   if(next!==material){geom.addGroup(start,i*6-start,material);start=i*6;material=next}
  }
  geom.addGroup(start,ix.length-start,material);
  let last=null;
  return p=>{
   if(last&&last.distanceToSquared(p)<.000001)return;
   last=p.clone();
   const root=V(s*4.72,-.58,5.87),dir=p.clone().sub(root).normalize();
   const knuckle=root.clone().lerp(p,.49).add(V(s*.27,.46,-.19));
   const line=new T.CatmullRomCurve3([root,knuckle,p,p.clone().addScaledVector(dir,.42)]);
   const widths=[.74,.78,.72,.63,.59,.61,.53,.52,.51,.435,.13];
   for(let j=0;j<=10;j++){
    const u=j/10,center=line.getPointAt(u),t=line.getTangentAt(u),a=V(0,1,0).cross(t).normalize(),b=t.clone().cross(a).normalize();
    for(let k=0;k<12;k++){
     const angle=k*Math.PI/6,point=center.clone().addScaledVector(a,widths[j]*Math.cos(angle)).addScaledVector(b,widths[j]*.88*Math.sin(angle));v.setXYZ(j*12+k,point.x,point.y,point.z)
    }
   }
   v.needsUpdate=true;geom.computeVertexNormals();
  }
 }
 const hands=[];
 for(const s of [-1,1]){
  const hand=new T.Group();grip.add(hand);palm(hand,s);
  const thumb=articulatedThumb(hand,s);
  const sleeve=new T.Mesh(new T.CylinderGeometry(1.55,1.88,7,32,5,true),sleeveFabric);
  sleeve.rotation.order='YXZ';sleeve.rotation.set(-1.42,s*.28,0);
  sleeve.position.set(s*5.03,-.66,6.94).addScaledVector(V(0,1,0).applyQuaternion(sleeve.quaternion),-3.72);
  hand.add(sleeve);
  const cuff=new T.Mesh(new T.CylinderGeometry(1.58,1.66,.82,24,1,true),sleeveFabric.clone());
  cuff.material.map=sleeveFabric.map.clone();cuff.material.map.repeat.set(4,.32);
  cuff.position.set(s*5.03,-.66,6.94);cuff.rotation.order='YXZ';cuff.rotation.set(-1.42,s*.28,0);hand.add(cuff);
  hands.push({hand,s,thumb})
 }
 let hold=0,turn=0,busy=false,weight=0,button=null;
 function update(){
  pivot.rotation.y=turn*Math.PI;pivot.scale.setScalar(1-.49*turn);
  const narrow=innerWidth/innerHeight<=.8;
  const settle=Math.max(0,(turn-.54)/.46);
  const shift=settle*settle*(3-2*settle);
  pivot.scale.multiplyScalar(1-(narrow?.45:.06)*shift);
  const unitSize=scale*37,ratio=innerWidth/innerHeight;
  pivot.position.set(narrow?0:-innerWidth/unitSize*(.24*Math.sin(Math.PI*turn)+.235*shift),narrow?innerHeight*.18/unitSize*shift:-turn*1.15,turn*6);
  rig.position.y-=shift*(narrow?52:33);rig.scale.multiplyScalar(1-.29*turn);
  const pixel=turn>.01;
  const block=Math.max(2,Math.round(Math.min(innerHeight,innerWidth*1.36)/168));
  const targetRatio=pixel?1/block:Math.min(devicePixelRatio,2);
  if(renderer.getPixelRatio()!==targetRatio)renderer.setPixelRatio(targetRatio);
  cn.style.imageRendering=pixel?'pixelated':'auto';cn.style.filter='none';
  cn.style.clipPath=narrow&&turn>.55?'inset(0 0 '+(43*Math.min(1,(turn-.55)/.32))+'% 0)':'none';
  grip.visible=hold>0;
  if(!grip.visible)return;
  grip.updateWorldMatrix(true,false);
  const inverse=grip.getWorldQuaternion(new T.Quaternion()).invert();
  const unit=grip.getWorldScale(V()).x;
  for(const {hand,s,thumb} of hands){
   const free=1-hold,loose=Math.min(1,free/.32);
   const anchor=grip.localToWorld(V(s*4.2,-1,5));
   const half=Math.max(0,camera.position.z-anchor.z)*Math.tan(camera.fov*Math.PI/360);
   const travel=Math.max(0,anchor.y+half)+unit*8;
   const slide=free*free;
   hand.position.copy(V(s*unit*(1.55*free+3.3*slide),-travel*slide,0).applyQuaternion(inverse).divideScalar(unit));
   hand.rotation.y=s*.14*free;
   const p=V(s*(2.84+.8*loose),.05+.57*loose,4.38+.22*loose);
   if(button&&weight>0){
    if(s<0&&button.id===13)p.lerp(V(-1.915+.54*button.dx,-.02,2.96+.54*button.dy),weight);
    if(s>0&&[0,3,26].includes(button.id))p.lerp(button.id===0?V(2.41,-.035,2.76):button.id===3?V(1.115,-.035,3.13):V(0,-.03,1.17),weight)
   }
   thumb(p);

  }
 }
 const name=$('playerName');
 let saved;
 async function toggle(){
  if(busy||!modelReady||!['off','ready','portrait'].includes(state))return;
  busy=true;drag=null;const back=turn===1;
  if(!back){
   saved={state,view:[yaw,pitch,zoom,center,focus,lidAngle],cards:cards.map(c=>({visible:c.visible,p:c.position.clone(),s:c.scale.x}))};
   stopGuide();stopSlides();row.inert=true;body.classList.add('portrait');
  }
  state='portrait';$('profile').inert=true;body.classList.remove('showBio');
  const moveCards=t=>cards.forEach((c,j)=>{
   if(j===index||!saved.cards[j].visible)return;
   const a=saved.cards[j],v=Math.max(0,Math.min(1,(t-j*.035)/.79));
   c.position.copy(a.p);c.position.y+=v*v*13;c.scale.setScalar(a.s*(1-v));c.visible=v<1
  });

  const from=saved.view,to=[0,-.22,1,0,0,-.91];
  await tween(dur(1080),t=>{
   turn=back?1-t:t;
   if(saved.state==='ready')moveCards(Math.min(1,turn*3.2));
   if(saved.state==='off')hold=Math.min(1,turn*2.6);
   [yaw,pitch,zoom,center,focus,lidAngle]=from.map((v,i)=>v+(to[i]-v)*turn);

  });
  if(back){

   body.classList.remove('portrait');row.inert=false;state=saved.state;
   if(index>=0)startSlides(index);if(state==='off'){guideSwitch();hintA(true)}
   name.focus({preventScroll:true})
  }else{body.classList.add('showBio');$('profile').inert=false}
  busy=false;name.setAttribute('aria-pressed',String(!back));draw()
 }
 $('bioBack').onclick=toggle;
 name.onclick=()=>{if(state==='approach'){pendingBio=true;return}toggle()};
 document.addEventListener('keydown',e=>{if(!turn&&!busy)return;if(e.key==='Tab'||e.key==='Enter'||e.key===' ')return;e.stopImmediatePropagation();if(e.key==='Escape'||e.code==='KeyB')toggle()},true);
 cn.addEventListener('pointerdown',e=>{if(turn||busy){e.stopImmediatePropagation();if(!busy)toggle()}},true);
 cn.addEventListener('wheel',e=>{if(turn||busy)e.stopImmediatePropagation()},true);
 return {renderBust(){bust.render(turn,camera)},update,grip(v){hold=Math.max(0,Math.min(1,v))},press(k,v){button=k;weight=Math.max(0,v)}}
}
