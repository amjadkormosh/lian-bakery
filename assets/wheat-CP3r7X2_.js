import{f as e,g as t,h as n,i as r,l as i,o as a,r as o,s,t as c}from"./three.module-DZVv1ZDz.js";var{sin:l,cos:u,PI:d,exp:f,hypot:p}=Math;function m(e){return()=>(e=1664525*e+0x3c6ef35f>>>0)/4294967296}var h=`
  attribute vec4 root;
  attribute vec4 pose;
  attribute float tone;
  varying vec3 gold;
  varying float heightInScene;
  uniform float nearEar;
  uniform float growth;
  void main(){
    float y=position.y;
    float twist=pose.z;
    float curvature=pose.y;
    if(nearEar < .5)curvature+=max(0.,y-.62)*.65*sin(root.x);
    
    float halfTurn=curvature*y*.5;
    float mid=pose.x+halfTurn;
    float angle=mid+halfTurn;
    // Offset the emergence of adjacent stalks while keeping their roots fixed.
    float delay=.12*(1.+sin(root.x*.021))+.14*fract(root.z*.35);
    float lengthScale=mix(.21,1.,smoothstep(delay,delay+.62,growth));
    float reach=root.w*lengthScale*y*(abs(halfTurn)<.001?1.:sin(halfTurn)/halfTurn);
    float c=cos(angle), s=sin(angle);
    float u=cos(twist),v=sin(twist);
    mat3 basis=mat3(vec3(c*u,-s*u,v), vec3(s,c,0.),vec3(-c*v,s*v,u));
    vec3 p=root.xyz+vec3(sin(mid),cos(mid),0.)*reach;
    p+=basis*vec3(position.x,0.,position.z)*root.w*lengthScale;
    vec3 n=normalize(basis*normal);
    vec3 L=normalize(vec3(-.52,.82,.74));
    float diffuse=max(0.,dot(n,L));
    float shine=pow(max(0.,dot(n,normalize(L+vec3(0.,0.,1.)))),16.);
    float back=pow(max(0.,1.-abs(n.z)),2.);
    float shade=tone+diffuse*.38+.08*back;
    vec3 base=mix(vec3(.42,.155,.038),vec3(.955,.61,.207),smoothstep(.39,1.03,shade));
    base=mix(base,vec3(1.,.94,.763),smoothstep(.94,1.39,shade));
    base+=shine*vec3(.23,.26,.23);
    gold=mix(vec3(1.,.973,.906),base,pose.w);
    heightInScene=p.y;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,g=`
  varying vec3 gold;
  varying float heightInScene;
  uniform float nearEar;
  uniform vec2 mist;
  void main(){
    float strength=mix(smoothstep(mist.x,mist.y,heightInScene),1.,nearEar);
    gl_FragColor=vec4(mix(vec3(1.,.97255,.90588),gold,strength),1.);
  }`;function _(e,n,c){let _=function(e){let t=m(e?17:89),n=[],i=[],a=[];function o(e,t,r){let o=n.length/3;for(let s=0;s<=e;s++)for(let c=0;c<t;c++){let[l,u,f,p]=r(s/e,c*2*d/t);if(n.push(l,u,f),a.push(p),!s)continue;let m=o+(s-1)*t+c,h=o+(s-1)*t+(c+1)%t;i.push(m,m+t,h,h,m+t,h+t)}}let c=e?.495:.762,p=e?.0058:.0067;o(16,e?12:5,(e,t)=>{let n=p*(1-.61*e);return[n*u(t),e,n*l(t),.82+.04*u(t*4)]});let h=e?13:8,g=(.965-c)/h,_=g*(e?1.95:1.92),v=g*(e?.34:.365);for(let n=0;n<h;n++)for(let r=0;r<(e?4:2);r++){let i=r%2?-1:1,a=r<2?1:-1,s=n/h,p=(1-.36*s**3)*(.91+.14*t()),m=_*p,y=v*p,b=c+g*(n+r%2*.41+(r>1?.17:0)),x=.32-.105*s+.15*t(),S=i*v*.23,C=a*v*(e?.72:.18),w=t()*.195-.117;o(e?14:4,e?16:5,(t,n)=>{let r=y*(.015+Math.max(0,l(d*t))**.76*(1.36-.75*t)),o=u(n),s=l(n),c=e?f(-36*(o+.14)**2)*Math.max(0,s):0,p=e?.035*l(9*n+t*1.6):0;return[S+i*m*x*t+r*o,b+m*t-i*r*o*x,C+a*y*.54*t+r*(.88*s-.18*c+p),.42+.55*Math.sqrt(t)+w+2*p-.14*c-.13*Math.max(0,-i*o)]});let T=S+i*m*x,E=b+m,D=C+a*y*.54,O=m*(.87+t()*1.13),k=.14+t()*.27,A=e?.00128:.0022;o(e?6:2,3,(e,t)=>{let n=A*(1-.92*e);return[T+i*O*(k*e+.049*l(e*d))+n*u(t),E+O*e,D+n*l(t)+n*e*3,.97+.19*e]})}if(!e)for(let e of[-1,1])o(7,4,(t,n)=>{let r=.015*l(d*t);return[e*(.18*t*t+.13*t)+r*u(n),.28+.08*e+.57*t-.34*t*t-r*e*u(n),.04*t+r*.48*l(n),.58+.28*t]});let y=new s;return y.setIndex(i),y.setAttribute(`position`,new r(n,3)),y.setAttribute(`tone`,new r(a,1)),y.computeVertexNormals(),y}(n),v=new a(new Float32Array(e.length*4),4),y=new a(new Float32Array(e.length*4),4);y.setUsage(o),_.instanceCount=e.length,_.setAttribute(`root`,v),_.setAttribute(`pose`,y);let b=new t({vertexShader:h,fragmentShader:g,side:2,uniforms:{nearEar:{value:+!!n},mist:{value:c},growth:{value:1}}}),x=new i(_,b);return x.frustumCulled=!1,e.forEach((e,t)=>{v.setXYZW(t,e.x,e.y,e.z,e.length),e.bend=0,e.speed=0;let n=e.angle+e.curve*.44;e.tx=e.x+.88*e.length*l(n),e.ty=e.y+.88*e.length*u(n)}),{mesh:x,update:function(t,r,i,a,o,s,c){n||(b.uniforms.growth.value=c);for(let c=0;c<e.length;c++){let d=e[c],m=.72*l(t*1.28-d.x/(110*o))+.28*l(2.02*t+d.phase),h=n?d.length*.51:Math.max(72,145*o),g=i.x-d.tx,_=i.y-d.ty,v=p(g,_),b=i.active?f(-2.4*(v/h)**2):0,x=m*(n?.036:.19),S=d.angle+d.curve*.82;x+=b*(g*u(S)-_*l(S))/h*(n?1.12:2.7);for(let e of a){let r=d.tx-e.x,i=p(r,d.ty-e.y),a=t-e.t-i/(540*o);a<0||(x+=Math.sign(r||1)*l(a*11)*f(-a*4-i/(330*o))*(n?.55:1.55))}d.speed+=((n?105:84)*(x-d.bend)-12*d.speed)*r,d.bend+=d.speed*r;let C=s?0:d.bend,w=s?0:m*.11+C*.51+b*.54;y.setXYZW(c,d.angle,d.curve+C,d.roll+w,d.color)}y.needsUpdate=!0},dispose(){_.dispose(),b.dispose()}}}function v(t,r){let i=t.parentElement,a=document.createElement(`canvas`),o=a.getContext(`webgl2`,{antialias:!0,alpha:!0,powerPreference:`low-power`}),s=o?new c({canvas:a,context:o,alpha:!0,antialias:!0}):null,f=new n,p=new e(0,1,1,0,1,1500);p.position.z=800;let h={x:0,y:0,active:!1},g=[],v=[],y,b,x,S=!1,C,w=0,T=0,E,D,O=+!!r,k=O;function A(){if(O===1||!E)return;let e=t.getBoundingClientRect().bottom-D-E;k=Math.max(k,Math.min(1,(innerHeight-e+E*.26)/(E*.65)))}function j(){for(let e of v)f.remove(e.mesh),e.dispose();v=[]}function M(){let e=t.clientWidth,n=t.clientHeight;if(!e||!n||e===y&&n===b)return;y=e,b=n;let r=function(e,t){let n=m(129),r=e>=1050,i=e<700,a=r?e/1512:i?Math.min(e/390,1.16):1,o=r?80*a:i?9:0,s=r?209*a:i?108:135,c=[],u=[],d=Math.round(e/(r?3.8*a:i?2.4:3.05));for(let t=0;t<d;t++){let r=t/d,i=n()*(e+s)-s*.5,a=o-s*(.09+n()*.19),u=s*(.56+n()*.57+.06*l(i/73)+.025*l(i/19)+.045*r),f=(n()-.5)*.98,p=(n()-.5)*1.72+.13*l(i/47);c.push({x:i,y:a,z:r*110,length:u,angle:f,curve:p,roll:n()*2.2-1.1,color:.28+r*.57+n()*.105,phase:n()*6.28})}let f=r?a:i?.42*a:Math.min(.81,e/1e3),p=r?0:i?-30*a:-45,h=r?-116*a:i?-50*a:-78,g=r?0:i?48:0,_=r?300*a:i?Math.min(.53*e,252)-5:286;for(let r of[1,-1]){let i=r>0?p:e-h,a=r>0?g:_;for(let[e,o,s,c,l]of[[-65,383,413,.43,.43],[-63,367,382,.56,.49],[-65,357,370,.73,.54]])u.push({x:i+e*f*r,y:t-a-o*f,z:200+u.length*36,length:s*f,angle:c*r,curve:l*r,phase:n()*6.28,roll:n()*.66-.33,color:.97})}return{ears:u,stalks:c,mist:[o,o+.73*s],scale:a,depth:s}}(e,n);x=r.scale,s?(E=r.depth,D=r.mist[0],A(),j(),s.setPixelRatio(Math.min(2.25,Math.max(1.65,devicePixelRatio),Math.sqrt(36e5/(e*n)))),s.setSize(e,n,!1),p.right=e,p.top=n,p.updateProjectionMatrix(),v=[_(r.stalks,!1,r.mist),_(r.ears,!0,r.mist)],v.forEach(e=>f.add(e.mesh)),P()):function(e,t,n,r){let i=e.getContext(`2d`);if(i){e.width=2*t,e.height=2*n,i.setTransform(2,0,0,-2,0,n*2);for(let e of[r.stalks,r.ears]){let n=e===r.ears;for(let t of e){let e=n?.495:.762,r=n?13:8,a=(.965-e)/r,o=e=>{let n=t.angle+t.curve*e,r=t.length/t.curve;return[t.x+r*(u(t.angle)-u(n)),t.y+r*(l(n)-l(t.angle)),n]};i.globalAlpha=t.color,i.strokeStyle=`#c18438`,i.lineWidth=t.length*.006,i.beginPath();for(let e=0;e<=18;e++){let[t,n]=o(e/18);i.lineTo(t,n)}i.stroke();for(let n=0;n<r*2;n++){let[s,c,l]=o(e+n*a/2),u=a*t.length*(1-.26*(n/(r*2))**3);i.save(),i.translate(s,c),i.rotate(-l+(n%2?.4:-.4));let f=i.createLinearGradient(-u*.35,0,u*.35,0);f.addColorStop(0,`#ab5512`),f.addColorStop(.6,`#ffdb8f`),f.addColorStop(1,`#d08927`),i.fillStyle=f,i.beginPath(),i.ellipse(0,u*.8,u*.35,u,0,0,2*d),i.fill(),i.lineWidth=u*.046,i.beginPath(),i.moveTo(0,u*1.6),i.lineTo(0,u*3.85),i.stroke(),i.restore()}}if(!n){i.globalAlpha=1;let e=i.createLinearGradient(0,r.mist[0],0,r.mist[1]);e.addColorStop(0,`#fff8e7`),e.addColorStop(1,`#fff8e700`),i.fillStyle=e,i.fillRect(0,0,t,r.mist[1])}}}}(a,e,n,r)}function N(e){r||(C=requestAnimationFrame(N));let t=Math.max(0,Math.min(.05,(e-T)/1e3));for(O=Math.min(k,O+Math.max(0,e-T)/970),T=e,w+=t;g.length&&w-g[0].t>2.2;)g.shift();for(let e of v)e.update(w,t,h,g,x,r,O);s.render(f,p)}function P(){cancelAnimationFrame(C),S&&!document.hidden&&s&&!o.isContextLost()&&v.length&&(T=performance.now(),C=requestAnimationFrame(N))}function F(e){let n=t.getBoundingClientRect();h.active=!0,h.x=e.clientX-n.left,h.y=n.bottom-e.clientY}function I(){h.active=!1}let L=[[document,`visibilitychange`,P],[a,`webglcontextlost`,P],[a,`webglcontextrestored`,P]];s&&!r&&L.push([window,`scroll`,A],[window,`resize`,A],[i,`pointermove`,F],[i,`pointerdown`,function(e){e.target.closest(`a,button`)||(F(e),g.length>=4&&g.shift(),g.push({x:h.x,y:h.y,t:w}))}],[i,`pointerup`,function(e){e.pointerType!==`mouse`&&I()}],[i,`pointercancel`,I],[i,`pointerleave`,I],[window,`blur`,I]);for(let[e,t,n]of L)e.addEventListener(t,n,{passive:!0});t.append(a);let R=new IntersectionObserver(([e])=>{(S=e.isIntersecting)||I(),P()}),z=new ResizeObserver(M);return z.observe(t),R.observe(t),M(),()=>{cancelAnimationFrame(C),R.disconnect(),z.disconnect();for(let[e,t,n]of L)e.removeEventListener(t,n);j(),s?.dispose(),a.remove()}}export{v as plant};