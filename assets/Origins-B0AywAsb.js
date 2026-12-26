import{o as Q,j,s as re,a as R,t as ce}from"./index-Ybgns6Ee.js";import{h as q,d as B,l as J,f as $,t as A,a as le}from"./Workbench-BlZiPsg9.js";import{a as de,u as he}from"./sceneInput-9GVRQT1f.js";import"./simulationClock-ktSrCX_u.js";const ee=["cloud","disk","twins"],O={cloud:["knot"],knot:["proto"],proto:["star"],star:["disk","heart"],heart:["disk","hydrogen"],hydrogen:["helium"],helium:["disk","hydrogen"],disk:["pebbles"],pebbles:["seed"],seed:["rock","ice"],ice:["giant"],rock:["twins","ice"],giant:["twins","rock"],twins:["heavy","solar"],heavy:["hole"],solar:["dwarf"],hole:["ring","solar"],ring:["solar","cloud"],dwarf:["heavy","cloud"]};function H(e){return["cloud","knot","proto","star","heart","hydrogen","helium"].includes(e)?"cloud":["disk","pebbles","seed","ice","rock","giant"].includes(e)?"disk":"twins"}const F=e=>e==="cloud"||e==="pebbles",Y=e=>Math.max(0,Math.min(1,e));function C(e){const t=Y(e);return t*t*(3-2*t)}function ie(e,t,a,d,n){const{x:h,y:l,u:c,width:s,height:i}=e,y=Math.min(c*1.72,s*.365,i*.39);return Array.from({length:3},(z,m)=>{const x=n[m]==null?0:Y((d-n[m])/.85),k=t*.65+d*.085+2.0943951*m-2.85+x*1.45,g=y*(1-C(x))*(1+.06*Math.cos(k));return{id:m,x:h+Math.cos(k)*g,y:l+Math.sin(k)*g*(.71+.21*Math.sin(a)),t:x}})}function oe(e,t){const a=Math.max(.56,t.pitch),d=t.tilt,n=Math.min(e.u*2.35,e.width*.38,e.height*.396/Math.sin(a));return[.48,1].map((h,l)=>{const c=t.time*(l?.19:.54)+(l?-.62:2.68)+t.yaw,s=n*h,i=s*Math.sin(a);return{id:l,r:s,b:i,x:e.x+s*Math.cos(c)*Math.cos(d)-i*Math.sin(c)*Math.sin(d),y:e.y+s*Math.cos(c)*Math.sin(d)+i*Math.sin(c)*Math.cos(d)}})}const ae={cloud:["gas",0,1,0,0,.45],knot:["gas",0,.77,.44,0,.82],proto:["sun",.48,.38,1,0,.86],star:["sun",1.16,.13,.11,0,1],heart:["cut",1.28,.08,0,0,1],hydrogen:["plasma",0,.66,0,0,0],helium:["plasma",0,.5,0,0,0],disk:["sun",.39,.27,1,1,.95],pebbles:["stone",.26,.09,0,1,.03],seed:["sun",.35,.12,.43,.41,.99],ice:["ice",.88,.15,0,.5,.15],rock:["land",1.09,.02,0,.07,.16],giant:["bands",1.33,.02,0,.03,.15],twins:["pair",.78,.06,0,0,.93],heavy:["red",1.39,.14,0,0,1],solar:["red",1.1,.1,0,0,.91],dwarf:["white",.19,.73,0,0,.9],hole:["dark",.69,.04,0,0,0],ring:["dark",.69,.04,1,0,0]},te=e=>({helium:2.5,hole:3.2,dwarf:3.4,star:2.6,knot:1.75,giant:2.6,heart:1.1,ring:1.9})[e]||2;function ue(e,t,a,d=0){e===t&&(a=1);const[n,h,l,c,s,i]=ae[e],[y,z,m,x,k,g]=ae[t],w=C(a),f=(N,L)=>N+(L-N)*w,u=e==="hole"&&t==="heavy",b=e==="dwarf"&&t==="solar",M=(t==="dwarf"||e==="solar"&&t!=="twins"||e==="hydrogen"&&t==="heart"||e==="seed"||t==="seed"||H(e)!==H(t)||t==="disk"||t==="twins"||e==="twins"||["rock","giant"].includes(t)&&e!=="twins")&&e!==t,S=C(a/.44),P=C((a-.44)/.56),E=d/3,U=u?z*(1-S)+h*P:M?a<.45?z*(1-C(a/.45)):h*C((a-.45)/.55):f(z,h)+(e==="pebbles"?.3*E:0);return{key:e,progress:a,radius:U,body:a<(u?.44:M?.45:b?.32:.5)?y:n,cloud:f(m,l),disk:f(x,c)+(e==="cloud"?.26*E:0),rocks:f(k,s),light:u?g*(1-S):f(g,i),cut:e==="heart"?w:t==="heart"?1-w:0,gather:E,envelope:e==="giant"&&t==="ice"?w:0,rush:M?Math.sin(Math.PI*w):0,burst:(u||b)&&a<1?u?P:w:0,flash:u||e==="star"&&t==="proto"?Math.exp(-(((a-.44)*9)**2)):0}}function me(e){function t(c,s,i,...y){return{title:c,line:s,why:i,actions:y}}const a=e("Zajrzyj do dysku","Explore the disk"),d=e("Co z gwiazdą?","What about the star?"),n=e("Od początku","Start again"),h=e("A nasze Słońce?","What about our Sun?"),l=e("A masywna gwiazda?","Try a massive star");return{cloud:t(e("Wszystko zaczęło się w obłoku","It all began in a cloud"),e("To zimny gaz i pył. Przeciągnij trzy światełka do środka.","Cold gas and dust float here. Pull the three glowing wisps to the centre."),e("Światełka pokazują, gdzie jest więcej gazu. To jeszcze nie gwiazdy. W gęstym miejscu grawitacja może ściągnąć gaz jeszcze bliżej. W jednym obłoku może tak powstać cała gromada gwiazd.","The lights mark clumps of gas. They are not stars yet. Gravity can draw gas closer together in a dense clump. A whole cluster of stars can form in one cloud."),e("Przyciągnij gaz","Draw gas in")),knot:t(e("Coraz ciaśniej, coraz goręcej","Closer and hotter"),e("Grawitacja ściąga gaz. Środek się rozgrzewa, a wokół wiruje coraz bardziej płaski dysk.","Gravity pulls gas together. The middle heats up and a spinning disk flattens around it."),e("Gdy gaz opada do środka, nabiera prędkości. Zderzenia cząsteczek zamieniają część energii ruchu w ciepło. Obracający się gaz nie wpada do środka cały naraz.","Falling gas speeds up. Collisions turn some of that motion into heat. Spinning gas cannot all fall straight in at once."),e("Zobacz, co rośnie","Watch it grow")),proto:t(e("Gwiazda w kołysce","A star in its cradle"),e("To protogwiazda. Świeci już od gorąca. Co się stanie, gdy jej środek rozgrzeje się jeszcze bardziej?","This is a protostar. It already glows with heat. What if its centre gets even hotter?"),e("Protogwiazda rośnie, zbierając gaz z dysku. Jeśli zbierze go dość dużo, w środku zrobi się wystarczająco gorąco, by wodór mógł zamieniać się w hel.","Gas from the disk helps the protostar grow. If it gathers enough, its centre gets hot enough for hydrogen to turn into helium."),e("Przyspiesz czas","Fast forward")),star:t(e("Zaświeciła gwiazda!","A star shines!"),e("Głęboko w gwieździe jądra wodoru łączą się w jądra helu. To daje gwieździe energię.","Deep inside, hydrogen nuclei join to make helium. This gives the star energy for years to come."),e("Takie łączenie to fuzja jądrowa. Energia powstaje głęboko w jądrze gwiazdy. Gorąca materia i promieniowanie wywierają ciśnienie, które równoważy przyciąganie grawitacji.","This joining is called fusion. Energy comes from deep in the core. Pressure from hot matter and radiation balances the inward pull of gravity."),a,e("Pokaż wnętrze","Look inside")),heart:t(e("Gdzie rodzi się światło?","Where does light begin?"),e("W jasnym jądrze trwa fuzja. Energia wędruje na zewnątrz. Z powierzchni dociera do nas światło.","Fusion happens in the bright core. Energy travels outwards. Light from the surface reaches us."),e("To przekrój, jak w przekrojonym jabłku. Jasny środek jest najgorętszy. Energia potrzebuje bardzo dużo czasu, żeby przebyć drogę przez wnętrze gwiazdy.","This is a cutaway, like a sliced apple. The bright centre is the hottest part. Energy takes a very long time to travel through the star."),a,e("Powiększ jądro","Zoom into the core")),hydrogen:t(e("Cztery maleńkie jądra","Four tiny nuclei"),e("Każde złote ziarenko to jądro wodoru. Co z nich powstanie w gorącym sercu gwiazdy?","Each golden bead is a hydrogen nucleus. What can they make in the hot heart of a star?"),e("Znak plus oznacza dodatni ładunek. Takie ziarenka nazywamy protonami. Odpychają się, ale w gorącym, gęstym wnętrzu gwiazdy czasem zbliżają się tak bardzo, że mogą się połączyć.","The plus sign means positive charge. We call these beads protons. They repel each other, but in a hot, dense star they can sometimes come close enough to join."),e("Zobacz fuzję","Watch fusion")),helium:t(e("Hel i porcja energii!","Helium and a burst of energy!"),e("Po kilku przemianach z czterech jąder wodoru powstało jedno jądro helu. Uwolniła się energia.","In several steps, four hydrogen nuclei made one helium nucleus. Energy was released."),e("W jądrze helu są dwa protony i dwa neutrony. Pokazujemy je w dwóch kolorach. To bilans wielu przemian w gwieździe takiej jak Słońce. Pomijamy drobne cząstki, które też wtedy powstają.","The helium nucleus has two protons and two neutrons. We show them in two colours. This sums up several reactions in a star like our Sun. We leave out the smaller particles also made along the way."),a,e("Jeszcze raz","Try again")),disk:t(e("Co wiruje wokół gwiazdy?","What circles the star?"),e("Cofnijmy czas. Gdy gwiazda dopiero rośnie, w dysku już spotykają się ziarenka pyłu.","Rewind. While the star is still growing, grains of dust are already meeting in the disk."),e("Dysk zawiera i gaz, i pył. Gdy drobiny delikatnie się zderzą, czasem się sklejają. Przy mocnym uderzeniu mogą się rozpaść.","There is both dust and gas in the disk. When grains bump gently they can stick. A hard crash can break them apart."),e("Powiększ ziarenko","Zoom in on a grain")),pebbles:t(e("Od pyłku do skały","From dust to rock"),e("Złap trzy grudki. Gdy delikatnie się spotkają, mogą się skleić.","Gather three little clumps. When they bump gently they can stick together."),e("Z pyłu rosną grudki i kamyki. Wiele drobin może też zebrać się w gęstą chmurę, którą ściska własna grawitacja. Widzimy tylko kilka z bardzo wielu spotkań.","Dust makes clumps and pebbles. Many particles can also gather into a dense cloud that shrinks under its own gravity. We see just a few of many meetings."),e("Dołącz grudkę","Add a clump")),seed:t(e("Gdzie zbudujemy planetę?","Where shall we grow a planet?"),e("Duża bryła przyciąga kolejne. Dotknij złotej skały blisko gwiazdy lub błękitnej w oddali.","A large rock attracts more pieces. Touch the golden rock near the star or the blue one far away."),e("Im więcej masy ma bryła, tym silniej przyciąga z tej samej odległości. Gdy urośnie bardzo duża, własna grawitacja nada jej prawie kulisty kształt.","The more mass a rock has, the harder it pulls from the same distance. When it grows very large its own gravity makes it almost round."),e("Blisko gwiazdy","Near the star"),e("Daleko, w chłodzie","Far away in the cold")),rock:t(e("Skalisty świat","A rocky world"),e("Tu było za gorąco na lód. Z wielu skał i metali urosła planeta. Ziemia też jest skalista.","It was too warm for ice here. Rock and metal built a planet. Earth is rocky too."),e("To jeden z możliwych światów po ostygnięciu. Kolory powierzchni są wyobrażone. Blisko młodego Słońca skały i metale mogły pozostać stałe, a woda parowała.","This is one possible world after cooling. We imagined its colours. Near the young Sun, rocks and metals could stay solid while water turned to vapour."),d,e("A daleko?","What if it’s far?")),ice:t(e("Lód pomaga rosnąć","Ice helps it grow"),e("Daleko od gwiazdy do skał dołącza lód. Szybko rośnie wielkie jądro. Wokół jest jeszcze gaz!","Far from the star, ice joins the rock. A big core grows fast. There is still gas around it!"),e("W tym miejscu było więcej stałych kawałków do zbierania. Jeśli jądro zdąży urosnąć, zanim gaz w dysku się rozproszy, może zatrzymać go bardzo dużo.","There were more solid pieces to gather here. If the core grows big enough before the gas in the disk disappears, it can hold on to a lot of gas."),e("Przyciągnij gaz","Pull in the gas")),giant:t(e("Olbrzym w pasy","A striped giant"),e("Grawitacja zatrzymała mnóstwo gazu. Widzisz chmury, tak jak na Jowiszu. Nie ma tu gdzie stanąć!","Gravity held on to lots of gas. You see clouds, just like on Jupiter. There’s nowhere to stand!"),e("To jedna z dróg do gazowego olbrzyma. W środku gaz jest coraz bardziej ściśnięty. Pasy na zewnątrz tworzą chmury pędzące w różnych kierunkach.","This is one way to make a gas giant. Gas gets more compressed deeper inside. Clouds racing in different directions make the bands."),d,e("A blisko?","What if it’s near?")),twins:t(e("Która może stać się czarną dziurą?","Which could become a black hole?"),e("Dotknij gwiazdy i zobacz, jak się zestarzeje. Niebieska ma dużo więcej masy niż Słońce.","Touch a star to see it grow old. The blue one has much more mass than the Sun."),e("Porównujemy dwie różne gwiazdy. Masywna ma więcej paliwa, lecz zużywa je o wiele szybciej. Może żyć miliony lat, gdy Słońce żyje miliardy.","We are comparing two different stars. The massive one has more fuel but uses it far faster. It may live millions of years while the Sun lives billions."),e("Masywna","Massive star"),e("Jak Słońce","Like the Sun")),solar:t(e("Słońce urośnie","The Sun will swell"),e("Za miliardy lat w jądrze zabraknie wodoru. Gwiazda spuchnie i stanie się czerwonym olbrzymem.","Billions of years from now the core will run out of hydrogen. The star will swell into a red giant."),e("Środek kurczy się i nagrzewa, a zewnętrzne warstwy rozszerzają się i stygną. Później w jądrze zajdzie też fuzja helu.","The centre shrinks and heats up while the outer layers expand and cool. Later the core will also fuse helium."),e("Zobacz, co zostanie","See what remains")),dwarf:t(e("Maleńki biały karzeł","A tiny white dwarf"),e("Gaz odpływa. Zostaje gorące jądro. Słońce ma za mało masy, by stać się czarną dziurą.","Gas drifts away. The hot core remains. The Sun has too little mass to become a black hole."),e("Biały karzeł jest mniej więcej wielkości Ziemi, ale mieści w sobie ogromną masę. Powoli stygnie. Gaz, który odleciał, może kiedyś stać się częścią nowych gwiazd.","A white dwarf is about as big as Earth but packs in enormous mass. It slowly cools. The gas that drifted away may one day become part of new stars."),l,n),heavy:t(e("Wielka gwiazda traci siły","A giant runs low on fuel"),e("Ta gwiazda szybko zużyła paliwo. Jej ciężkie jądro nie może już oprzeć się grawitacji.","This star used its fuel fast. Its heavy core can no longer resist gravity."),e("W jądrze powstało żelazo. Dalsze łączenie jego jąder nie dostarczy już energii. Wybieramy przykład z bardzo masywnym jądrem. Po innych gwiazdach może zostać gwiazda neutronowa.","Iron built up in the core. Fusing iron nuclei will no longer supply energy. Our example has a very massive core. Other stars can leave a neutron star instead."),e("Zobacz zapadanie","Watch it collapse")),hole:t(e("Powstała czarna dziura","A black hole is born"),e("Ogromna masa skupiła się tak ciasno, że zza granicy zwanej horyzontem zdarzeń nie ucieknie nawet światło.","So much mass squeezed into so little space that even light cannot escape from inside the event horizon."),e("Widzisz ciemny cień. Wokół niego światło dalekich gwiazd zakrzywia swoją drogę. To przykład powstania małej, gwiazdowej czarnej dziury. Nie każdej takiej przemianie towarzyszy silny wybuch.","You see a dark shadow. Light from distant stars bends around it. This is one way to make a stellar black hole. A bright explosion does not always happen."),e("Dodaj wirujący gaz","Add spinning gas"),h),ring:t(e("Co tak świeci?","What’s glowing?"),e("To gorący gaz na zewnątrz czarnej dziury! Obróć widok i zobacz, jak światło z drugiej strony wygina się w łuk.","Hot gas outside the black hole! Turn the view to see how light from the far side bends into an arc."),e("Grawitacja zakrzywia drogę światła. Możemy zobaczyć nawet tył dysku ponad i pod cieniem. Rysujemy ten efekt w uproszczeniu. Bez świecącego gazu byłoby tu o wiele ciemniej.","Gravity bends the path of light. We can even see the far side of the disk above and below the shadow. This is a simplified view. Without glowing gas it would be much darker here."),h,n)}}function pe(e,t,a,d){const{x:n,y:h,u:l}=t,c=a.time,s=d.key==="helium",i=s?d.progress:0,y=a.yaw+c*.27,z=i>.48,m=s?C((i-.44)*1.8):0,x=s?1:C(d.progress*1.6);if(e.save(),e.globalAlpha=x,q(e,n,h,l*3.1,"#e85a17",.26),s){for(let w=0;w<60;w++){const f=w*2.4,u=m*(2.5+.72*Math.cos(w*13.4))+.13*Math.sin(c+f),b=n+Math.sin(f)*l*u,M=h+Math.cos(f)*l*u;q(e,b,M,l*.068,"#ffdf63",.7*m)}const g=Math.exp(-(((i-.48)*7)**2));q(e,n,h,l*2.4,"#fff8c6",g),e.beginPath(),e.arc(n,h,l*(.35+m*2.2),0,Math.PI*2),e.strokeStyle="rgba(255,230,139,"+m*(1-m)*3+")",e.lineWidth=4,e.stroke()}const k=[];for(let g=0;g<4;g++){const w=y+g*Math.PI*.5,f=z?.416:1.04,u=f*Math.cos(w),b=f*Math.sin(w),M=z?g%2?.28:-.28:.16*Math.sin(2*w+c*.6),S=z?a.pitch+.13:.89+a.pitch*.28,P=b*Math.cos(S)+M*Math.sin(S),E=l*x/(1-.18*P);k.push({x:n+E*u,y:h+E*(Math.sin(S)*b-M*Math.cos(S)),z:P,r:E*(z?.405:.296),neutron:z&&g%2===1})}for(const g of k.sort((w,f)=>w.z-f.z)){const{x:w,y:f,r:u,neutron:b}=g,M=b?"#62ebff":"#ffba43";q(e,w,f,u*1.56,M,.64);const S=e.createRadialGradient(w-.32*u,f-.45*u,.01*u,w,f,u);for(const[P,E]of[[0,"#fffdf4"],[.26,M],[.63,b?"#2877bb":"#ec5d13"],[.92,b?"#10274b":"#641d2d"],[1,M]])S.addColorStop(P,E);B(e,w,f,u,S),b||(e.strokeStyle="#fff6d8",e.lineWidth=.117*u,e.lineCap="round",e.beginPath(),e.moveTo(w-u*.28,f),e.lineTo(w+u*.28,f),e.moveTo(w,f-u*.28),e.lineTo(w,f+u*.28),e.stroke())}e.restore()}const ye=`#version 300 es
precision highp float;
uniform sampler2D grain,painting;
uniform vec2 size,centre;
uniform vec4 eye,sky,stage,events;
uniform int body;
out vec4 outColor;
#define u eye.x
#define time eye.y
#define yaw eye.z
#define pitch eye.w
#define radius sky.x
#define cloud sky.y
#define disk sky.z
#define light sky.w
#define rush stage.x
#define burst stage.y
#define cut stage.z
#define gathered stage.w
#define flash events.x
#define envelope events.y
#define tilt events.z
#define twinSpace events.w
const vec3 gold=vec3(1.,.51,.13), ice=vec3(.39,.8,1.);
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
float square(float x){return x*x;}
float band(float x,float w){return exp(-abs(x)/w);}
// Slice k+1 is stored next to k in the same RG texel. Smooth interpolation
// in all three dimensions keeps the surface fixed on its spinning sphere.
float noise3(vec3 p){
  vec3 q=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  vec2 a=texture(grain,(q.xy+vec2(37.,17.)*q.z+f.xy+.5)/256.).rg;
  return mix(a.x,a.y,f.z);
}
float fbm(vec3 p){
  float n=.5*noise3(p);
  p=p.yzx*2.08+13.8;n+=.26*noise3(p);
  p=p.zxy*2.03+7.61;n+=.14*noise3(p);
  p=p.yzx*2.06;n+=.07*noise3(p);
  return n+.035*noise3(p*2.);
}
vec3 world(vec3 p){
  p.yz=rot(-pitch)*p.yz;
  p.xz=rot(yaw)*p.xz;
  return p;
}
vec3 skybox(vec2 q){
  vec2 uv=q*u/max(size.x,size.y*2.)*vec2(1.,-2.)+.5;
  uv+=vec2(.042*sin(yaw),.08*(pitch-.5));
  vec3 base=texture(painting,clamp(uv,.001,.999)).rgb;
  vec3 col=vec3(.003,.012,.052)+base*(.27+.54*cloud);
  // Fine, stationary star field. The particles in the foreground have depth.
  vec2 a=q*24.+vec2(sin(yaw)*3.,pitch*5.);
  vec2 k=texture(grain,(floor(a)+.5)/256.).rg;
  float s=length(fract(a)-.5);
  col+=smoothstep(.955,1.,k.x)*band(s,.063)*mix(ice,vec3(1.,.83,.56),k.y);
  return col;
}
vec3 dust(vec2 q,float d){
  vec3 z=world(vec3(q,1.5-.14*d));
  z.xz=rot(.026*time+.51/(d+.54)+.75*gathered)*z.xz;
  z*=1.22;
  float low=fbm(z*.95+time*.017);
  vec3 bend=z+vec3(.73,-.84,.50)*low;
  float thread=fbm(3.1*bend+low*1.35);
  float veil=pow(max(0.,1.-abs(thread*.78+.32*low-.61)*4.3),2.);
  float v=(veil*.36+smoothstep(.44,.8,thread)*.88)*smoothstep(.23,.71,low);
  vec3 tint=mix(vec3(.09,.43,.89),vec3(.92,.17,.1),smoothstep(.24,.76,low+.20*q.x));
  tint=mix(tint,vec3(1.,.68,.37),smoothstep(.36,.82,thread)*.79);
  if(body==7) tint=mix(vec3(.04,.65,.82),vec3(.92,.27,.12),smoothstep(.6,1.95,d));
  return tint*v*(.1+1.6*band(d,2.1));
}
vec3 sun(vec3 back,vec2 q,float r,int kind){
  float l=length(q),x=l/max(.003,r),a=atan(q.y,q.x+.00001);
  vec3 tint=kind==6 ? vec3(1.,.185,.043) : kind==7 || kind==10 ? vec3(.23,.61,1.) : gold;
  float edge=x-1.;
  vec3 n=vec3(q/max(.003,r),sqrt(max(0.,1.-x*x)));
  vec3 point=world(n);
  point.xz=rot(time*.085)*point.xz;
  if(x>1.){
    vec3 glow=tint*(.62*band(edge,.23)+.32*band(edge,.82));
    if(x<1.78) {
      vec3 pos=vec3(cos(a),sin(a),x-time*.057);
      float plume=fbm(pos*vec3(13.,13.,2.8));
      float brush=fbm(pos*vec3(42.,42.,4.)+plume);
      glow+=tint*(.17+brush)*(.16+plume*2.5)*band(edge,.033+.14*plume*plume);
      glow+=tint*band(plume+.3*brush-edge-.51,.045)*band(edge,.18);
    }
    return back+glow*light;
  }
  float swirl=fbm(point*5.+time*.038);
  float pigment=fbm(point*15.+swirl*4.5-time*.091);
  float v=fbm(point*40.+pigment*3.+vec3(0.,time*.24,0.));
  float hot=.5*swirl+pigment*.24+v*.45+.19*n.z;
  vec3 col=mix(tint*.78,tint*1.62+vec3(.24,.28,.37),smoothstep(.34,1.,hot));
  col+=.43*band(pigment+.16*v-.46,.04)*tint+.3*band(x-1.,.021);
  if(kind==7)col=vec3(1.6,1.9,2.);
  if(cut>0.){
    // Section through the centre. The interior glows out from the core.
    float inside=1.-smoothstep(-.04,.04,abs(a)-cut*1.34);
    float ray=sin(x*42.-time*2.5+.25*sin(24.*a))*.5+.5;
    vec3 layers=mix(vec3(1.,.15,.016),vec3(1.4,.74,.085),1.-x);
    layers+=.19*ray+.23*band(x-.69,.01)+.4*band(x-.27,.012);
    layers+=vec3(.85,.96,1.)*(1.-smoothstep(.2,.3,x));
    col=mix(col,layers,inside);
  }
  return col;
}
vec3 planet(vec3 back,vec2 q,float r){
  float x=length(q)/max(.001,r);
  vec3 n=vec3(q/max(.001,r),sqrt(max(0.,1.-x*x)));
  vec3 p=world(n);
  p.xz=rot(.12*time)*p.xz;
  vec3 lightDir=normalize(vec3(-.84,.55,.42));
  vec3 atmosphere=body==5?vec3(1.,.5,.27):ice;
  if(x>1.18) return back;
  if(x>1.05) return back+atmosphere*.12*band(x-1.,.054);
  float h=fbm(p*3.1);
  bool raw=body==2||body==3;
  float rim=raw ? 1.+(h-.55)*.17 : 1.;
  if(x>rim) return raw?back:back+atmosphere*.44*band(x-1.,.032);
  float f=fbm(p*7.+h*2.9);
  float grainy=fbm(p*31.+f*2.);
  vec3 paint;
  if(body==5) {
    // Belts follow latitude. A vortex winds the pigment in a local patch.
    vec2 vortex=(p.xy-vec2(.25,-.27))*vec2(.55,1.);
    float warp=exp(-dot(vortex,vortex)*55.)*max(0.,p.z);
    float stripe=p.y+.049*grainy+.054*f+warp*(rot(warp*6.)*vortex).y;
    float line=noise3(vec3(stripe*28.,.8,.5));
    float streak=noise3(vec3(stripe*108.,h,.25));
    paint=mix(vec3(.28,.11,.095),vec3(1.27,1.03,.72),line*.74+streak*.32);
    paint=mix(paint,vec3(.9,.26,.1),smoothstep(.64,.86,warp));
    paint+=.11*sin(stripe*277.);
  }else if(raw){
    paint=mix(vec3(.12,.06,.058),body==3?vec3(.71,1.,1.16):vec3(.93,.65,.43),f*f*1.43+grainy*.32);
    paint+=.7*(grainy-.49)+.13*floor(4.*f)-.15;
  }else{
    float hgt=h*.59+.33*f+.15*grainy;
    paint=mix(vec3(.028,.12,.32),vec3(.02,.74,.8),smoothstep(.36,.54,hgt));
    paint=mix(paint,mix(vec3(1.,.76,.39),vec3(.36,.53,.2),smoothstep(.54,.65,hgt)),smoothstep(.535,.55,hgt));
    float wisps=fbm(p*4.+vec3(f,.07*time,h));
    paint=mix(paint,vec3(1.21,1.23,1.24),smoothstep(.57,.74,wisps+.08*grainy));
    paint+=grainy*.15;
  }
  float day=dot(n,lightDir);
  vec3 col=paint*(.065+1.12*max(0.,day))+.044*ice;
  float air=pow(max(0.,1.-n.z),2.7);
  col+=atmosphere*air*(.17+.8*max(0.,day));
  return col;
}
vec3 whirl(vec2 q,float opacity,bool black){
  // Intersect the viewing ray with the inclined plane. The two secondary
  // arcs are an illustration of lensed disk images, not a geodesic solver.
  float sinP=sin(pitch);
  float l=length(q);
  vec2 v=vec2(q.x,q.y/sinP);
  float d=length(v);
  float inner=black?1.12:.45;
  float outer=black?3.7:3.38;
  float back=smoothstep(-.1,.35,q.y);
  float arc=0.;
  if(black){
    float curvature=1.-sinP;
    float top=length(q*vec2(.81,.985));
    float side=abs(q.y)/max(.01,l);
    float a=top-mix(.83,1.12,back);
    arc=curvature*sqrt(side)*(band(a,.17)*1.3+band(a,.043)+.6*band(a-.09,.02))*(.64+.73*back);
    arc+=band(l-.78,.042)*.58*curvature;
    arc*=.84-clamp(q.x*.38,-.6,.6);
    d-=.36*curvature*exp(-q.x*q.x)*back;
  }
  float ring=smoothstep(inner*.72,inner*1.12,d)*(1.-smoothstep(inner,outer,d));
  if(ring<.0005 && arc<.001)return vec3(0.);
  float angle=atan(v.y,v.x+.00001)+yaw+time*.31/pow(max(.55,d),1.5);
  float k=d+sin(angle*2.+4.*d)*.054;
  vec3 w=vec3(cos(angle),sin(angle),k);
  float layers=fbm(w*vec3(2.,2.,11.));
  float strand=fbm(w*vec3(4.,4.,38.)+.8*layers);
  float heat=(.13+strand*.83+.76*layers)*(.22+.89*strand+.17*sin(k*28.+layers*5.));
  if(black)heat*=.91-clamp(.26*q.x,-.55,.55);
  float power=ring*heat+arc*(.43+.58*layers);
  vec3 tint=mix(vec3(.94,.26,.12),vec3(1.02,.81,.55),min(1.,power));
  if(!black)tint=mix(tint,vec3(.26,.41,.83),smoothstep(1.65,3.,d)*.8);
  return opacity*tint*power*(.92+.24*sin(angle));
}
void main(){
  vec2 q=(gl_FragCoord.xy-centre)/u;
  float d=length(q);
  bool black=body==8;
  vec2 v=rot(tilt)*q;
  vec2 uv=q*(black?1.-.44/(d*d+.18):1.);
  vec3 col=skybox(uv);
  if(cloud>.03)col+=cloud*dust(uv,d);
  if(body==0) {
    float a=atan(q.y,q.x+.00001);
    float lamp=band(d,.38)+1.08*band(d,.078)+.21*band(q.y,.011)*band(q.x,.64);
    col+=mix(vec3(1.,.47,.16),vec3(1.5,1.16,.83),band(d,.2))*lamp*(light+.48*gathered);
    col+=gold*.33*band(d,.85)*(.72+.28*sin(6.*a+4.*d-time*.12));
  }
  if(body==9){
    col=sun(col,q+vec2(twinSpace,0.),radius*1.14,10);
    col=sun(col,q-vec2(twinSpace,0.),radius*.62,1);
  }else if(body==1 || body==6 || body==7)col=sun(col,q,radius,body);
  else if(body>=2 && body<=5){
    col=planet(col,q,radius);
    // A rotating, deepening veil as gas collects above the cold core.
    if(envelope>0. && envelope<1.){
      float a=atan(v.y,v.x+.00001)+time*.63;
      float winding=fbm(vec3(sin(a),cos(a),d*4.+time));
      float filling=1.-abs(2.*envelope-1.);
      float layers=band(d-radius,.42)+.45*band(d-1.42,.51);
      col+=filling*(.4+winding)*layers*mix(ice,gold,envelope);
      col=mix(col,vec3(.95,.74,.46)*(.45+winding),pow(filling,6.)*(1.-smoothstep(radius-.1,radius+.18,d)));
    }
  }
  if(black){
    col*=smoothstep(radius-.01,radius+.01,d);
    col+=(vec3(1.,.74,.44)*band(d-radius,.012)+gold*.39*band(d-radius,.079))*(.25+.75*disk);
  }
  if(disk>.001 && (d>radius || v.y<0.) && (!black || d>radius-.01))
    col+=whirl(v,disk,black);
  if(body==1 && disk>.45){
    // A bipolar outflow normal to the disk around a forming star.
    float height=abs(v.y);
    float jet=band(v.x,.017+.058*height)*band(height,1.32);
    float flow=noise3(vec3(height*4.-time*1.57,v.x*21.,.1*time));
    col+=mix(ice,vec3(.69,.85,1.),flow)*jet*(.6+.81*flow)*smoothstep(radius*.76,radius*1.2+.01,height)*disk*cos(pitch);
  }
  if(burst>0.) {
    float a=atan(v.y,v.x+.001);
    float dustFront=fbm(vec3(2.*cos(a),2.*sin(a),d*2.-burst*5.));
    float shell=band(d-burst*(2.5+dustFront*1.4),.23);
    col+=mix(gold,ice,dustFront)*shell*(1.-burst)*2.;
  }
  col+=vec3(1.,.63,.32)*(flash*.8*band(d,1.45)+rush*.39*band(d,.7));
  col+=.033*(texture(grain,gl_FragCoord.xy/256.).r-.5);
  outColor=vec4(col,1.);
}
`,K=Math.PI*2,ge=["gas","sun","stone","ice","land","bands","red","white","dark","pair","plasma"];function se(){let e=182847;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function fe(e){function t(s,i){const y=e.createShader(s);if(e.shaderSource(y,i.trim()),e.compileShader(y),!e.getShaderParameter(y,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(y));return y}const a=e.createProgram();for(const s of[t(e.VERTEX_SHADER,`#version 300 es
    void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`),t(e.FRAGMENT_SHADER,ye)])e.attachShader(a,s),e.deleteShader(s);if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a));e.useProgram(a);const n=Object.fromEntries(["body","size","centre","eye","sky","stage","events","grain","painting"].map(s=>[s,e.getUniformLocation(a,s)])),h=["grain","painting"].map((s,i)=>{const y=e.createTexture();return e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,y),e.uniform1i(n[s],i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),y}),l=se(),c=new Uint8Array(256*256*2);for(let s=0;s<c.length;s+=2)c[s]=l()*256;for(let s=0;s<256;s++)for(let i=0;i<256;i++)c[(s*256+i)*2+1]=c[((s+17&255)*256+(i+37&255))*2];return e.activeTexture(e.TEXTURE0),e.texImage2D(e.TEXTURE_2D,0,e.RG8,256,256,0,e.RG,e.UNSIGNED_BYTE,c),e.activeTexture(e.TEXTURE1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([9,22,56,255])),{paint(s){e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s)},draw(s,i,y){const{width:z,height:m}=e.canvas,x=z/s.w;e.viewport(0,0,z,m),e.uniform2f(n.size,z,m),e.uniform2f(n.centre,s.x*x,m-s.y*x),e.uniform1i(n.body,ge.indexOf(i.body==="cut"?"sun":i.body)),e.uniform4f(n.eye,s.u*x,y.time,y.yaw,y.pitch),e.uniform4f(n.sky,i.radius,i.cloud,i.disk,i.light),e.uniform4f(n.stage,i.rush,i.burst,i.cut,i.gather),e.uniform4f(n.events,i.flash,i.envelope,y.tilt,s.spacing),e.drawArrays(e.TRIANGLES,0,3)},close(){e.useProgram(null),e.deleteProgram(a),h.forEach(s=>e.deleteTexture(s))}}}function V(e,t,a,d,n){e.save(),e.translate(t,a),e.fillStyle=n,e.beginPath(),e.moveTo(0,-d);for(let h=0;h<4;h++)e.quadraticCurveTo(0,0,d,0),e.rotate(Math.PI/2);e.fill(),e.restore()}function we(e,t,a,d,n){const{x:h,y:l,u:c,w:s,h:i}=t,y=Math.max(.1,a.radius*c);if(n.sky){const m=Math.max(s/n.sky.width,i/n.sky.height);e.globalAlpha=.46+a.cloud*.45,e.drawImage(n.sky,(s-n.sky.width*m)*.5,(i-n.sky.height*m)*.5,n.sky.width*m,n.sky.height*m),e.globalAlpha=1}if(a.disk){e.save(),e.translate(h,l),e.rotate(d.tilt),e.scale(1,Math.sin(d.pitch));for(let m=0;m<48;m++)e.beginPath(),e.arc(0,0,(.72+m*.046)*c,0,K),e.globalAlpha=a.disk*(1-m/48)*.24,e.lineWidth=c*(.12+.05*Math.sin(m)),e.strokeStyle=m%4?"#ed8842":"#fff7b2",e.stroke();e.restore()}function z(m,x,k,g){q(e,m,l,x*2.35,k,.92),$(e,{x:m,y:l},x,g,1.18,k)}if(a.body!=="plasma"){if(a.body==="pair")z(h-c*t.spacing,y*1.14,"#7abaff"),z(h+c*t.spacing,y*.62,"#ff9333",n.sun);else if(a.body==="gas")q(e,h,l,c,"#ed7337",.75),V(e,h,l,.39*c,"#ffe3a2");else if(a.body==="dark")q(e,h,l,y*1.26,"#ffce87",.84),B(e,h,l,y,"#01030a"),n.hole&&(e.save(),e.translate(h,l),e.rotate(d.tilt+.2),e.globalAlpha=a.disk,e.drawImage(n.hole,-3.56*y,-1.84*y,7.12*y,3.68*y),e.restore());else if(["cut","sun","white","red"].includes(a.body)){if(z(h,y,a.body==="white"?"#c5edff":a.body==="red"?"#fe4116":"#ffaa42",a.body==="white"?null:n.sun),a.body==="red"&&B(e,h,l,y,"#f43100aa"),a.cut)for(const[m,x]of[[1,"#e54415"],[.75,"#ff9623"],[.26,"#fffde4"]])e.beginPath(),e.moveTo(h,l),e.arc(h,l,y*m,-1.3*a.cut,1.3*a.cut),e.fillStyle=x,e.fill()}else $(e,{x:h,y:l},y,n[a.body],1.22,a.body==="stone"?"#c28e64":"#85caff",[-.8,.5,.5]);a.flash&&q(e,h,l,2*c,"#ffe2ac",a.flash*.74)}}function be(){const e=se(),t=Array.from({length:1450},(a,d)=>({a:e()*K,r:e(),h:e()-.5,m:e(),spark:d%27===0,ink:["#ffdb96","#ccf0ff","#ffedca","#ffa662","#a3c6ff"][d%5]}));return(a,d,n,h)=>{const{u:l,x:c,y:s,w:i,h:y}=d,{pitch:z,yaw:m,time:x,tilt:k}=h,g=Math.sin(z),w=Math.cos(z);a.save(),a.translate(c,s),a.rotate(k);for(let f=0;f<t.length;f++){const u=t[f],b=f<422,M=f>=422&&f<473&&n.rocks>.03,S=!b&&n.burst>0&&n.burst<1,P=b?.67:S?1:Math.max(n.cloud,n.disk,n.rocks);if(!b&&u.m>P+.06)continue;let E=b?1.38+u.r*5.7:.47+2.55*u.r;const U=b?.008:.44/E**1.5,N=u.a+m+x*U+n.gather*.82,L=u.h*(b?5:.081+n.cloud*2.65+.6*n.rocks);S&&(E=n.burst*(2.2+3.1*u.r)),n.body==="gas"&&!b&&(E*=1-.28*n.gather);const o=E*Math.sin(N),r=w*o+g*L,p=1/(1-.056*r),v=l*p*(1+n.rush*(b?.15:1)),T=E*Math.cos(N)*v,W=(g*o-w*L)*v;if(Math.abs(T)>i*.7||Math.abs(W)>y*.81)continue;const I=n.body,D=T*T+W*W;if(I==="pair"){const _=T*Math.cos(k)-W*Math.sin(k),X=W*Math.cos(k)+T*Math.sin(k);if((_+l*d.spacing)**2+X*X<(n.radius*l*1.14)**2||(_-l*d.spacing)**2+X*X<(n.radius*l*.62)**2)continue}else if(D<(l*n.radius)**2&&(b||I==="dark"||r<n.radius))continue;if(!b&&E<n.radius&&!S)continue;const G=(.55+u.m*1.15)*Math.min(1.6,l/99+.35)*p;a.globalAlpha=(.44+.34*Math.sin(x*(u.h+.7)+u.a*15))*P,M?(a.globalAlpha=.97*n.rocks,J(a,T,W,(.014+u.m*.045)*v,u.ink)):u.spark?(q(a,T,W,G*5,u.ink,.46),V(a,T,W,G*3.1,u.ink)):(a.fillStyle=u.ink,a.fillRect(T,W,G,G))}a.restore()}}function ze(e,t,a){const d=Math.min(27,Math.max(13,t.u*.16));for(const{id:n,x:h,y:l,r:c,b:s}of oe(t,a)){const i=n?"#83e3ff":"#ffbd50";e.save(),e.beginPath(),e.ellipse(t.x,t.y,c,s,a.tilt,0,K),e.strokeStyle=i,e.lineWidth=1.6,e.stroke(),q(e,h,l,2.4*d,i,.77),B(e,h,l,d*1.23,i),J(e,h,l,d,n?"#80ecff":"#ffac29"),e.restore()}}function ke(e,t,a,d){var h;const n=a.key==="cloud";for(const l of ie(t,d.yaw,d.pitch,d.time,d.collected)){if(l.t>=1)continue;const c=((h=d.drag)==null?void 0:h.id)===l.id,{x:s,y:i}=c?d.drag:l,y=d.time+l.id,z=Math.max(18,Math.min(28,t.u*.218))*(c?1.16:1),m=n?"#ffe298":"#97fbea";e.save(),e.globalAlpha=1-l.t,q(e,s,i,3*z,m,.47);for(let x=0;x<23;x++){const k=y+x*3.88,g=z*(.41+1.35*x/23);B(e,s+g*Math.cos(k),i+g*Math.sin(k),.65+x%4*.43,m)}e.beginPath(),e.arc(s,i,z+Math.sin(y*2)*2,0,K),e.strokeStyle=m,e.lineWidth=1.5,e.stroke(),n?(q(e,s,i,.94*z,"#ff9b34",.95),V(e,s,i,z*.92,"#fff9d8"),B(e,s,i,z*.19,"#fff")):(J(e,s,i,z*.69,"#dcac86"),J(e,s+.54*z,i+.36*z,.3*z,"#af8466")),e.restore()}}function ve(e,t,a){const d=t.getContext("2d"),n={},h=be(),l=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});let c,s;function i(){e.hidden=!0,s||(s=Q({sun:"painted-sun.png",land:"painted-earth-sphere-v6.png",stone:"painted-moon.png",ice:"painted-moon.png",bands:"painted-jupiter-cutout.png",hole:"painted-corona.png"},(k,g)=>{n[k]=g,a()}))}function y(){try{c=l&&fe(l),c&&(e.hidden=!1,n.sky&&c.paint(n.sky))}catch(k){console.warn(k),c=null}c||i()}const z=k=>{k.preventDefault(),c=null,i(),a()},m=()=>{y(),a()};y(),e.addEventListener("webglcontextlost",z),e.addEventListener("webglcontextrestored",m);const x=Q({sky:"gouache-nebula.png"},(k,g)=>{n.sky=g,c==null||c.paint(g),a()});return{draw(k,g,w){const{w:f,h:u}=k;if(f>0&&u>0){for(const b of[t,e]){const M=Math.min(devicePixelRatio,b===e?1.6:2,Math.sqrt((b===e?125e4:24e5)/(f*u))),S=Math.round(f*M),P=Math.round(u*M);(b.width!==S||b.height!==P)&&(b.width=S,b.height=P)}d.setTransform(t.width/f,0,0,t.height/u,0,0),d.clearRect(0,0,f,u),c?c.draw(k,g,w):we(d,k,g,w,n),h(d,k,g,w),F(g.key)&&ke(d,k,g,w),g.key==="seed"&&ze(d,k,w),(g.key==="hydrogen"||g.key==="helium")&&pe(d,k,w,g)}},close(){x(),s==null||s(),e.removeEventListener("webglcontextlost",z),e.removeEventListener("webglcontextrestored",m),c==null||c.close()}}}const xe=me(A),ne={hole:A("Jądro zapada się…","The core collapses…"),dwarf:A("Gaz odpływa…","The gas drifts away…"),star:A("W jądrze zaczyna się fuzja…","Fusion starts in the core…"),helium:A("W sercu gwiazdy…","Deep in the star…"),giant:A("Jądro zbiera gaz…","The core gathers gas…")},je=[A("Gwiazda","Star"),A("Planeta","Planet"),A("Czarna dziura","Black hole")],Te=["painted-sun.png","painted-earth-sphere-v6.png","painted-corona.png"],Me=()=>({yaw:0,pitch:.42,tilt:-.19,time:0,elapsed:0,key:"cloud",from:"cloud",collected:[],drag:null}),Z=e=>e.collected.filter(t=>t!=null).length,Ee=e=>Math.max(.15,Math.min(1.47,e));function Se({enabled:e,reduced:t}){const a=R.useRef(),d=R.useRef(),n=R.useRef(),h=R.useRef(),l=R.useRef(),c=R.useRef(Me()),s=R.useRef([]),[i,y]=R.useState("cloud"),[z,m]=R.useState(0),[x,k]=R.useState(!1),[g,w]=R.useState(!1),f=xe[i],u=x||t;function b(){const o=c.current;if(!h.current||!l.current)return;const r=Y(o.elapsed/te(o.key));h.current.draw(l.current,ue(o.key,o.from,r,Z(o)),o)}R.useLayoutEffect(()=>{const o=a.current,r=n.current;h.current=ve(d.current,o,b);function p(){const T=o.getBoundingClientRect(),W=r.getBoundingClientRect(),I=T.width,D=T.height,G=W.width,_=W.height;l.current={w:I,h:D,width:G,height:_,x:W.left-T.left+G/2,y:W.top-T.top+_/2,u:Math.max(1,Math.min(_/3.46,G/3.75)),spacing:Math.max(.92,Math.min(1.35,G/_*.92))},b()}const v=new ResizeObserver(p);return v.observe(o),v.observe(r),p(),()=>{v.disconnect(),h.current.close(),h.current=null}},[]);function M(o,r=!1,p=!1){const v=c.current;!r&&o!=="cloud"&&o!==v.key&&s.current.push(v.key),o==="cloud"&&(s.current=[]);const T=p||u||r||o===v.key||o==="cloud"||o==="twins"&&v.key!=="rock"&&v.key!=="giant";v.key==="seed"&&o!=="seed"&&(v.pitch=.42),o==="seed"&&(v.pitch=.83),Object.assign(v,{from:T?o:v.key,key:o,elapsed:0,drag:null,collected:[]}),(ee.includes(o)||o==="hole")&&Object.assign(v,{pitch:o==="hole"?.25:.42,tilt:-.19,yaw:0}),w(!T&&!!ne[o]),m(0),y(o),b()}function S(o,r=!1){const p=c.current;if(!F(p.key)||p.collected[o]!=null)return;p.collected[o]=u||r?p.time-1:p.time;const v=Z(p);m(v),v===3&&u?M(O[p.key][0]):b()}function P(o){const r=c.current;if(F(r.key)){const p=[0,1,2].find(v=>r.collected[v]==null);p!=null&&S(p)}else O[r.key][o]&&M(O[r.key][o])}de(e&&!u,o=>{const r=c.current;r.time+=o,r.elapsed+=o,g&&r.elapsed>te(r.key)*.62&&w(!1),Z(r)===3&&r.time-Math.max(...r.collected)>.84?M(O[r.key][0]):b()}),R.useLayoutEffect(()=>{if(!t)return;const o=c.current;w(!1),o.from=o.key,o.collected=o.collected.map(()=>o.time-1),Z(o)===3?M(O[o.key][0]):b()},[t]);function E(o,r){const p=c.current;p.pitch=Math.max(p.key==="seed"?.56:0,Ee(p.pitch+r)),p.yaw+=o,p.tilt=-.19+.23*Math.sin(p.yaw),b()}function U(){c.current.drag=null,b()}const N=he(e,{resetKey:i,begin(o){const r=c.current,p=l.current,v=o.x*o.width,T=o.y*o.height,W=r.key==="seed"&&oe(p,r).find(D=>Math.hypot(D.x-v,D.y-T)<Math.max(31,p.u*.27)),I=F(r.key)&&ie(p,r.yaw,r.pitch,r.time,r.collected).find(D=>r.collected[D.id]==null&&Math.hypot(D.x-v,D.y-T)<Math.max(34,p.u*.29));return I&&(r.drag={x:v,y:T,id:I.id}),{x:v,y:T,match:I,choice:W,yaw:r.yaw,pitch:r.pitch,moved:!1}},move(o,r){const p=o.x*o.width,v=o.y*o.height,T=c.current;Math.hypot(p-r.x,v-r.y)>7&&(r.moved=!0),T.drag?(Object.assign(T.drag,{x:p,y:v}),b()):r.moved&&E(r.yaw-T.yaw+(p-r.x)*.009,r.pitch-T.pitch+(r.y-v)*.007)},finish(o,r){const p=l.current,v=o.x*o.width,T=o.y*o.height,W=Math.hypot(v-p.x,T-p.y);U(),r.match?(!r.moved||W<Math.max(50,p.u*.81))&&S(r.match.id,r.moved):r.moved||(r.choice?P(r.choice.id):i==="twins"&&Math.hypot(Math.abs(v-p.x)-p.spacing*p.u,T-p.y)<p.u*1.08?P(v<p.x?0:1):W<Math.max(48,p.u*1.32)&&(i==="star"||i==="heart"||i==="helium"?P(1):i==="ring"||i==="dwarf"||i==="rock"||i==="giant"?E(.8,c.current.pitch>.87?-.75:.45):i!=="twins"&&i!=="seed"&&P(0)))},cancel:U}),L=A("Przeciągnij, żeby obrócić widok","Drag to turn the view");return j.jsxs("div",{className:"origin-stage","data-beat":i,children:[j.jsx("canvas",{className:"origin-sky",ref:d,"aria-hidden":"true"}),j.jsx("canvas",{className:"origin-touch",ref:a,...N,"aria-label":f.title+". "+L,role:"img",onContextMenu:o=>o.preventDefault()}),j.jsx("nav",{className:"origin-chapters","aria-label":A("Rozdziały","Chapters"),children:ee.map((o,r)=>j.jsxs("button",{type:"button","data-part":o,onClick:()=>M(o),"aria-current":o===H(i)?"step":void 0,children:[j.jsx("img",{src:le(Te[r]),alt:"",draggable:"false"}),je[r]]},o))}),j.jsx("div",{className:"origin-space",ref:n,children:j.jsxs("div",{className:"origin-tools",children:[!t&&j.jsx("button",{type:"button",className:"origin-pause","aria-label":x?A("Wznów","Resume"):A("Pauza","Pause"),onClick:()=>{Z(c.current)===3&&M(O[i][0],!1,!0),k(!x)},children:j.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",children:j.jsx("path",{d:x?"M4 2L18 10L4 18Z":"M4 2h4v16H4zm8 0h4v16h-4z"})})}),j.jsxs("button",{type:"button",className:"origin-orbit","aria-label":A("Obróć widok 3D","Turn 3D view"),title:L,onKeyDown:o=>{const r={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]}[o.key];r&&(o.preventDefault(),E(...r))},onClick:()=>E(.91,c.current.pitch>1?-1:.43),children:[j.jsxs("svg",{width:"30",height:"28",viewBox:"0 0 32 28",fill:"none",stroke:"currentColor",strokeWidth:"1.7","aria-hidden":"true",children:[j.jsx("circle",{cx:"16",cy:"14",r:"10"}),j.jsx("path",{d:"M6 12C-11 25 25 21 30 11Q32 6 25 7M10 15l4 4-4 4"})]}),j.jsx("span",{children:A("Obróć","Rotate")})]}),j.jsxs(ce,{label:A("Dlaczego?","Why?"),title:f.title,children:[j.jsx("p",{children:f.why}),j.jsx("p",{children:A("To model 3D. Zmieniamy powiększenie, a miliony lub miliardy lat oglądamy w kilka chwil.","This 3D model changes magnification and shows millions or billions of years in moments.")})]})]})}),j.jsxs("div",{className:"origin-caption","data-entering":g,children:[j.jsxs("div",{"aria-live":"polite","aria-atomic":"true",children:[j.jsx("h3",{children:g?ne[i]:f.title}),j.jsx("p",{style:g?{visibility:"hidden"}:void 0,children:f.line})]}),j.jsxs("div",{className:"origin-actions",children:[s.current.length>0&&j.jsx("button",{type:"button",className:"origin-back","aria-label":A("Poprzednia scena","Previous scene"),onClick:()=>M(s.current.pop(),!0),children:j.jsx("svg",{viewBox:"0 0 22 22",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"2.2","aria-hidden":"true",children:j.jsx("path",{d:"M10 4l-7 7 7 7M3 11h17"})})}),f.actions.map((o,r)=>j.jsxs("button",{type:"button","data-choice":r,onClick:()=>P(r),children:[o,F(i)&&j.jsxs("span",{className:"origin-counter",children:[z," / 3"]})]},r))]})]})]})}function qe({topic:e,reducedMotion:t}){return j.jsx(re,{title:e.title,eyebrow:A("Opowieść 3D","3D story"),className:"hands-on origins-room",sceneLabel:e.question,children:({enabled:a})=>j.jsx(Se,{enabled:a,reduced:t})})}export{qe as default};
