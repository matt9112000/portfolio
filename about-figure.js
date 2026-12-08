(()=>{
 const canvas=document.querySelector('#portrait-model'),T=window.THREE;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,100);
 camera.position.z=8;
 loadLiTingtron(T,scene,()=>{
 const model=scene.children[0];model.visible=true;
 const box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3());
 model.position.copy(box.getCenter(new T.Vector3())).negate();
 const pivot=new T.Group();pivot.add(model);scene.add(pivot);
 pivot.scale.setScalar(1.85/Math.max(size.x,size.y,size.z));
 const palette=[0,0xe65b3e,0x327adb,0xf2b62f,0x23996f];
 const dye={value:new T.Color()},strength={value:0};
 for(const mesh of model.children){
  const mat=mesh.material;
  if(!mat.map)continue;
  const sleeve=mat.vertexColors;
  mat.customProgramCacheKey=()=>sleeve?'sleeve':'jacket';
  mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{dye,strength});
   shader.vertexShader='varying float clothY;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n clothY=position.y;');
   shader.fragmentShader='varying float clothY; uniform vec3 dye; uniform float strength;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    if(strength>0.0 && ${sleeve?'true':'clothY<1.575'}){
     float l=dot(diffuseColor.rgb,vec3(.299,.587,.114));
     diffuseColor.rgb=dye*(.36+1.6*sqrt(l));
    }`);
  };
 }
 const stage=canvas.parentElement;
 const poses=[[65,0,106,0,34,0,3.8],[17,0,27,0,34,1.6,3],[0,43,38,-90,31,.8,3.4],[100,58,23,90,30,2.2,3.1],[46,100,49,180,32,1.2,4]];
 const surface=document.createElement('canvas');
 const output=new T.WebGLRenderer({canvas:surface,alpha:true,antialias:true});
 output.setSize(768,768,false);
 poses.forEach(([x,y,w,angle,rise,delay,duration],i)=>{
 const wrap=document.createElement('div');wrap.className='peek';
 wrap.style.cssText=`left:${x}%;top:${y}%;width:${w}%;--angle:${angle}deg;--rise:-${rise}%;--delay:${delay}s;--duration:${duration}s`;
 const view=document.createElement('canvas');view.width=view.height=768;view.tabIndex=0;
 view.setAttribute('aria-label','Li-Ting 3D '+(i+1));
 wrap.append(view);stage.append(wrap);
 const ctx=view.getContext('2d');let yaw=[0,.18,-.18,.22,-.1][i];
 function draw(){strength.value=i;dye.value.setHex(palette[i]);pivot.rotation.y=yaw;output.render(scene,camera);ctx.clearRect(0,0,768,768);ctx.drawImage(surface,0,0)}
 draw();
 view.onpointerdown=e=>view.setPointerCapture(e.pointerId);
 view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId)){yaw+=e.movementX*.018;draw()}};
 view.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.25:.25;draw()}};
 });
 canvas.remove();
 },()=>{});
})();
