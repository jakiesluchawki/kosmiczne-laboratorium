function pt(){const e=new WeakMap,t=document.createElement("canvas"),u=t.getContext("2d");let o;function f(m){if(e.has(m))return e.get(m);const r=document.createElement("canvas");r.width=Math.min(m.width,1440),r.height=Math.round(m.height*r.width/m.width);const U=r.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,r.width,r.height);const s=U.getImageData(0,0,r.width,r.height);return e.set(m,s),s}return function(r,U,{face:s,top:S,right:C,band:c,glass:n,proximity:a,light:x,tint:R,x:k,y:X,r:b,luminous:N,seam:L=.055,nightGain:M=1,veil:p,lacquer:y=-1}){const g=f(U),D=g.data,w=p&&f(p),v=Math.min(256,Math.max(32,Math.ceil(b*r.getTransform().a/8)*16));(o==null?void 0:o.width)!==v&&(t.width=t.height=v,o=u.createImageData(v,v));const E=o.data,G=Math.sqrt(1-a*a),$=s.x*x.x+s.y*x.y+s.z*x.z;for(let tt=0,_=0;tt<v;tt++){const q=1-(2*tt+1)/v;for(let et=0;et<v;et++,_+=4){const F=(2*et+1)/v-1,W=1-F*F-q*q;if(W<=0){E[_+3]=0;continue}let d=Math.sqrt(W);const ot=G/(1+a*d),rt=(a+d)/(1+a*d);let I=(F*C.x+q*S.x)*ot+rt*s.x,P=(F*C.y+q*S.y)*ot+rt*s.y,A=(F*C.z+q*S.z)*ot+rt*s.z;if(n){const i=n.x+n.scale*F,l=n.y+n.scale*q,h=2/(1+i*i+l*l),T=h*(i*n.right.x+l*n.top.x)+(h-1)*n.front.x,Y=h*(i*n.right.y+l*n.top.y)+(h-1)*n.front.y,J=h*(i*n.right.z+l*n.top.z)+(h-1)*n.front.z,j=-(T*s.x+Y*s.y+J*s.z),Q=Math.sqrt(Math.max(0,j*j+a*a-1)),Z=n.mix;I+=Z*((s.x+T*(j-Q))/a-I),P+=Z*((s.y+Y*(j-Q))/a-P),A+=Z*((s.z+J*(j-Q))/a-A);const st=1/Math.sqrt(I*I+P*P+A*A);I*=st,P*=st,A*=st,d+=Z*(Math.min(1,Q/a)-d)}const O=(.5+Math.atan2(I,A)/(2*Math.PI))*(1-L),mt=c[0]+c[1]*(.5-Math.asin(Math.min(1,Math.max(-1,P)))/Math.PI),ct=Math.min(g.height-1,Math.floor(mt*g.height))*g.width,B=4*(ct+Math.floor(O*g.width)%g.width),ht=O<L?4*(ct+Math.floor((O+1-L)*g.width)):B,lt=O<L?O/L:1,V=I*x.x+P*x.y+A*x.z;if(y>=0){const i=Math.max(0,2*d*V-$),l=y*(.28+Math.max(0,V)),h=255*y*(.56*i**20+.24*i**4),T=255*(1-d)**2;E[_]=D[B]*(.51+.49*l)*(.79+.21*d)+9*(1-y)+h+T*(.25+.74*y),E[_+1]=D[B+1]*(.52+.54*l)*(.79+.21*d)+14*(1-y)+.92*h+T*(.55+.08*y),E[_+2]=D[B+2]*(.67+.42*l)*(.79+.21*d)+36*(1-y)+.74*h+T*(.81-.57*y),E[_+3]=Math.min(255,W*64*v);continue}const nt=Math.max(0,Math.min(1,(V+.2)/.39)),K=nt*nt*(3-2*nt),vt=255*(.5+.31*K)*(1-d)**3+(w?118*(1-d)**2*(.31+.69*K):0),xt=(.86+.29*Math.max(0,V))*K;let at=0,it=0;if(w){const i=s.x-a*I,l=s.y-a*P,h=s.z-a*A,T=(Math.sqrt(d*d+.029)-d)/Math.sqrt(i*i+l*l+h*h),Y=.5+Math.atan2(I+T*i,A+T*h)/(Math.PI*2),J=.5-Math.asin(Math.min(1,Math.max(-1,(P+T*l)/Math.sqrt(1.029))))/Math.PI;it=(Math.min(w.height-1,Math.floor(J*w.height))*w.width+Math.floor(Y*w.width)%w.width)*4,at=w.data[it+3]*.74/255}for(let i=0;i<3;i++){let l=D[B+i]*lt+D[ht+i]*(1-lt);if(at&&(l+=(w.data[it+i]-l)*at),N)E[_+i]=l*yt[i]*(.79+.29*d)+gt[i]*(1-d)**2;else{const h=l*wt[i]*M+Mt[i];E[_+i]=(h*(1-K)+l*xt)*(.78+.22*d)+R[i]*vt}}E[_+3]=Math.min(255,W*64*v)}}return u.putImageData(o,0,0),r.drawImage(t,k-b,X-b,2*b,2*b),!0}}const yt=[1.12,.95,.88],gt=[61,31,3],wt=[.31,.38,.54],Mt=[2,7,20];function dt(e,t,u){const o=e.createProgram();for(const[f,m]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,u]]){const r=e.createShader(f);e.shaderSource(r,m),e.compileShader(r),e.attachShader(o,r),e.deleteShader(r)}return e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS)?(e.useProgram(o),o):(e.deleteProgram(o),null)}const ut=`#version 300 es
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

#ifdef RACE_LIGHTS
uniform vec3 eye;
uniform float planetRadius;
#endif
void main() {
#ifdef RACE_LIGHTS
  // The planet and the track have the same origin. Intersect the actual
  // viewing ray, even when the centre lies outside the driver's viewport.
  vec3 direction = pane * vec3(disc,1.);
  vec3 ray = normalize(direction);
  float along = -dot(eye,ray);
  float delta = along*along - dot(eye,eye) + planetRadius*planetRadius;
  float edge = smoothstep(0.,max(.001,fwidth(delta)),delta);
  if (along <= 0. || delta <= 0.) discard;
  float root = sqrt(delta);
  float distanceToSurface = along-root;
  vec3 normal = (eye+ray*distanceToSurface)*vec3(1.,1.,-1.)/planetRadius;
  float z = root/planetRadius;
  float h = 0.;
  // Match clip.z / clip.w of racePaint.js so the far road goes behind Earth.
  float depth = distanceToSurface/length(direction);
  gl_FragDepth = .5 + .5*(1.001-.32/depth);
#else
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
#endif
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
}`,z=e=>[e.x,e.y,e.z],H=768;function ft(){const e=document.createElement("canvas");e.width=e.height=H;const t=e.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1});if(!t)return null;const u=dt(t,ut,Et);if(!u)return null;const o={};for(const c of["basis","sunlight","air","band","proximity","seam","luminous","nightGain","lacquer","glass","pane","cloudy","veil"])o[c]=t.getUniformLocation(u,c);const f=new Map;function m(c,n){if(f.has(c))return t.bindTexture(t.TEXTURE_2D,f.get(c)),!0;const a=t.createTexture();return t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,n?t.REPEAT:t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n&&t.generateMipmap(t.TEXTURE_2D),t.getError()!==t.NO_ERROR?(t.deleteTexture(a),!1):(f.set(c,a),!0)}let r,U,s,S,C;return{sky(c,n,{width:a,height:x,cy:R,focal:k,right:X,top:b,front:N,wide:L},M){if(t.isContextLost()||!m(n,!0))return!1;if(r===void 0){if(r=dt(t,ut,Tt),!r)return!1;U=t.getUniformLocation(r,"pane"),s=t.getUniformLocation(r,"field"),S=t.getUniformLocation(r,"firstLens"),C=t.getUniformLocation(r,"secondLens")}if(!r)return!1;t.useProgram(r);const p=Math.min(1,H/Math.max(a,x)),y=Math.ceil(a*p),g=Math.ceil(x*p);return t.clear(t.COLOR_BUFFER_BIT),t.viewport(0,H-g,y,g),t.uniformMatrix3fv(U,!1,[...z(X),...z(b),...z(N)]),t.uniform4f(s,a/(2*k),x/(2*k),2*R/x-1,L),t.uniform3fv(S,(M==null?void 0:M[0])??[0,0,0]),t.uniform3fv(C,(M==null?void 0:M[1])??[0,0,0]),t.drawArrays(t.TRIANGLES,0,3),t.isContextLost()?!1:(c.drawImage(e,0,0,y,g,0,0,a,x),!0)},paint(c,n,{x:a,y:x,r:R,face:k,right:X,top:b,light:N,tint:L,band:M,glass:p,proximity:y,luminous:g,seam:D=.055,nightGain:w=1,veil:v,lacquer:E=-1}){if(t.isContextLost()||!m(n,!D))return!1;if(t.useProgram(u),v){t.activeTexture(t.TEXTURE1);const $=m(v,!0);if(t.activeTexture(t.TEXTURE0),!$)return!1}t.uniform1i(o.cloudy,!!v),t.uniform1i(o.veil,v?1:0);const G=Math.min(H,Math.max(48,2*Math.ceil(R*c.getTransform().a+1)));return t.clear(t.COLOR_BUFFER_BIT),t.viewport(0,H-G,G,G),t.uniformMatrix3fv(o.basis,!1,[...z(X),...z(b),...z(k)]),t.uniform3fv(o.sunlight,z(N)),t.uniform3fv(o.air,L),t.uniform2fv(o.band,M),t.uniform1f(o.proximity,y),t.uniform1f(o.seam,D),t.uniform1f(o.nightGain,w),t.uniform1f(o.lacquer,E),p?(t.uniform4f(o.glass,p.x,p.y,p.scale,p.mix),t.uniformMatrix3fv(o.pane,!1,[...z(p.right),...z(p.top),...z(p.front)])):t.uniform4f(o.glass,0,0,0,0),t.uniform1i(o.luminous,g?1:0),t.drawArrays(t.TRIANGLES,0,3),t.isContextLost()?!1:(c.drawImage(e,0,0,G,G,a-R,x-R,2*R,2*R),!0)},discard(c){const n=f.get(c);n&&(t.deleteTexture(n),f.delete(c))},close(){var c;for(const n of f.values())t.deleteTexture(n);f.clear(),t.deleteProgram(u),r&&t.deleteProgram(r),(c=t.getExtension("WEBGL_lose_context"))==null||c.loseContext()}}}function zt(){let e,t;return{sky(u,o,f,m){try{return e===void 0&&(e=ft()),e==null?void 0:e.sky(u,o,f,m)}catch{return!1}},draw(u,o,f){if(!o)return!1;try{if(e===void 0&&(e=ft()),e!=null&&e.paint(u,o,f))return!0}catch{}e==null||e.close(),e=null;try{return t??(t=pt()),t(u,o,f)}catch{return!1}},discard(u){u&&(e==null||e.discard(u))},release(){e==null||e.close(),e=void 0,t=void 0}}}export{Et as f,zt as g,dt as p};
