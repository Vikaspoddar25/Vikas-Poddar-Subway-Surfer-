function buildCity(T,canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.08,150)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
 scene.background=new T.Color(0x71ceff);scene.fog=new T.Fog(0xffe3bf,24,90)
 scene.add(new T.HemisphereLight(0xfffaff,0xffcfbc,1.46))
 const sun=new T.DirectionalLight(0xffefd0,1.91);sun.position.set(-6,9,5);scene.add(sun)
 const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,12,9),tube=new T.CylinderGeometry(.5,.5,1,16),mat=new T.MeshStandardMaterial({roughness:.76})
 const blocks=group(scene,0,0,0)
 const streets=[cube,ball,tube].map((geo,i)=>{let m=new T.InstancedMesh(geo,mat,i?1600:5500);m.frustumCulled=false;blocks.add(m);return m})

 const paint=new T.MeshStandardMaterial({roughness:.24,metalness:.32})
 const brass=new T.MeshStandardMaterial({roughness:.27,metalness:.61})
 const moving=[cube,ball,tube,cube,ball,tube].map((geo,i)=>{
 const mesh=new T.InstancedMesh(geo,i<3?mat:i===5?brass:paint,640)
 mesh.frustumCulled=false;mesh.layers.enable(1);scene.add(mesh);return mesh})
 let bank=moving,blockIndex=-Infinity
 const obj=new T.Object3D(),col=new T.Color(),pi=Math.PI
 function put(X,y,z,w,h,d,color,type=0,rx=0,ry=0,rz=0){
 const shiny=bank===moving&&[0xda3631,glass,gold,green,0xe53c31,0xffa300,0xffe347,0xe92728].includes(color)
 let m=bank[type+(shiny?3:0)];obj.position.set(X,y,z);obj.scale.set(w,h,d);obj.rotation.set(rx,ry,rz);obj.updateMatrix()
 m.setMatrixAt(m.count,obj.matrix);m.setColorAt(m.count++,col.set(color))}
 const cream=0xffe2ad,rose=0xd75b49,gold=0xffad19,ink=0x211d32,glass=0x16485f,green=0x148467
 const signs=['JOHARI JEWELS','PINK CITY CHAI','JAIPUR PRINTS','MITHAI BHANDAR','LASSI HOUSE','BAPU BAZAAR']
 const signMaps=signs.map((name,i)=>{
 let cv=document.createElement('canvas');cv.width=512;cv.height=128
 let b=cv.getContext('2d')
 b.fillStyle=['#862324','#165050','#a5351f'][i%3];b.fillRect(0,0,512,128)
 b.strokeStyle='#ffdb83';b.lineWidth=6;b.strokeRect(7,7,498,114)
 b.font='bold 53px serif';b.textAlign='center';b.fillStyle='#fff1ca';b.fillText(name,256,82,460)
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshBasicMaterial({map,side:T.DoubleSide})})
 const boards=Array.from({length:20},()=>{let m=new T.Mesh(new T.PlaneGeometry(3.6,.89),signMaps[0]);blocks.add(m);return m})
 let signed=0,clock=0
 function walker(X,z,n){
 let c=[0xe84543,0x098d89,0xfab222,0x724daa,0xf35893,0x2e6ab6][n%6],tone=0xb56b41
 let step=Math.sin(clock*6+n*23)
 if(n%2===0){
 for(let q of [-1,1])put(X+q*.062,1.784,z+.156,.037,.032,.025,ink,1)
 put(X,1.689,z+.159,.076,.017,.034,0x763730,1)}
 else put(X,1.762,z+.104,.329,.303,.22,ink,1)
 put(X,.187,z,.76,.021,.6,0x91634c,1)
 put(X,1.36,z,.47,.7,.32,c,1)
 put(X,1.76,z,.32,.41,.35,tone,1)
 put(X,1.9,z,.37,.21,.38,n%3?ink:0xf05223,1)
 if(n%2){put(X,1.07,z,.51,.59,.379,c,2);put(X,1.43,z+.145,.114,.56,.07,cream,0,0,0,.51)}
 for(let s of [-1,1]){
 put(X+s*.112,.647,z+s*step*.151,.174,.899,.206,n%2?cream:ink,2,s*step*.39)
 put(X+s*.115,.25,z+s*step*.317,.19,.151,.285,ink,1)
 put(X+s*.249,1.25,z-s*step*.13,.13,.592,.143,c,2,-s*step*.51)
 put(X+s*.25,.976,z-s*step*.272,.13,.193,.14,tone,1)}
 }
 function car(X,z){
 const red=0xda3631
 put(X,.022,z,2.47,.04,4.45,0x5e4350,1)
 put(X,.78,z,2.06,.79,3.99,red)
 put(X,1.2,z-.22,1.95,1.39,3.31,glass,1)
 put(X,1.78,z-.25,1.7,.26,2.18,red,1)
 for(let q of [-1,1]){
 put(X+q*.81,1.478,z+.819,.099,.878,.121,red,0,-.56)
 put(X+q*.974,1.33,z-.36,.09,.761,.105,ink)}
 put(X,1.255,z+1.343,1.57,.042,.057,ink)
 put(X,1.116,z+1.285,2.034,.348,1.514,red,1)
 put(X,.644,z+2.009,1.91,.21,.082,ink);put(X,.72,z+2.058,.536,.174,.045,cream)
 for(let s of [-1,1]){
 put(X+s*.743,.93,z+2.02,.47,.21,.113,0xfff9d0,1)
 put(X+s*1.028,1.298,z+.66,.305,.156,.194,red,1)
 for(let h of [-1,1]){put(X+s*.99,.394,z+h*1.26,.78,.29,.78,ink,2,0,0,pi/2);put(X+s*1.14,.394,z+h*1.26,.443,.038,.443,0xc9caca,2,0,0,pi/2)}}
 }
 function bike(X,z){
 put(X,.03,z,1.1,.04,2.45,0x574050,1)
 for(let s of [-1,1]){
 put(X,.399,z+s*.785,.8,.217,.8,ink,2,0,0,pi/2)
 put(X,.399,z+s*.785,.5,.231,.5,0xb3c1cf,2,0,0,pi/2)
 put(X+s*.24,.75,z+.043,.228,.762,.277,ink,2,-.27)
 put(X+s*.299,1.37,z+.32,.168,.815,.178,0x1d69be,2,-1.1)
 put(X+s*.104,.764,z+.678,.067,.817,.069,cream,2,-.29)}
 put(X,.857,z,.52,.54,1.71,0x184079,1)
 put(X,1.316,z,.586,.811,.386,0x1d69be,1)
 put(X,1.881,z+.078,.494,.52,.488,ink,1)
 put(X,1.91,z+.249,.452,.198,.196,0x618599,1)
 put(X,1.224,z+.66,.954,.066,.092,ink)
 put(X,1.055,z+.778,.411,.385,.244,0xffefb6,1)}

 function street(i,z){
 let u=(i*10%1360+1360)%1360,zone=u<130?0:u<410?1:u<710?2:u<970?3:4
 let tint=[0xde6754,0xf48563,0xf4ac63,0xe29974,0xd35747][zone],cloth=[0xea265b,0x099d9c,0xffb300,0x81389b][Math.abs(i)%4]
 let lakeRoad=u>=130&&u<=320, plaza=u<=80||u>=1340
 put(0,-.14,z,lakeRoad?11:20,.26,10.01,[0xad7773,0x756778,0xb48370,0x70687a,0x996960][zone])
 for(let s of [-1,1]){
 let edge=(a,y,d,w,h,l,c,t=0)=>put(s*a,y,z+d,w,h,l,c,t)
 edge(6.3,.08,0,3,.18,10,cream)
 if(s===1&&(plaza||lakeRoad)){
 for(let n=-4;n<=4;n+=2){edge(4.86,.12,n,.18,.24,1.97,n%4?ink:gold);edge(1.5,.003,n,.07,.01,1.1,cream)}
 if(lakeRoad){
 edge(6.7,.77,0,.24,.16,10,cream)
 for(let j=-4;j<=4;j+=2)edge(6.7,.47,j,.19,.66,.19,rose,2)
 }else{edge(18,.04,0,23,.18,10,0xe49973)
 if(i%2===0){edge(6.48,.43,0,.8,.65,.8,0xb54d35,2);edge(6.48,1,0,1.15,1.12,1.15,0x46834a,1)}
 edge(6.82,.27,0,.24,.31,10,0xb95238)}
 continue}
 for(let n=-4;n<=4;n+=2){edge(4.86,.12,n,.18,.24,1.97,n%4?ink:gold);edge(1.5,.003,n,.07,.01,1.1,cream)}
 let floors=zone===0&&s===1?5:zone===3?1:2+Math.abs(i)%2
 edge(9.5,floors*1.17+1.7,0,4,3.4+floors*2.34,10,tint)
 for(let d of [-3.75,-1.25,1.25,3.75]){
 edge(7.44,1.42,d,.2,2.8,2.08,zone===2?0x994256:0x63334a)
 edge(7.19,1.55,d-1.15,.45,3.1,.36,cream,2)
 if(d===-1.25&&z>=-70&&signed<boards.length){
 let board=boards[signed++];board.visible=true;board.material=signMaps[Math.abs(i+(s>0?2:0))%6];board.position.set(s*5.94,3.32,z);board.rotation.y=-s*1.02}
 {put(s*6.64,2.95,z+d,2,.16,2.5,cloth,0,0,0,s*.24);edge(5.7,2.55,d,.1,.37,2.48,cloth);edge(6.9,.62,d,1,1,2,0xad5136)
 for(let b=-1;b<=1;b++){
 edge(5.69,2.53,d+b*.82,.13,.37,.17,cream)
 if(i%2===0){
 edge(7.01,1.939,d+b*.599,.18,1.3,.475,b===0?gold:cloth)
 edge(6.89,1.43,d+b*.599,.1,.09,.475,cream)
 }else for(let m=0;m<3;m++)edge(6.7,1.17+m*.146,d+b*.594,.702,.139,.56,[cream,gold,cloth][m])
 }}
 for(let f=0;f<floors;f++){let y=4.36+2.34*f
 edge(7.38,y,d,.4,1.48,1.48,0xf69870);edge(7.37,y+.67,d,.42,1.42,1.5,cream,1)
 edge(7.12,y,d,.16,1.28,1.09,glass);edge(7.12,y+.6,d,.17,1.05,1.09,glass,1)
 edge(7,y,d,.12,1.38,.09,cream);edge(6.94,y-.7,d,.9,.22,1.72,cream);edge(7.0,y-.87,d,.75,.13,1.65,0xab4339);edge(7,y+.27,d,.12,.08,1.17,cream)
 }}
 for(let f=0;f<=floors;f++)edge(7.29,3.35+2.34*f,0,.9,.23,10,cream)
 let roof=3.5+2.34*floors
 if(zone===0||zone===4||i%3===0){edge(8.6,roof+.7,0,2,1.6,2,rose,2);edge(8.6,roof+1.55,0,3,2.6,3,cream,1);edge(8.6,roof+2.94,0,.2,1,.2,gold,2)}
 if(zone===3||i%4===0){edge(5.75,1.9,3,.34,3.8,.34,0x724030,2)
 for(let b=-1;b<=1;b++)edge(5.75+b*.4,4.1+b*.65,3+b,2.7,2.5,2.8,[0x216555,0x438642,0x80ad3b][b+1],1)}
 else{edge(5.42,1.98,4,.12,4,.12,ink,2);edge(5.42,4,4,.53,.8,.53,0xffdc70,2);edge(5.42,4.47,4,.72,.18,.72,ink,2)}
 }
 if(!lakeRoad&&!plaza&&i%3===0)for(let n=-8;n<=8;n++)put(n*.84,5.6+.022*n*n,z,.57,.5,.05,[gold,0xea285d,green][(n+9)%3],0,0,0,.76)
 if(!lakeRoad&&!plaza&&i%17===10){put(0,6.7,z,16,3,2,tint);put(0,8.25,z,16,.32,2.5,cream)
 for(let s of [-1,1]){put(s*5.85,3,z,2,6,2,tint);put(s*5.85,8.6,z,3,3,3,cream,1)}}
 }
 function vehicle(X,z,bus,phase){
 let w=bus?2.42:1.88,h=bus?3.15:2.05,d=bus?4.8:2.6,c=bus?0xe53c31:green
 put(X,.03,z,w+.25,.04,d+.25,0x593d50,1)
 put(X,.83,z,w,1.03,d,c);put(X,h/2+.57,z,w-.09,h-1.15,d-.1,glass)
 put(X,h,z,w+.06,.24,d+.06,bus?cream:gold)
 put(X,1.26,z,w+.02,.18,d+.02,gold)
 for(let s of [-1,1]){
 for(let a of [-1,1]){
 put(X+s*(w/2-.08),.39,z+a*d*.32,.75,.32,.75,ink,2,0,0,pi/2)
 put(X+s*w/2,.39,z+a*d*.32,.45,.08,.45,cream,2,0,0,pi/2)
 put(X+s*(w/2-.06),h/2+.59,z+a*(d/2-.06),.13,h-1.15,.13,gold)}
 put(X+s*w*.34,.87,z+d/2,.36,.28,.15,0xffffcf,1)
 put(X+s*w/2,1.74,z,.16,.29,.18,ink)}
 if(!bus){
 put(X,.327,z+d*.45,.659,.266,.66,ink,2,0,0,pi/2)
 put(X,.605,z+d*.51,.605,.395,.344,green,1)
 put(X,1.85,z+d*.5,1.785,.133,.104,gold)
 put(X,1.448,z+d*.477,.32,.32,.162,0x935637,1)
 for(let q of [-1,1])put(X+q*.845,1.58,z+d*.5,.084,.78,.102,gold)}
 put(X,.54,z+d/2,w,.17,.18,ink);put(X,.79,z+d/2,.51,.2,.09,gold)
 put(X,1.61,z+d/2,.07,.63,.04,ink)
 }
 function pickup(X,z,k,time){
 if(k===6)return car(X,z);if(k===7)return bike(X,z);if(k===3||k===5)return vehicle(X,z,k===5,time)
 if(k===0){let r=time*.004+z*.1
 put(X,1,z,.72,.16,.72,0xffa300,2,pi/2,0,r)
 put(X,1,z,.55,.18,.55,0xffe347,2,pi/2,0,r);return}
 if(k===4){for(let a of [-1,1]){put(X+a*.32,1,z,.28,.75,.3,0xff264e);put(X+a*.32,1.42,z,.28,.21,.3,0xa4ffff)}put(X,.64,z,.92,.27,.3,0xff264e);return}
 let y=k===1?.68:1.81
 for(let a of [-1,1])put(X+a*1.05,y/2,z,.14,y,.2,ink)
 put(X,y,z,2.4,.58,.25,0xe92728)
 for(let n=-2;n<=2;n++)put(X+n*.45,y,z+.14,.21,.6,.04,cream,0,0,0,-.44)
 for(let a of [-1,1])put(X+a*.2,y+.63,z,.66,.16,.21,gold,0,0,0,a*(k===1?-.62:.62))
 }
 function group(p,X,y,z){let m=new T.Group();p.add(m);m.position.set(X,y,z);return m}
 function shape(p,X,y,z,w,h,d,color,geo=ball){
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.79}));p.add(m);m.position.set(X,y,z);m.scale.set(w,h,d);return m}
  // Elliptical cross-sections along the boot or hand, with a separate welt and heel.
 function loft(parent,rows,tint,axis='z'){
 const xyz=[],tri=[],N=16
 for(let [i,[z,r,low,high]] of rows.entries())for(let n=0;n<N;n++){
 let theta=2*pi*n/N,X=r*Math.cos(theta),Y=low+(high-low)*(.5+.5*Math.sin(theta))
 xyz.push(X,...(axis==='z'?[Y,z]:[-z,Y]))
 let a=i*N+n,b=i*N+(n+1)%N
 if(i)tri.push(a-N,b-N,a,b-N,b,a)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(tri);geo.computeVertexNormals()
 const m=shape(parent,0,0,0,1,1,1,tint,geo);m.material.side=T.DoubleSide;return m}
 function boot(p,s){
 let leather=loft(p,[[-.087,.001,-.076,.031],[-.076,.053,-.105,.078],[-.035,.069,-.108,.098],[.022,.071,-.107,.095],[.058,.069,-.105,.052],[.09,.071,-.106,-.008],[.132,.079,-.109,-.035],[.19,.074,-.108,-.05],[.236,.059,-.102,-.054],[.257,.032,-.093,-.062],[.262,.001,-.075,-.074]],0x99512a)
 leather.material.roughness=.49
 loft(p,[[-.09,.001,-.117,-.098],[-.079,.055,-.12,-.097],[-.035,.072,-.121,-.099],[.06,.071,-.117,-.098],[.139,.082,-.125,-.101],[.199,.076,-.124,-.1],[.244,.057,-.116,-.092],[.265,.01,-.095,-.086]],0x3b221b)
 shape(p,0,-.127,-.027,.124,.03,.102,0x38221b,cube)
 shape(p,s*.066,.009,-.009,.009,.127,.078,0x45251d,cube)
 }
 function hand(parent,s){
 let palm=group(parent,0,-.295,0)
 palm.rotation.z=-s*.085;palm.rotation.y=s*.19
 loft(palm,[[0,.038,-.039,.043],[.048,.039,-.049,.046],[.097,.043,-.061,.054],[.13,.039,-.059,.055],[.144,.025,-.042,.039]],skin,'y')
 for(let n=0;n<4;n++){
 let z=.039-.027*n,h=[.063,.069,.064,.05][n]
 let finger=group(palm,-s*.008,-.116,z)
 finger.rotation.z=-s*.44
 shape(finger,0,-h*.41,0,.031,h*1.32,.029,skin)
 shape(finger,-s*.019,-h*.85,0,.055,.03,.027,0x94523c)
 shape(finger,-s*.043,-h*.6,0,.026,.048,.026,skin)}
 let thumb=shape(palm,-s*.037,-.086,.039,.042,.099,.044,0xa76345)
 thumb.rotation.z=-s*.6;thumb.rotation.x=.23}

 const root=group(scene,0,0,0),body=group(root,0,1,0),head=group(body,0,.955,.049),limbs=[]
 body.scale.set(1.035,1.08,1)
 const skin=0xb4704c,blinkAmount={value:0}
 const photo=new T.TextureLoader().load('vikas-atlas.png',()=>{photo.ready=true;menuShot()})
 photo.colorSpace=T.SRGBColorSpace;photo.anisotropy=4
 const identity=new T.TextureLoader().load('vikas-close.png',menuShot);identity.colorSpace=T.SRGBColorSpace;identity.anisotropy=4;const ownMap={value:photo},useOwn={value:0}
 window.fitFace=im=>{
 if(ownMap.value!==photo)ownMap.value.dispose()
 useOwn.value=im?1:0;ownMap.value=im?new T.Texture(im):photo
 if(im){ownMap.value.colorSpace=T.SRGBColorSpace;ownMap.value.needsUpdate=true}menuShot()}
 const fabric=new T.MeshStandardMaterial({map:photo,roughness:.9,side:T.DoubleSide,color:0xdddddd,emissiveMap:photo,emissive:0x646464})
 // Projection coordinates are in the 1024 x 1536 front/rear atlas.
 function tailor(parent,rows,front,back){
 const pts=[],uv=[],idx=[]
 for(const side of [1,-1]){
 const start=pts.length/3
 rows.forEach(([y,w,d,line,span,fx=front,bx=back,by=line,bw=span],j)=>{
 for(let n=0;n<=32;n++){
 const a=pi*(n/32-.5),x=Math.sin(a)
 pts.push(side*w*x,y,side*d*Math.cos(a))
 uv.push(((side===1?fx:bx)+(side===1?span:bw)*x)/1024,1-(side===1?line:by)/1536)
 let i=start+j*33+n
 if(j&&n)idx.push(i-34,i,i-33,i-34,i-1,i)
 }})}
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 parent.add(new T.Mesh(geo,fabric))}
 tailor(body,[[-.089,.243,.161,789,130],[.017,.254,.167,713,131],[.047,.25,.166,699,131],[.097,.25,.166,661,131],[.111,.272,.18,650,134],[.15,.275,.18,624,135],[.238,.259,.174,562,129],[.431,.285,.193,459,130],[.572,.302,.18,380,138],[.67,.296,.155,326,151],[.705,.226,.13,303,105],[.759,.119,.112,277,56],[.795,.092,.103,255,45],[.89,.083,.089,222,41]],273,766)
 shape(body,0,-.032,0,.488,.24,.328,0x302d30)
 // Horizontal profile from chin through temples to the swept crown.
 const sections=[[253,2,80,78,0],[248,21,95,46,0],[237,36,105,4,0],[218,52,105,-56,0],[196,60,100,-87,0],[170,64,99,-101,0],[149,67,96,-109,0],[126,74,102,-112,0],[109,81,110,-109,-3],[89,80,108,-99,-4],[71,74,97,-86,-5],[55,60,75,-69,-6],[44,40,49,-43,0],[38,20,31,-23,14],[36,1,6,4,19]]
 const pts=[],uv=[],tri=[]
 const bump=(x,y,w,h)=>Math.exp(-((x/w)**2+(y/h)**2))
 for(let face of [1,-1]){
 const start=pts.length/3
 for(let i=0;i<=112;i++){
 let t=i/112*(sections.length-1),k=Math.min(sections.length-2,Math.floor(t))
 const [line,r,f,b,shift]=sections[k].map((v,l)=>v+(sections[k+1][l]-v)*(t-k))
 for(let n=0;n<=80;n++){
 const a=(n/80-.5)*pi,u=Math.sin(a),v=Math.cos(a),x=r*u,ax=Math.abs(x),y=line
 let z=(f+b)/2+face*(f-b)*.5*Math.pow(v,.84)
 if(face===1)z+=v*(21*bump(x,y-177,12,10)+14*bump(x,y-158,9,23)+6*bump(ax-12,y-180,7,5)-6*bump(ax-27,y-150,13,7)+8*bump(ax-34,y-172,19,14)+8*bump(x,y-200,32,10)+5*bump(x,y-233,20,13)+12*bump(x+30,y-109,41,22))
 // Match the high tousled crown and the forehead-to-chin contour.
 const hair=Math.max(0,Math.min(1,(149-y)/63))
 const wave=hair*(1.3*Math.sin(x*.23+y*.06)+1.3*Math.cos(x*.54+y*.16))
 pts.push((face*x+shift+wave)*.00179,(155-y+wave)*.00156,(z-16+wave+face*hair*5*v)*.00168)
 const fy=y<149?550-(149-y)*3.88:550+(y-149)*5.36
 const fx=668+x*(4.88-1.55*hair)-hair*66+shift
 if(face===1)uv.push(fx/1254,1-fy/1254)
 else uv.push((767+x*.84)/1024,1-(51+(y-36)*.865)/1536)
 let h=start+i*81+n
 if(i&&n)tri.push(h-82,h,h-81,h-82,h-1,h)
 }}}
 const sculpt=new T.BufferGeometry()
 sculpt.setAttribute('position',new T.Float32BufferAttribute(pts,3));sculpt.setAttribute('uv',new T.Float32BufferAttribute(uv,2));sculpt.setIndex(tri);sculpt.computeVertexNormals()
 const complexion=fabric.clone();complexion.map=complexion.emissiveMap=identity;complexion.color.set(0xbababa);complexion.emissive.set(0xa6a6a6)
 complexion.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{ownMap,useOwn,lid:blinkAmount})
 shader.fragmentShader='uniform sampler2D ownMap;uniform float useOwn,lid;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 vec2 px=vec2((vMapUv.x*1254.-668.)/4.88,((1.-vMapUv.y)*1254.-550.)/5.36);
 float blink=lid*(1.-smoothstep(8.,16.,abs(abs(px.x)-28.)))*(1.-smoothstep(1.,6.,abs(px.y)));
 vec2 coord=vMapUv-vec2(0.,blink*sign(px.y)*.016);
 vec4 base=texture2D(map,coord);
 if(useOwn>.5){vec2 custom=vec2(.5,.6)-vec2(-px.x,px.y)/196.;
 base=mix(base,texture2D(ownMap,custom),(1.-smoothstep(53.,65.,abs(px.x)))*smoothstep(-32.,-15.,px.y)*(1.-smoothstep(81.,97.,px.y)));}
 diffuseColor*=base;`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=base.rgb;')
 }
 sculpt.addGroup(0,tri.length/2,0);sculpt.addGroup(tri.length/2,tri.length/2,1)
 head.add(new T.Mesh(sculpt,[complexion,fabric]))
 root.name='Vikas Poddar';head.name='Head';body.name='Torso'
 for(let s of [-1,1]){
 shape(head,s*.119,-.035,.009,.029,.068,.041,skin)
 let thigh=group(body,s*.13,0,0),knee=group(thigh,0,-.477,0),arm=group(body,s*.293,.61,0),elbow=group(arm,0,-.368,0)
 tailor(thigh,[[-.51,.096,.112,1090,38],[-.438,.098,.115,1038,39],[-.25,.117,.14,890,52],[-.1,.13,.155,790,59],[.021,.116,.144,714,57]],270+s*80,767-s*81)
 shape(knee,0,0,0,.193,.22,.224,0x242225)
 tailor(knee,[[-.421,.079,.092,1355,27],[-.395,.081,.093,1340,28],[-.33,.088,.1,1300,31],[-.2,.094,.11,1210,41],[-.12,.091,.102,1150,43],[0,.096,.113,1070,44]],267+s*92,767-s*98)
 let ankle=group(knee,0,-.408,0)
 boot(ankle,s)
 shape(arm,0,0,0,.162,.141,.176,0x26252a)
 tailor(arm,[[-.39,.069,.081,568,31,269+s*181,766-s*181],[-.3,.076,.093,505,32,269+s*177,766-s*178],[-.134,.087,.102,410,28,273+s*171,766-s*169],[.019,.077,.085,355,19,273+s*151,766-s*149],[.068,.031,.048,327,12,273+s*133,766-s*133]],0,0)
 shape(elbow,0,0,0,.14,.156,.162,0x232327)
 tailor(elbow,[[-.315,.051,.062,762,20,268+s*191,766-s*187],[-.243,.056,.072,718,21],[-.213,.065,.078,698,24],[-.095,.072,.085,624,29],[0,.069,.081,568,28,269+s*181,766-s*181]],269+s*192,766-s*190)
 hand(elbow,s)
 for(let [name,joint] of Object.entries({ankle,thigh,knee,arm,elbow}))joint.name=(s<0?'Right ':'Left ')+name
 limbs.push({ankle,thigh,knee,arm,elbow,s})}
  // Painted sandstone details on stepped, projecting palace bays
 function palace(lake){
 const base=group(scene,lake?20:15,0,0)
 base.rotation.y=lake?-.25:-.37
 const surface=new Map()
 function bay(n,y,height,width,depth,windows,dome){
 let key=[height,width,windows,dome].join()
 if(!surface.has(key)){
 const cv=document.createElement('canvas'),px=96
 cv.width=width*px;cv.height=height*px
 const b=cv.getContext('2d'),w=cv.width,h=cv.height
 let shade=b.createLinearGradient(0,0,w,0)
 let colors=lake?['#bd6c34','#ffcf73','#ffc268','#c47937']:['#a93830','#f99067','#f07056','#aa3d32']
 colors.forEach((c,i)=>shade.addColorStop(i/3,c))
 function rect(x,y,W,H,c){b.fillStyle=c;b.fillRect(x,y,W,H)}
 const ivory='#ffe8b5',red=lake?'#9b5123':'#922f27'
 rect(0,0,w,h,shade)
 for(let i=0;i<1200;i++)rect(Math.random()*w,Math.random()*h,3,2,'#4c162210')
 function arch(x,y,r,ht,c){
 b.fillStyle=c;b.beginPath();b.moveTo(x-r,y);b.lineTo(x-r,y-ht)
 b.bezierCurveTo(x-r,y-ht-r*.74,x-r*.26,y-ht-r*.79,x,y-ht-r*1.25)
 b.bezierCurveTo(x+r*.26,y-ht-r*.79,x+r,y-ht-r*.74,x+r,y-ht)
 b.lineTo(x+r,y);b.fill()}
 let ww=w/windows
 for(let k=0;k<windows;k++){
 let x=ww*(k+.5),r=Math.min(ww*.385,h*.26),bot=h*.81,ht=h*.53-r*.63
 arch(x,bot,r,ht,ivory);arch(x,bot,r*.91,ht,red);arch(x,bot,r*.77,ht,ivory);arch(x,bot,r*.67,ht,'#482339')
 arch(x,bot,r*.59,ht*.9,lake?'#36232c':'#723c39')
 if(!lake)for(let j=-2;j<=2;j++)rect(x+r*j*.22,bot-ht,r*.055,ht,'#e9956c')
 rect(x-r,bot,2*r,5,ivory)
 for(let j=-3;j<=3;j++){b.fillStyle=ivory;b.beginPath();b.arc(x+j*r*.27,h*.902,3,0,2*pi);b.fill()}
 }
 for(let pos of [0,.075,.845,.95])rect(0,h*pos,w,4,ivory)
 rect(0,0,w,h*.047,'#56152c77')
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 surface.set(key,new T.MeshBasicMaterial({map:tex,fog:false}))}
 let front=new T.Mesh(new T.PlaneGeometry(width,height),surface.get(key));front.position.set(n,y+height/2,depth+.02);base.add(front)
 function block(x,Y,z,w,h,d,col,geo=cube){
 let m=shape(base,x,Y,z,w,h,d,col,geo);m.material.fog=false;return m}
 block(n,y+height/2,depth-1.6,width,height,3.2,lake?0xc38339:0xc94d3a)
 block(n,y+height,depth-1.46,width+.1,.13,3.53,0xffdf99)
 if(dome){
 let top=y+height
 block(n,top+.1,depth-width*.46,width*.98,width*.73,width*.98,lake?0xd47739:0xe8563e,ball)
 block(n,top+width*.53,depth-.86,.115,.6,.115,gold,tube)
 block(n,top+width*.69,depth-.86,.22,.27,.22,gold,ball)}
 }
 if(lake){
 bay(0,0,3.7,24,0,18,false)
 for(let s of [-1,1]){
 bay(s*12,0,4.3,3,1.2,2,false);bay(s*12,4.3,1.9,2.6,1.2,2,true)
 bay(s*6,3.7,1.55,2.2,0,2,true)}
 bay(0,3.7,2.15,4.4,.15,3,true)
 }else{
 for(let i=-6;i<=6;i++){
 const levels=5-Math.floor(Math.abs(i)/2.1)
 for(let j=0;j<levels;j++)bay(i*1.68,j*2.45,2.45,1.68,(i%2===0?.56:0)-j*.21,j===0?1:2,j===levels-1)}
 }
 return base}
 const hawa=palace(false),jal=palace(true);hawa.scale.x=.88;hawa.position.x=13.3;jal.scale.x=.92;jal.position.x=18.6
 const reflection=jal.clone();reflection.scale.y=-.71;scene.add(reflection)
 reflection.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.42;m.material.color.multiply(new T.Color(0x79c5dd))}})
 let waterCanvas=document.createElement('canvas');waterCanvas.width=waterCanvas.height=512
 let wc=waterCanvas.getContext('2d');wc.fillStyle='#409fba';wc.fillRect(0,0,512,512)
 for(let k=0;k<1350;k++){wc.fillStyle=k%2?'#a2edff80':'#26678655';wc.fillRect(Math.random()*512,Math.random()*512,Math.random()*44,1.8)}
 let waves=new T.CanvasTexture(waterCanvas);waves.wrapS=waves.wrapT=T.RepeatWrapping;waves.repeat.set(5,8);waves.colorSpace=T.SRGBColorSpace
 let water=new T.Mesh(new T.PlaneGeometry(95,210),new T.MeshBasicMaterial({map:waves,transparent:true,opacity:.72,depthWrite:false}));water.rotation.x=-pi/2;water.renderOrder=3;scene.add(water)
 let stride=0,last=0

 let width,height
 const rim=new T.DirectionalLight(0xffcb80,1.42);rim.position.set(5,3,-7);scene.add(rim)
 const sky=document.createElement('canvas');sky.width=8;sky.height=512
 const ctx=sky.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,185)
 gradient.addColorStop(0,'#44baff');gradient.addColorStop(.77,'#ffefd0');gradient.addColorStop(1,'#ffbd91');ctx.fillStyle=gradient;ctx.fillRect(0,0,8,512)
 const skyTex=new T.CanvasTexture(sky);skyTex.colorSpace=T.SRGBColorSpace;scene.background=skyTex
 function decal(w,d,y){
 let c=document.createElement('canvas');c.width=c.height=128
 let a=c.getContext('2d'),g=a.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#270f23b5');g.addColorStop(.54,'#32153770');g.addColorStop(1,'#30132b00')
 a.fillStyle=g;a.fillRect(0,0,128,128)
 let mesh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}))
 mesh.rotation.x=-pi/2;mesh.position.y=y;scene.add(mesh);return mesh}
 const shadow=decal(2.15,2.9,.024)
 const stone=document.createElement('canvas');stone.width=stone.height=512
 let a=stone.getContext('2d')
 for(let r=0;r<16;r++)for(let k=-1;k<8;k++){
 let u=k*64+(r%2)*32,v=r*32
 a.fillStyle='rgba(75,27,52,.22)';a.fillRect(u,v,64,1);a.fillRect(u,v,1,32)
 a.fillStyle='rgba(255,230,191,'+(.035+Math.random()*.135)+')';a.fillRect(u+1,v+1,63,31)}
 let sh=a.createLinearGradient(0,0,512,0);sh.addColorStop(0,'#34194688');sh.addColorStop(.26,'#31144600');sh.addColorStop(.77,'#31144600');sh.addColorStop(1,'#31144666');a.fillStyle=sh;a.fillRect(0,0,512,512)
 let paving=new T.CanvasTexture(stone);paving.colorSpace=T.SRGBColorSpace;paving.wrapT=T.RepeatWrapping;paving.repeat.y=10
 let road=new T.Mesh(new T.PlaneGeometry(9.6,100),new T.MeshBasicMaterial({map:paving,transparent:true,depthWrite:false}));road.rotation.x=-pi/2;road.position.set(0,0,-40);scene.add(road)
 const ridge=new T.MeshStandardMaterial({color:0xb5bbc9,fog:false})
 for(let n=-6;n<=6;n++){let hill=new T.Mesh(ball,ridge);hill.scale.set(38,10+8*Math.abs(Math.sin(n*4)),25);hill.position.set(n*12,-1,-97);scene.add(hill)}
 

 // Only reflect moving objects. The static street never enters the mirror pass.
 const below=cam.clone(),mirror=new T.WebGLRenderTarget(256,384)
 root.traverse(o=>o.layers.enable(1))
 scene.children.forEach(o=>{if(o.isLight)o.layers.enable(1)})
 const wet=new T.Mesh(road.geometry,new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{surface:{value:mirror.texture},stone:{value:paving},shift:{value:0}},
 vertexShader:`varying vec4 clip; varying vec2 st;
 void main(){st=uv;clip=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clip;}`,
 fragmentShader:`uniform sampler2D surface,stone;uniform float shift;varying vec4 clip;varying vec2 st;
 void main(){
 vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;
 float grit=texture2D(stone,vec2(st.x,st.y*10.+shift)).a;
 vec4 c=texture2D(surface,uv+vec2(0.,.006*(grit-.11)));
 gl_FragColor=vec4(c.rgb/max(.01,c.a),c.a*(.38-.28*grit)*(1.-smoothstep(.21,.54,st.y)));
 #include <colorspace_fragment>
 }`
 }))
 wet.rotation.copy(road.rotation);wet.position.set(0,.002,-40);wet.renderOrder=1;shadow.renderOrder=2;scene.add(wet)
 const target=new T.WebGLRenderTarget(1,1),post=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const blur=new T.ShaderMaterial({uniforms:{frameTex:{value:target.texture},power:{value:0}},
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D frameTex;uniform float power;varying vec2 st;
 void main(){vec2 ray=st-vec2(.5,.64);vec2 stepUV=ray*power*.011*smoothstep(.24,.56,length(ray))*smoothstep(.09,.26,abs(ray.x)+max(0.,ray.y)*.45);
 vec3 sum=vec3(0.);
 for(int i=0;i<7;i++)sum+=texture2D(frameTex,st-stepUV*float(i)).rgb;
 gl_FragColor=vec4(sum/7.,1.);
 #include <colorspace_fragment>
 }`})
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),blur))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function menuShot(){
 if(!identity.image||!photo.image||!document.getElementById('world').hidden)return
 const previous=scene.background,vis=scene.children.map(v=>v.visible)
 scene.children.forEach(v=>v.visible=v===root||!!v.isLight)
 scene.background=null
 const pose=[]
 root.traverse(v=>{if(v.isGroup){pose.push([v,v.position.clone(),v.quaternion.clone()]);v.rotation.set(0,0,0)}})
 root.position.set(0,0,0);body.position.set(0,1.095,0)
 for(let {s,arm,elbow,thigh,ankle} of limbs){arm.rotation.z=s*.104;elbow.rotation.x=-.185;thigh.rotation.z=s*.077;ankle.rotation.y=s*.16;ankle.rotation.x=.083}
 const preview=new T.OrthographicCamera(-.66,.66,1.3,-1.3,.1,20)
 preview.position.set(0,1.165,6);root.rotation.y=-.15;head.rotation.y=.15
 renderer.setSize(420,826,false);renderer.render(scene,preview)
 const img=document.querySelector('main img');img.src=canvas.toDataURL();img.style.clipPath='none';img.style.transform='translateX(-50%)'
 for(let [v,p,q] of pose){v.position.copy(p);v.quaternion.copy(q)}
 scene.children.forEach((v,i)=>v.visible=vis[i]);scene.background=previous;width=0
 }
 return function draw(now){
 if(width!==W||height!==H){width=W;height=H;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
 for(let m of bank)m.count=0
 let r=dist%1360
 hawa.visible=r<73||r>1320;hawa.position.z=(r>1320?r-1360:r)-55
 water.visible=r>40&&r<345;water.position.set(54.8,-.13,r-225)
 waves.offset.x=now*.000009
 jal.visible=reflection.visible=r>127&&r<277
 jal.position.z=reflection.position.z=r-260
 clock=now/1000
 const blink=Math.max(.08,Math.min(1,Math.abs(clock%3.3-1.8)*13))
 blinkAmount.value=dist<14?0:1-blink
 const first=Math.floor(dist/10)
 if(first!==blockIndex){
 blockIndex=first;bank=streets;for(const m of streets)m.count=0
 signed=0;for(let b of boards)b.visible=false
 for(let i=first-1;i<first+10;i++)street(i,(first-i)*10)
 for(const m of streets){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 bank=moving
 }
 blocks.position.z=dist-first*10
 for(let s of [-1,1])for(let n=0;n<12;n++){
 let v=(n*5.8+Math.sin(n*13.77)*1.42+clock*(n%2?1.24:-1.1)-dist+68000+(s>0?2:0))%68-4
 walker(s*(5.27+(n%2)*.48),-v,n+(s>0?3:0))}
 for(let [a,l,k] of items)if(k>=0&&a-dist<90&&a-dist>-5)pickup(l*3,dist-a,k,now)
 if(dist<.56)stride=0;let delta=Math.max(0,Math.min(.055,(now-last)*.001));last=now
 stride+=delta*(9.32+Math.min(2.17,dist/440))
 let jump=Math.sin(j*pi/.8),turn=Math.min(1,Math.max(0,(dist-10)/7)),p=stride%(2*pi)
 root.position.set(3*x,jump*2.04,0)
 root.rotation.y=pi*turn*turn*(3-2*turn)-lean*.26
 // One cycle per foot, starting at heel contact. Periodic cubic interpolation
 // keeps velocity continuous through support, toe off, recovery and reach.
 const mix=(a,b,t)=>a+(b-a)*t
 function cycle(keys,q){
 let n=keys.length,f=q*n/(2*pi),i=Math.floor(f),t=f-i
 let a=keys[(i+n-1)%n],b=keys[i%n],c=keys[(i+1)%n],d=keys[(i+2)%n]
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))}
 const duck=Math.max(0,Math.min(1,slide*8,(.65-slide)*8))
 const run=(1-duck)*(1-jump)
 body.position.y=mix(1.08-.031*Math.cos(2*p-1.21)*run,.45,duck)
 body.position.x=.021*Math.cos(p)*run
 body.rotation.x=mix(.133+jump*.2+.024*Math.sin(2*p-.5)*run,-1.09,duck)
 body.rotation.z=lean*.29*(2*turn-1)*(1-duck)+.038*Math.cos(p+.4)*run
 body.rotation.y=-.143*Math.cos(p+.24)*run
 head.rotation.x=-.14-.017*Math.sin(2*p-.45)+.079*(1-turn)
 head.rotation.z=-body.rotation.z*.68
 head.rotation.y=-body.rotation.y*.79-.16*lean-.05*(1-turn)
 for(let {s,thigh,knee,arm,elbow,ankle} of limbs){
 let q=p+(s<0?pi:0)
 let hip=cycle([-.54,-.27,.12,.31,-.08,-.78,-1.09,-.91],q)
 let bend=cycle([.345,.605,.395,.81,1.63,1.91,1.39,.64],q)
 thigh.rotation.x=mix(mix(hip,-.91+s*.54,jump),-1.42,duck)
 thigh.rotation.z=s*(.018-.035*Math.cos(q))+.085*Math.sin(p+.15)*run-.21*lean*run*Math.sin(q)
 knee.rotation.x=mix(mix(bend,.84+s*.27,jump),.17,duck)
 ankle.rotation.x=cycle([.045,-.375,-.22,-.117,-.247,-.22,-.143,.156],q)*run
 arm.rotation.x=mix(.34+.83*Math.cos(q+.50)-.07*Math.sin(q*2),.86,duck)
 arm.rotation.z=s*(.115+.061*Math.cos(q+.4)+.46*Math.max(0,-s*lean)*run+.23*jump)
 arm.rotation.y=-s*(.255-.165*Math.cos(q+.6))
 elbow.rotation.x=-1.37+.31*Math.cos(q+.18)}
 // Ground the lower sole through stance, then release it for flight.
 if(!slide&&!j){
 root.updateMatrixWorld(true)
 let low=Infinity
 for(let {ankle} of limbs)for(let [z,y] of [[-.074,-.142],[.135,-.125],[.235,-.115]]){
 let pt=new T.Vector3(0,y,z).applyMatrix4(ankle.matrixWorld)
 low=Math.min(low,pt.y)}
 let support=.5+.5*Math.cos(2*p-1.25)
 body.position.y-=low*support*support+Math.min(0,low)*(1-support*support)
 }
 shadow.position.x=3*x;shadow.material.opacity=1-jump*.58;paving.offset.y=-dist/10
 let back=Math.max(5.7,3.65/cam.aspect),heightCam=back*.59
 const view=Math.max(0,Math.min(1,(r-1320)/40),Math.min(1,(52-r)/29),Math.min(1,(r-132)/28,(251-r)/46))
 const yaw=view*(cam.aspect<.73?.145:.095)
 cam.position.set(x*(cam.aspect<.7?2.33:1.56)-back*Math.tan(yaw),heightCam+.23*jump+.52*view,back)
 cam.zoom=1-.215*view;cam.updateProjectionMatrix();cam.rotation.order='YXZ';cam.rotation.y=-yaw;cam.rotation.x=-.22+.047*view
 for(let m of bank){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 if(dist<14&&photo.ready){
 let f=Math.max(0,Math.min(1,(dist-3)/11));f=f*f*(3-2*f)
 cam.position.lerp(new T.Vector3(3*x-.18,1.83,4.45),1-f)
 cam.rotation.y=mix(-.033,cam.rotation.y,f)
 cam.rotation.x=mix(-.091,cam.rotation.x,f)
 cam.zoom=mix(1.0,cam.zoom,f);cam.updateProjectionMatrix()}
 cam.rotation.z=reduced.matches?0:-lean*.032
 below.copy(cam);below.layers.set(1);below.position.y*=-1;below.rotation.x*=-1;below.rotation.z*=-1
 mirror.setSize(Math.min(640,Math.ceil(W*.65)),Math.min(640,Math.ceil(H*.65)))
 wet.material.uniforms.shift.value=paving.offset.y
 scene.background=null;renderer.setRenderTarget(mirror);renderer.render(scene,below);scene.background=skyTex
 const rush=reduced.matches?0:Math.max(Math.min(.45,Math.max(0,(dist-440)/2000)),Math.min(1,magnet*3,Math.max(0,(8-magnet)*8)))
 if(rush>.01){
 target.setSize(canvas.width,canvas.height);blur.uniforms.power.value=rush
 renderer.setRenderTarget(target);renderer.render(scene,cam)
 renderer.setRenderTarget(null);renderer.render(post,lens)
 }else{renderer.setRenderTarget(null);renderer.render(scene,cam)}
 }}
