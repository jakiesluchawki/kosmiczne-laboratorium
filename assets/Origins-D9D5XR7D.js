import{o as te,j as M,s as he,a as D,t as ue}from"./index-DtFm8BXT.js";import{h as W,d as C,i as K,l as Y,f as ne,t as P,a as me}from"./Workbench-DywpYVtY.js";import{a as pe,u as fe}from"./sceneInput-B34DKL7_.js";import"./simulationClock-ktSrCX_u.js";const oe=["cloud","disk","twins"],B={cloud:["knot"],knot:["proto"],proto:["star"],star:["disk","heart"],heart:["disk","hydrogen"],hydrogen:["helium"],helium:["disk","hydrogen"],disk:["pebbles"],pebbles:["seed"],seed:["rock","ice"],ice:["giant"],rock:["twins","ice"],giant:["twins","rock"],twins:["heavy","solar"],heavy:["hole"],solar:["dwarf"],hole:["ring","solar"],ring:["solar","cloud"],dwarf:["crystal","heavy"],crystal:["cinder","dwarf"],cinder:["beam","crystal"],beam:["heavy","cloud"]};function ee(e){return["cloud","knot","proto","star","heart","hydrogen","helium"].includes(e)?"cloud":["disk","pebbles","seed","ice","rock","giant"].includes(e)?"disk":"twins"}const J=e=>e==="cloud"||e==="pebbles",V=e=>Math.max(0,Math.min(1,e));function _(e){const n=V(e);return n*n*(3-2*n)}function le(e,n,a,u,o){const{x:d,y:l,u:m,width:t,height:c}=e,s=Math.min(m*1.72,t*.365,c*.39);return Array.from({length:3},(z,p)=>{const v=o[p]==null?0:V((u-o[p])/.85),f=n*.65+u*.085+2.0943951*p-2.85+v*1.45,g=s*(1-_(v))*(1+.06*Math.cos(f));return{id:p,x:d+Math.cos(f)*g,y:l+Math.sin(f)*g*(.71+.21*Math.sin(a)),t:v}})}function ce(e,n){const a=Math.max(.56,n.pitch),u=n.tilt,o=Math.min(e.u*2.35,e.width*.38,e.height*.396/Math.sin(a));return[.48,1].map((d,l)=>{const m=n.time*(l?.19:.54)+(l?-.62:2.68)+n.yaw,t=o*d,c=t*Math.sin(a);return{id:l,r:t,b:c,x:e.x+t*Math.cos(m)*Math.cos(u)-c*Math.sin(m)*Math.sin(u),y:e.y+t*Math.cos(m)*Math.sin(u)+c*Math.sin(m)*Math.cos(u)}})}const ie={cloud:["gas",0,1,0,0,.45],knot:["gas",0,.77,.44,0,.82],proto:["sun",.48,.38,1,0,.86],star:["sun",1.16,.13,.11,0,1],heart:["cut",1.28,.08,0,0,1],hydrogen:["plasma",0,.66,0,0,0],helium:["plasma",0,.5,0,0,0],disk:["sun",.39,.27,1,1,.95],pebbles:["stone",.26,.09,0,1,.03],seed:["sun",.35,.12,.43,.41,.99],ice:["ice",.88,.15,0,.5,.15],rock:["land",1.09,.02,0,.07,.16],giant:["bands",1.33,.02,0,.03,.15],twins:["pair",.78,.06,0,0,.93],heavy:["red",1.39,.14,0,0,1],solar:["red",1.1,.1,0,0,.91],dwarf:["white",.19,.73,0,0,.9],crystal:["remnant",1.14,.28,0,0,.8],cinder:["remnant",1.14,.22,0,0,0],beam:["remnant",1.14,.22,0,0,0],hole:["dark",.69,.04,0,0,0],ring:["dark",.69,.04,1,0,0]},$=e=>({crystal:3.3,cinder:5.2,beam:1.15,helium:2.5,hole:3.2,dwarf:3.4,star:2.6,knot:1.75,giant:2.6,heart:1.1,ring:1.9})[e]||2;function re(e,n,a,u=0){e===n&&(a=1);const[o,d,l,m,t,c]=ie[e],[s,z,p,v,f,g]=ie[n],w=_(a),b=(q,Z)=>q+(Z-q)*w,y=e==="hole"&&n==="heavy",x=e==="dwarf"&&n==="solar",j=(e==="heavy"||e==="solar"&&n!=="twins"||e==="hydrogen"&&n==="heart"||e==="seed"||n==="seed"||ee(e)!==ee(n)||n==="disk"||n==="twins"||e==="twins"||["rock","giant"].includes(n)&&e!=="twins")&&e!==n,S=_(a/.44),E=_((a-.44)/.56),A=u/3,N=q=>q==="cinder"||q==="beam",U=b(N(n)?1:0,N(e)?1:0),L=q=>N(q)?1:q==="crystal"?.74:0,O=y?z*(1-S)+d*E:j?a<.45?z*(1-_(a/.45)):d*_((a-.45)/.55):b(z,d)+(e==="pebbles"?.3*A:0);return{key:e,progress:a,radius:O,crystal:b(L(n),L(e)),aperture:n==="crystal"||e==="crystal"?1-_((U-.26)/.41):0,cooling:U,beam:b(n==="beam"?1:0,e==="beam"?1:0),body:e==="crystal"&&n==="dwarf"&&a>0?o:a<(y?.44:j?.45:x?.32:.5)?s:o,cloud:b(p,l),disk:b(v,m)+(e==="cloud"?.26*A:0),rocks:b(f,t),light:y?g*(1-S):b(g,c),cut:e==="heart"?w:n==="heart"?1-w:0,gather:A,envelope:e==="giant"&&n==="ice"?w:0,rush:j?Math.sin(Math.PI*w):0,burst:(y||x)&&a<1?y?E:w:0,flash:y||e==="star"&&n==="proto"?Math.exp(-(((a-.44)*9)**2)):0}}function ye(e,n,a){const u=(n-e.x)/(1.14*e.u),o=(e.y-a)/(1.14*e.u),d=Math.max(1,Math.hypot(u,o)/.91);return[u/d,o/d]}function ge(e){function n(m,t,c,...s){return{title:m,line:t,why:c,actions:s}}const a=e("Zajrzyj do dysku","Explore the disk"),u=e("Co z gwiazdą?","What about the star?"),o=e("Od początku","Start again"),d=e("A nasze Słońce?","What about our Sun?"),l=e("A masywna gwiazda?","Try a massive star");return{cloud:n(e("Wszystko zaczęło się w obłoku","It all began in a cloud"),e("To zimny gaz i pył. Przeciągnij trzy światełka do środka.","Cold gas and dust float here. Pull the three glowing wisps to the centre."),e("Światełka pokazują, gdzie jest więcej gazu. To jeszcze nie gwiazdy. W gęstym miejscu grawitacja może ściągnąć gaz jeszcze bliżej. W jednym obłoku może tak powstać cała gromada gwiazd.","The lights mark clumps of gas. They are not stars yet. Gravity can draw gas closer together in a dense clump. A whole cluster of stars can form in one cloud."),e("Przyciągnij gaz","Draw gas in")),knot:n(e("Coraz ciaśniej, coraz goręcej","Closer and hotter"),e("Grawitacja ściąga gaz. Środek się rozgrzewa, a wokół wiruje coraz bardziej płaski dysk.","Gravity pulls gas together. The middle heats up and a spinning disk flattens around it."),e("Gdy gaz opada do środka, nabiera prędkości. Zderzenia cząsteczek zamieniają część energii ruchu w ciepło. Obracający się gaz nie wpada do środka cały naraz.","Falling gas speeds up. Collisions turn some of that motion into heat. Spinning gas cannot all fall straight in at once."),e("Zobacz, co rośnie","Watch it grow")),proto:n(e("Gwiazda w kołysce","A star in its cradle"),e("To protogwiazda. Świeci już od gorąca. Co się stanie, gdy jej środek rozgrzeje się jeszcze bardziej?","This is a protostar. It already glows with heat. What if its centre gets even hotter?"),e("Protogwiazda rośnie, zbierając gaz z dysku. Jeśli zbierze go dość dużo, w środku zrobi się wystarczająco gorąco, by wodór mógł zamieniać się w hel.","Gas from the disk helps the protostar grow. If it gathers enough, its centre gets hot enough for hydrogen to turn into helium."),e("Przyspiesz czas","Fast forward")),star:n(e("Zaświeciła gwiazda!","A star shines!"),e("Głęboko w gwieździe jądra wodoru łączą się w jądra helu. To daje gwieździe energię.","Deep inside, hydrogen nuclei join to make helium. This gives the star energy for years to come."),e("Takie łączenie to fuzja jądrowa. Energia powstaje głęboko w jądrze gwiazdy. Gorąca materia i promieniowanie wywierają ciśnienie, które równoważy przyciąganie grawitacji.","This joining is called fusion. Energy comes from deep in the core. Pressure from hot matter and radiation balances the inward pull of gravity."),a,e("Pokaż wnętrze","Look inside")),heart:n(e("Gdzie rodzi się światło?","Where does light begin?"),e("W jasnym jądrze trwa fuzja. Energia wędruje na zewnątrz. Z powierzchni dociera do nas światło.","Fusion happens in the bright core. Energy travels outwards. Light from the surface reaches us."),e("To przekrój, jak w przekrojonym jabłku. Jasny środek jest najgorętszy. Energia potrzebuje bardzo dużo czasu, żeby przebyć drogę przez wnętrze gwiazdy.","This is a cutaway, like a sliced apple. The bright centre is the hottest part. Energy takes a very long time to travel through the star."),a,e("Powiększ jądro","Zoom into the core")),hydrogen:n(e("Cztery maleńkie jądra","Four tiny nuclei"),e("Każde złote ziarenko to jądro wodoru. Co z nich powstanie w gorącym sercu gwiazdy?","Each golden bead is a hydrogen nucleus. What can they make in the hot heart of a star?"),e("Znak plus oznacza dodatni ładunek. Takie ziarenka nazywamy protonami. Odpychają się, ale w gorącym, gęstym wnętrzu gwiazdy czasem zbliżają się tak bardzo, że mogą się połączyć.","The plus sign means positive charge. We call these beads protons. They repel each other, but in a hot, dense star they can sometimes come close enough to join."),e("Zobacz fuzję","Watch fusion")),helium:n(e("Hel i porcja energii!","Helium and a burst of energy!"),e("Po kilku przemianach z czterech jąder wodoru powstało jedno jądro helu. Uwolniła się energia.","In several steps, four hydrogen nuclei made one helium nucleus. Energy was released."),e("W jądrze helu są dwa protony i dwa neutrony. Pokazujemy je w dwóch kolorach. To bilans wielu przemian w gwieździe takiej jak Słońce. Pomijamy drobne cząstki, które też wtedy powstają.","The helium nucleus has two protons and two neutrons. We show them in two colours. This sums up several reactions in a star like our Sun. We leave out the smaller particles also made along the way."),a,e("Jeszcze raz","Try again")),disk:n(e("Co wiruje wokół gwiazdy?","What circles the star?"),e("Cofnijmy czas. Gdy gwiazda dopiero rośnie, w dysku już spotykają się ziarenka pyłu.","Rewind. While the star is still growing, grains of dust are already meeting in the disk."),e("Dysk zawiera i gaz, i pył. Gdy drobiny delikatnie się zderzą, czasem się sklejają. Przy mocnym uderzeniu mogą się rozpaść.","There is both dust and gas in the disk. When grains bump gently they can stick. A hard crash can break them apart."),e("Powiększ ziarenko","Zoom in on a grain")),pebbles:n(e("Od pyłku do skały","From dust to rock"),e("Złap trzy grudki. Gdy delikatnie się spotkają, mogą się skleić.","Gather three little clumps. When they bump gently they can stick together."),e("Z pyłu rosną grudki i kamyki. Wiele drobin może też zebrać się w gęstą chmurę, którą ściska własna grawitacja. Widzimy tylko kilka z bardzo wielu spotkań.","Dust makes clumps and pebbles. Many particles can also gather into a dense cloud that shrinks under its own gravity. We see just a few of many meetings."),e("Dołącz grudkę","Add a clump")),seed:n(e("Gdzie zbudujemy planetę?","Where shall we grow a planet?"),e("Duża bryła przyciąga kolejne. Dotknij złotej skały blisko gwiazdy lub błękitnej w oddali.","A large rock attracts more pieces. Touch the golden rock near the star or the blue one far away."),e("Im więcej masy ma bryła, tym silniej przyciąga z tej samej odległości. Gdy urośnie bardzo duża, własna grawitacja nada jej prawie kulisty kształt.","The more mass a rock has, the harder it pulls from the same distance. When it grows very large its own gravity makes it almost round."),e("Blisko gwiazdy","Near the star"),e("Daleko, w chłodzie","Far away in the cold")),rock:n(e("Skalisty świat","A rocky world"),e("Tu było za gorąco na lód. Z wielu skał i metali urosła planeta. Ziemia też jest skalista.","It was too warm for ice here. Rock and metal built a planet. Earth is rocky too."),e("To jeden z możliwych światów po ostygnięciu. Kolory powierzchni są wyobrażone. Blisko młodego Słońca skały i metale mogły pozostać stałe, a woda parowała.","This is one possible world after cooling. We imagined its colours. Near the young Sun, rocks and metals could stay solid while water turned to vapour."),u,e("A daleko?","What if it’s far?")),ice:n(e("Lód pomaga rosnąć","Ice helps it grow"),e("Daleko od gwiazdy do skał dołącza lód. Szybko rośnie wielkie jądro. Wokół jest jeszcze gaz!","Far from the star, ice joins the rock. A big core grows fast. There is still gas around it!"),e("W tym miejscu było więcej stałych kawałków do zbierania. Jeśli jądro zdąży urosnąć, zanim gaz w dysku się rozproszy, może zatrzymać go bardzo dużo.","There were more solid pieces to gather here. If the core grows big enough before the gas in the disk disappears, it can hold on to a lot of gas."),e("Przyciągnij gaz","Pull in the gas")),giant:n(e("Olbrzym w pasy","A striped giant"),e("Grawitacja zatrzymała mnóstwo gazu. Widzisz chmury, tak jak na Jowiszu. Nie ma tu gdzie stanąć!","Gravity held on to lots of gas. You see clouds, just like on Jupiter. There’s nowhere to stand!"),e("To jedna z dróg do gazowego olbrzyma. W środku gaz jest coraz bardziej ściśnięty. Pasy na zewnątrz tworzą chmury pędzące w różnych kierunkach.","This is one way to make a gas giant. Gas gets more compressed deeper inside. Clouds racing in different directions make the bands."),u,e("A blisko?","What if it’s near?")),twins:n(e("Która może stać się czarną dziurą?","Which could become a black hole?"),e("Dotknij gwiazdy i zobacz, jak się zestarzeje. Niebieska ma dużo więcej masy niż Słońce.","Touch a star to see it grow old. The blue one has much more mass than the Sun."),e("Porównujemy dwie różne gwiazdy. Masywna ma więcej paliwa, lecz zużywa je o wiele szybciej. Może żyć miliony lat, gdy Słońce żyje miliardy.","We are comparing two different stars. The massive one has more fuel but uses it far faster. It may live millions of years while the Sun lives billions."),e("Masywna","Massive star"),e("Jak Słońce","Like the Sun")),solar:n(e("Słońce urośnie","The Sun will swell"),e("Za miliardy lat w jądrze zabraknie wodoru. Gwiazda spuchnie i stanie się czerwonym olbrzymem.","Billions of years from now the core will run out of hydrogen. The star will swell into a red giant."),e("Środek kurczy się i nagrzewa, a zewnętrzne warstwy rozszerzają się i stygną. Później w jądrze zajdzie też fuzja helu.","The centre shrinks and heats up while the outer layers expand and cool. Later the core will also fuse helium."),e("Zobacz, co zostanie","See what remains")),dwarf:n(e("Maleńki biały karzeł","A tiny white dwarf"),e("Gaz odpływa. Zostaje gorące jądro. Słońce ma za mało masy, by stać się czarną dziurą.","Gas drifts away. The hot core remains. The Sun has too little mass to become a black hole."),e("Biały karzeł jest mniej więcej wielkości Ziemi, ale mieści w sobie ogromną masę. Powoli stygnie. Gaz, który odleciał, może kiedyś stać się częścią nowych gwiazd.","A white dwarf is about as big as Earth but packs in enormous mass. It slowly cools. The gas that drifted away may one day become part of new stars."),e("Co będzie dalej?","What happens next?"),l),crystal:n(e("Kryształ w sercu gwiazdy","A crystal heart"),e("Mijają miliardy lat. Wnętrze karła powoli twardnieje. Przesuń palcem w prawo i zobacz, jak gaśnie.","Billions of years pass. The dwarf slowly turns solid inside. Swipe right to watch it fade."),e("Zaglądamy do środka białego karła. Choć jest tam wciąż bardzo gorąco, drobiny węgla i tlenu układają się w regularny wzór. To krystalizacja. Kolory pomagają zobaczyć, gdzie już powstał kryształ.","We are looking inside a white dwarf. Even while it is still very hot, particles of carbon and oxygen settle into a regular pattern. This is crystallisation. The colours show where a crystal has formed."),e("Przewiń czas","Fast forward"),e("Oddal widok","Zoom out")),cinder:n(e("Czarny karzeł?","A black dwarf?"),e("Tak mógłby wyglądać wystygły biały karzeł. Wszechświat jest jeszcze za młody, żeby taki powstał.","A cooled white dwarf might look like this. The universe is still too young for one to have formed."),e("Karzeł oddaje w kosmos ciepło, które w nim zostało. W bardzo dalekiej przyszłości mógłby tak ostygnąć, że nasze oczy nie dostrzegłyby już jego światła. Nikt jeszcze nie widział czarnego karła.","The dwarf loses its leftover heat to space. In the very distant future it could become too cool for our eyes to see its light. No one has ever seen a black dwarf."),e("Włącz reflektor","Shine a light"),e("Cofnij czas","Rewind")),beam:n(e("Światło wraca!","Light bounces back!"),e("Przesuwaj reflektor po karle. Jego powierzchnia może odbijać światło. A co z czarną dziurą?","Move the light across the dwarf. Its surface can reflect light. What about a black hole?"),e("To zabawa w oświetlanie wyobrażonego świata. Czarny karzeł byłby chłodną pozostałością gwiazdy. W czarnej dziurze jest granica zwana horyzontem zdarzeń. Zza tej granicy światło już do nas nie wróci.","We are shining a pretend light on an imagined world. A black dwarf would be a cool stellar remnant. A black hole has a boundary called the event horizon. Light from inside that boundary can never reach us."),l,o),heavy:n(e("Wielka gwiazda traci siły","A giant runs low on fuel"),e("Ta gwiazda szybko zużyła paliwo. Jej ciężkie jądro nie może już oprzeć się grawitacji.","This star used its fuel fast. Its heavy core can no longer resist gravity."),e("W jądrze powstało żelazo. Dalsze łączenie jego jąder nie dostarczy już energii. Wybieramy przykład z bardzo masywnym jądrem. Po innych gwiazdach może zostać gwiazda neutronowa.","Iron built up in the core. Fusing iron nuclei will no longer supply energy. Our example has a very massive core. Other stars can leave a neutron star instead."),e("Zobacz zapadanie","Watch it collapse")),hole:n(e("Powstała czarna dziura","A black hole is born"),e("Ogromna masa skupiła się tak ciasno, że zza granicy zwanej horyzontem zdarzeń nie ucieknie nawet światło.","So much mass squeezed into so little space that even light cannot escape from inside the event horizon."),e("Widzisz ciemny cień. Wokół niego światło dalekich gwiazd zakrzywia swoją drogę. To przykład powstania małej, gwiazdowej czarnej dziury. Nie każdej takiej przemianie towarzyszy silny wybuch.","You see a dark shadow. Light from distant stars bends around it. This is one way to make a stellar black hole. A bright explosion does not always happen."),e("Dodaj wirujący gaz","Add spinning gas"),d),ring:n(e("Co tak świeci?","What’s glowing?"),e("To gorący gaz na zewnątrz czarnej dziury! Obróć widok i zobacz, jak światło z drugiej strony wygina się w łuk.","Hot gas outside the black hole! Turn the view to see how light from the far side bends into an arc."),e("Grawitacja zakrzywia drogę światła. Możemy zobaczyć nawet tył dysku ponad i pod cieniem. Rysujemy ten efekt w uproszczeniu. Bez świecącego gazu byłoby tu o wiele ciemniej.","Gravity bends the path of light. We can even see the far side of the disk above and below the shadow. This is a simplified view. Without glowing gas it would be much darker here."),d,o)}}function we(e,n,a,u){const{x:o,y:d,u:l}=n,m=a.time,t=u.key==="helium",c=t?u.progress:0,s=a.yaw+m*.27,z=c>.48,p=t?_((c-.44)*1.8):0,v=t?1:_(u.progress*1.6);if(e.save(),e.globalAlpha=v,W(e,o,d,l*3.1,"#e85a17",.26),t){for(let w=0;w<60;w++){const b=w*2.4,y=p*(2.5+.72*Math.cos(w*13.4))+.13*Math.sin(m+b),x=o+Math.sin(b)*l*y,j=d+Math.cos(b)*l*y;W(e,x,j,l*.068,"#ffdf63",.7*p)}const g=Math.exp(-(((c-.48)*7)**2));W(e,o,d,l*2.4,"#fff8c6",g),e.beginPath(),e.arc(o,d,l*(.35+p*2.2),0,Math.PI*2),e.strokeStyle="rgba(255,230,139,"+p*(1-p)*3+")",e.lineWidth=4,e.stroke()}const f=[];for(let g=0;g<4;g++){const w=s+g*Math.PI*.5,b=z?.416:1.04,y=b*Math.cos(w),x=b*Math.sin(w),j=z?g%2?.28:-.28:.16*Math.sin(2*w+m*.6),S=z?a.pitch+.13:.89+a.pitch*.28,E=x*Math.cos(S)+j*Math.sin(S),A=l*v/(1-.18*E);f.push({x:o+A*y,y:d+A*(Math.sin(S)*x-j*Math.cos(S)),z:E,r:A*(z?.405:.296),neutron:z&&g%2===1})}for(const g of f.sort((w,b)=>w.z-b.z)){const{x:w,y:b,r:y,neutron:x}=g,j=x?"#62ebff":"#ffba43";W(e,w,b,y*1.56,j,.64);const S=e.createRadialGradient(w-.32*y,b-.45*y,.01*y,w,b,y);for(const[E,A]of[[0,"#fffdf4"],[.26,j],[.63,x?"#2877bb":"#ec5d13"],[.92,x?"#10274b":"#641d2d"],[1,j]])S.addColorStop(E,A);C(e,w,b,y,S),x||(e.strokeStyle="#fff6d8",e.lineWidth=.117*y,e.lineCap="round",e.beginPath(),e.moveTo(w-y*.28,b),e.lineTo(w+y*.28,b),e.moveTo(w,b-y*.28),e.lineTo(w,b+y*.28),e.stroke())}e.restore()}const be=`#version 300 es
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
#include <remnant>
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
  if(body==11)col=remnant(col,q);
  else if(body==9){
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
`,ze=`// A magnified cutaway. Facets stand for ordering in the dense core;
// their colour and size are illustrative. No accretion disk or lensing.
uniform vec4 remnantState;
uniform vec2 aim;
vec3 mineral(vec3 p){
  p=normalize(p);
  vec3 axes=abs(p);
  float planes=max(max(axes.x,axes.y),axes.z);
  float facet=max(planes,dot(axes,vec3(.58)));
  vec3 cutFace=p/facet;
  vec3 grid=abs(fract(cutFace*3.1+.5)-.5);
  float edge=min(min(grid.x,grid.y),grid.z);
  float chips=noise3(floor(cutFace*4.)+.3);
  float shine=pow(max(0.,dot(p,normalize(vec3(-.4,.62,.7)))),14.);
  float rays=.5+.5*cos(dot(cutFace,vec3(11.5,4.,7.9)));
  vec3 c=mix(vec3(.045,.15,.57),vec3(.04,.93,.95),chips*.61+rays*.31+.1*facet);
  c+=vec3(.48,.81,1.)*(.44*band(edge,.026)+.19*band(facet-.78,.017)+shine);
  c+=vec3(.8,.41,.37)*max(0.,.9-abs(p.z))*.68;
  return c;
}
vec3 remnant(vec3 back,vec2 q){
  float t=remnantState.x,cold=remnantState.y,beam=remnantState.z;
  vec2 uv=q/max(.001,radius);
  float r=length(uv);
  vec3 heat=mix(vec3(.58,.87,1.),vec3(1.,.76,.39),smoothstep(.0,.44,cold));
  heat=mix(heat,vec3(1.,.18,.032),smoothstep(.32,.75,cold));
  float power=1.-smoothstep(.1,.98,cold);
  if(r>1.){
    float plume=.62+.52*noise3(vec3(uv*16.,time*.1));
    float glow=band(r-1.,.22)*.39+band(r-1.,.062)*.87*plume;
    // A band of distant stars makes the occultation visible in silhouette.
    float veil=band(uv.y-.36*uv.x-.29,.54);
    back+=vec3(.23,.32,.49)*veil*cold*band(r-1.,.93);
    return back+heat*power*glow;
  }
  vec3 n=vec3(uv,sqrt(max(0.,1.-r*r)));
  vec3 p=world(n);
  p.xz=rot(.075*time)*p.xz;
  float w=fbm(p*5.);
  float paint=fbm(p*21.+3.6*w);
  float grainy=noise3(p*72.+paint);
  float tone=.27+.53*paint+.37*w+.2*grainy;
  vec3 shell=heat*(.81+.42*n.z)*tone*power;
  shell+=heat*power*.47*band(r-1.,.048);
  shell+=vec3(.005,.01,.032)*(1.+tone);
  // Distant starlight catches the shoulder of an otherwise dark remnant.
  shell+=cold*ice*(.085+.54*max(0.,dot(n,vec3(-.63,.69,.02))))*pow(1.-n.z,3.);
  if(beam>.0){
    vec3 dir=vec3(aim,sqrt(max(0.,1.-dot(aim,aim))));
    float d=distance(n,dir);
    float pool=.93*exp(-d*d*3.2)+.32*band(d,.16);
    vec3 surface=mix(vec3(.11,.23,.46),vec3(.97,.8,.54),smoothstep(.29,.78,paint+.17*w));
    shell+=surface*pool*beam*(.63+.45*grainy+.17*band(w-.5,.04));
    shell+=beam*vec3(.41,.64,.92)*band(d,.48)*pow(n.z,.4);
  }
  if(t>.001 && remnantState.w>.0){
    float amount=smoothstep(.04,.58,t);
    float outer=.865*sqrt(amount);
    float inner=.85*t;
    float layer=band(r-outer,.014)+.35*band(r-.92*outer,.018);
    vec3 crust=mix(gold*1.6,vec3(.56,.10,.045),smoothstep(.6,.81,r));
    crust*=.75+.42*paint+.2*sin(72.*r+paint*3.);
    vec3 center=crust;
    if(r<inner){
      vec3 s=vec3(uv/inner,sqrt(max(0.,1.-square(r/inner))));
      s=world(s);
      s.xz=rot(.16*time)*s.xz;
      center=mineral(s)*(.72+.48*grainy);
      center+=ice*band(r-inner,.027);
    }
    float visible=amount*remnantState.w;
    shell=mix(shell,center,(1.-smoothstep(outer-.009,outer+.009,r))*visible);
    shell+=vec3(1.,.87,.53)*layer*visible;
  }
  return shell;
}
`;function ke(e,n,a,u,o){const{x:d,y:l,u:m}=n,t=m*a.radius,c=a.cooling,s=c<.36?"#aeebff":c<.67?"#ffbb6e":"#ef552e";if(!(t<=0)){if(W(e,d,l,1.81*t,"#4785c7",.38),W(e,d,l,t*1.53,s,1-c),e.save(),C(e,d,l,t,"#03081b"),e.clip(),e.globalAlpha=1-c,C(e,d,l,t,s),o.sun&&(e.globalAlpha*=.28,e.drawImage(o.sun,d-t*1.18,l-t*1.18,t*2.36,t*2.36)),e.globalAlpha=1,a.crystal>.02&&a.aperture>0){e.globalAlpha=a.aperture;const z=t*Math.min(1,a.crystal*1.7);C(e,d,l,.86*z,"#ffd580"),C(e,d,l,.81*z,"#983f29"),W(e,d,l,.78*z,"#ffd278",.95),e.save(),e.translate(d,l),e.rotate(u.yaw+.11*u.time);for(let p=0;p<16;p++){const v=.84*t*a.crystal,f=(x,j)=>({x:Math.cos(x*Math.PI/8)*v*j,y:Math.sin(x*Math.PI/8)*v*j}),g=f(p,1),w=f(p+1,1),b=f(p+.55,.52),y=["#448cda","#52e5ee","#344787","#bbf4ff","#398597"];K(e,[g,w,b],y[p%5],1,!0),K(e,[g,b,f(p-.45,.52)],y[(p+2)%5],1,!0),K(e,[f(p,0),b,f(p-.45,.52)],y[(p+1)%5],1,!0)}e.restore()}if(e.globalAlpha=1,a.beam){const z=d+u.lamp[0]*t,p=l-u.lamp[1]*t;W(e,z,p,t*.98,"#ffdf95",a.beam),o.stone&&(e.globalCompositeOperation="multiply",e.globalAlpha=.6*a.beam,e.drawImage(o.stone,d-t*1.18,l-t*1.18,t*2.36,t*2.36))}e.restore()}}function ve(e,n,a,u){const{x:o,y:d,u:l}=n,m=l*a.radius;if(a.beam>.001){const f=o+u.lamp[0]*m,g=d-u.lamp[1]*m;e.save(),e.globalAlpha=a.beam,W(e,f,g,m*.17,"#ffd596",.32),e.translate(f,g);for(let w=0;w<4;w++)e.rotate(Math.PI*.5),e.beginPath(),e.arc(0,0,m*.17,-.46,.46),e.lineWidth=1.6,e.strokeStyle="#fff6c1",e.stroke();e.restore()}if(a.key!=="crystal"&&a.key!=="cinder")return;const t=Math.min(m*1.09,n.width*.38),c=a.cooling;e.save(),e.globalAlpha=Math.min(1,a.crystal*3)*(1-c);const s=f=>({x:o+t*(2*f-1),y:d+m*1.25-Math.pow(2*f-1,2)*.34*m}),z=Array.from({length:49},(f,g)=>s(g/48));K(e,z,"#ffdb956e",1.3);for(let f=0;f<9;f++){const g=s(f/8);C(e,g.x,g.y,f%4?1.5:2.6,"#ffdf97")}const p=s(1);K(e,[{x:p.x-10,y:p.y-1},p,{x:p.x-4,y:p.y+10}],"#ffe4a0",2.3);const v=s(c||.46+.44*Math.sin(u.time*1.4));W(e,v.x,v.y,17,"#ffb128",.8),C(e,v.x,v.y,4,"#fff4cd"),e.restore()}const xe=be.replace("#include <remnant>",ze),Q=Math.PI*2,je=["gas","sun","stone","ice","land","bands","red","white","dark","pair","plasma","remnant"];function de(){let e=182847;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Me(e){function n(t,c){const s=e.createShader(t);if(e.shaderSource(s,c.trim()),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(s));return s}const a=e.createProgram();for(const t of[n(e.VERTEX_SHADER,`#version 300 es
    void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`),n(e.FRAGMENT_SHADER,xe)])e.attachShader(a,t),e.deleteShader(t);if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a));e.useProgram(a);const o=Object.fromEntries(["body","size","centre","eye","sky","stage","events","grain","painting","remnantState","aim"].map(t=>[t,e.getUniformLocation(a,t)])),d=["grain","painting"].map((t,c)=>{const s=e.createTexture();return e.activeTexture(e.TEXTURE0+c),e.bindTexture(e.TEXTURE_2D,s),e.uniform1i(o[t],c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),s}),l=de(),m=new Uint8Array(256*256*2);for(let t=0;t<m.length;t+=2)m[t]=l()*256;for(let t=0;t<256;t++)for(let c=0;c<256;c++)m[(t*256+c)*2+1]=m[((t+17&255)*256+(c+37&255))*2];return e.activeTexture(e.TEXTURE0),e.texImage2D(e.TEXTURE_2D,0,e.RG8,256,256,0,e.RG,e.UNSIGNED_BYTE,m),e.activeTexture(e.TEXTURE1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([9,22,56,255])),{paint(t){e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t)},draw(t,c,s){const{width:z,height:p}=e.canvas,v=z/t.w;e.viewport(0,0,z,p),e.uniform2f(o.size,z,p),e.uniform2f(o.centre,t.x*v,p-t.y*v),e.uniform1i(o.body,je.indexOf(c.body==="cut"?"sun":c.body)),e.uniform4f(o.eye,t.u*v,s.time,s.yaw,s.pitch),e.uniform4f(o.sky,c.radius,c.cloud,c.disk,c.light),e.uniform4f(o.stage,c.rush,c.burst,c.cut,c.gather),e.uniform4f(o.events,c.flash,c.envelope,s.tilt,t.spacing),e.uniform4f(o.remnantState,c.crystal,c.cooling,c.beam,c.aperture),e.uniform2f(o.aim,...s.lamp),e.drawArrays(e.TRIANGLES,0,3)},close(){e.useProgram(null),e.deleteProgram(a),d.forEach(t=>e.deleteTexture(t))}}}function ae(e,n,a,u,o){e.save(),e.translate(n,a),e.fillStyle=o,e.beginPath(),e.moveTo(0,-u);for(let d=0;d<4;d++)e.quadraticCurveTo(0,0,u,0),e.rotate(Math.PI/2);e.fill(),e.restore()}function Te(e,n,a,u,o){const{x:d,y:l,u:m,w:t,h:c}=n,s=Math.max(.1,a.radius*m);if(o.sky){const p=Math.max(t/o.sky.width,c/o.sky.height);e.globalAlpha=.46+a.cloud*.45,e.drawImage(o.sky,(t-o.sky.width*p)*.5,(c-o.sky.height*p)*.5,o.sky.width*p,o.sky.height*p),e.globalAlpha=1}if(a.disk){e.save(),e.translate(d,l),e.rotate(u.tilt),e.scale(1,Math.sin(u.pitch));for(let p=0;p<48;p++)e.beginPath(),e.arc(0,0,(.72+p*.046)*m,0,Q),e.globalAlpha=a.disk*(1-p/48)*.24,e.lineWidth=m*(.12+.05*Math.sin(p)),e.strokeStyle=p%4?"#ed8842":"#fff7b2",e.stroke();e.restore()}function z(p,v,f,g){W(e,p,l,v*2.35,f,.92),ne(e,{x:p,y:l},v,g,1.18,f)}if(a.body==="remnant")return ke(e,n,a,u,o);if(a.body!=="plasma"){if(a.body==="pair")z(d-m*n.spacing,s*1.14,"#7abaff"),z(d+m*n.spacing,s*.62,"#ff9333",o.sun);else if(a.body==="gas")W(e,d,l,m,"#ed7337",.75),ae(e,d,l,.39*m,"#ffe3a2");else if(a.body==="dark")W(e,d,l,s*1.26,"#ffce87",.84),C(e,d,l,s,"#01030a"),o.hole&&(e.save(),e.translate(d,l),e.rotate(u.tilt+.2),e.globalAlpha=a.disk,e.drawImage(o.hole,-3.56*s,-1.84*s,7.12*s,3.68*s),e.restore());else if(["cut","sun","white","red"].includes(a.body)){if(z(d,s,a.body==="white"?"#c5edff":a.body==="red"?"#fe4116":"#ffaa42",a.body==="white"?null:o.sun),a.body==="red"&&C(e,d,l,s,"#f43100aa"),a.cut)for(const[p,v]of[[1,"#e54415"],[.75,"#ff9623"],[.26,"#fffde4"]])e.beginPath(),e.moveTo(d,l),e.arc(d,l,s*p,-1.3*a.cut,1.3*a.cut),e.fillStyle=v,e.fill()}else ne(e,{x:d,y:l},s,o[a.body],1.22,a.body==="stone"?"#c28e64":"#85caff",[-.8,.5,.5]);a.flash&&W(e,d,l,2*m,"#ffe2ac",a.flash*.74)}}function Se(){const e=de(),n=Array.from({length:1450},(a,u)=>({a:e()*Q,r:e(),h:e()-.5,m:e(),spark:u%27===0,ink:["#ffdb96","#ccf0ff","#ffedca","#ffa662","#a3c6ff"][u%5]}));return(a,u,o,d)=>{const{u:l,x:m,y:t,w:c,h:s}=u,{pitch:z,yaw:p,time:v,tilt:f}=d,g=Math.sin(z),w=Math.cos(z);a.save(),a.translate(m,t),a.rotate(f);for(let b=0;b<n.length;b++){const y=n[b],x=b<422,j=b>=422&&b<473&&o.rocks>.03,S=!x&&o.burst>0&&o.burst<1,E=x?.67:S?1:Math.max(o.cloud,o.disk,o.rocks);if(!x&&y.m>E+.06)continue;let A=x?1.38+y.r*5.7:.47+2.55*y.r;const N=x?.008:.44/A**1.5,U=y.a+p+v*N+o.gather*.82,L=y.h*(x?5:.081+o.cloud*2.65+.6*o.rocks);S&&(A=o.burst*(2.2+3.1*y.r)),o.body==="gas"&&!x&&(A*=1-.28*o.gather);const O=A*Math.sin(U),q=w*O+g*L,Z=1/(1-.056*q),r=l*Z*(1+o.rush*(x?.15:1)),i=A*Math.cos(U)*r,h=(g*O-w*L)*r;if(Math.abs(i)>c*.7||Math.abs(h)>s*.81)continue;const k=o.body,T=i*i+h*h;if(k==="pair"){const I=i*Math.cos(f)-h*Math.sin(f),F=h*Math.cos(f)+i*Math.sin(f);if((I+l*u.spacing)**2+F*F<(o.radius*l*1.14)**2||(I-l*u.spacing)**2+F*F<(o.radius*l*.62)**2)continue}else if(T<(l*o.radius)**2&&(x||k==="dark"||k==="remnant"||q<o.radius))continue;if(!x&&A<o.radius&&!S)continue;const R=(.55+y.m*1.15)*Math.min(1.6,l/99+.35)*Z;a.globalAlpha=(.44+.34*Math.sin(v*(y.h+.7)+y.a*15))*E,j?(a.globalAlpha=.97*o.rocks,Y(a,i,h,(.014+y.m*.045)*r,y.ink)):y.spark?(W(a,i,h,R*5,y.ink,.46),ae(a,i,h,R*3.1,y.ink)):(a.fillStyle=y.ink,a.fillRect(i,h,R,R))}a.restore()}}function Ae(e,n,a){const u=Math.min(27,Math.max(13,n.u*.16));for(const{id:o,x:d,y:l,r:m,b:t}of ce(n,a)){const c=o?"#83e3ff":"#ffbd50";e.save(),e.beginPath(),e.ellipse(n.x,n.y,m,t,a.tilt,0,Q),e.strokeStyle=c,e.lineWidth=1.6,e.stroke(),W(e,d,l,2.4*u,c,.77),C(e,d,l,u*1.23,c),Y(e,d,l,u,o?"#80ecff":"#ffac29"),e.restore()}}function Pe(e,n,a,u){var d;const o=a.key==="cloud";for(const l of le(n,u.yaw,u.pitch,u.time,u.collected)){if(l.t>=1)continue;const m=((d=u.drag)==null?void 0:d.id)===l.id,{x:t,y:c}=m?u.drag:l,s=u.time+l.id,z=Math.max(18,Math.min(28,n.u*.218))*(m?1.16:1),p=o?"#ffe298":"#97fbea";e.save(),e.globalAlpha=1-l.t,W(e,t,c,3*z,p,.47);for(let v=0;v<23;v++){const f=s+v*3.88,g=z*(.41+1.35*v/23);C(e,t+g*Math.cos(f),c+g*Math.sin(f),.65+v%4*.43,p)}e.beginPath(),e.arc(t,c,z+Math.sin(s*2)*2,0,Q),e.strokeStyle=p,e.lineWidth=1.5,e.stroke(),o?(W(e,t,c,.94*z,"#ff9b34",.95),ae(e,t,c,z*.92,"#fff9d8"),C(e,t,c,z*.19,"#fff")):(Y(e,t,c,z*.69,"#dcac86"),Y(e,t+.54*z,c+.36*z,.3*z,"#af8466")),e.restore()}}function We(e,n,a){const u=n.getContext("2d"),o={},d=Se(),l=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});let m,t;function c(){e.hidden=!0,t||(t=te({sun:"painted-sun.png",land:"painted-earth-sphere-v6.png",stone:"painted-moon.png",ice:"painted-moon.png",bands:"painted-jupiter-cutout.png",hole:"painted-corona.png"},(f,g)=>{o[f]=g,a()}))}function s(){try{m=l&&Me(l),m&&(e.hidden=!1,o.sky&&m.paint(o.sky))}catch(f){console.warn(f),m=null}m||c()}const z=f=>{f.preventDefault(),m=null,c(),a()},p=()=>{s(),a()};s(),e.addEventListener("webglcontextlost",z),e.addEventListener("webglcontextrestored",p);const v=te({sky:"gouache-nebula.png"},(f,g)=>{o.sky=g,m==null||m.paint(g),a()});return{draw(f,g,w){const{w:b,h:y}=f;if(b>0&&y>0){for(const x of[n,e]){const j=Math.min(devicePixelRatio,x===e?1.6:2,Math.sqrt((x===e?125e4:24e5)/(b*y))),S=Math.round(b*j),E=Math.round(y*j);(x.width!==S||x.height!==E)&&(x.width=S,x.height=E)}u.setTransform(n.width/b,0,0,n.height/y,0,0),u.clearRect(0,0,b,y),m?m.draw(f,g,w):Te(u,f,g,w,o),d(u,f,g,w),g.body==="remnant"&&ve(u,f,g,w),J(g.key)&&Pe(u,f,g,w),g.key==="seed"&&Ae(u,f,w),(g.key==="hydrogen"||g.key==="helium")&&we(u,f,w,g)}},close(){v(),t==null||t(),e.removeEventListener("webglcontextlost",z),e.removeEventListener("webglcontextrestored",p),m==null||m.close()}}}const Ee=ge(P),se={cinder:P("Dużo, dużo później…","Far, far in the future…"),hole:P("Jądro zapada się…","The core collapses…"),dwarf:P("Gaz odpływa…","The gas drifts away…"),star:P("W jądrze zaczyna się fuzja…","Fusion starts in the core…"),helium:P("W sercu gwiazdy…","Deep in the star…"),giant:P("Jądro zbiera gaz…","The core gathers gas…")},qe=[P("Gwiazda","Star"),P("Planeta","Planet"),P("Czarna dziura","Black hole")],Re=["painted-sun.png","painted-earth-sphere-v6.png","painted-corona.png"],De=e=>({yaw:0,pitch:.42,tilt:-.19,time:0,elapsed:0,key:e,from:e,collected:[],drag:null,preview:null,lamp:[-.34,.29]}),X=e=>e.collected.filter(n=>n!=null).length,Ie=e=>Math.max(.15,Math.min(1.47,e));function Ce({enabled:e,reduced:n}){const a=D.useRef(),u=D.useRef(),o=D.useRef(),d=D.useRef(),l=D.useRef(),[m]=D.useState(()=>new URLSearchParams(location.search).get("epilogue")==="1"?"crystal":"cloud"),t=D.useRef(De(m)),c=D.useRef(m==="crystal"?["dwarf"]:[]),[s,z]=D.useState(m),[p,v]=D.useState(0),[f,g]=D.useState(!1),[w,b]=D.useState(!1),y=Ee[s],x=f||n;function j(){const r=t.current;if(!d.current||!l.current)return;const i=V(r.elapsed/$(r.key)),h=r.preview==null?re(r.key,r.from,i,X(r)):re("cinder","crystal",r.preview);d.current.draw(l.current,h,r)}D.useLayoutEffect(()=>{const r=a.current,i=o.current;d.current=We(u.current,r,j);function h(){const T=r.getBoundingClientRect(),R=i.getBoundingClientRect(),I=T.width,F=T.height,G=R.width,H=R.height;l.current={w:I,h:F,width:G,height:H,x:R.left-T.left+G/2,y:R.top-T.top+H/2,u:Math.max(1,Math.min(H/3.46,G/3.75)),spacing:Math.max(.92,Math.min(1.35,G/H*.92))},j()}const k=new ResizeObserver(h);return k.observe(r),k.observe(i),h(),()=>{k.disconnect(),d.current.close(),d.current=null}},[]);function S(r,i=!1,h=!1){const k=t.current;!i&&r!=="cloud"&&r!==k.key&&(c.current[c.current.length-1]===r?c.current.pop():c.current.push(k.key)),r==="cloud"&&(c.current=[]);const T=h||x||i||r===k.key||r==="cloud"||r==="twins"&&k.key!=="rock"&&k.key!=="giant";k.key==="seed"&&r!=="seed"&&(k.pitch=.42),r==="seed"&&(k.pitch=.83),Object.assign(k,{from:T?r:k.key,key:r,elapsed:0,drag:null,collected:[],preview:null}),r==="beam"&&(k.lamp=[-.34,.29]),(oe.includes(r)||r==="hole")&&Object.assign(k,{pitch:r==="hole"?.25:.42,tilt:-.19,yaw:0}),b(!T&&!!se[r]),v(0),z(r),j()}function E(r,i=!1){const h=t.current;if(!J(h.key)||h.collected[r]!=null)return;h.collected[r]=x||i?h.time-1:h.time;const k=X(h);v(k),k===3&&x?S(B[h.key][0]):j()}function A(r){const i=t.current;if(J(i.key)){const h=[0,1,2].find(k=>i.collected[k]==null);h!=null&&E(h)}else B[i.key][r]&&S(B[i.key][r])}pe(e&&!x,r=>{const i=t.current;i.time+=r,i.elapsed+=r,w&&i.elapsed>$(i.key)*.62&&b(!1),X(i)===3&&i.time-Math.max(...i.collected)>.84?S(B[i.key][0]):j()}),D.useLayoutEffect(()=>{if(!n)return;const r=t.current;b(!1),r.from=r.key,r.collected=r.collected.map(()=>r.time-1),X(r)===3?S(B[r.key][0]):j()},[n]);function N(r,i){const h=t.current;h.pitch=Math.max(h.key==="seed"?.56:0,Ie(h.pitch+i)),h.yaw+=r,h.tilt=-.19+.23*Math.sin(h.yaw),j()}function U(){t.current.drag=null,t.current.preview=null,j()}function L(r,i){t.current.lamp=ye(l.current,r,i),j()}const O=fe(e,{resetKey:s,begin(r){const i=t.current,h=l.current,k=r.x*r.width,T=r.y*r.height,R=i.key==="seed"&&ce(h,i).find(G=>Math.hypot(G.x-k,G.y-T)<Math.max(31,h.u*.27)),I=J(i.key)&&le(h,i.yaw,i.pitch,i.time,i.collected).find(G=>i.collected[G.id]==null&&Math.hypot(G.x-k,G.y-T)<Math.max(34,h.u*.29));I&&(i.drag={x:k,y:T,id:I.id});const F=Math.hypot(k-h.x,T-h.y)<h.u*1.32||s==="crystal"&&Math.abs(k-h.x)<h.u*1.4&&T>h.y&&T<h.y+h.u*1.65;return F&&s==="beam"&&L(k,T),{x:k,y:T,match:I,choice:R,over:F,yaw:i.yaw,pitch:i.pitch,moved:!1}},move(r,i){const h=r.x*r.width,k=r.y*r.height,T=t.current;Math.hypot(h-i.x,k-i.y)>7&&(i.moved=!0),i.over&&s==="beam"?L(h,k):i.over&&s==="crystal"&&i.moved?(T.preview=V((h-i.x)/(1.46*l.current.u)),j()):T.drag?(Object.assign(T.drag,{x:h,y:k}),j()):i.moved&&N(i.yaw-T.yaw+(h-i.x)*.009,i.pitch-T.pitch+(i.y-k)*.007)},finish(r,i){const h=l.current,k=r.x*r.width,T=r.y*r.height,R=Math.hypot(k-h.x,T-h.y),I=t.current.preview;if(I!=null&&I>.25){S("cinder"),x||(t.current.elapsed=I*$("cinder")),j();return}if(U(),i.over&&s==="beam"){L(k,T);return}if(i.over&&s==="crystal"&&!i.moved){A(0);return}i.match?(!i.moved||R<Math.max(50,h.u*.81))&&E(i.match.id,i.moved):i.moved||(i.choice?A(i.choice.id):s==="twins"&&Math.hypot(Math.abs(k-h.x)-h.spacing*h.u,T-h.y)<h.u*1.08?A(k<h.x?0:1):R<Math.max(48,h.u*1.32)&&(s==="star"||s==="heart"||s==="helium"?A(1):s==="ring"||s==="rock"||s==="giant"?N(.8,t.current.pitch>.87?-.75:.45):s!=="twins"&&s!=="seed"&&A(0)))},cancel:U}),q=P("Przeciągnij, żeby obrócić widok","Drag to turn the view"),Z=s==="beam"?P("Dotknij powierzchni, żeby ją oświetlić","Touch the surface to light it up"):s==="crystal"?P("Przesuń w prawo, żeby przewinąć czas","Swipe right to fast forward"):q;return M.jsxs("div",{className:"origin-stage","data-beat":s,children:[M.jsx("canvas",{className:"origin-sky",ref:u,"aria-hidden":"true"}),M.jsx("canvas",{className:"origin-touch",ref:a,...O,"aria-label":y.title+". "+Z,role:"img",onContextMenu:r=>r.preventDefault()}),M.jsx("nav",{className:"origin-chapters","aria-label":P("Rozdziały","Chapters"),children:oe.map((r,i)=>M.jsxs("button",{type:"button","data-part":r,onClick:()=>S(r),"aria-current":r===ee(s)?"step":void 0,children:[M.jsx("img",{src:me(Re[i]),alt:"",draggable:"false"}),qe[i]]},r))}),M.jsx("div",{className:"origin-space",ref:o,children:M.jsxs("div",{className:"origin-tools",children:[!n&&M.jsx("button",{type:"button",className:"origin-pause","aria-label":f?P("Wznów","Resume"):P("Pauza","Pause"),onClick:()=>{X(t.current)===3&&S(B[s][0],!1,!0),g(!f)},children:M.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",children:M.jsx("path",{d:f?"M4 2L18 10L4 18Z":"M4 2h4v16H4zm8 0h4v16h-4z"})})}),M.jsxs("button",{type:"button",className:"origin-orbit","aria-label":P("Obróć widok 3D","Turn 3D view"),title:q,onKeyDown:r=>{const i={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]}[r.key];i&&(r.preventDefault(),N(...i))},onClick:()=>N(.91,t.current.pitch>1?-1:.43),children:[M.jsxs("svg",{width:"30",height:"28",viewBox:"0 0 32 28",fill:"none",stroke:"currentColor",strokeWidth:"1.7","aria-hidden":"true",children:[M.jsx("circle",{cx:"16",cy:"14",r:"10"}),M.jsx("path",{d:"M6 12C-11 25 25 21 30 11Q32 6 25 7M10 15l4 4-4 4"})]}),M.jsx("span",{children:P("Obróć","Rotate")})]}),s==="beam"&&M.jsx("button",{type:"button",className:"origin-light","aria-label":P("Przesuń reflektor","Move the light"),onKeyDown:r=>{const i={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[r.key];if(!i)return;r.preventDefault();const[h,k]=t.current.lamp,T=l.current;L(T.x+(h+i[0])*1.14*T.u,T.y-(k+i[1])*1.14*T.u)},onClick:()=>{const[r,i]=t.current.lamp,h=Math.atan2(i,r)+Math.PI*.52;t.current.lamp=[.62*Math.cos(h),.62*Math.sin(h)],j()},children:M.jsx("svg",{width:"26",height:"26",viewBox:"0 0 26 26",fill:"none",stroke:"currentColor",strokeWidth:"1.8","aria-hidden":"true",children:M.jsx("path",{d:"M3 19l7-7 4 4-7 7zM10 12l1-5 8 8-5 1M16 7l2-4m1 7 4-4m-1 7 3-1"})})}),M.jsxs(ue,{label:P("Dlaczego?","Why?"),title:y.title,children:[M.jsx("p",{children:y.why}),s!=="cinder"&&s!=="beam"&&M.jsx("p",{children:P("To model 3D. Zmieniamy powiększenie, a miliony lub miliardy lat oglądamy w kilka chwil.","This 3D model changes magnification and shows millions or billions of years in moments.")})]})]})}),M.jsxs("div",{className:"origin-caption","data-entering":w,children:[M.jsxs("div",{"aria-live":"polite","aria-atomic":"true",children:[M.jsx("h3",{children:w?se[s]:y.title}),M.jsx("p",{style:w?{visibility:"hidden"}:void 0,children:y.line})]}),M.jsxs("div",{className:"origin-actions",children:[c.current.length>0&&M.jsx("button",{type:"button",className:"origin-back","aria-label":P("Poprzednia scena","Previous scene"),onClick:()=>S(c.current.pop(),!0),children:M.jsx("svg",{viewBox:"0 0 22 22",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"2.2","aria-hidden":"true",children:M.jsx("path",{d:"M10 4l-7 7 7 7M3 11h17"})})}),y.actions.map((r,i)=>M.jsxs("button",{type:"button","data-choice":i,onClick:()=>A(i),children:[r,J(s)&&M.jsxs("span",{className:"origin-counter",children:[p," / 3"]})]},i))]})]})]})}function _e({topic:e,reducedMotion:n}){return M.jsx(he,{title:e.title,eyebrow:P("Opowieść 3D","3D story"),className:"hands-on origins-room",sceneLabel:e.question,children:({enabled:a})=>M.jsx(Ce,{enabled:a,reduced:n})})}export{_e as default};
