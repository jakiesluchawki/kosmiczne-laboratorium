function pt(){const e=new WeakMap,t=document.createElement("canvas"),f=t.getContext("2d");let o;function d(m){if(e.has(m))return e.get(m);const r=document.createElement("canvas");r.width=Math.min(m.width,1440),r.height=Math.round(m.height*r.width/m.width);const U=r.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,r.width,r.height);const s=U.getImageData(0,0,r.width,r.height);return e.set(m,s),s}return function(r,U,{face:s,top:S,right:k,band:c,glass:n,proximity:a,light:v,tint:b,x:q,y:X,r:L,luminous:N,seam:R=.055,nightGain:M=1,veil:p,lacquer:y=-1}){const w=d(U),D=w.data,g=p&&d(p),x=Math.min(256,Math.max(32,Math.ceil(L*r.getTransform().a/8)*16));(o==null?void 0:o.width)!==x&&(t.width=t.height=x,o=f.createImageData(x,x));const E=o.data,G=Math.sqrt(1-a*a),$=s.x*v.x+s.y*v.y+s.z*v.z;for(let tt=0,_=0;tt<x;tt++){const C=1-(2*tt+1)/x;for(let et=0;et<x;et++,_+=4){const F=(2*et+1)/x-1,H=1-F*F-C*C;if(H<=0){E[_+3]=0;continue}let l=Math.sqrt(H);const ot=G/(1+a*l),rt=(a+l)/(1+a*l);let I=(F*k.x+C*S.x)*ot+rt*s.x,P=(F*k.y+C*S.y)*ot+rt*s.y,A=(F*k.z+C*S.z)*ot+rt*s.z;if(n){const i=n.x+n.scale*F,u=n.y+n.scale*C,h=2/(1+i*i+u*u),T=h*(i*n.right.x+u*n.top.x)+(h-1)*n.front.x,Y=h*(i*n.right.y+u*n.top.y)+(h-1)*n.front.y,J=h*(i*n.right.z+u*n.top.z)+(h-1)*n.front.z,j=-(T*s.x+Y*s.y+J*s.z),Q=Math.sqrt(Math.max(0,j*j+a*a-1)),Z=n.mix;I+=Z*((s.x+T*(j-Q))/a-I),P+=Z*((s.y+Y*(j-Q))/a-P),A+=Z*((s.z+J*(j-Q))/a-A);const st=1/Math.sqrt(I*I+P*P+A*A);I*=st,P*=st,A*=st,l+=Z*(Math.min(1,Q/a)-l)}const O=(.5+Math.atan2(I,A)/(2*Math.PI))*(1-R),mt=c[0]+c[1]*(.5-Math.asin(Math.min(1,Math.max(-1,P)))/Math.PI),ct=Math.min(w.height-1,Math.floor(mt*w.height))*w.width,B=4*(ct+Math.floor(O*w.width)%w.width),ht=O<R?4*(ct+Math.floor((O+1-R)*w.width)):B,ut=O<R?O/R:1,V=I*v.x+P*v.y+A*v.z;if(y>=0){const i=Math.max(0,2*l*V-$),u=y*(.28+Math.max(0,V)),h=255*y*(.56*i**20+.24*i**4),T=255*(1-l)**2;E[_]=D[B]*(.51+.49*u)*(.79+.21*l)+9*(1-y)+h+T*(.25+.74*y),E[_+1]=D[B+1]*(.52+.54*u)*(.79+.21*l)+14*(1-y)+.92*h+T*(.55+.08*y),E[_+2]=D[B+2]*(.67+.42*u)*(.79+.21*l)+36*(1-y)+.74*h+T*(.81-.57*y),E[_+3]=Math.min(255,H*64*x);continue}const nt=Math.max(0,Math.min(1,(V+.2)/.39)),K=nt*nt*(3-2*nt),xt=255*(.5+.31*K)*(1-l)**3+(g?118*(1-l)**2*(.31+.69*K):0),vt=(.86+.29*Math.max(0,V))*K;let at=0,it=0;if(g){const i=s.x-a*I,u=s.y-a*P,h=s.z-a*A,T=(Math.sqrt(l*l+.029)-l)/Math.sqrt(i*i+u*u+h*h),Y=.5+Math.atan2(I+T*i,A+T*h)/(Math.PI*2),J=.5-Math.asin(Math.min(1,Math.max(-1,(P+T*u)/Math.sqrt(1.029))))/Math.PI;it=(Math.min(g.height-1,Math.floor(J*g.height))*g.width+Math.floor(Y*g.width)%g.width)*4,at=g.data[it+3]*.74/255}for(let i=0;i<3;i++){let u=D[B+i]*ut+D[ht+i]*(1-ut);if(at&&(u+=(g.data[it+i]-u)*at),N)E[_+i]=u*yt[i]*(.79+.29*l)+wt[i]*(1-l)**2;else{const h=u*gt[i]*M+Mt[i];E[_+i]=(h*(1-K)+u*vt)*(.78+.22*l)+b[i]*xt}}E[_+3]=Math.min(255,H*64*x)}}return f.putImageData(o,0,0),r.drawImage(t,q-L,X-L,2*L,2*L),!0}}const yt=[1.12,.95,.88],wt=[61,31,3],gt=[.31,.38,.54],Mt=[2,7,20];function lt(e,t,f){const o=e.createProgram();for(const[d,m]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,f]]){const r=e.createShader(d);e.shaderSource(r,m),e.compileShader(r),e.attachShader(o,r),e.deleteShader(r)}return e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS)?(e.useProgram(o),o):(e.deleteProgram(o),null)}const ft=`#version 300 es
out vec2 disc;
void main() {
  disc = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(disc, 0., 1.);
}`,Et=`#version 300 es
precision highp float;
in vec2 disc;
uniform sampler2D pigment;
uniform sampler2D veil;
uniform bool cloudy;
uniform mat3 basis;
uniform vec3 sunlight;
uniform vec3 air;
uniform vec2 band;
uniform float proximity;
uniform float seam;
uniform float nightGain;
uniform float lacquer;
uniform vec4 glass;
uniform mat3 pane;
uniform bool luminous;
out vec4 outPixel;
const float pi = 3.14159265359;

vec2 lonLat(vec3 n) {
  return vec2(.5 + atan(n.x, n.z)/(2.*pi), .5 - asin(clamp(n.y, -1., 1.))/pi);
}

vec4 cloud(vec3 normal, vec3 ray) {
  // Intersection from ground to the cloud shell. Its height is
  // exaggerated to read from a distance. Country coordinates stay put.
  float facing = max(0.,dot(normal,ray));
  float distance = sqrt(facing*facing + .029) - facing;
  vec2 uv = lonLat(normalize(normal + ray * distance));
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  dx.x -= round(dx.x);
  dy.x -= round(dy.x);
  return textureGrad(veil,uv,dx,dy);
}

vec3 atlas(vec3 normal) {
  vec2 loc = lonLat(normal);
  float v = loc.y;
  float u = loc.x;
  float row = band.x + v * band.y;
  // Overlap the two edges of the painted strip in the last few degrees.
  float x = u * (1. - seam);
  vec2 uv = vec2(x, row);
  // Neighbours at +180 and -180 are a pixel apart, not a world apart.
  // Otherwise the implicit derivatives pick the coarsest mip on that line.
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  dx.x -= round(dx.x);
  dy.x -= round(dy.x);
  vec3 colour = textureGrad(pigment, uv, dx, dy).rgb;
  if (x < seam) {
    vec3 other = texture(pigment, vec2(x + 1. - seam, row)).rgb;
    colour = mix(other, colour, smoothstep(0., seam, x));
  }
  return colour;
}

void main() {
  float r = length(disc);
  float edge = 1. - smoothstep(1. - fwidth(r), 1., r);
  if (r >= 1.) { outPixel = vec4(0.); return; }
  // The visible hemisphere shrinks as the spacecraft approaches. At
  // the limb the normal points towards us by radius / centre distance.
  float z = sqrt(max(1. - r*r, 0.));
  float h = proximity;
  vec3 normal = basis * vec3(disc * sqrt(1. - h*h), z + h) / (1. + h*z);
  if (glass.w > 0.) {
    // Inverse stereographic sight line and its nearer sphere intersection.
    vec2 p = glass.xy + glass.z * disc;
    float s = 2. / (1. + dot(p,p));
    vec3 ray = pane * vec3(p*s,s-1.);
    float projection = -dot(basis[2], ray);
    float root = sqrt(max(0., projection*projection + h*h - 1.));
    vec3 hit = (basis[2] + ray*(projection-root)) / h;
    normal = normalize(mix(normal,hit,glass.w));
    z = mix(z,clamp(root/h,0.,1.),glass.w);
  }
  vec3 colour = atlas(normal);
  if (lacquer >= 0.) {
    // A painted ball is not a miniature planet. Its pigment turns with
    // the shell, while the glint follows the eye and the light source.
    float diffuse = max(0.,dot(normal,sunlight));
    float shine = max(0.,dot(basis[2],reflect(-sunlight,normal)));
    vec3 fill = vec3(.51,.52,.67) + vec3(.49,.54,.42)*lacquer*(.28+diffuse);
    colour *= fill*(.79+.21*z);
    colour += vec3(.036,.054,.14)*(1.-lacquer);
    colour += vec3(1.,.92,.74)*lacquer*(.56*pow(shine,20.)+.24*pow(shine,4.));
    colour += mix(vec3(.25,.55,.81),vec3(.99,.63,.24),lacquer)*pow(1.-z,2.);
  } else if (luminous) {
    colour *= vec3(1.12, .95, .88) * (.79 + .29 * z);
    colour += vec3(.24, .12, .01) * pow(1. - z, 2.);
  } else {
    float noon = dot(normal, sunlight);
    float day = smoothstep(-.2, .19, noon);
    if (cloudy) {
      vec3 view = normalize(basis[2]-h*normal);
      vec4 wisps = cloud(normal,view);
      float shadow = cloud(normal,sunlight).a;
      float sea = smoothstep(.08,.38,colour.b - colour.g);
      float spot = max(0.,dot(view,reflect(-sunlight,normal)));
      colour += sea * pow(spot,16.) * vec3(.24,.34,.39);
      colour *= 1. - shadow * .33 * day;
      colour = mix(colour, wisps.rgb, wisps.a*.74);
    }
    vec3 shade = colour * vec3(.31,.38,.54) * nightGain + vec3(.009,.027,.077);
    vec3 warm = colour * (vec3(.87,.86,.84) + .29 * max(0., noon));
    #ifdef RACE_LIGHTS
    // Illustrative lights on warm land pigments, fixed in globe coordinates.
    vec2 town=floor(lonLat(normal)*vec2(520.,260.));
    float speck=fract(sin(dot(town,vec2(41.8,71.3)))*4153.);
    shade+=vec3(.96,.61,.19)*smoothstep(.937,.995,speck)*smoothstep(.0,.13,colour.g-colour.b);
    #endif
    colour = mix(shade, warm, day);
    colour *= .78 + .22 * z;
    colour += air * (.5 + .31 * day) * pow(1. - z, 3.);
    if (cloudy) {
      float dusk = 1. - smoothstep(.0,.23,abs(noon));
      colour += vec3(.125,.054,.03) * dusk * (.35 + .65*(1.-z));
      colour += vec3(.22,.40,.48) * pow(1.-z,2.) * (.31 + .69*day);
    }
  }
  outPixel = vec4(clamp(colour, 0., 1.) * edge, edge);
}`,Tt=`#version 300 es
precision highp float;
in vec2 disc;
uniform sampler2D pigment;
uniform mat3 pane;
uniform vec4 field;
uniform vec3 firstLens, secondLens;
out vec4 outPixel;
const float pi = 3.14159265359;
vec2 source(vec2 p, vec3 lens) {
  vec2 offset = p - lens.xy;
  return p - offset*(lens.z/max(1e-6,dot(offset,offset)));
}
void main() {
  vec2 p = vec2(disc.x, disc.y + field.z) * field.xy;
  if (firstLens.z > 0.) p = source(p,firstLens);
  if (secondLens.z > 0.) p = source(p,secondLens);
  float rr = dot(p,p), b = .5 * field.w, a = 1. - b;
  float s = (b + a*sqrt(1. + (a-b)*rr))/(1. + a*a*rr);
  vec3 ray = pane * vec3(p * s, (s-b)/a);
  vec2 uv = vec2(.5 + atan(ray.x,-ray.z)/(2.*pi), .5 - asin(clamp(ray.y,-1.,1.))/pi);
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  dx.x -= round(dx.x);
  dy.x -= round(dy.x);
  vec3 colour = textureGrad(pigment, uv, dx, dy).rgb;
  outPixel = vec4(mix(colour, vec3(.014,.067,.135), smoothstep(.91,1.,abs(ray.y))), 1.);
}`,z=e=>[e.x,e.y,e.z],W=768;function dt(){const e=document.createElement("canvas");e.width=e.height=W;const t=e.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1});if(!t)return null;const f=lt(t,ft,Et);if(!f)return null;const o={};for(const c of["basis","sunlight","air","band","proximity","seam","luminous","nightGain","lacquer","glass","pane","cloudy","veil"])o[c]=t.getUniformLocation(f,c);const d=new Map;function m(c,n){if(d.has(c))return t.bindTexture(t.TEXTURE_2D,d.get(c)),!0;const a=t.createTexture();return t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,n?t.REPEAT:t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n&&t.generateMipmap(t.TEXTURE_2D),t.getError()!==t.NO_ERROR?(t.deleteTexture(a),!1):(d.set(c,a),!0)}let r,U,s,S,k;return{sky(c,n,{width:a,height:v,cy:b,focal:q,right:X,top:L,front:N,wide:R},M){if(t.isContextLost()||!m(n,!0))return!1;if(r===void 0){if(r=lt(t,ft,Tt),!r)return!1;U=t.getUniformLocation(r,"pane"),s=t.getUniformLocation(r,"field"),S=t.getUniformLocation(r,"firstLens"),k=t.getUniformLocation(r,"secondLens")}if(!r)return!1;t.useProgram(r);const p=Math.min(1,W/Math.max(a,v)),y=Math.ceil(a*p),w=Math.ceil(v*p);return t.clear(t.COLOR_BUFFER_BIT),t.viewport(0,W-w,y,w),t.uniformMatrix3fv(U,!1,[...z(X),...z(L),...z(N)]),t.uniform4f(s,a/(2*q),v/(2*q),2*b/v-1,R),t.uniform3fv(S,(M==null?void 0:M[0])??[0,0,0]),t.uniform3fv(k,(M==null?void 0:M[1])??[0,0,0]),t.drawArrays(t.TRIANGLES,0,3),t.isContextLost()?!1:(c.drawImage(e,0,0,y,w,0,0,a,v),!0)},paint(c,n,{x:a,y:v,r:b,face:q,right:X,top:L,light:N,tint:R,band:M,glass:p,proximity:y,luminous:w,seam:D=.055,nightGain:g=1,veil:x,lacquer:E=-1}){if(t.isContextLost()||!m(n,!D))return!1;if(t.useProgram(f),x){t.activeTexture(t.TEXTURE1);const $=m(x,!0);if(t.activeTexture(t.TEXTURE0),!$)return!1}t.uniform1i(o.cloudy,!!x),t.uniform1i(o.veil,x?1:0);const G=Math.min(W,Math.max(48,2*Math.ceil(b*c.getTransform().a+1)));return t.clear(t.COLOR_BUFFER_BIT),t.viewport(0,W-G,G,G),t.uniformMatrix3fv(o.basis,!1,[...z(X),...z(L),...z(q)]),t.uniform3fv(o.sunlight,z(N)),t.uniform3fv(o.air,R),t.uniform2fv(o.band,M),t.uniform1f(o.proximity,y),t.uniform1f(o.seam,D),t.uniform1f(o.nightGain,g),t.uniform1f(o.lacquer,E),p?(t.uniform4f(o.glass,p.x,p.y,p.scale,p.mix),t.uniformMatrix3fv(o.pane,!1,[...z(p.right),...z(p.top),...z(p.front)])):t.uniform4f(o.glass,0,0,0,0),t.uniform1i(o.luminous,w?1:0),t.drawArrays(t.TRIANGLES,0,3),t.isContextLost()?!1:(c.drawImage(e,0,0,G,G,a-b,v-b,2*b,2*b),!0)},discard(c){const n=d.get(c);n&&(t.deleteTexture(n),d.delete(c))},close(){var c;for(const n of d.values())t.deleteTexture(n);d.clear(),t.deleteProgram(f),r&&t.deleteProgram(r),(c=t.getExtension("WEBGL_lose_context"))==null||c.loseContext()}}}function zt(){let e,t;return{sky(f,o,d,m){try{return e===void 0&&(e=dt()),e==null?void 0:e.sky(f,o,d,m)}catch{return!1}},draw(f,o,d){if(!o)return!1;try{if(e===void 0&&(e=dt()),e!=null&&e.paint(f,o,d))return!0}catch{}e==null||e.close(),e=null;try{return t??(t=pt()),t(f,o,d)}catch{return!1}},discard(f){f&&(e==null||e.discard(f))},release(){e==null||e.close(),e=void 0,t=void 0}}}export{Et as f,zt as g,lt as p};
