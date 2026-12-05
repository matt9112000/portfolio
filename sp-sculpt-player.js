function makePlayer(){
 const grip=new T.Group();
 base.add(grip);
 const V=(...v)=>new T.Vector3(...v);
 const turnAxis=V(0,1,0),rollAxis=V(0,0,1),turnRotation=new T.Quaternion(),forwardView=new T.Quaternion();
 const coat=new T.MeshBasicMaterial({color:0x302c31,toneMapped:false});
 const cuffFabric=new T.MeshBasicMaterial({color:0x686469,toneMapped:false});
 const flesh=new T.MeshBasicMaterial({vertexColors:true,color:0xe9ab89,side:T.DoubleSide,toneMapped:false});
 // Let the shared color texture show through the faceted hand lighting.
 function shadeHand(shader){
  shader.vertexShader='varying vec3 handView;\n'+shader.vertexShader.replace('#include <project_vertex>',
   '#include <project_vertex>\nhandView=mvPosition.xyz;');
  shader.fragmentShader='varying vec3 handView;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 facet=normalize(cross(dFdx(handView),dFdy(handView)));
   float light=max(0.,dot(facet,normalize(vec3(-.35,.62,.70))));
   outgoingLight*=.70+.33*light;
   #include <opaque_fragment>
  `);
 }
 flesh.onBeforeCompile=shadeHand;
 const nailMat=flesh.clone();
 nailMat.onBeforeCompile=shadeHand;
 const placeCharacter=loadLiTingtron(T,scene,draw,map=>{
  for(const material of [coat,cuffFabric,flesh,nailMat]){
   material.map=map;
   material.color.setHex(0xffffff);
   material.needsUpdate=true;
  }
  nailMat.color.setHex(0xffeee4);
 });
 function atlasSurface(geometry,region){
  const uv=geometry.getAttribute('uv');
  for(let i=0;i<uv.count;i++){
   uv.setXY(i,...region(1-uv.getY(i),.5+.5*Math.sin(uv.getX(i)*Math.PI*2)));
  }
  return geometry
 }
 function tint(g,levels){
  const colors=[];
  for(let i=0;i<g.attributes.position.count;i++){
   const f=.35+.65*levels(i);colors.push(f,f,f)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 }
 // A common palm grid splits at the interdigital webs into four curved, tapered digits.
 function palm(parent,s){
  const pts=[],faces=[],uv=[];
  function vertex(x,y,z){
   pts.push(s*x,y,z);
   uv.push(...liTingtronAtlas.skin(T.MathUtils.clamp((x-.7)/5.5,0,1),T.MathUtils.clamp((z-2)/7,0,1)));
   return pts.length/3-1
  }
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
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(faces);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));tint(geo,i=>{
   if(i<170)return .96-.40*Math.abs((i%17)-8)/8;
   const finger=(i-170)%100,ring=Math.floor(finger/10),side=finger%10;
   const joint=[.71,.86,.76,.98,.71,.9,.76,.98,.94,.81][ring];
   return joint*(.70+.30*Math.max(0,Math.cos((side-2)*Math.PI/5)));
  });geo.computeVertexNormals();parent.add(new T.Mesh(geo,flesh))
 }
 function articulatedThumb(parent,s){
  const geom=new T.BufferGeometry(),v=new T.BufferAttribute(new Float32Array(11*12*3),3),ix=[];
  for(let j=0;j<10;j++)for(let k=0;k<12;k++){const a=j*12+k,b=j*12+(k+1)%12;ix.push(a,b,a+12,b,b+12,a+12)}
  geom.setAttribute('position',v);geom.setIndex(ix);tint(geom,i=>{
   const joint=[.63,.77,.92,.96,.91,.67,.84,.97,1,.89,.77][Math.floor(i/12)];
   return joint*(.70+.30*Math.max(0,Math.cos((i%12)*Math.PI/6)));
  });
  const uv=[];
  for(let j=0;j<=10;j++)for(let k=0;k<12;k++){
   uv.push(...liTingtronAtlas.skin(.5+.5*Math.sin(k*Math.PI/6),j/10));
  }
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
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
  const sleeve=new T.Mesh(atlasSurface(new T.CylinderGeometry(1.55,1.88,7,8,1),liTingtronAtlas.coat),coat);
  sleeve.rotation.order='YXZ';sleeve.rotation.set(-1.42,s*.28,0);
  sleeve.position.set(s*5.03,-.66,6.94).addScaledVector(V(0,1,0).applyQuaternion(sleeve.quaternion),-3.72);
  hand.add(sleeve);
  const cuff=new T.Mesh(atlasSurface(new T.CylinderGeometry(1.58,1.66,.82,8,1),liTingtronAtlas.cuff),cuffFabric);
  cuff.position.set(s*5.03,-.66,6.94);cuff.rotation.order='YXZ';cuff.rotation.set(-1.42,s*.28,0);hand.add(cuff);
  hands.push({hand,s,thumb})
 }
 let hold=0,turn=0,busy=false,weight=0,button=null;
 function update(){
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
 const profile=$('profile');
 const title=profile.querySelector('h1');
 const syncPhotoWidth=new ResizeObserver(([entry])=>{
  const width=entry.borderBoxSize?.[0]?.inlineSize??title.offsetWidth;
  if(width>0)profile.style.setProperty('--bio-photo-size',width+'px')
 });
 syncPhotoWidth.observe(title,{box:'border-box'});
 let saved;
 async function toggle(){
  if(busy||!modelReady||!['off','ready','portrait'].includes(state))return;
  busy=true;drag=null;const back=turn===1;
  if(!back){
   saved=state;
   stopGuide();stopSlides();row.inert=true;body.classList.add('portrait');
  }
  state='portrait';$('profile').inert=true;body.classList.remove('showBio');
  await tween(dur(760),t=>{turn=back?1-t:t});
  if(back){

   body.classList.remove('portrait');row.inert=false;state=saved;
   if(index>=0)startSlides(index);if(state==='off'){guideSwitch();hintA(true)}
   name.focus({preventScroll:true})
  }else{
   body.classList.add('showBio');$('profile').inert=false;
  }
  busy=false;name.setAttribute('aria-pressed',String(!back));draw()
 }
 $('bioBack').onclick=toggle;
 name.onclick=()=>{if(state==='approach'){pendingBio=true;return}toggle()};
 document.addEventListener('keydown',e=>{if(!turn&&!busy)return;if(e.key==='Tab'||e.key==='Enter'||e.key===' ')return;e.stopImmediatePropagation();if(e.key==='Escape'||e.code==='KeyB')toggle()},true);
 cn.addEventListener('pointerdown',e=>{if(turn||busy){e.stopImmediatePropagation();if(!busy)toggle()}},true);
 cn.addEventListener('wheel',e=>{if(turn||busy)e.stopImmediatePropagation()},true);
 function renderScene(){
  if(!turn){renderer.render(scene,camera);return}
  placeCharacter(camera);
  forwardView.copy(camera.quaternion);
  const roll=camera.rotation.z;
  camera.quaternion.premultiply(turnRotation.setFromAxisAngle(turnAxis,turn*Math.PI));
  camera.quaternion.multiply(turnRotation.setFromAxisAngle(rollAxis,-roll*turn));
  try{renderer.render(scene,camera)}finally{camera.quaternion.copy(forwardView);placeCharacter(camera,false)}
 }
 return {renderScene,heading:()=>turn*Math.PI,update,grip(v){hold=Math.max(0,Math.min(1,v))},press(k,v){button=k;weight=Math.max(0,v)}}

}
