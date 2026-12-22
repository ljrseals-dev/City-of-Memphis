import * as THREE from "three";
import "./style.css";

const canvas = document.querySelector<HTMLCanvasElement>("#city-canvas")!;
const speedEl = document.querySelector<HTMLElement>("#speed")!;
const distanceEl = document.querySelector<HTMLElement>("#distance")!;
const headingEl = document.querySelector<HTMLElement>("#heading")!;
const toast = document.querySelector<HTMLElement>("#toast")!;
const recordButton = document.querySelector<HTMLButtonElement>("#record")!;
const recordNote = document.querySelector<HTMLElement>("#record-note")!;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#a9c6d2");
scene.fog = new THREE.Fog("#a9c6d2", 95, 270);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 500);
camera.position.set(0, 9, 17);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

scene.add(new THREE.HemisphereLight(0xe7f5ff, 0x59645a, 2.0));
const sun = new THREE.DirectionalLight(0xffedcf, 3.0);
sun.position.set(-45, 75, 35);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -100; sun.shadow.camera.right = 100;
sun.shadow.camera.top = 100; sun.shadow.camera.bottom = -100;
scene.add(sun);

const mat = (color: string, roughness = 0.9) => new THREE.MeshStandardMaterial({ color, roughness });
const asphalt = mat("#343c40"), sidewalk = mat("#b8b4a8"), grass = mat("#66836a");
const roadLine = mat("#e8dfc8"), brick = mat("#b76d4c"), cream = mat("#d8c6a6");
const dark = mat("#303b40"), glass = new THREE.MeshStandardMaterial({ color:"#8bb8c5", roughness:0.25, metalness:0.15 });
const waterMat = new THREE.MeshStandardMaterial({ color:"#477f91", roughness:0.32, metalness:0.12 });

function box(parent: THREE.Object3D, x:number,y:number,z:number,w:number,h:number,d:number, material:THREE.Material, cast=true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
  mesh.position.set(x,y+h/2,z); mesh.castShadow=cast; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
function cylinderBetween(parent:THREE.Object3D,a:THREE.Vector3,b:THREE.Vector3,r:number,material:THREE.Material) {
  const delta = new THREE.Vector3().subVectors(b,a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),8),material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
  parent.add(mesh); return mesh;
}

// The first milestone uses a clearly illustrative local scene, not surveyed GIS geometry.
const ground = new THREE.Mesh(new THREE.PlaneGeometry(360,360), grass);
ground.rotation.x=-Math.PI/2; ground.position.y=-0.08; ground.receiveShadow=true; scene.add(ground);

// Mississippi river along the west side of the scene.
const river = new THREE.Mesh(new THREE.PlaneGeometry(72,360), waterMat);
river.rotation.x=-Math.PI/2; river.position.set(-118,0.02,0); scene.add(river);
for(let i=0;i<22;i++){
  const ripple = new THREE.Mesh(new THREE.BoxGeometry(0.4,0.025,5+Math.random()*9),new THREE.MeshStandardMaterial({color:"#83b1b8",transparent:true,opacity:0.28}));
  ripple.position.set(-145+Math.random()*54,0.06,-165+Math.random()*330); scene.add(ripple);
}

// Street grid and broad riverfront promenade.
for(let z=-150;z<=150;z+=30){
  box(scene,-18,-0.01,z,190,0.08,10,asphalt,false);
  box(scene,-18,0.04,z-4.1,190,0.025,0.18,roadLine,false);
  box(scene,-18,0.04,z+4.1,190,0.025,0.18,roadLine,false);
}
for(let x=-90;x<=90;x+=30){
  box(scene,x,0,0,9,0.07,320,asphalt,false);
  box(scene,x-3.7,0.04,0,0.16,0.025,320,roadLine,false);
  box(scene,x+3.7,0.04,0,0.16,0.025,320,roadLine,false);
}
box(scene,-72,0.03,0,13,0.08,330,sidewalk,false);
box(scene,-65,0.08,0,3,0.09,330,mat("#d5c9aa"),false);
box(scene,-52,0.03,0,3,0.08,330,mat("#c5b9a0"),false);

// Bridges span the river; simplified landmarks are intentionally interpretive.
const bridge = new THREE.Group(); scene.add(bridge);
box(bridge,-112,7,22,88,1.4,7,dark);
for(const x of [-148,-128,-108,-88,-68]){
  box(bridge,x,8.4,22,1.1,23,1.1,cream);
  cylinderBetween(bridge,new THREE.Vector3(x,20,22),new THREE.Vector3(x+10,8.8,22),0.22,cream);
}
for(const x of [-140,-120,-100,-80]){
  cylinderBetween(bridge,new THREE.Vector3(x,8.8,18.5),new THREE.Vector3(x,8.8,25.5),0.18,cream);
}

