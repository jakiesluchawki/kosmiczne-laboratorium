import{p as $}from"./globeSurface-BCCV98vm.js";import{p as e0,m as F,l as t0,u as B,f as I,o as Y,d as W,a as V}from"./space-Dqz5602P.js";import{u as J,v as K,aA as n0,m as o0,T as a0}from"./paint-mPotXIeq.js";const E=0,P=1,o=2,Q=3,U=4,D=5,v=6,S=7,p=8,Z=9,N=10,r0=11,k={x:(t,n,e)=>[e,t,n],y:(t,n,e)=>[n,e,t],z:(t,n,e)=>[t,n,e]},q=(t,n)=>Math.abs(t)<1e-8?0:Math.sign(t)*Math.abs(t)**n;function j(t){const n=[],e=[];function c(s,[i,d,h],u,m,f=28,x=1){t&&(f=Math.max(8,Math.round(f/8)*4));const R=n.length/8,A=m.map(([y,g,z=g,T=0,,,w=0])=>Array.from({length:f},(_,b)=>{const M=2*Math.PI*b/f,C=q(Math.cos(M),x),L=q(Math.sin(M),x),[O,X,G]=k[s](C*g+w,L*z+T,y);return e0(i+O,d+X,h+G)}));for(const[y,g]of A.entries()){const[z,T,,,w=u,_=1]=m[y];for(let b=0;b<f;b++){const M=g[b],C=F(A[Math.min(y+1,A.length-1)][b],A[Math.max(y-1,0)][b]),L=F(g[(b+1)%f],g[(b+f-1)%f]),O=T===0||!t0(L)?k[s](0,0,z>m[0][0]?1:-1):Object.values(B(I(L,C)));if(n.push(M.x,M.y,M.z,...O,w,_),!y)continue;const X=R+(y-1)*f,G=X+b,H=X+(b+1)%f;e.push(G,H,H+f,G,H+f,G+f)}}}function r(s,i,d=o,h=[1,1],u=8){t&&(u=4);const m=Array.from({length:u+1},(f,x)=>{const R=x===u?0:Math.sin(x*Math.PI/u)*i;return[-Math.cos(x*Math.PI/u)*i*h[1],R,R*h[0]]});c("y",s,d,m,u*2)}function a(s,i,d,h,u){if(t){c("z",s,u,[[-h,0],[-h,i,d],[h,i,d],[h,0]],8,.1);return}c("z",s,u,[[-h,0],[-h,i*.98,d*.98],[-h*.8,i,d],[h*.8,i,d],[h,i*.98,d*.98],[h,0]],16,.15)}return{shell:c,bead:r,tile:a,done:()=>({vertices:new Float32Array(n),indices:new Uint16Array(e)})}}function s0(t=!1){const{shell:n,bead:e,done:c}=j(t);n("z",[0,0,0],o,[[-.046,.8,v],[-.077,.814,o],[-.091,.848,p],[-.087,.914,o],[-.068,.94,o],[-.039,.953,v],[-.026,.948,o],[.026,.948,P],[.039,.953,o],[.068,.94,v],[.087,.914,o],[.09,.89,p],[.086,.848,P],[.077,.814,o],[.046,.8,p],[.031,.801,v],[-.031,.801,S],[-.046,.8,v]].map(([a,l,s])=>[a,l,l,0,s]),96);for(let a=0;a<16;a++){const l=Math.PI*a/8,s=.878*Math.cos(l),i=.878*Math.sin(l);if(a%2===0){const d=a%4===0?.107:.079;e([s,i,.019],d,o,[1,1.56]),e([s,i,.126],d*.72,S,[1,1.18])}else t||e([s,i,.086],.026,p)}return c()}function i0(t=!1){const{shell:n,bead:e,done:c}=j(t);n("z",[0,0,0],P,[[-.86,0],[-.81,.117,.088,0,o],[-.735,.179,.139],[-.71,.192,.148,0,o],[-.52,.262,.19,0,E],[-.19,.333,.222,0,E,.82],[-.133,.347,.229,0,o],[-.015,.36,.225],[.18,.37,.209],[.26,.37,.2,0,E],[.36,.357,.191],[.444,.33,.173,0,P,.68],[.47,.286,.147,0,v],[.47,0]],36,.84),n("y",[0,.122,-.267],P,[[0,.38,.245],[.07,.392,.261],[.1,.381,.267,0,o],[.124,.358,.244],[.135,.34,.229,0,o],[.17,.302,.208,0,D],[.22,.237,.179,0,D],[.257,.16,.135,0,D],[.29,.061,.058,0,D],[.295,0,0,0,D]],36),n("z",[0,.189,0],E,[[-.032,0],[.03,.047,.061],[.34,.064,.043],[.388,.064,.042,0,o],[.435,.05,.035],[.45,0]],16,.45),e([0,.233,.324],.021);for(const r of[-1,1]){const a=[[.115,.122,.52,-.131,P,.48],[.275,.091,.449,-.03,E,.58],[.39,.066,.358,.058,E,.75],[.44,.061,.33,.079,E],[.749,.044,.194,.234,E],[.774,.042,.183,.245,o],[.924,.035,.109,.32,U],[.989,.021,.051,.365,U],[1,0,0,.38,U]];if(r<0){const l=a.map(([s,i,d,h,,u],m)=>{var f;return[-s,i,d,h,((f=a[m+1])==null?void 0:f[4])??U,u]}).reverse();n("x",[0,-.015,0],E,l,24,.64)}else n("x",[0,-.015,0],E,a,24,.64);e([r*.482,.039,.306],.022),e([r*.712,.025,.343],.015),e([r*.471,.039,-.012],.016),n("z",[r*.206,-.015,0],P,[[-.39,0],[-.27,.086],[-.13,.14],[.03,.182],[.115,.2,void 0,0,E],[.205,.212,void 0,0,E],[.226,.215,void 0,0,o],[.39,.205],[.47,.19],[.488,.187,void 0,0,v],[.5,.175,void 0,0,o],[.55,.172,void 0,0,o],[.577,.166,void 0,0,p],[.585,.149,void 0,0,o],[.583,.138,void 0,0,v],[.562,.125,void 0,0,v,.35],[.54,.092,void 0,0,v,.39],[.534,.071,void 0,0,S,.6],[.53,0,0,0,S,1]]);for(let l=0;l<3;l++)e([r*(.309-.027*l),.082,-.202-.095*l],.044,o),e([r*(.326-.027*l),.086,-.202-.095*l],.032,Q);e([r*.936,.016,.329],.021,r<0?U:Z)}return c()}function c0(t=!1){const{shell:n,bead:e,done:c}=j(t);n("z",[0,0,0],U,[[-.92,0],[-.89,.054,.047],[-.76,.13,.106],[-.732,.143,.117,0,v],[-.71,.155,.13,0,o],[-.536,.222,.187,0,E],[-.51,.231,.193,0,o],[-.38,.29,.232],[-.187,.342,.254],[.045,.361,.237],[.145,.362,.207,0,o],[.292,.354,.178],[.49,.33,.158],[.525,.315,.147,0,v],[.526,0]],36,.86),n("y",[0,.128,-.152],o,[[0,.345,.264],[.044,.358,.294,0,v],[.092,.341,.284],[.11,.335,.283,0,p],[.128,.323,.269],[.14,.303,.256,0,v],[.17,.296,.243,0,N],[.236,.257,.213,0,N],[.299,.198,.164,0,N],[.346,.115,.104,0,N],[.362,.045,.045,0,N],[.367,0,0,0,N]],40),n("y",[0,.478,-.138],o,[[-.02,0],[-.005,.074],[.02,.067],[.04,.046,void 0,0,v],[.05,.043],[.066,.018],[.151,.018]],16),e([0,.647,-.138],.047,p),n("z",[0,.166,0],o,[[.094,0],[.114,.068,.084],[.143,.071,.089,0,p],[.464,.071,.063],[.532,.068,.059,0,p],[.543,.059,.055,0,o],[.544,0]],20,.38),e([0,.25,.256],.032,p);for(const r of[-1,1]){const a=[[.17,.097,.424,.06,v,.54,-.057],[.292,.102,.382,.096,U,.58,-.019],[.38,.095,.34,.079,o,.81,-.014],[.59,.081,.235,.047,o,1,.033],[.727,.068,.18,.002,o,1,.102],[.842,.051,.14,-.066,o,1,.189],[.881,.044,.114,-.115,p,1,.251],[.899,.032,.092,-.143,v,1,.281],[.916,0,0,-.165,o,1,.294]],l=(s,i)=>{const d=r===1?s:s.map(([h,u,m,f,,x,R],A)=>{var y;return[-h,u,m,f,((y=s[A+1])==null?void 0:y[4])??i,x,R]}).reverse();n("x",[0,0,0],i,d,24,.76)};l(a,o),l(a.map(([s,i,d,h,u,m,f])=>[s,i*.824,d*.381,h+d*.649,u===o?U:u,m,f-.016]),U),l(a.map(([s,i,d,h,u,m,f])=>[s,i*.66,d*.132,h-d*.794,u===o?p:u,m,f+.012]),p),e([r*.902,.289,-.157],.089,o),e([r*.917,.319,-.176],.078,N),e([r*.49,.105,-.018],.022,p),e([r*.729,.17,-.017],.018,o);for(const[s,i,d]of[[.147,.218,.14],[.24,.216,-.008],[.24,.225,-.312]])e([r*s,i,d],.019,p);n("z",[r*.179,-.036,0],U,[[-.384,0],[-.3,.084],[-.192,.134],[.042,.193],[.082,.197,void 0,0,o],[.32,.192],[.42,.19,void 0,0,r0],[.445,.186,void 0,0,o],[.51,.179],[.545,.177,void 0,0,v],[.59,.169,void 0,0,o],[.696,.165,void 0,0,o],[.705,.169,void 0,0,v],[.733,.167,void 0,0,p],[.74,.148,void 0,0,o],[.733,.128,void 0,0,v],[.697,.11,void 0,0,v,.62],[.684,.096,void 0,0,P],[.694,.058,void 0,0,Z],[.704,0,0,0,S]],32),e([r*.18,.161,.395],.021,p)}return c()}function l0(t=!1){const{shell:n,bead:e,tile:c,done:r}=j(t);n("y",[0,-.084,0],E,[[-.369,0],[-.361,.07,.07,0,p],[-.322,.142,.142,0,o],[-.266,.205,.205,0,P],[-.225,.222,.222,0,v],[-.159,.222,.222,0,o],[-.145,.212,.212,0,p],[.145,.212,.212],[.159,.223,.223,0,p],[.225,.223,.223,0,o],[.258,.19,.19,0,v],[.288,.138,.138,0,o],[.29,0,0,0,P]]);for(const a of[-1,1]){for(let s=0;s<12;s++){const i=s*Math.PI/6;e([.22*Math.cos(i),-.084+a*.191,.22*Math.sin(i)],.016,p)}n("z",[0,-.073,.208*a],o,[[-.037,0],[-.034,.061],[.031,.061],[.034,0]],16),e([0,-.073,.234*a],.049,P),e([0,-.073,.265*a],.024,S),n("x",[a*.27,-.071,0],v,[[-.085,.046],[-.06,.07],[.06,.07,void 0,0,o],[.085,.046]],16);const l=a*.635;c([l,-.071,0],.326,.216,.019,o);for(let s=0;s<3;s++)for(let i=0;i<4;i++)c([l+(i-1.5)*.156,-.071+(s-1)*.134,0],.073,.062,.025,(i+s*3)%4?Q:D)}return n("y",[0,.23,0],o,[[-.048,.074],[.085,.074]],18),n("y",[0,.253,0],o,[[0,0],[.01,.082],[.04,.154],[.094,.224],[.139,.274],[.174,.293,.293,0,p],[.18,.292,.292,0,o],[.18,.278,.278,0,p],[.144,.242,.242,0,E],[.1,.174,.174,0,E],[.077,.1,.1,0,E,.8],[.065,0,0,0,E,.55]],36),n("y",[0,.317,0],o,[[0,.047],[.04,.047],[.062,.018],[.276,.014]],16),e([0,.586,0],.052,p),r()}const f0=`#version 300 es
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 surface;
layout(location = 2) in vec2 paint;
uniform mat3 basis;
uniform vec4 portal;
uniform vec3 glass;
out vec3 localPos;
out vec3 localN;
out vec3 normal;
flat out int pigment;
out float tone;
void main() {
  vec3 p = basis * position;
  if (portal.w >= 0.) {
    // A close hoop fills the whole lens. Use the same stereographic
    // projection as the ball, in a tile clipped to the visible opening.
    p += portal.xyz;
    float depth = mix(-p.z,length(p),portal.w);
    gl_Position = vec4(glass.xy*depth + glass.z*p.xy,
      (1. - 1.8/(1.+length(p)))*depth,depth);
  } else gl_Position = vec4(p.xy / 1.18, -.56 * p.z, 1. - .19*p.z);
  localPos = position;
  localN = surface;
  normal = basis * surface;
  tone = paint.y;
  pigment = int(paint.x + .5);
}`,u0=`#version 300 es
precision highp float;
in vec3 localPos;
in vec3 localN;
in vec3 normal;
flat in int pigment;
in float tone;
uniform sampler2D enamel;
uniform vec3 sunlight;
uniform float exposure;
uniform float thrust;
out vec4 color;

vec3 brush(vec2 p, vec2 corner) {
  return texture(enamel,corner+.25+p*.231).rgb;
}

void main() {
  int tile = pigment == 0 || pigment == 11 ? 0 : pigment == 1 || pigment == 9 || pigment == 10 ? 1 :
    pigment == 3 || pigment == 5 ? 3 : 2;
  vec2 corner = vec2(float(tile % 2),float(tile/2))*.5;
  // Sample the gouache on the hull, not the screen. The paint stays
  // attached across panel bends and around the far side of the wings.
  vec3 w = pow(abs(localN),vec3(5.));
  w /= max(.0001,w.x+w.y+w.z);
  vec3 paint = w.x * brush(localPos.zy,corner) + w.y * brush(localPos.xz,corner)
             + w.z * brush(localPos.xy,corner);
  vec3 daub = brush(localPos.xy*.72+localPos.z*vec2(.24,-.34),corner);
  float grain = dot(paint-daub,vec3(.34,.52,.14));
  float tooth = dot(paint,vec3(.31,.53,.16));
  paint *= 1.+grain*.51;
  if (pigment == 2) paint *= vec3(.87,.75,.66);
  if (pigment == 3) paint *= vec3(1.,.75,.71);
  if (pigment == 4) paint = vec3(.99,.16,.098)*(.66+tooth*.53);
  if (pigment == 6) paint *= vec3(.43,.29,.25);
  if (pigment == 8) paint = paint * .70 + vec3(.38,.34,.23);
  vec3 n = normalize(normal);
  vec3 sun = normalize(sunlight + vec3(-.32,.56,.11));
  float light = max(0.,dot(n,sun));
  float fill = .5+.5*dot(n,normalize(vec3(-.35,.8,.44)));
  float edge = pow(1.-abs(n.z),2.7);
  float glint = max(0.,dot(n,normalize(sun+vec3(0.,0.,1.))));
  vec3 ambient = vec3(.27,.29,.34) + vec3(.36,.35,.32)*fill;
  vec3 body = paint * (ambient + vec3(.54,.51,.46)*light) * tone;
  body += vec3(.024,.068,.106) * (1.-light);
  float metal = tile == 2 ? .82 : .24;
  body += vec3(1.,.85,.56) * pow(glint,26.) * (.4+tooth)*metal;
  body += edge*vec3(.19,.28,.43) * (.46 + fill);
  if (pigment == 5 || pigment == 10) {
    float cloud = smoothstep(.24,.68,n.y*.56+n.z*.20+tooth*.52+grain*.53);
    body = body*vec3(.89,1.07,.89) + cloud*vec3(.33,.31,.20);
    if (pigment == 10) body = body*vec3(.39,.91,.98) + vec3(.02,.07,.07);
    body += vec3(.46,.51,.42)*pow(max(0.,dot(n,vec3(-.43,.57,.694))),14.);
  }
  // Engine nozzles and navigation lights are lit even in Earth's shadow.
  body = mix(body * vec3(.38,.51,.73) + edge*vec3(.11,.16,.23), body, exposure);
  if (pigment == 7) {
    body = mix(vec3(1.34,.436,.041),vec3(.39,1.18,1.45),thrust) * (.48+tooth) * tone;
  }
  if (pigment == 9) body += vec3(.18,.79,.51);
  color = vec4(body + grain*.14,1.);
}`;function d0(t,n){const e=t.createVertexArray();t.bindVertexArray(e);const c=t.createBuffer(),r=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,c),t.bufferData(t.ARRAY_BUFFER,n.vertices,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,r),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n.indices,t.STATIC_DRAW);for(const a of[0,1,2])t.enableVertexAttribArray(a),t.vertexAttribPointer(a,a===2?2:3,t.FLOAT,!1,32,a*12);return{render(){t.bindVertexArray(e),t.drawElements(t.TRIANGLES,n.indices.length,t.UNSIGNED_SHORT,0)},close(){t.deleteBuffer(c),t.deleteBuffer(r),t.deleteVertexArray(e)}}}function h0(t){const n=document.createElement("canvas");n.width=n.height=448;const e=n.getContext("webgl2",{alpha:!0,depth:!0,antialias:!0});if(!e)return null;const c=$(e,f0,u0);if(!c)return null;const r=e.createTexture();if(e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D),e.getError()!==e.NO_ERROR)return e.deleteTexture(r),e.deleteProgram(c),null;e.enable(e.DEPTH_TEST);const a=e.getUniformLocation(c,"basis"),l=e.getUniformLocation(c,"sunlight"),s=e.getUniformLocation(c,"exposure"),i=e.getUniformLocation(c,"thrust"),d=e.getUniformLocation(c,"portal"),h=e.getUniformLocation(c,"glass"),u={},m={ship:i0,hoop:s0,satellite:l0,sailor:c0};return{paint(f,x,R,A,y,g,z,T,w,_){if(e.isContextLost())return!1;const b=w?y:y*1.18,M=Math.min(n.width,Math.max(64,Math.ceil(b*f.getTransform().a*1.24))),C=M<310,L=x+(C?"-small":""),O=u[L]??(u[L]=d0(e,m[x](C)));return e.viewport(0,n.height-M,M,M),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniformMatrix3fv(a,!1,g),e.uniform3fv(l,z),e.uniform1f(s,_),e.uniform1f(i,T),w?(e.uniform4fv(d,w.center),e.uniform3fv(h,w.glass)):e.uniform4f(d,0,0,0,-1),O.render(),e.isContextLost()?!1:(f.drawImage(n,0,0,M,M,R-b/2,A-b/2,b,b),!0)},close(){var f;Object.values(u).forEach(x=>x.close()),e.deleteTexture(r),e.deleteProgram(c),(f=e.getExtension("WEBGL_lose_context"))==null||f.loseContext()}}}function y0(){let t;return{draw(n,e,c,r,a,l,s,i,d=0,h=J,u=r==="satellite"?K(a):1){if(!e||!l||l.depth<4)return!1;try{if(t===void 0&&(t=h0(e)),!t)return!1;const m=r==="hoop",f=m?F(Y,c.front):B(F(c.eye,a)),x=B(I(c.top,f)),R=I(f,x),A=T=>[W(T,x),W(T,R),W(T,f)],y=i.flatMap(A),g=m?m0(c,l,s,A(F(a,c.eye))):null;if(t.paint(n,r,(g==null?void 0:g.x)??l.x,(g==null?void 0:g.y)??l.y,(g==null?void 0:g.side)??s,y,A(h),d,g,u))return y}catch{}return this.release(),t=null,!1},release(){t==null||t.close(),t=void 0}}}function m0(t,n,e,c){const r=e/.8/2,a=r*n.k*(1.38+r/n.depth*1.52),l=Math.max(0,n.x-a),s=Math.max(0,n.y-a),i=Math.min(t.width,n.x+a)-l,d=Math.min(t.height,n.y+a)-s,h=Math.max(12,i,d),u=l+i/2,m=s+d/2;return{x:u,y:m,side:h,center:[...c.map(f=>f/r),t.wide*.5],glass:[2*(t.cx-u)/h,2*(m-t.cy)/h,2*t.focal/h]}}function p0(t,n,e=0){const c=F(Y,B(t)),r=B(I(n,c)),a=V(V(Y,r,Math.cos(e)),I(c,r),Math.sin(e));return[a,I(c,a),c]}function M0(t,n){const e=B(t),c={x:e.z,y:0,z:-e.x},r=B(V(V({x:0,y:n,z:0},e,.53),c,.45*n)),a=B(I(e,r)),l=B(V(a,I(r,a),2.1)),s=n>0?F(Y,l):l;return[s,I(r,s),r]}function v0(t,n,e,c,r,a){const l=i=>n[i]*c+n[i+3]*r+n[i+6]*a,s=e*.5/(1-l(2)*.19);return{x:t.x+s*l(0),y:t.y-s*l(1)}}function E0(t,n,e,c,r,a,l,s,i,d){var R;const h=p0(l,s,i),u=d.view.reduced?0:d.puff||0,m=(R=e.models)==null?void 0:R.draw(t,e.enamel,n,"ship",c,r,a,h,Math.max(0,u),J,K(F(c,n0(d))));if(!m)return!1;const f=u<0,x=m[8]*(f?-1:1);if(x<-.14)return!0;t.save(),t.globalAlpha*=Math.min(1,(x+.14)*5);for(const A of[-1,1]){const y=(f?.113:.206)*A,g=_=>v0(r,m,a,y,-.015,f?-.807-_:.58+_),z=g(0),T=a*(f?.035:.06),w=f||!u?"255,155,31":"77,240,255";if(u){const _=g(.85*Math.abs(u));t.save(),t.translate(z.x,z.y),t.rotate(Math.atan2(_.y-z.y,_.x-z.x));const b=Math.max(T,Math.hypot(_.x-z.x,_.y-z.y)),M=t.createLinearGradient(0,0,b,0);M.addColorStop(0,"#fff9dc"),M.addColorStop(.33,"rgba("+w+",.8)"),M.addColorStop(1,"rgba("+w+",0)"),t.beginPath(),t.fillStyle=M,t.moveTo(0,-T),t.quadraticCurveTo(b*.57,-T*.94,b,0),t.quadraticCurveTo(b*.57,T*.94,0,T),t.fill(),t.restore()}o0(t,z.x,z.y,T*(1.43+Math.abs(u)*2.34),w,.65),a0(t,z,T*(u?.38:.16),"#fff0c1")}return t.restore(),!0}export{c0 as a,i0 as c,E0 as d,y0 as f,v0 as l,M0 as r,p0 as s};
