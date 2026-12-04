// Portrait-space landmarks in pixels, with depth in the same units.
function sculptPortrait(T,draw){
 const stage=new T.Scene();
 const bust=new T.Group(),skull=new T.Group();
 stage.add(bust);bust.add(skull);
 // A small woven repeat shared by the shoulders, lapels and cuffs.
 const tex=document.createElement('canvas');tex.width=tex.height=96;
 const ctx=tex.getContext('2d');
 function yarn(i){
  const k=i%48;
  if(k<3||k===11||k===36||k>43)return '#222039';
  if(k<9)return '#463346';
  if(k===16||k===39)return '#f3d3ae';
  return i<48?'#ad422d':'#eecbac'
 }
 for(let y=0;y<96;y++)for(let x=0;x<96;x++){
  ctx.fillStyle=yarn(x);ctx.fillRect(x,y,1,1);ctx.globalAlpha=(x+y)%4<2?.28:.72;
  ctx.fillStyle=yarn(y);ctx.fillRect(x,y,1,1);ctx.globalAlpha=1
 }
 const plaid=new T.CanvasTexture(tex);plaid.colorSpace=T.SRGBColorSpace;plaid.wrapS=plaid.wrapT=T.RepeatWrapping;plaid.magFilter=T.NearestFilter;
 const solid=(color,roughness=.88)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
 const cloth=solid(0xffffff);cloth.map=plaid;
 const skin=solid(0xe4a58c),hair=solid(0x211b21),cap=solid(0x20213e),trim=solid(0x121323);
 const light=(color,intensity,x,y,z)=>{const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);stage.add(l)};
 light(0xffe2cd,1.7,-4,5,6);light(0xffaa61,3.4,-5,3,-3);light(0xa9c0ff,1.55,5,1,-2);
 stage.add(new T.HemisphereLight(0xfff5f2,0xe1c5ce,1.97));
 const loadPortrait=url=>new Promise((ok,fail)=>new T.TextureLoader().load(url,t=>{
  t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;ok(t)
 },undefined,fail));
 const portraitReady=Promise.all([fetch('assets/portrait-v1.bin').then(r=>r.arrayBuffer()),loadPortrait('assets/portrait-front.png'),loadPortrait('assets/portrait-side.png')]).then(([data,front,side])=>{
 const head=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{front:{value:front},lateral:{value:side}},
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D front,lateral;varying vec3 p;
 vec2 project(float x,float y){return vec2(.5)+mat2(.9964,.0849,-.0849,.9964)*vec2(x,y-1.)/vec2(330.63,349.);}
 void main(){vec3 a=texture2D(front,project(p.x,p.y)).rgb;vec3 b=texture2D(lateral,project(.05077*abs(p.x)-.99871*p.z,p.y)).rgb;
 vec3 col=mix(a,b,smoothstep(28.,70.,abs(p.x)-.42*p.z));
 if(p.y< -105.)col=mix(col,vec3(.39,.16,.105),smoothstep(-105.,-129.,p.y));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 const frames=new T.MeshBasicMaterial({color:0x100f17,side:T.DoubleSide});
 for(let off=0;off<data.byteLength;){
 const [v,f,k]=new Uint32Array(data,off,3);off+=12;
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(data,off,v*3),3));off+=12*v;
 geo.setIndex(new T.BufferAttribute(new Uint32Array(data,off,f*3),1));off+=12*f;
 skull.add(new T.Mesh(geo,k?frames:head))
 }
 skull.position.y=84;skull.scale.setScalar(2.76);skull.rotation.z=.085;draw()
 });
 // Sweep each layer around the neck; the front edge descends to the chest.
 function surface(name,nu,nv,sample,mat){
  const pos=[],uv=[],ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const [x,y,z,u,v]=sample(i/nu,j/nv);pos.push(x,600-y,z);uv.push(u,v);
   if(i&&j){const k=j*(nu+1)+i;ix.push(k-nu-2,k-1,k,k-nu-2,k,k-nu-1)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,mat);mesh.name=name;bust.add(mesh);return mesh
 }
 const mix=(a,b,t)=>a+(b-a)*t;
 function section(rows,t){
  const f=t*(rows.length-1),i=Math.min(Math.floor(f),rows.length-2);
  return rows[i].map((a,k)=>mix(a,rows[i+1][k],f-i))
 }
 const knit=solid(0x252332);
 surface('Crew neck',64,16,(u,v)=>{
  const a=u*Math.PI*2,f=Math.max(0,Math.cos(a));
  const [w,d,y]=section([[164,179,847],[170,191,854],[185,199,872],[259,222,948],[360,230,1140]],v);
  return [w*Math.sin(a),y+76*f*f*(1-v),d*Math.cos(a),u,v]
 },knit);
 surface('Ribbed neck binding',64,6,(u,v)=>{
  const a=u*Math.PI*2,f=Math.max(0,Math.cos(a));
  return [(165+14*v)*Math.sin(a),846+21*v+(76-10*v)*f*f,(183+14*v+3*Math.sin(v*Math.PI))*Math.cos(a),u,v]
 },trim);
 for(const side of [-1,1]){
  // Shoulder seam to the cuff, with an oblique upper cut following the shoulder slope.
  const tube=new T.CylinderGeometry(125,163,624,36,16,false);
  const attr=tube.attributes.position;
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i),t=(312-y)/624;
   const top=(side*x*.46+21*(z/125)**2)*Math.exp(-t*12);
   attr.setXYZ(i,side*(491+96*t)+x,-373-624*t-top,z*1.26-18+18*t)
  }
  tube.computeVertexNormals();
  const sleeve=cloth.clone();sleeve.map=plaid.clone();sleeve.map.repeat.set(3.8,2.65);
  const arm=new T.Mesh(tube,sleeve);arm.name='Jacket sleeve';bust.add(arm);
  surface('Jacket body',48,36,(u,v)=>{
   const [w,d,y,gap]=section([[197,191,810,1.24],[259,207,862,.8],[411,234,922,.36],[480,244,976,.215],[494,250,1090,.022],[482,254,1280,.021],[480,260,1570,.018]],v);
   const a=mix(gap,Math.PI,u),x=w*Math.sin(a);
   return [side*x,y+Math.max(0,Math.cos(a))**2*24*(1-v),d*Math.cos(a)-8+3*Math.cos(x/34),side*(x+40*(a-Math.sin(a)))/242,y/242]
  },cloth);
  // Continuous rolled collar from the back of the neck around to the zipper.
  surface('Folded collar',32,20,(u,v)=>{
   const [x,y,z,ox,oy,oz]=section([[0,756,-181,0,835,-240],[132,766,-130,181,843,-171],[177,791,-4,232,881,-12],[174,837,112,250,963,158],[136,922,185,268,1073,232],[76,1010,237,141,1043,266],[10,1108,252,15,1123,259]],u);
   const roll=Math.sin(v*Math.PI);
   return [side*(mix(x,ox,v)+roll*10),mix(y,oy,v)-roll*8,mix(z,oz,v)+roll*19,side*(u*2.56+.17*v),v*.73]
  },cloth)
 }
 function box(w,h,d,x,y,z,mat){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,600-y,z);bust.add(m)
 }
 box(29,340,14,0,1257,254,trim);const brass=solid(0xa78266,.45);
 box(6,342,5,0,1256,263,brass);box(19,39,9,0,1111,269,brass);box(9,16,3,0,1117,275,trim);
 // Use the console's perspective camera and depth buffer throughout the orbit.
 function render(t,camera){
  if(t<=.04)return;
  const w=innerWidth,h=innerHeight,n=w/h<=.8;
  const focal=h/(2*Math.tan(camera.fov*Math.PI/360)),dist=camera.position.z*1.85;
  const unit=dist/focal,scale=Math.min((n?.55:1)*h/1254,w*(n?.98:.56)/1254);
  const angle=(1-t)*Math.PI;
  const x=(n?0:-.228*w)+w*(1.55*Math.pow(1-t,1.6)+(n?.48:0)*Math.pow(1-t,3));
  const y=h/2-(n?.56:1)*h+654*scale;
  bust.position.set(x*unit,y*unit,camera.position.z-dist);
  bust.scale.setScalar(scale*unit*.94);
  bust.rotation.y=-angle*.75+Math.atan2(-x,focal)+.07;
  skull.rotation.y=-.045;
  const auto=renderer.autoClear;renderer.autoClear=false;renderer.render(stage,camera);renderer.autoClear=auto
 }
 return {render,cloth,skin}
}