function makeBuilding(x:number,z:number,w:number,d:number,h:number, material:THREE.Material, seed:number) {
  const group=new THREE.Group(); group.position.set(x,0,z); scene.add(group);
  box(group,0,0,0,w,h,d,material);
  const floors=Math.max(2,Math.floor(h/3.6));
  for(let f=0;f<floors;f++){
    for(let px=-w/2+1.4;px<w/2-0.8;px+=2.8){
      box(group,px,1.3+f*3.6,d/2+0.015,1.1,1.65,0.08,glass,false);
    }
  }
  if(seed%3===0) box(group,0,h,0,w*0.72,1.2,d*0.72,dark);
  return group;
}
const palette=[brick,cream,mat("#9aaba6"),mat("#c7a47f"),mat("#6f8186"),mat("#d4c6ad")];
let seed=17;
for(let z=-140;z<=140;z+=22){
  for(let x=-8;x<=100;x+=22){
    if(Math.abs(z)<28 && x<42) continue;
    seed=(seed*9301+49297)%233280;
    const height=10+(seed/233280)*34;
    makeBuilding(x,z,12+(seed%5),12+(seed%7),height,palette[seed%palette.length],seed);
  }
}
// Downtown signature silhouette and a few recognizable city-inspired destinations.
const pyramid=makeBuilding(66,-68,28,25,42,mat("#8e9b9c"),4);
box(pyramid,0,42,0,25,2,22,dark);
const bass=makeBuilding(12,12,20,16,18,brick,3);
box(bass,0,18,0,21,1.1,17,cream);
const plaza=new THREE.Mesh(new THREE.CircleGeometry(8,32),mat("#b8a98b"));
plaza.rotation.x=-Math.PI/2; plaza.position.set(-24,0.07,12); scene.add(plaza);
for(let i=0;i<8;i++){
 const tree=new THREE.Group(); tree.position.set(-24+Math.cos(i*Math.PI/4)*12,0,-4+Math.sin(i*Math.PI/4)*12); scene.add(tree);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,3,7),mat("#6f513c")); trunk.position.y=1.5; tree.add(trunk);
 const crown=new THREE.Mesh(new THREE.SphereGeometry(2.1,8,7),mat("#4d7959")); crown.position.y=4; tree.add(crown);
}
function sign(text:string,x:number,z:number,color="#f6e7c9"){
 const c=document.createElement("canvas"); c.width=512;c.height=128;
 const ctx=c.getContext("2d")!;ctx.fillStyle="#20323a";ctx.fillRect(0,0,512,128);
 ctx.fillStyle=color;ctx.font="bold 48px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(text,256,65);
 const texture=new THREE.CanvasTexture(c);
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true}));
 sprite.position.set(x,13,z);sprite.scale.set(19,4.8,1);scene.add(sprite);
}
sign("DOWNTOWN",14,-24); sign("RIVERFRONT",-74,-42); sign("THE PYRAMID",66,-88); sign("BEALE STREET",42,38);

// Bicycle and rider model.
const bike=new THREE.Group(); scene.add(bike);
const wheelMat=new THREE.MeshStandardMaterial({color:"#202a2d",roughness:0.72});
const rimMat=new THREE.MeshStandardMaterial({color:"#d4d9d5",metalness:0.65,roughness:0.3});
const wheels:THREE.Group[]=[];
function makeWheel(z:number){
 const wheel=new THREE.Group();wheel.position.set(0,0.72,z);bike.add(wheel);
 const tire=new THREE.Mesh(new THREE.TorusGeometry(0.72,0.075,8,28),wheelMat);wheel.add(tire);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(0.61,0.025,6,24),rimMat);wheel.add(rim);
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6; cylinderBetween(wheel,new THREE.Vector3(0,0,0),new THREE.Vector3(Math.cos(a)*.61,Math.sin(a)*.61,0),.012,rimMat);
 }
 wheels.push(wheel);return wheel;
}
makeWheel(1.15);makeWheel(-1.05);
const frame=mat("#e6a34f",0.45);
const rear=new THREE.Vector3(0,.72,-1.05),front=new THREE.Vector3(0,.72,1.15),crank=new THREE.Vector3(0,.72,-.08),seat=new THREE.Vector3(0,1.55,-.42),handle=new THREE.Vector3(0,1.48,.92);
cylinderBetween(bike,rear,crank,.055,frame);cylinderBetween(bike,crank,front,.055,frame);
cylinderBetween(bike,rear,seat,.055,frame);cylinderBetween(bike,seat,crank,.055,frame);
cylinderBetween(bike,seat,handle,.055,frame);cylinderBetween(bike,handle,front,.055,frame);
cylinderBetween(bike,seat,new THREE.Vector3(0,1.7,-.65),.08,dark);
cylinderBetween(bike,handle,new THREE.Vector3(0,1.58,1.02),.055,dark);
const riderBody=new THREE.Mesh(new THREE.CapsuleGeometry(.28,.68,4,8),mat("#e7eee8"));
riderBody.position.set(0,2.05,-.35);riderBody.rotation.x=-.35;bike.add(riderBody);
const helmet=new THREE.Mesh(new THREE.SphereGeometry(.27,12,10),mat("#e6a34f"));
helmet.position.set(0,2.52,.02);bike.add(helmet);
bike.position.set(-34,0,4);

