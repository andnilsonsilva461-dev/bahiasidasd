/* Grafismos 3D sobre o site (Three.js): triângulos, paralelogramos, semitrapézios e o símbolo A,
   extrudados, com fotos nas faces. Flutuam nas bordas, se movem com a rolagem e reagem ao mouse. */
(function(){
  if(!window.THREE||!window.Site||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var T=THREE,R;
  try{R=new T.WebGLRenderer({alpha:true,antialias:true})}catch(e){return}
  R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.setClearColor(0x000000,0);
  var cv=R.domElement;cv.id="g3d";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,60);cam.position.z=15;
  sc.add(new T.HemisphereLight(0xFFF7EA,0x3A4E34,.9));
  var dl=new T.DirectionalLight(0xFFF7EA,1.05);dl.position.set(4,6,8);sc.add(dl);

  /* formas (mesmas do manual da marca) */
  var A=[[1095,214],[1375,214],[1760,1002],[1442,1002],[1573,732],[1092,732],[957,1002],[817,1002],[1145,343]].map(function(p){return[(p[0]-1288.5)/394,-(p[1]-608)/394]});
  var SH={tri:[[0,1],[.92,-.8],[-.92,-.8]],par:[[-.56,.5],[1,.5],[.56,-.5],[-1,-.5]],trz:[[-1,.5],[1,.5],[.24,-.5],[-1,-.5]],half:[[0,1],[.92,-.8],[0,-.8]],A:A};
  function shape(pts){var s=new T.Shape();pts.forEach(function(p,i){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])});s.closePath();return s}

  /* fotos viram texturas leves (480x600) */
  var TX=Site.IMG.map(function(src){var c=document.createElement("canvas");c.width=480;c.height=600;var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;
    var im=new Image();im.onload=function(){c.getContext("2d").drawImage(im,0,0,480,600);t.needsUpdate=true};im.src=src;return t});

  function make(type,img,side,op){
    var g=new T.ExtrudeGeometry(shape(SH[type]),{depth:.07,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:1});
    g.computeBoundingBox();var bb=g.boundingBox,p=g.attributes.position,uv=g.attributes.uv;
    for(var i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-bb.min.x)/(bb.max.x-bb.min.x),(p.getY(i)-bb.min.y)/(bb.max.y-bb.min.y));
    g.center();
    var mo=op<1?{transparent:true,opacity:op,depthWrite:false}:{};
    return new T.Mesh(g,[new T.MeshStandardMaterial(Object.assign({map:TX[img%TX.length],roughness:.55,metalness:.05},mo)),new T.MeshStandardMaterial(Object.assign({color:side,roughness:.6},mo))]);
  }
  /* tipo, foto, lado (-1 esquerda, 1 direita), escala, velocidade, cor da lateral */
  /* poucas formas: 3 nas laterais (opacas) e 3 no meio (translúcidas, para não atrapalhar a leitura)
     tipo, foto, lado, escala, velocidade, cor da lateral, posição x (só no meio), opacidade */
  var defs=[["A",4,-1,1,1.1,0x3A4E34,null,1],["A",2,1,.9,.8,0x836C5D,null,1],["A",7,-1,.78,.9,0x6B8470,null,1],["A",3,1,.7,.75,0x23321F,null,1],["A",6,-1,.62,.7,0x836C5D,null,1],["A",1,1,.66,.85,0x3A4E34,null,1],["A",5,-1,.5,.6,0x6B8470,-.42,.5],["A",0,1,.46,.6,0x23321F,.42,.45]];
  var seed=7,rnd=function(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
  var items=defs.map(function(d,i){var m=make(d[0],d[1],d[5],d[7]);sc.add(m);
    return{m:m,side:d[2],s:d[3],sp:.0036*d[4],z:-2.5+rnd()*5,ex:d[6]!=null?d[6]:(d[2]<0?1.02:.8)+rnd()*.15,b:rnd()*40,dr:.03+rnd()*.05,rx:(rnd()-.5)*2,ry:(rnd()-.5)*2.4}});

  var HH=1,HW=1,K=1;
  function size(){var w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();
    HH=Math.tan(T.MathUtils.degToRad(cam.fov/2))*cam.position.z;HW=HH*cam.aspect;K=Math.min(1,Math.max(.5,w/1280));
    items.forEach(function(o){o.m.scale.setScalar(o.s*K*(o.side>0?1.25:1.1))})}
  addEventListener("resize",size);size();

  var sy=scrollY,vel=0,mx=0,my=0;
  addEventListener("pointermove",function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  function loop(t){
    requestAnimationFrame(loop);
    var y=scrollY;vel+=((y-sy)-vel)*.12;sy=y;var time=t*.001,range=2*HH+7;
    items.forEach(function(o){
      var py=((o.b-y*o.sp*1.0+time*o.dr)%range+range)%range-range/2,k=(cam.position.z-o.z)/cam.position.z;
      o.m.position.set(o.side*HW*k*o.ex+mx*o.z*.14,py-my*.12,o.z);
      o.m.rotation.x+=o.rx*.004+vel*.0007;o.m.rotation.y+=o.ry*.004+vel*.0009+mx*.0005;o.m.rotation.z=Math.sin(time*.3+o.b)*.28;
    });
    R.render(sc,cam);
  }
  requestAnimationFrame(loop);
  setTimeout(function(){cv.classList.add("on")},5000);   /* entra depois da abertura */
})();
