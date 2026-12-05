function buildBlueCabinet(T, cabinet, {enamel,seam,steel}, drawerTravel=[]) {
 function add(material,x,y,z,w,h,d) {
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
  mesh.position.set(x,y,z);cabinet.add(mesh)
 }
 // 28 x 44 cm top, with a rolled lip and recessed drawer fronts.
 add(enamel,-5,-.09,1,24.8,.18,39);
 add(enamel,-5,-.32,1,24.72,.32,38.94);
 add(seam,-5,-30.6,1,24.28,60,38.4);
 for(const x of [-16.98,6.98])add(enamel,x,-30.5,1,.48,60.2,38.64);
 for(let j=0;j<6;j++){
  const y=-5.4-j*9.82,travel=drawerTravel[j]??0;
  add(enamel,-5,y,20.34+travel,23.3,9.63,.24);
  add(steel,-5,y+1,20.51+travel,5.8,2.15,.13);
  add(seam,-5,y+1,20.6+travel,5.4,1.76,.08);
  for(const x of [-7.5,-2.5])add(steel,x,y-.67,20.95+travel,.24,.28,1);
  add(steel,-5,y-.67,21.45+travel,5.25,.28,.25);
  if(travel>0){
   const trayZ=20.23+travel/2;
   add(seam,-5,y-4.46,trayZ,22.6,.31,travel);
   for(const x of [-16.15,6.15])add(enamel,x,y-2.30,trayZ,.30,4.55,travel);
  }
 }
}

