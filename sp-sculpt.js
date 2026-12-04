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
 const portraitReady=Promise.all([fetch('assets/bust-v2.bin').then(r=>r.arrayBuffer()),loadPortrait('assets/bust-front.png'),loadPortrait('assets/bust-side.png')]).then(([data,front,side])=>{
 const head=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{front:{value:front},lateral:{value:side}},
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D front,lateral;varying vec3 p;
 vec2 project(float x,float y){return vec2(.5)+vec2(x,y+120.)/600.;}
 void main(){vec3 a=texture2D(front,project(p.x,p.y)).rgb;vec3 b=texture2D(lateral,project(.05077*abs(p.x)-.99871*p.z,p.y)).rgb;
 vec3 col=mix(a,b,mix(smoothstep(36.,78.,abs(p.x)-.52*p.z),smoothstep(0.,75.,-p.z),smoothstep(88.,133.,-p.y)));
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
 skull.position.y=84;skull.scale.setScalar(2.76);skull.rotation.z=.032;draw()
 });
 // Sweep each layer around the neck; the front edge descends to the chest.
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
  skull.rotation.y=-.07;
  const auto=renderer.autoClear;renderer.autoClear=false;renderer.render(stage,camera);renderer.autoClear=auto
 }
 return {render,cloth,skin}
}
