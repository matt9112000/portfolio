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
  2.35*Math.exp(-sq((x-8)/16)-sq((z+3)/9));
 const g=new T.PlaneGeometry(180,116,200,144);g.rotateX(-Math.PI/2);g.translate(0,0,-39);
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
 let key='';
 return (lift,yaw,pitch)=>{
  const w=innerWidth,h=innerHeight,pose=[w,h,Math.round(lift*32),Math.round(yaw*12),Math.round(pitch*12)].join();
  if(key===pose)return;
  key=pose;const k=Math.min(1.25,1500/w,1150/h);
  if(canvas.width!==Math.floor(w*k)||canvas.height!==Math.floor(h*k))gl.setSize(w*k,h*k,false);
  cam.aspect=w/h;cam.updateProjectionMatrix();
  cam.position.set(2.6*Math.sin(yaw),1.15+lift*2.4,15+lift*2);
  cam.rotation.set(-.109+(.032-(w/h<=1.1?.087:0))*lift+.035*pitch,.075*Math.sin(yaw),0,'YXZ');gl.render(scene,cam)
 }
}
