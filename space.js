import * as T from './three.module.min.js'
const view=document.querySelector('#visual')
let renderer
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{}
if(renderer){
const world=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,100),head=new T.Group(),suit=new T.Group()
world.add(head,suit);head.position.y=.53
const sphere=new T.SphereGeometry(1,64,48),box=new T.BoxGeometry()
function mat(color,metalness=.25,roughness=.34){return new T.MeshStandardMaterial({color,metalness,roughness})}
let red=mat(0xb61823),silver=mat(0xb2a6a4,.66),cream=mat(0xe0d7ce),black=mat(0x19121b),rubber=mat(0x32252c,.1),lamp=new T.MeshBasicMaterial({color:0xffb78f})
function add(parent,geo,m,x,y,z,a=1,b=a,c=a){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(a,b,c);parent.add(o);return o}
function ring(parent,m,y,r,t){let o=add(parent,new T.TorusGeometry(r,t,14,80),m,0,y,0);o.rotation.x=Math.PI/2;return o}
add(suit,sphere,red,0,-2.35,-.3,2.24,1.5,1.25)
add(suit,box,black,0,-1.43,-1,3.65,2.8,.64)
for(let i=0;i<7;i++)ring(suit,[black,silver,rubber][i%3],-1.12+i*.083,1.19-i*.03,.086)
add(head,sphere,cream,0,0,0,1.57,1.63,1.53)
add(head,sphere,red,0,.015,.25,1.56,1.58,1.48)
add(head,sphere,black,0,.01,.53,1.54,1.38,1.43)
add(head,sphere,silver,0,.035,.633,1.505,1.31,1.39)
const vis=new T.ShaderMaterial({vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 n;void main(){vec3 v=normalize(n);float x=v.x,y=v.y;vec3 c=vec3(.045,.038,.072)+vec3(.16,.04,.058)*smoothstep(.0,.95,y);float rim=pow(1.-abs(v.z),2.);c+=vec3(1.,.22,.11)*rim;float h=y+.21-.28*x*x;c+=vec3(.94,.15,.08)*exp(-abs(h)*13.)*(.65+.35*sin(x*9.));c+=vec3(.65,.57,.54)*smoothstep(.4,.41,y-x*.29)*(1.-smoothstep(.61,.62,y-x*.29))*exp(-4.*(x+.28)*(x+.28));c+=vec3(.9,.28,.15)*exp(-abs(x-.76+y*.12)*30.);gl_FragColor=vec4(c,1.);}`})
add(head,sphere,vis,0,.035,.72,1.47,1.26,1.37)
for(let s of [-1,1]){
 for(let i=0;i<4;i++){let o=add(head,new T.CylinderGeometry(.57-i*.075,.57-i*.075,.15,48),[black,red,silver,black][i],s*(1.5+i*.11),-.08,-.03);o.rotation.z=1.57}
 add(head,box,lamp,s*1.86,-.08,-.03,.04,.25,.07)
 add(suit,sphere,red,s*1.82,-2.32,-.11,.77,1.07,1).rotation.z=s*.47
 add(suit,box,black,s*1.16,-1.94,.61,.38,1.58,.26).rotation.z=s*.18
 for(let j=0;j<4;j++)add(suit,box,silver,s*(1.05+.04*j),-1.5-j*.2,.76,.34,.045,.12)
 add(head,box,rubber,s*.57,-1.26,.91,.42,.17,.3).rotation.z=s*.25
}
add(suit,box,black,0,-2.05,.96,1.48,.86,.18)
add(suit,box,silver,0,-2.05,1.06,1.32,.72,.05)
let label=document.createElement('canvas');label.width=512;label.height=256
let c=label.getContext('2d');c.fillStyle='#211721';c.fillRect(0,0,512,256);c.fillStyle='white';c.font='bold 70px Arial';c.fillText('AC',222,110);c.font='34px monospace';c.fillText('CLOUD OPS',218,169);c.fillStyle='#ff5347';for(let [x,y,r] of [[78,126,33],[118,101,52],[158,125,34]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.fillRect(78,118,80,41)
let map=new T.CanvasTexture(label);map.colorSpace=T.SRGBColorSpace;add(suit,new T.PlaneGeometry(1.24,.63),new T.MeshBasicMaterial({map}),0,-2.05,1.1)
world.add(new T.HemisphereLight(0xffcbaa,0x200b20,1.1))
for(let [x,y,z,col,p] of [[-5,6,4,0xfff6f0,3],[3,1,-3,0xff2c16,7],[4,4,2,0xa2c5ff,1.6],[-4,1,-2,0xff351a,6]]){let l=new T.DirectionalLight(col,p);l.position.set(x,y,z);world.add(l)}
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
function resize(){let w=view.clientWidth,h=view.clientHeight;cam.aspect=w/h;cam.position.z=Math.max(9,8.35/cam.aspect);cam.updateProjectionMatrix();renderer.setSize(w,h,false)}
resize();window.addEventListener('resize',resize)
let x=0,y=0,t=0
window.addEventListener('pointermove',e=>{x=(e.clientX/innerWidth-.5)*.85;y=(e.clientY/innerHeight-.5)*.5})
function frame(){requestAnimationFrame(frame);if(scrollY>innerHeight||stopped&&t>0)return;t+=.016;head.rotation.y+=.055*(x+.12*Math.sin(t)-head.rotation.y);head.rotation.x+=.05*(y-head.rotation.x);head.position.y=.53+Math.sin(t*1.4)*.035;suit.rotation.y=head.rotation.y*.25;world.position.y=-scrollY/innerHeight*.6;renderer.render(world,cam)}
frame();view.replaceChildren(renderer.domElement)
}