// The landscape has its own level horizon, independent of the SP's quarter turn.
function createMeadow(T,canvas){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(53,1,.1,350);
 const gl=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const noise=`
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 f=fract(p);p=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);}
 float fb(vec2 p){float v=0.,a=.52;for(int i=0;i<6;i++){v+=a*n(p);p=mat2(1.62,1.24,-1.24,1.62)*p+7.3;a*=.49;}return v;}
 `;
 const vert='varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const sky=new T.Mesh(new T.SphereGeometry(230,48,28),new T.ShaderMaterial({side:T.BackSide,vertexShader:vert,fragmentShader:`
 varying vec3 v;${noise}
 void main(){
 vec3 d=normalize(v-cameraPosition);
 float h=max(.0,d.y+.085);
 vec3 c=mix(vec3(.69,.87,.99),vec3(.035,.30,.80),smoothstep(-.06,.58,h));
 vec2 p=d.xz*1.65/(h+.14)+vec2(13.4,4.6);
 float a=fb(p),b=fb(p+vec2(.045,.12));
 float cloud=smoothstep(.51,.64,a)*smoothstep(.015,.15,h);
 vec3 white=mix(vec3(.72,.81,.94),vec3(1.,.998,.975),clamp(.54+(a-b)*3.7,0.,1.));
 gl_FragColor=vec4(mix(c,white,cloud),1.);}`}));
 scene.add(sky);
 const sq=x=>x*x, height=(x,z)=>-3.5+.9*Math.sin(.075*x+.036*z)+
  6.2*Math.exp(-sq((x+15)/24)-sq((z+24)/13))+
  4.7*Math.exp(-sq((x-27)/20)-sq((z+43)/15))+
  2.35*Math.exp(-sq((x-8)/16)-sq((z+3)/9))+
  1.35*Math.exp(-sq((x+3.9)/5.0)-sq((z-.9)/3.1))+
  1.28*Math.exp(-sq((x+11.8)/3.8)-sq((z+5.8)/3.4));
 const g=new T.PlaneGeometry(284,284,248,248);g.rotateX(-Math.PI/2);
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)));
 g.computeVertexNormals();
 scene.add(new T.Mesh(g,new T.ShaderMaterial({vertexShader:'varying vec3 norm;'+vert.replace('v=position;','norm=normal;v=position;'),fragmentShader:`
 varying vec3 v,norm;${noise}
 void main(){
 float sun=dot(normalize(norm),normalize(vec3(-.73,.76,-.34)));
 float shade=smoothstep(.38,.68,fb(v.xz*.056+7.));
 float l=clamp((sun-.34)*1.33+.33*shade+.13*n(v.xz*.7),0.,1.);
 vec3 c=mix(vec3(.065,.34,.11),vec3(.64,.84,.105),l);
 c+=(hash(floor(v.xz*46.))-.5)*.08;
 gl_FragColor=vec4(mix(c,vec3(.59,.79,.89),smoothstep(26.,104.,length(v-cameraPosition))*.67),1.);}`})));
 let seed=1537;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const blades=[];
 for(let i=0;i<26000;i++){
  const z=rand()*24-13,x=(rand()-.5)*(17-z)*3,y=height(x,z)-.026,h=.06+rand()*.12;
  blades.push(x-.018,y,z,x+.018,y,z,x+.045,y+h,z);
 }
 const grass=new T.BufferGeometry();grass.setAttribute('position',new T.Float32BufferAttribute(blades,3));
 scene.add(new T.Mesh(grass,new T.MeshBasicMaterial({color:0xa9d943,transparent:true,opacity:.52,side:T.DoubleSide})));
 // Small, low-poly landscaping on both sides of the 180-degree camera turn.
 function props(geometry,count){
  const mesh=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({
   vertexColors:geometry.hasAttribute('color')
  }),count);
  scene.add(mesh);return mesh
 }
 const pose=new T.Object3D(),color=new T.Color();
 function plant(mesh,id,x,y,z,sx,sy,sz,hex,turn=0){
  pose.position.set(x,y,z);pose.rotation.set(0,turn,0);pose.scale.set(sx,sy,sz);
  pose.updateMatrix();mesh.setMatrixAt(id,pose.matrix);mesh.setColorAt(id,color.setHex(hex))
 }
 const stone=new T.IcosahedronGeometry(1,0),stoneNormals=stone.getAttribute('normal');
 const facets=[];
 for(let i=0;i<stoneNormals.count;i++){
  const shade=.68+.32*Math.max(0,.24*stoneNormals.getX(i)+.92*stoneNormals.getY(i)+.31*stoneNormals.getZ(i));
  facets.push(shade,shade,shade)
 }
 stone.setAttribute('color',new T.Float32BufferAttribute(facets,3));
 const rockSites=[[-12.35,-5.4],[-6,-1],[8,2],[7.55,1.6],[-5.35,1.35],[25,-28],[-27,34],[-9,32],[10,36],[20,48],[2,58]];
 const rocks=props(stone,rockSites.length*3);
 rockSites.forEach(([x,z],i)=>{
  for(let j=0;j<3;j++){
   const size=(.51+rand()*.74)*(j===0?1:.51);
   const px=x+(rand()-.5)*2,pz=z+(rand()-.5)*1.7;
   plant(rocks,i*3+j,px,height(px,pz)+size*.18,pz,size,size*.51,size*.79,
    [0x9a9c86,0x777f72,0xb3a999][j],rand()*Math.PI)
  }
 });
 const flowerSites=[[-5,4],[5,5],[-10,-5],[12,-6],[-18,-10],[17,-19],[-19,32],[-7,30],[7,29],[15,33],[-12,44],[18,48]];
 const bloomsPerSite=12,count=flowerSites.length*bloomsPerSite;
 const stems=props(new T.CylinderGeometry(.017,.024,1,5),count);
 const petals=props(new T.SphereGeometry(1,5,3),count*5);
 const centers=props(new T.SphereGeometry(1,5,3),count);
 const colors=[0xfff3d8,0xffd245,0xe991b3,0xbdb4f4];
 flowerSites.forEach(([x,z],site)=>{
  for(let n=0;n<bloomsPerSite;n++){
   const id=site*bloomsPerSite+n,a=rand()*Math.PI*2,r=Math.sqrt(rand())*2.3;
   const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r,py=height(px,pz),h=.21+rand()*.47;
   const diameter=.067+rand()*.032;
   plant(stems,id,px,py+h*.49,pz,1,h,1,0x64893b);
   plant(centers,id,px,py+h,pz,diameter*.68,diameter*.38,diameter*.68,0xe5a63a);
   for(let k=0;k<5;k++){
    const angle=k*Math.PI*2/5+a;
    plant(petals,id*5+k,px+Math.cos(angle)*diameter,py+h,pz+Math.sin(angle)*diameter,
     diameter*.84,diameter*.31,diameter*.57,colors[(site+Math.floor(n/5))%colors.length],-angle)
   }
  }
 });
 // The same cabinet used beneath the console, scaled into the meadow.
 scene.add(new T.HemisphereLight(0xf0f5ff,0x6d7656,1.7));
 const sun=new T.DirectionalLight(0xfff2da,2.0);
 sun.position.set(-9,14,8);scene.add(sun);
 const paint=(color,metalness=.08)=>new T.MeshStandardMaterial({color,metalness,roughness:.67,flatShading:true});
 // A small environment probe supplies sky and softbox reflections for the props.
 const probe=document.createElement('canvas');probe.width=256;probe.height=128;
 const context=probe.getContext('2d'),skyGradient=context.createLinearGradient(0,0,0,128);
 skyGradient.addColorStop(0,'#557cab');skyGradient.addColorStop(.47,'#c7d7e5');
 skyGradient.addColorStop(.55,'#859274');skyGradient.addColorStop(1,'#263421');
 context.fillStyle=skyGradient;context.fillRect(0,0,256,128);
 context.fillStyle='#faf9ed';context.fillRect(25,28,46,17);
 context.fillStyle='#deebf7';context.fillRect(144,41,23,20);
 const probeTexture=new T.CanvasTexture(probe);probeTexture.colorSpace=T.SRGBColorSpace;
 const pmrem=new T.PMREMGenerator(gl),reflection=pmrem.fromEquirectangular(probeTexture);
 probeTexture.dispose();pmrem.dispose();
 function polished(color,metalness,roughness,intensity){
  const material=paint(color,metalness);
  Object.assign(material,{roughness,envMap:reflection.texture,envMapIntensity:intensity});
  return material
 }
 const cabinet=new T.Group();
 buildBlueCabinet(T,cabinet,{
  enamel:polished(0x2b6fc9,.41,.25,.75),
  seam:paint(0x102c56),
  steel:polished(0xc1c6d0,.68,.25,.95)
 },[11,0,6.8]);
 cabinet.scale.setScalar(.048);


 // MOTIVATION's asymmetrical M silhouette and silver rim, from the provided references.
 const hoop=new T.Group();
 const face=new T.MeshBasicMaterial({color:0xff785a});
 const edge=new T.MeshBasicMaterial({color:0xc94d35});
 const steel=polished(0xc9cbd0,.69,.26,1.0);
 const board=new T.Shape();
 // Outline sampled from the flat artwork. Image Y is inverted into scene Y.
 const outline=[[65,170],[105,64],[137,80],[252,40],[257,173],
  [175,160],[180,150],[157,159],[135,159],[125,155],[122,160]]
  .map(([x,y])=>[(x-161)*.014,(107-y)*.014]);
 board.moveTo(...outline[0]);
 outline.slice(1).forEach(point=>board.lineTo(...point));
 board.closePath();
 const panel=new T.Mesh(new T.ExtrudeGeometry(board,{depth:.095,bevelEnabled:false}),[face,edge]);
 panel.position.set(0,5.31,0);hoop.add(panel);
 function hoopBox(material,x,y,z,w,h,d){
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
  mesh.position.set(x,y,z);hoop.add(mesh)
 }
 const trussMetal=polished(0xd2dae1,.76,.17,1.48);
 trussMetal.flatShading=false;
 const levels=18,foot=-.075,top=5.39,beams=[];
 // Two independent narrow square trusses share the mounting plate.
 for(const center of [-.125,.125]){
  const corners=[
   [center-.088,-.865],[center+.088,-.865],
   [center+.088,-.679],[center-.088,-.679]
  ];
  for(let i=0;i<corners.length;i++){
   const [ax,az]=corners[i],[bx,bz]=corners[(i+1)%corners.length];
   beams.push([[ax,foot,az],[ax,top,az],.019]);
   for(let j=0;j<=levels;j++){
    const y=foot+(top-foot)*j/levels;
    if(j%2===0||j===levels)beams.push([[ax,y,az],[bx,y,bz],.011]);
    if(j<levels){
     const high=y+(top-foot)/levels;
     beams.push(j%2?[[bx,y,bz],[ax,high,az],.011]:[[ax,y,az],[bx,high,bz],.011]);
    }
   }
  }
 }
 const truss=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,8),trussMetal,beams.length);
 const vertical=new T.Vector3(0,1,0),beamPose=new T.Object3D();
 for(let i=0;i<beams.length;i++){
  const [start,end,radius]=beams[i];
  const a=new T.Vector3(...start),b=new T.Vector3(...end),direction=b.clone().sub(a);
  beamPose.position.copy(a).lerp(b,.5);
  beamPose.scale.set(radius,direction.length(),radius);
  beamPose.quaternion.setFromUnitVectors(vertical,direction.normalize());
  beamPose.updateMatrix();truss.setMatrixAt(i,beamPose.matrix);
 }
 hoop.add(truss);
 for(const y of [.05,1.69,3.31,5.35]){
  hoopBox(trussMetal,0,y,-.772,.49,.052,.225);
 }
 hoopBox(trussMetal,0,5.39,-.34,.14,.14,.86);
 // The photographed rim is an open sculpture of three steel loops.
 const bracket=paint(0x858a8d,.35);
 const rimHeight=4.96;
 hoopBox(bracket,0,rimHeight-.12,.117,.32,.34,.045);
 hoopBox(steel,0,rimHeight,.24,.22,.075,.26);
 for(const x of [-.102,.102])for(const y of [rimHeight-.23,rimHeight-.01])
  hoopBox(steel,x,y,.145,.031,.031,.028);
 const ringCenter=new T.Vector3(0,rimHeight,.682),ringMetal=polished(0xf6f7f9,.90,.115,1.80);
 ringMetal.flatShading=false;
 const outerRingAngle=T.MathUtils.degToRad(22.5);
 for(const tilt of [-outerRingAngle,0,outerRingAngle]){
  const points=[];
  for(let i=0;i<28;i++){
   const angle=i*Math.PI*2/28,x=.55*Math.cos(angle);
   points.push(new T.Vector3(
    ringCenter.x+.468*Math.sin(angle),
    ringCenter.y+x*Math.sin(tilt),
    ringCenter.z-x*Math.cos(tilt)
   ));
  }
  const loop=new T.CatmullRomCurve3(points,true);
  hoop.add(new T.Mesh(new T.TubeGeometry(loop,56,.0165,10,true),ringMetal));
 }
 hoop.rotation.y=-.68;
 hoop.scale.setScalar(1.10);
 scene.add(cabinet,hoop);
 function placeBootProps(narrow){
  cabinet.rotation.y=narrow?.62:.90;
  const cabinetX=narrow?-3.48:-11.25,cabinetZ=narrow?-9.1:-6.35;
  cabinet.position.set(cabinetX+.205,height(cabinetX,cabinetZ)+2.92,cabinetZ);
  const hoopX=narrow?3.05:6.52,hoopZ=narrow?-3.02:1.10;
  hoop.position.set(hoopX,height(hoopX,hoopZ)-(narrow?0:.29),hoopZ)
 }
 let key='';
 return (lift,yaw,pitch,heading=0)=>{
  const w=innerWidth,h=innerHeight,pose=[w,h,Math.round(lift*32),Math.round(yaw*12),Math.round(pitch*12),Math.round(heading*96)].join();
  if(key===pose)return;
  key=pose;placeBootProps(w/h<=.8);const k=Math.min(1.25,1500/w,1150/h);
  if(canvas.width!==Math.floor(w*k)||canvas.height!==Math.floor(h*k))gl.setSize(w*k,h*k,false);
  cam.aspect=w/h;cam.updateProjectionMatrix();
  cam.position.set(2.6*Math.sin(yaw),1.15+lift*2.4,15+lift*2);
  cam.rotation.set(-.109+(.032-(w/h<=1.1?.087:0))*lift+.035*pitch,.075*Math.sin(yaw)+heading,0,'YXZ');gl.render(scene,cam)
 }
}