const keys=new Set<string>();
addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();keys.add(e.key.toLowerCase());});
addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
addEventListener("blur",()=>keys.clear());
let velocity=0, yaw=0, distance=0, last=performance.now(), recording:MediaRecorder|null=null, chunks:BlobPart[]=[];
const clock=new THREE.Clock();
const cameraTarget=new THREE.Vector3();
const cameraPosition=new THREE.Vector3();
function notify(message:string){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2800);}
function resetRide(){bike.position.set(-34,0,4);bike.rotation.y=0;velocity=0;yaw=0;distance=0;updateHud();}
document.querySelector("#reset-ride")!.addEventListener("click",resetRide);
function updateHud(){
 speedEl.textContent=String(Math.round(Math.abs(velocity)*2.237));
 distanceEl.textContent=(distance/1609.34).toFixed(2);
 const dirs=["N","NE","E","SE","S","SW","W","NW"];
 headingEl.textContent=dirs[Math.round(((yaw%(Math.PI*2)+Math.PI*2)%(Math.PI*2))/(Math.PI/4))%8];
}
function animate(now:number){
 requestAnimationFrame(animate);
 const dt=Math.min((now-last)/1000,.04);last=now;
 const forward=keys.has("w")||keys.has("arrowup"),back=keys.has("s")||keys.has("arrowdown");
 const left=keys.has("a")||keys.has("arrowleft"),right=keys.has("d")||keys.has("arrowright");
 const braking=keys.has("shift");
 if(forward)velocity=Math.min(velocity+dt*5.5,13);
 else if(back)velocity=Math.max(velocity-dt*8,-3.2);
 else velocity*=Math.pow(.94,dt*60);
 if(braking)velocity*=Math.pow(.82,dt*60);
 const steer=(left?1:0)-(right?1:0);
 yaw+=steer*dt*(0.65+Math.min(Math.abs(velocity)/8,1.1))*(velocity<0?-1:1);
 bike.rotation.y=yaw;
 bike.position.x+=Math.sin(yaw)*velocity*dt;
 bike.position.z+=Math.cos(yaw)*velocity*dt;
 distance+=Math.abs(velocity*dt);
 wheels.forEach(w=>w.rotation.x-=velocity*dt/.72);
 // Keep the rider within the rideable district; the river and blocks are visual boundaries for now.
 bike.position.x=THREE.MathUtils.clamp(bike.position.x,-58,108);
 bike.position.z=THREE.MathUtils.clamp(bike.position.z,-155,155);
 cameraTarget.set(bike.position.x,1.2,bike.position.z);
 const behind=new THREE.Vector3(-Math.sin(yaw)*9,5.4,-Math.cos(yaw)*9);
 cameraPosition.copy(bike.position).add(behind);
 camera.position.lerp(cameraPosition,1-Math.pow(.001,dt));
 camera.lookAt(cameraTarget);
 if(Math.floor(now/150)!==Math.floor((now-dt*1000)/150))updateHud();
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);

recordButton.addEventListener("click",()=>{
 if(recording){
  recording.stop();return;
 }
 if(!("MediaRecorder" in window) || !canvas.captureStream){
  notify("Video recording is not supported by this browser.");return;
 }
 const stream=canvas.captureStream(30);
 const mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));
 try{
  chunks=[];
  recording=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
  recording.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recording.onstop=()=>{
   const blob=new Blob(chunks,{type:recording?.mimeType||"video/webm"});
   const url=URL.createObjectURL(blob),a=document.createElement("a");
   a.href=url;a.download="memphis-bike-city-ride.webm";a.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
   stream.getTracks().forEach(t=>t.stop());recording=null;
   recordButton.classList.remove("is-recording");recordButton.innerHTML="<span></span> RECORD";
   recordNote.textContent="Capture your ride as a WebM video.";
   notify("Your ride video has been saved.");
  };
  recording.start(500);
  recordButton.classList.add("is-recording");recordButton.innerHTML="<span></span> STOP & SAVE";
  recordNote.textContent="Recording your ride…";
  notify("Recording started. Ride on!");
 }catch(error){notify("Could not start recording in this browser.");console.error(error);}
});

addEventListener("resize",()=>{
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
});
updateHud();
