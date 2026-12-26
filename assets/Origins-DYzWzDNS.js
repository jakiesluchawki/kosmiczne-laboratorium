import{o as xe,j as S,s as Le,a as R,t as Ne}from"./index-D1yc9QjO.js";import{h as E,d as D,i as O,l as Ze,n as oe,f as de,t as q,a as je}from"./Workbench-psbBhmZI.js";import{a as Oe,u as Ue}from"./sceneInput-DI6Qh29-.js";import"./simulationClock-ktSrCX_u.js";const Me=["cloud","disk","twins","nova"],Q={cloud:["knot"],knot:["proto"],proto:["star"],star:["disk","heart"],heart:["disk","hydrogen"],hydrogen:["helium"],helium:["disk","hydrogen"],disk:["pebbles"],pebbles:["seed"],seed:["rock","ice"],ice:["giant"],rock:["twins","ice"],giant:["twins","rock"],twins:["heavy","solar"],heavy:["hole","nova"],solar:["dwarf"],nova:["neutron","heavy"],neutron:["pulsar","nova"],pulsar:["heavy"],hole:["ring","solar"],ring:["solar","cloud"],dwarf:["crystal","heavy"],crystal:["cinder","dwarf"],cinder:["beam","crystal"],beam:["heavy","cloud"]};function pe(e){return["cloud","knot","proto","star","heart","hydrogen","helium"].includes(e)?"cloud":["disk","pebbles","seed","ice","rock","giant"].includes(e)?"disk":["nova","neutron","pulsar"].includes(e)?"nova":"twins"}const te=e=>e==="cloud"||e==="pebbles",he=e=>Math.max(0,Math.min(1,e));function G(e){const t=he(e);return t*t*(3-2*t)}function Ce(e,t,a,c,o){const{x:l,y:i,u,width:n,height:d}=e,h=Math.min(u*1.72,n*.365,d*.39);return Array.from({length:3},(z,f)=>{const j=o[f]==null?0:he((c-o[f])/.85),p=t*.65+c*.085+2.0943951*f-2.85+j*1.45,m=h*(1-G(j))*(1+.06*Math.cos(p));return{id:f,x:l+Math.cos(p)*m,y:i+Math.sin(p)*m*(.71+.21*Math.sin(a)),t:j}})}function Re(e,t){const a=Math.max(.56,t.pitch),c=t.tilt,o=Math.min(e.u*2.35,e.width*.38,e.height*.396/Math.sin(a));return[.48,1].map((l,i)=>{const u=t.time*(i?.19:.54)+(i?-.62:2.68)+t.yaw,n=o*l,d=n*Math.sin(a);return{id:i,r:n,b:d,x:e.x+n*Math.cos(u)*Math.cos(c)-d*Math.sin(u)*Math.sin(c),y:e.y+n*Math.cos(u)*Math.sin(c)+d*Math.sin(u)*Math.cos(c)}})}const Te={cloud:["gas",0,1,0,0,.45],knot:["gas",0,.77,.44,0,.82],proto:["sun",.48,.38,1,0,.86],star:["sun",1.16,.13,.11,0,1],heart:["cut",1.28,.08,0,0,1],hydrogen:["plasma",0,.66,0,0,0],helium:["plasma",0,.5,0,0,0],disk:["sun",.39,.27,1,1,.95],pebbles:["stone",.26,.09,0,1,.03],seed:["sun",.35,.12,.43,.41,.99],ice:["ice",.88,.15,0,.5,.15],rock:["land",1.09,.02,0,.07,.16],giant:["bands",1.33,.02,0,.03,.15],twins:["pair",.78,.06,0,0,.93],heavy:["red",1.39,.14,0,0,1],solar:["red",1.1,.1,0,0,.91],dwarf:["white",.19,.73,0,0,.9],crystal:["remnant",1.14,.28,0,0,.8],cinder:["remnant",1.14,.22,0,0,0],beam:["remnant",1.14,.22,0,0,0],nova:["compact",.142,.25,0,0,1],neutron:["compact",.85,.13,0,0,1],pulsar:["compact",.46,.08,0,0,1],hole:["dark",.69,.04,0,0,0],ring:["dark",.69,.04,1,0,0]},le=e=>({nova:4.2,neutron:2.55,pulsar:1.55,crystal:3.3,cinder:5.2,beam:1.15,helium:2.5,hole:3.2,dwarf:3.4,star:2.6,knot:1.75,giant:2.6,heart:1.1,ring:1.9})[e]||2;function Se(e,t,a,c=0){e===t&&(a=1);const[o,l,i,u,n,d]=Te[e],[h,z,f,j,p,m]=Te[t],y=G(a),w=(W,C)=>W+(C-W)*y,g=e==="hole"&&t==="heavy",v=e==="nova"&&t==="heavy",x=e==="dwarf"&&t==="solar",T=!v&&(e==="heavy"||e==="solar"&&t!=="twins"||e==="hydrogen"&&t==="heart"||e==="seed"||t==="seed"||pe(e)!==pe(t)||t==="disk"||t==="twins"||e==="twins"||["rock","giant"].includes(t)&&e!=="twins")&&e!==t,M=G(a/.44),P=G((a-.44)/.56),L=c/3,I=W=>W==="cinder"||W==="beam",N=w(I(t)?1:0,I(e)?1:0),U=W=>I(W)?1:W==="crystal"?.74:0,J=W=>W==="nova"?1:0,_=W=>W==="neutron"||W==="pulsar"?1:0,H=v?z+(l-z)*G(a/.36):g?z*(1-M)+l*P:T?a<.45?z*(1-G(a/.45)):l*G((a-.45)/.55):w(z,l)+(e==="pebbles"?.3*L:0);return{key:e,progress:a,radius:H,ejecta:v?G((a-.36)/.64):w(J(t),J(e)),zoomCore:w(_(t),_(e)),radio:w(t==="pulsar"?1:0,e==="pulsar"?1:0),crystal:w(U(t),U(e)),aperture:t==="crystal"||e==="crystal"?1-G((N-.26)/.41):0,cooling:N,beam:w(t==="beam"?1:0,e==="beam"?1:0),body:e==="crystal"&&t==="dwarf"&&a>0?o:a<(v?.36:g?.44:T?.45:x?.32:.5)?h:o,cloud:w(f,i),disk:w(j,u)+(e==="cloud"?.26*L:0),rocks:w(p,n),light:g?m*(1-M):w(m,d),cut:e==="heart"?y:t==="heart"?1-y:0,gather:L,envelope:e==="giant"&&t==="ice"?y:0,rush:T?Math.sin(Math.PI*y):0,burst:v&&a<1?G((a-.36)/.64):(g||x)&&a<1?g?P:y:0,flash:v?.82*Math.exp(-(((a-.385)*10)**2)):g||e==="star"&&t==="proto"?Math.exp(-(((a-.44)*9)**2)):0}}function _e(e,t,a){const c=(t-e.x)/(1.14*e.u),o=(e.y-a)/(1.14*e.u),l=Math.max(1,Math.hypot(c,o)/.91);return[c/l,o/l]}const ie=Math.PI/180,fe=2.8,ye=39*ie,ue=11*ie,ne=Math.PI/2-ye,ge=5*ie,ce=e=>Math.abs(e-ne)<ue,we=e=>Math.min(79*ie,Math.max(-12*ie,e));function $(e,t){const a=Math.sin(e),c=Math.cos(e),o=Math.cos(t),l=Math.sin(t),i=Math.sin(ye),u=Math.cos(ye),n=[a,c,0],d=[c*o,-a*o,l],h=[-c*l,a*l,o],z=[u*a+i*c*o,u*c-i*a*o,i*l],f=[-i*a+u*c*o,-i*c-u*a*o,u*l];return{spin:n,equator:d,east:h,magnetic:z,meridian:f}}function ze(e){const t=Math.cos(ue);return Math.max(0,(Math.abs(e[0])-t)/(1-t))}function De(){return{angle:ge,phase:-.75,seconds:0,history:[],signal:0,caught:!1}}function Pe(e,t){e.angle=we(t),ce(e.angle)||(e.caught=!1),e.signal=ze($(e.angle,e.phase).magnetic)}function Fe(e,t){e.seconds+=t,e.phase=(e.phase+t*2*Math.PI/fe)%(2*Math.PI),e.signal=ze($(e.angle,e.phase).magnetic),e.signal>0&&(e.caught=!0);const a=e.history;for((!a.length||e.seconds-a[a.length-1][0]>=.029)&&a.push([e.seconds,e.signal]);a.length&&a[0][0]<e.seconds-2.45*fe;)a.shift()}function ve(e,t=1){return{x:e.x-.46*e.u*t,y:e.y-.06*e.u*t,earthX:e.x+1.26*e.u}}function Ae(e,t,a,c){const o=ve(e),l=t.x-o.x,i=o.y-t.y;if(Math.hypot(l,i)<.59*e.u)return we(t.angle+(a-t.x+.4*(c-t.y))/e.u);const u=i*Math.cos(t.angle)+l*Math.sin(t.angle)<0?-1:1;return we(Math.atan2(u*(a-o.x),Math.max(0,u*(o.y-c))))}function Be(e){function t(u,n,d,...h){return{title:u,line:n,why:d,actions:h}}const a=e("Zajrzyj do dysku","Explore the disk"),c=e("Co z gwiazdą?","What about the star?"),o=e("Od początku","Start again"),l=e("A nasze Słońce?","What about our Sun?"),i=e("A masywna gwiazda?","Try a massive star");return{cloud:t(e("Wszystko zaczęło się w obłoku","It all began in a cloud"),e("To zimny gaz i pył. Przeciągnij trzy światełka do środka.","Cold gas and dust float here. Pull the three glowing wisps to the centre."),e("Światełka pokazują, gdzie jest więcej gazu. To jeszcze nie gwiazdy. W gęstym miejscu grawitacja może ściągnąć gaz jeszcze bliżej. W jednym obłoku może tak powstać cała gromada gwiazd.","The lights mark clumps of gas. They are not stars yet. Gravity can draw gas closer together in a dense clump. A whole cluster of stars can form in one cloud."),e("Przyciągnij gaz","Draw gas in")),knot:t(e("Coraz ciaśniej, coraz goręcej","Closer and hotter"),e("Grawitacja ściąga gaz. Środek się rozgrzewa, a wokół wiruje coraz bardziej płaski dysk.","Gravity pulls gas together. The middle heats up and a spinning disk flattens around it."),e("Gdy gaz opada do środka, nabiera prędkości. Zderzenia cząsteczek zamieniają część energii ruchu w ciepło. Obracający się gaz nie wpada do środka cały naraz.","Falling gas speeds up. Collisions turn some of that motion into heat. Spinning gas cannot all fall straight in at once."),e("Zobacz, co rośnie","Watch it grow")),proto:t(e("Gwiazda w kołysce","A star in its cradle"),e("To protogwiazda. Świeci już od gorąca. Co się stanie, gdy jej środek rozgrzeje się jeszcze bardziej?","This is a protostar. It already glows with heat. What if its centre gets even hotter?"),e("Protogwiazda rośnie, zbierając gaz z dysku. Jeśli zbierze go dość dużo, w środku zrobi się wystarczająco gorąco, by wodór mógł zamieniać się w hel.","Gas from the disk helps the protostar grow. If it gathers enough, its centre gets hot enough for hydrogen to turn into helium."),e("Przyspiesz czas","Fast forward")),star:t(e("Zaświeciła gwiazda!","A star shines!"),e("Głęboko w gwieździe jądra wodoru łączą się w jądra helu. To daje gwieździe energię.","Deep inside, hydrogen nuclei join to make helium. This gives the star energy for years to come."),e("Takie łączenie to fuzja jądrowa. Energia powstaje głęboko w jądrze gwiazdy. Gorąca materia i promieniowanie wywierają ciśnienie, które równoważy przyciąganie grawitacji.","This joining is called fusion. Energy comes from deep in the core. Pressure from hot matter and radiation balances the inward pull of gravity."),a,e("Pokaż wnętrze","Look inside")),heart:t(e("Gdzie rodzi się światło?","Where does light begin?"),e("W jasnym jądrze trwa fuzja. Energia wędruje na zewnątrz. Z powierzchni dociera do nas światło.","Fusion happens in the bright core. Energy travels outwards. Light from the surface reaches us."),e("To przekrój, jak w przekrojonym jabłku. Jasny środek jest najgorętszy. Energia potrzebuje bardzo dużo czasu, żeby przebyć drogę przez wnętrze gwiazdy.","This is a cutaway, like a sliced apple. The bright centre is the hottest part. Energy takes a very long time to travel through the star."),a,e("Powiększ jądro","Zoom into the core")),hydrogen:t(e("Cztery maleńkie jądra","Four tiny nuclei"),e("Każde złote ziarenko to jądro wodoru. Co z nich powstanie w gorącym sercu gwiazdy?","Each golden bead is a hydrogen nucleus. What can they make in the hot heart of a star?"),e("Znak plus oznacza dodatni ładunek. Takie ziarenka nazywamy protonami. Odpychają się, ale w gorącym, gęstym wnętrzu gwiazdy czasem zbliżają się tak bardzo, że mogą się połączyć.","The plus sign means positive charge. We call these beads protons. They repel each other, but in a hot, dense star they can sometimes come close enough to join."),e("Zobacz fuzję","Watch fusion")),helium:t(e("Hel i porcja energii!","Helium and a burst of energy!"),e("Po kilku przemianach z czterech jąder wodoru powstało jedno jądro helu. Uwolniła się energia.","In several steps, four hydrogen nuclei made one helium nucleus. Energy was released."),e("W jądrze helu są dwa protony i dwa neutrony. Pokazujemy je w dwóch kolorach. To bilans wielu przemian w gwieździe takiej jak Słońce. Pomijamy drobne cząstki, które też wtedy powstają.","The helium nucleus has two protons and two neutrons. We show them in two colours. This sums up several reactions in a star like our Sun. We leave out the smaller particles also made along the way."),a,e("Jeszcze raz","Try again")),disk:t(e("Co wiruje wokół gwiazdy?","What circles the star?"),e("Cofnijmy czas. Gdy gwiazda dopiero rośnie, w dysku już spotykają się ziarenka pyłu.","Rewind. While the star is still growing, grains of dust are already meeting in the disk."),e("Dysk zawiera i gaz, i pył. Gdy drobiny delikatnie się zderzą, czasem się sklejają. Przy mocnym uderzeniu mogą się rozpaść.","There is both dust and gas in the disk. When grains bump gently they can stick. A hard crash can break them apart."),e("Powiększ ziarenko","Zoom in on a grain")),pebbles:t(e("Od pyłku do skały","From dust to rock"),e("Złap trzy grudki. Gdy delikatnie się spotkają, mogą się skleić.","Gather three little clumps. When they bump gently they can stick together."),e("Z pyłu rosną grudki i kamyki. Wiele drobin może też zebrać się w gęstą chmurę, którą ściska własna grawitacja. Widzimy tylko kilka z bardzo wielu spotkań.","Dust makes clumps and pebbles. Many particles can also gather into a dense cloud that shrinks under its own gravity. We see just a few of many meetings."),e("Dołącz grudkę","Add a clump")),seed:t(e("Gdzie zbudujemy planetę?","Where shall we grow a planet?"),e("Duża bryła przyciąga kolejne. Dotknij złotej skały blisko gwiazdy lub błękitnej w oddali.","A large rock attracts more pieces. Touch the golden rock near the star or the blue one far away."),e("Im więcej masy ma bryła, tym silniej przyciąga z tej samej odległości. Gdy urośnie bardzo duża, własna grawitacja nada jej prawie kulisty kształt.","The more mass a rock has, the harder it pulls from the same distance. When it grows very large its own gravity makes it almost round."),e("Blisko gwiazdy","Near the star"),e("Daleko, w chłodzie","Far away in the cold")),rock:t(e("Skalisty świat","A rocky world"),e("Tu było za gorąco na lód. Z wielu skał i metali urosła planeta. Ziemia też jest skalista.","It was too warm for ice here. Rock and metal built a planet. Earth is rocky too."),e("To jeden z możliwych światów po ostygnięciu. Kolory powierzchni są wyobrażone. Blisko młodego Słońca skały i metale mogły pozostać stałe, a woda parowała.","This is one possible world after cooling. We imagined its colours. Near the young Sun, rocks and metals could stay solid while water turned to vapour."),c,e("A daleko?","What if it’s far?")),ice:t(e("Lód pomaga rosnąć","Ice helps it grow"),e("Daleko od gwiazdy do skał dołącza lód. Szybko rośnie wielkie jądro. Wokół jest jeszcze gaz!","Far from the star, ice joins the rock. A big core grows fast. There is still gas around it!"),e("W tym miejscu było więcej stałych kawałków do zbierania. Jeśli jądro zdąży urosnąć, zanim gaz w dysku się rozproszy, może zatrzymać go bardzo dużo.","There were more solid pieces to gather here. If the core grows big enough before the gas in the disk disappears, it can hold on to a lot of gas."),e("Przyciągnij gaz","Pull in the gas")),giant:t(e("Olbrzym w pasy","A striped giant"),e("Grawitacja zatrzymała mnóstwo gazu. Widzisz chmury, tak jak na Jowiszu. Nie ma tu gdzie stanąć!","Gravity held on to lots of gas. You see clouds, just like on Jupiter. There’s nowhere to stand!"),e("To jedna z dróg do gazowego olbrzyma. W środku gaz jest coraz bardziej ściśnięty. Pasy na zewnątrz tworzą chmury pędzące w różnych kierunkach.","This is one way to make a gas giant. Gas gets more compressed deeper inside. Clouds racing in different directions make the bands."),c,e("A blisko?","What if it’s near?")),twins:t(e("Co zostanie z gwiazdy?","What will the star leave behind?"),e("Dotknij gwiazdy i zobacz, jak się zestarzeje. Niebieska ma dużo więcej masy niż Słońce.","Touch a star to see it grow old. The blue one has much more mass than the Sun."),e("Porównujemy dwie różne gwiazdy. Masywna ma więcej paliwa, lecz zużywa je o wiele szybciej. Może żyć miliony lat, gdy Słońce żyje miliardy.","We are comparing two different stars. The massive one has more fuel but uses it far faster. It may live millions of years while the Sun lives billions."),e("Masywna","Massive star"),e("Jak Słońce","Like the Sun")),solar:t(e("Słońce urośnie","The Sun will swell"),e("Za miliardy lat w jądrze zabraknie wodoru. Gwiazda spuchnie i stanie się czerwonym olbrzymem.","Billions of years from now the core will run out of hydrogen. The star will swell into a red giant."),e("Środek kurczy się i nagrzewa, a zewnętrzne warstwy rozszerzają się i stygną. Później w jądrze zajdzie też fuzja helu.","The centre shrinks and heats up while the outer layers expand and cool. Later the core will also fuse helium."),e("Zobacz, co zostanie","See what remains")),dwarf:t(e("Maleńki biały karzeł","A tiny white dwarf"),e("Gaz odpływa. Zostaje gorące jądro. Słońce ma za mało masy, by stać się czarną dziurą.","Gas drifts away. The hot core remains. The Sun has too little mass to become a black hole."),e("Biały karzeł jest mniej więcej wielkości Ziemi, ale mieści w sobie ogromną masę. Powoli stygnie. Gaz, który odleciał, może kiedyś stać się częścią nowych gwiazd.","A white dwarf is about as big as Earth but packs in enormous mass. It slowly cools. The gas that drifted away may one day become part of new stars."),e("Co będzie dalej?","What happens next?"),i),crystal:t(e("Kryształ w sercu gwiazdy","A crystal heart"),e("Mijają miliardy lat. Wnętrze karła powoli twardnieje. Przesuń palcem w prawo i zobacz, jak gaśnie.","Billions of years pass. The dwarf slowly turns solid inside. Swipe right to watch it fade."),e("Zaglądamy do środka białego karła. Choć jest tam wciąż bardzo gorąco, drobiny węgla i tlenu układają się w regularny wzór. To krystalizacja. Kolory pomagają zobaczyć, gdzie już powstał kryształ.","We are looking inside a white dwarf. Even while it is still very hot, particles of carbon and oxygen settle into a regular pattern. This is crystallisation. The colours show where a crystal has formed."),e("Przewiń czas","Fast forward"),e("Oddal widok","Zoom out")),cinder:t(e("Czarny karzeł?","A black dwarf?"),e("Tak mógłby wyglądać wystygły biały karzeł. Wszechświat jest jeszcze za młody, żeby taki powstał.","A cooled white dwarf might look like this. The universe is still too young for one to have formed."),e("Karzeł oddaje w kosmos ciepło, które w nim zostało. W bardzo dalekiej przyszłości mógłby tak ostygnąć, że nasze oczy nie dostrzegłyby już jego światła. Nikt jeszcze nie widział czarnego karła.","The dwarf loses its leftover heat to space. In the very distant future it could become too cool for our eyes to see its light. No one has ever seen a black dwarf."),e("Włącz reflektor","Shine a light"),e("Cofnij czas","Rewind")),beam:t(e("Światło wraca!","Light bounces back!"),e("Przesuwaj reflektor po karle. Jego powierzchnia może odbijać światło. A co z czarną dziurą?","Move the light across the dwarf. Its surface can reflect light. What about a black hole?"),e("To zabawa w oświetlanie wyobrażonego świata. Czarny karzeł byłby chłodną pozostałością gwiazdy. W czarnej dziurze jest granica zwana horyzontem zdarzeń. Zza tej granicy światło już do nas nie wróci.","We are shining a pretend light on an imagined world. A black dwarf would be a cool stellar remnant. A black hole has a boundary called the event horizon. Light from inside that boundary can never reach us."),i,o),heavy:t(e("Jądro się zapada","The core collapses"),e("Co zostanie z masywnej gwiazdy? Porównaj dwa różne jądra.","What remains of a massive star? Compare two different cores."),e("Gdy w środku powstaje żelazo, dalsze łączenie jąder nie daje gwieździe energii. Grawitacja ściska jądro. Wiele zależy od tego, ile materii zostanie w środku. Wybieramy dwa przykłady.","Once iron builds up inside the star, further fusion no longer supplies energy. Gravity squeezes the core. Much depends on how much matter remains in the centre. We can try two examples."),e("Cięższe jądro","Heavier core"),e("Lżejsze jądro","Lighter core")),nova:t(e("Supernowa","Supernova"),e("Jądro się skurczyło. Wybuch wyrzucił gaz w kosmos. Dotknij gwiazdki w środku.","The core shrank. The explosion blew gas into space. Touch the little star in the middle."),e("Patrzymy na wybuch masywnej gwiazdy. Grawitacja ścisnęła jej jądro tak mocno, że wiele protonów połączyło się z elektronami. Powstały neutrony. Tym razem zapadanie się zatrzymało.","We are watching a massive star explode. Gravity squeezed its core so tightly that many protons combined with electrons to form neutrons. This time the collapse stopped."),e("Przybliż","Zoom in"),e("Porównaj","Compare")),neutron:t(e("Gwiazda neutronowa","Neutron star"),e("Ma więcej masy niż Słońce, a cała zmieściłaby się w dużym mieście!","It has more mass than the Sun, yet it could fit inside a big city!"),e("To, co zostało z jądra, ma około 20 kilometrów średnicy. W środku są głównie neutrony. Łuki pokazują pole magnetyczne. Niektóre takie gwiazdy wysyłają wiązki fal radiowych.","The leftover core is about 20 kilometres across. It is mostly made of neutrons. The arcs show its magnetic field. Some of these stars send out beams of radio waves."),e("Złap sygnał","Catch the signal"),e("Pokaż wybuch","See the blast")),pulsar:t(e("Pulsar","Pulsar"),e("Przechyl wirującą gwiazdę neutronową. Złap na Ziemi jej fale radiowe!","Tilt the spinning neutron star. Catch its radio waves on Earth!"),e("Pulsar wiruje jak latarnia morska. Złotym kolorem pokazujemy niewidzialne fale radiowe. Kiedy wiązka omiata Ziemię, antena odbiera impuls. Każdy szczyt na kresce to jeden impuls. Zmieniasz nachylenie osi w modelu. Obrót zwolniliśmy, a Ziemię pokazujemy dużo bliżej.","A pulsar spins like a lighthouse. Gold shows invisible radio waves. When a beam sweeps across Earth, an antenna receives a pulse. Each peak on the line marks one pulse. You are tilting the model’s spin axis. We slowed the spin and brought Earth much closer."),e("Porównaj","Compare")),hole:t(e("Powstała czarna dziura","A black hole is born"),e("Ogromna masa skupiła się tak ciasno, że zza granicy zwanej horyzontem zdarzeń nie ucieknie nawet światło.","So much mass squeezed into so little space that even light cannot escape from inside the event horizon."),e("Widzisz ciemny cień. Wokół niego światło dalekich gwiazd zakrzywia swoją drogę. To przykład powstania małej, gwiazdowej czarnej dziury. Nie każdej takiej przemianie towarzyszy silny wybuch.","You see a dark shadow. Light from distant stars bends around it. This is one way to make a stellar black hole. A bright explosion does not always happen."),e("Dodaj wirujący gaz","Add spinning gas"),l),ring:t(e("Co tak świeci?","What’s glowing?"),e("To gorący gaz na zewnątrz czarnej dziury! Obróć widok i zobacz, jak światło z drugiej strony wygina się w łuk.","Hot gas outside the black hole! Turn the view to see how light from the far side bends into an arc."),e("Grawitacja zakrzywia drogę światła. Możemy zobaczyć nawet tył dysku ponad i pod cieniem. Rysujemy ten efekt w uproszczeniu. Bez świecącego gazu byłoby tu o wiele ciemniej.","Gravity bends the path of light. We can even see the far side of the disk above and below the shadow. This is a simplified view. Without glowing gas it would be much darker here."),l,o)}}function Je(e,t,a,c){const{x:o,y:l,u:i}=t,u=a.time,n=c.key==="helium",d=n?c.progress:0,h=a.yaw+u*.27,z=d>.48,f=n?G((d-.44)*1.8):0,j=n?1:G(c.progress*1.6);if(e.save(),e.globalAlpha=j,E(e,o,l,i*3.1,"#e85a17",.26),n){for(let y=0;y<60;y++){const w=y*2.4,g=f*(2.5+.72*Math.cos(y*13.4))+.13*Math.sin(u+w),v=o+Math.sin(w)*i*g,x=l+Math.cos(w)*i*g;E(e,v,x,i*.068,"#ffdf63",.7*f)}const m=Math.exp(-(((d-.48)*7)**2));E(e,o,l,i*2.4,"#fff8c6",m),e.beginPath(),e.arc(o,l,i*(.35+f*2.2),0,Math.PI*2),e.strokeStyle="rgba(255,230,139,"+f*(1-f)*3+")",e.lineWidth=4,e.stroke()}const p=[];for(let m=0;m<4;m++){const y=h+m*Math.PI*.5,w=z?.416:1.04,g=w*Math.cos(y),v=w*Math.sin(y),x=z?m%2?.28:-.28:.16*Math.sin(2*y+u*.6),T=z?a.pitch+.13:.89+a.pitch*.28,M=v*Math.cos(T)+x*Math.sin(T),P=i*j/(1-.18*M);p.push({x:o+P*g,y:l+P*(Math.sin(T)*v-x*Math.cos(T)),z:M,r:P*(z?.405:.296),neutron:z&&m%2===1})}for(const m of p.sort((y,w)=>y.z-w.z)){const{x:y,y:w,r:g,neutron:v}=m,x=v?"#62ebff":"#ffba43";E(e,y,w,g*1.56,x,.64);const T=e.createRadialGradient(y-.32*g,w-.45*g,.01*g,y,w,g);for(const[M,P]of[[0,"#fffdf4"],[.26,x],[.63,v?"#2877bb":"#ec5d13"],[.92,v?"#10274b":"#641d2d"],[1,x]])T.addColorStop(M,P);D(e,y,w,g,T),v||(e.strokeStyle="#fff6d8",e.lineWidth=.117*g,e.lineCap="round",e.beginPath(),e.moveTo(y-g*.28,w),e.lineTo(y+g*.28,w),e.moveTo(y,w-g*.28),e.lineTo(y,w+g*.28),e.stroke())}e.restore()}const Xe=`#version 300 es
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
#include <compact>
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
  if(body==12)col=compactStar(col,q);
  else if(body==11)col=remnant(col,q);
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
`,Ke=`// Orthographic view of a spinning neutron star and its expanding ejecta.
// The very faint radio cone is shown in gold so we can follow it by eye.
uniform vec3 pole,spin,eq;
uniform vec4 compactState; // shell, magnification, radio view, tan(beam half-angle)
vec3 debris(vec2 q){
  float age=compactState.x;
  float sizeNow=compactState.y>0.?1.+compactState.y*2.:age;
  vec2 point=q*vec2(.86,1.04)/max(.001,sizeNow);
  float d=length(point);
  if(d>3.7)return vec3(0.);
  vec3 ray=world(vec3(point,.42));
  ray.xz=rot(time*.013)*ray.xz;
  float rag=fbm(ray*1.83);
  float detail=fbm(6.2*ray+rag*3.6);
  float g=fbm(ray*14.3+detail*2.7);
  float r=d+.84*(rag-.48)+.43*(detail-.45);
  float vein=band(r-1.42+.27*g,.037)+.58*band(r-1.67+.55*detail,.032);
  float curl=band(detail+.23*g-.63,.046);
  float wall=band(r-1.4,.46)*(.37+curl*.87);
  vec3 ember=mix(vec3(.82,.09,.04),vec3(1.,.75,.31),smoothstep(.26,.69,g));
  vec3 gas=mix(vec3(.014,.22,.59),vec3(.02,.88,.85),detail);
  vec3 tint=mix(gas,ember,smoothstep(.72,1.73,r+.28*detail-.3*rag));
  float rim=.72*vein+wall*(.35+detail+.31*g);
  float glow=band(r-.84,.66)*.37+band(r-1.54,.87)*.08;
  return (tint*rim+gas*glow+ice*.16*vein)*(.38+g)*smoothstep(.0,.13,age)*sqrt(age);
}
vec3 compactStar(vec3 back,vec2 q){
  float zoom=compactState.y,radio=compactState.z;
  if(compactState.x>.001)back+=debris(q);
  vec2 uv=q/max(.001,radius);
  float r=length(uv);
  vec3 blue=vec3(.09,.47,1.);
  vec3 pearl=vec3(.6,1.,1.);
  vec3 col=back;
  if(r<=1.){
    vec3 n=vec3(uv,sqrt(max(0.,1.-r*r)));
    vec3 p=vec3(dot(n,eq),dot(n,spin),dot(n,cross(eq,spin)));
    float low=fbm(3.6*p);
    float mid=fbm(p*11.+low*4.);
    float grit=fbm(p*43.+mid*2.);
    float v=.58*low+.34*mid+.32*grit;
    float latitude=abs(dot(n,pole));
    float crack=band(mid+.21*grit-.595,.016)*smoothstep(.36,.64,low);
    vec3 frost=mix(vec3(.045,.09,.38),vec3(.13,.78,1.),smoothstep(.35,.8,v));
    frost=mix(frost,pearl*1.25,smoothstep(.68,.92,v+.09*n.z));
    frost*=.60+.49*n.z;
    frost+=vec3(.28,.65,.95)*crack;
    float cap=band(latitude-1.,.046)+band(latitude-1.,.01);
    vec3 heated=mix(frost,vec3(1.,.69,.32),cap*.55);
    heated+=cap*vec3(1.,.69,.39)+pearl*(.42+.32*grit)*pow(1.-n.z,1.6);
    col=mix(vec3(1.46,1.73,2.),heated,zoom);
  }else{
    col+=blue*band(r-1.,.51)*(.5+.39*(1.-zoom))+pearl*band(r-1.,.072)*.63;
    col+=(1.-zoom)*(ice*band(q.y,.014)*band(q.x,.49)+pearl*.52*band(q.x,.008)*band(q.y,.38));
  }
  if(radio>.001){
    float size2=max(.0001,dot(pole.xy,pole.xy));
    float h=dot(q,pole.xy)/size2;
    float l=abs(h);
    float offset=length(q-h*pole.xy);
    float w=offset/max(.004,l*compactState.w);
    if(w<2.8 && (r>1. || h*pole.z>0.)){
      float beam=(1.-smoothstep(.74,1.12,w))*.48+.95*band(w,.37)+.23*band(w-1.,.12);
      float streak=noise3(vec3(l*6.-1.4*time,w*12.,l));
      float taper=smoothstep(radius*.88,radius+.06,l)*(1.-smoothstep(1.73,2.52,l));
      taper*=1.-smoothstep(1.05,1.43,abs(q.y));
      col+=mix(vec3(1.,.44,.095),vec3(1.,.93,.61),band(w,.36))*beam*taper*radio*(.76+.46*streak);
    }
  }
  return col;
}
`,be=2*Math.PI,K=(e,t,a,c)=>({x:e+a*Math.cos(c),y:t+a*Math.sin(c)});function He(e,t,a,c,o){const l=K(t,a,o,c);e.save(),e.translate(l.x,l.y),e.rotate(c),e.strokeStyle="#ffe09d",e.lineWidth=1.5,e.beginPath(),e.moveTo(-8,-5),e.lineTo(-2,0),e.lineTo(-8,5),e.stroke(),D(e,1,0,3,"#fff4c0"),e.restore()}function Ye(e,t,a,c,o){const{x:l,y:i,u}=t,n=Math.max(.01,u*a.radius),d=u*(a.zoomCore>0?1+2*a.zoomCore:a.ejecta);if(a.ejecta>0){e.save(),e.globalAlpha=Math.sqrt(a.ejecta),E(e,l,i,2*d,"#3d8ba3",.39);for(let m=0;m<258;m++){const y=m*2.39996,w=(1.03+.29*Math.sin(y*7)+.33*Math.sin(m*15))*d,g=K(l,i,w,y),v=K(l,i,w*1.14,y+.074),x=K(l,i,w*1.42,y+.051);e.beginPath(),e.moveTo(g.x,g.y),e.quadraticCurveTo(v.x,v.y,x.x,x.y),e.lineWidth=Math.max(.6,d*.046),e.strokeStyle=m%4?"#83e3ff35":"#ff956060",e.stroke()}e.restore()}const[h,z,f]=c.magnetic,j=m=>{if(!a.radio)return;const y=Math.min(2.2,1.4/Math.max(.01,Math.abs(z))),w=y*u*Math.hypot(h,z);e.save(),e.translate(l,i),e.rotate(Math.atan2(-m*z,m*h));const g=e.createLinearGradient(0,0,w,0);g.addColorStop(0,"#ffe7a7"),g.addColorStop(.58,"#ffb74caa"),g.addColorStop(1,"#ff9b2600"),e.globalAlpha=a.radio;for(const v of[1,.23]){const x=y*u*Math.tan(ue)*v;e.beginPath(),e.moveTo(0,0),e.lineTo(w,x),e.lineTo(w,-x),e.fillStyle=g,e.fill()}e.restore()};j(f>0?-1:1),E(e,l,i,2*n,"#44bcff",.85),de(e,{x:l,y:i},n,o.ice,1.08,"#7aedff"),D(e,l,i,n,"#29afff80"),E(e,l,i,n,"#f4fcff",.62);const p=f>0?1:-1;E(e,l+h*n*p,i-z*n*p,n*.46,"#ffe493"),j(p)}function Ve(e,t,a,{magnetic:c,meridian:o,east:l}){if(a.zoomCore<.01)return;const{x:i,y:u,u:n}=t;e.save(),e.lineCap="round";const d=Math.max(a.radius*1.1,1.52-.31*a.radio);for(let h=0;h<12;h++){const z=h*be/12,f=d*(h%2?.82:1),j=Math.asin(Math.sqrt(Math.min(1,a.radius/f))),p=o.map((y,w)=>y*Math.cos(z)+l[w]*Math.sin(z));e.beginPath();let m=!1;for(let y=0;y<=46;y++){const w=j+(Math.PI-2*j)*y/46,g=Math.sin(w),v=f*g*g,x=v*Math.cos(w),T=v*g,M=c[0]*x+p[0]*T,P=c[1]*x+p[1]*T;if(c[2]*x+p[2]*T<0&&M*M+P*P<a.radius**2){m=!1;continue}m?e.lineTo(i+n*M,u-n*P):e.moveTo(i+n*M,u-n*P),m=!0}e.globalAlpha=a.zoomCore*(.36+.19*p[2]),e.lineWidth=Math.min(1.7,.69+n*.0037),e.strokeStyle=h%2?"#5ee3ff":"#abf9ef",e.stroke()}e.restore()}function Qe(e,t,a,c,o){const{x:l,y:i,earthX:u}=ve(t),n=t.u,d=a.angle-Math.PI/2,h=Math.max(14,.226*n);e.save();const z=K(l,i,n*1.29,d),f=K(l,i,-n*1.29,d);O(e,[z,K(l,i,n*.49,d)],"#ffeec1bc",1.3,!1,[5,4]),O(e,[f,K(l,i,-n*.49,d)],"#ffeec1bc",1.3,!1,[5,4]),e.setLineDash([]);const j=Math.max(5,Math.min(10,n*.061));e.beginPath(),e.arc(l,i,n*1.29,d-.26,d+.26),e.lineWidth=1.5,e.strokeStyle="#ffdc8a",e.stroke();for(const x of[-1,1])He(e,l,i,d+x*.26,1.29*n);E(e,z.x,z.y,j*2.25,"#ffbd50",.62),oe(e,z.x,z.y,j,"#ffbe4a"),D(e,f.x,f.y,j*.48,"#ffdc8a"),E(e,u,i,h*2.95,"#73ffde",.18+a.signal*.8),de(e,{x:u,y:i},h,c.land,1.09,"#8edbff",[-.78,.44,.6],.42),a.signal>.001&&(e.save(),e.globalAlpha*=a.signal,e.lineWidth=2.2,e.strokeStyle="#c6ffed",e.beginPath(),e.arc(u,i,h*1.28,0,be),e.stroke(),e.restore());const p=t.y+1.49*n,m=fe*2.45,y=2.33*n,w=t.x-y/2,g=.3*n,v=[];if(o)for(let x=0;x<=200;x++){const T=ze($(a.angle,(x/200-.73)*be*2.45).magnetic);v.push({x:w+y*x/200,y:p-g*T})}else{a.seconds<m&&v.push({x:w,y:p});for(const[x,T]of a.history)v.push({x:w+y*(1-(a.seconds-x)/m),y:p-g*T});v.push({x:w+y,y:p-g*a.signal})}e.lineJoin="round",O(e,v,"#04102eaa",5.5),O(e,v,"#97ffea",1.9),D(e,v.at(-1).x,v.at(-1).y,3.3,"#fff1c1"),e.restore()}function $e(e,t,a){const c=t.u*a.radius,o=t.y+1.29*t.u,l=Math.min(19,Math.max(13,t.u*.13));e.save(),e.globalAlpha=(a.zoomCore-.8)*5;for(const i of[-1,1]){const u=t.x+i*c;c>l*2.25&&O(e,[{x:u,y:o},{x:t.x+i*l*2.25,y:o}],"#ffe1a0",1.3),O(e,[{x:u,y:o-5},{x:u,y:o+5}],"#ffe1a0",1.5)}Ze(e,t.x,o,"≈ 20 km","#fff1c8",l),e.restore()}const ea=`// A magnified cutaway. Facets stand for ordering in the dense core;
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
`;function aa(e,t,a,c,o){const{x:l,y:i,u}=t,n=u*a.radius,d=a.cooling,h=d<.36?"#aeebff":d<.67?"#ffbb6e":"#ef552e";if(!(n<=0)){if(E(e,l,i,1.81*n,"#4785c7",.38),E(e,l,i,n*1.53,h,1-d),e.save(),D(e,l,i,n,"#03081b"),e.clip(),e.globalAlpha=1-d,D(e,l,i,n,h),o.sun&&(e.globalAlpha*=.28,e.drawImage(o.sun,l-n*1.18,i-n*1.18,n*2.36,n*2.36)),e.globalAlpha=1,a.crystal>.02&&a.aperture>0){e.globalAlpha=a.aperture;const z=n*Math.min(1,a.crystal*1.7);D(e,l,i,.86*z,"#ffd580"),D(e,l,i,.81*z,"#983f29"),E(e,l,i,.78*z,"#ffd278",.95),e.save(),e.translate(l,i),e.rotate(c.yaw+.11*c.time);for(let f=0;f<16;f++){const j=.84*n*a.crystal,p=(v,x)=>({x:Math.cos(v*Math.PI/8)*j*x,y:Math.sin(v*Math.PI/8)*j*x}),m=p(f,1),y=p(f+1,1),w=p(f+.55,.52),g=["#448cda","#52e5ee","#344787","#bbf4ff","#398597"];O(e,[m,y,w],g[f%5],1,!0),O(e,[m,w,p(f-.45,.52)],g[(f+2)%5],1,!0),O(e,[p(f,0),w,p(f-.45,.52)],g[(f+1)%5],1,!0)}e.restore()}if(e.globalAlpha=1,a.beam){const z=l+c.lamp[0]*n,f=i-c.lamp[1]*n;E(e,z,f,n*.98,"#ffdf95",a.beam),o.stone&&(e.globalCompositeOperation="multiply",e.globalAlpha=.6*a.beam,e.drawImage(o.stone,l-n*1.18,i-n*1.18,n*2.36,n*2.36))}e.restore()}}function ta(e,t,a,c){const{x:o,y:l,u:i}=t,u=i*a.radius;if(a.beam>.001){const p=o+c.lamp[0]*u,m=l-c.lamp[1]*u;e.save(),e.globalAlpha=a.beam,E(e,p,m,u*.17,"#ffd596",.32),e.translate(p,m);for(let y=0;y<4;y++)e.rotate(Math.PI*.5),e.beginPath(),e.arc(0,0,u*.17,-.46,.46),e.lineWidth=1.6,e.strokeStyle="#fff6c1",e.stroke();e.restore()}if(a.key!=="crystal"&&a.key!=="cinder")return;const n=Math.min(u*1.09,t.width*.38),d=a.cooling;e.save(),e.globalAlpha=Math.min(1,a.crystal*3)*(1-d);const h=p=>({x:o+n*(2*p-1),y:l+u*1.25-Math.pow(2*p-1,2)*.34*u}),z=Array.from({length:49},(p,m)=>h(m/48));O(e,z,"#ffdb956e",1.3);for(let p=0;p<9;p++){const m=h(p/8);D(e,m.x,m.y,p%4?1.5:2.6,"#ffdf97")}const f=h(1);O(e,[{x:f.x-10,y:f.y-1},f,{x:f.x-4,y:f.y+10}],"#ffe4a0",2.3);const j=h(d||.46+.44*Math.sin(c.time*1.4));E(e,j.x,j.y,17,"#ffb128",.8),D(e,j.x,j.y,4,"#fff4cd"),e.restore()}const na=Xe.replace("#include <remnant>",ea).replace("#include <compact>",Ke),me=Math.PI*2,oa=["gas","sun","stone","ice","land","bands","red","white","dark","pair","plasma","remnant","compact"];function Ie(){let e=182847;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function ia(e){function t(n,d){const h=e.createShader(n);if(e.shaderSource(h,d.trim()),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(h));return h}const a=e.createProgram();for(const n of[t(e.VERTEX_SHADER,`#version 300 es
    void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`),t(e.FRAGMENT_SHADER,na)])e.attachShader(a,n),e.deleteShader(n);if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a));e.useProgram(a);const o=Object.fromEntries(["body","size","centre","eye","sky","stage","events","grain","painting","remnantState","aim","pole","spin","eq","compactState"].map(n=>[n,e.getUniformLocation(a,n)])),l=["grain","painting"].map((n,d)=>{const h=e.createTexture();return e.activeTexture(e.TEXTURE0+d),e.bindTexture(e.TEXTURE_2D,h),e.uniform1i(o[n],d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),h}),i=Ie(),u=new Uint8Array(256*256*2);for(let n=0;n<u.length;n+=2)u[n]=i()*256;for(let n=0;n<256;n++)for(let d=0;d<256;d++)u[(n*256+d)*2+1]=u[((n+17&255)*256+(d+37&255))*2];return e.activeTexture(e.TEXTURE0),e.texImage2D(e.TEXTURE_2D,0,e.RG8,256,256,0,e.RG,e.UNSIGNED_BYTE,u),e.activeTexture(e.TEXTURE1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([9,22,56,255])),{paint(n){e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n)},draw(n,d,h){const{width:z,height:f}=e.canvas,j=z/n.w;e.viewport(0,0,z,f),e.uniform2f(o.size,z,f),e.uniform2f(o.centre,n.x*j,f-n.y*j),e.uniform1i(o.body,oa.indexOf(d.body==="cut"?"sun":d.body)),e.uniform4f(o.eye,n.u*j,h.time,h.yaw,h.pitch),e.uniform4f(o.sky,d.radius,d.cloud,d.disk,d.light),e.uniform4f(o.stage,d.rush,d.burst,d.cut,d.gather),e.uniform4f(o.events,d.flash,d.envelope,h.tilt,n.spacing),e.uniform4f(o.remnantState,d.crystal,d.cooling,d.beam,d.aperture),e.uniform2f(o.aim,...h.lamp),d.basis&&(e.uniform3fv(o.pole,d.basis.magnetic),e.uniform3fv(o.spin,d.basis.spin),e.uniform3fv(o.eq,d.basis.equator),e.uniform4f(o.compactState,d.ejecta,d.zoomCore,d.radio,Math.tan(ue))),e.drawArrays(e.TRIANGLES,0,3)},close(){e.useProgram(null),e.deleteProgram(a),l.forEach(n=>e.deleteTexture(n))}}}function ke(e,t,a,c,o){e.save(),e.translate(t,a),e.fillStyle=o,e.beginPath(),e.moveTo(0,-c);for(let l=0;l<4;l++)e.quadraticCurveTo(0,0,c,0),e.rotate(Math.PI/2);e.fill(),e.restore()}function sa(e,t,a,c,o){const{x:l,y:i,u,w:n,h:d}=t,h=Math.max(.1,a.radius*u);if(o.sky){const f=Math.max(n/o.sky.width,d/o.sky.height);e.globalAlpha=.46+a.cloud*.45,e.drawImage(o.sky,(n-o.sky.width*f)*.5,(d-o.sky.height*f)*.5,o.sky.width*f,o.sky.height*f),e.globalAlpha=1}if(a.disk){e.save(),e.translate(l,i),e.rotate(c.tilt),e.scale(1,Math.sin(c.pitch));for(let f=0;f<48;f++)e.beginPath(),e.arc(0,0,(.72+f*.046)*u,0,me),e.globalAlpha=a.disk*(1-f/48)*.24,e.lineWidth=u*(.12+.05*Math.sin(f)),e.strokeStyle=f%4?"#ed8842":"#fff7b2",e.stroke();e.restore()}function z(f,j,p,m){E(e,f,i,j*2.35,p,.92),de(e,{x:f,y:i},j,m,1.18,p)}if(a.body==="compact")return Ye(e,t,a,a.basis,o);if(a.body==="remnant")return aa(e,t,a,c,o);if(a.body!=="plasma"){if(a.body==="pair")z(l-u*t.spacing,h*1.14,"#7abaff"),z(l+u*t.spacing,h*.62,"#ff9333",o.sun);else if(a.body==="gas")E(e,l,i,u,"#ed7337",.75),ke(e,l,i,.39*u,"#ffe3a2");else if(a.body==="dark")E(e,l,i,h*1.26,"#ffce87",.84),D(e,l,i,h,"#01030a"),o.hole&&(e.save(),e.translate(l,i),e.rotate(c.tilt+.2),e.globalAlpha=a.disk,e.drawImage(o.hole,-3.56*h,-1.84*h,7.12*h,3.68*h),e.restore());else if(["cut","sun","white","red"].includes(a.body)){if(z(l,h,a.body==="white"?"#c5edff":a.body==="red"?"#fe4116":"#ffaa42",a.body==="white"?null:o.sun),a.body==="red"&&D(e,l,i,h,"#f43100aa"),a.cut)for(const[f,j]of[[1,"#e54415"],[.75,"#ff9623"],[.26,"#fffde4"]])e.beginPath(),e.moveTo(l,i),e.arc(l,i,h*f,-1.3*a.cut,1.3*a.cut),e.fillStyle=j,e.fill()}else de(e,{x:l,y:i},h,o[a.body],1.22,a.body==="stone"?"#c28e64":"#85caff",[-.8,.5,.5]);a.flash&&E(e,l,i,2*u,"#ffe2ac",a.flash*.74)}}function ra(){const e=Ie(),t=Array.from({length:1450},(a,c)=>({a:e()*me,r:e(),h:e()-.5,m:e(),spark:c%27===0,ink:["#ffdb96","#ccf0ff","#ffedca","#ffa662","#a3c6ff"][c%5]}));return(a,c,o,l)=>{const{u:i,x:u,y:n,w:d,h}=c,{pitch:z,yaw:f,time:j,tilt:p}=l,m=Math.sin(z),y=Math.cos(z);a.save(),a.translate(u,n),a.rotate(p);for(let w=0;w<t.length;w++){const g=t[w],v=w<422,x=w>=422&&w<473&&o.rocks>.03,T=!v&&o.burst>0&&o.burst<1,M=v?.67:T?1:Math.max(o.cloud,o.disk,o.rocks);if(!v&&g.m>M+.06)continue;let P=v?1.38+g.r*5.7:.47+2.55*g.r;const L=v?.008:.44/P**1.5,I=g.a+f+j*L+o.gather*.82,N=g.h*(v?5:.081+o.cloud*2.65+.6*o.rocks);T&&(P=o.burst*(2.2+3.1*g.r)),o.body==="gas"&&!v&&(P*=1-.28*o.gather);const U=P*Math.sin(I),J=y*U+m*N,_=1/(1-.056*J),H=i*_*(1+o.rush*(v?.15:1)),W=P*Math.cos(I)*H,C=(m*U-y*N)*H;if(Math.abs(W)>d*.7||Math.abs(C)>h*.81)continue;const X=o.body,ee=W*W+C*C;if(X==="pair"){const se=W*Math.cos(p)-C*Math.sin(p),r=C*Math.cos(p)+W*Math.sin(p);if((se+i*c.spacing)**2+r*r<(o.radius*i*1.14)**2||(se-i*c.spacing)**2+r*r<(o.radius*i*.62)**2)continue}else if(ee<(i*o.radius)**2&&(v||X==="dark"||X==="remnant"||X==="compact"||J<o.radius))continue;if(!v&&P<o.radius&&!T)continue;const V=(.55+g.m*1.15)*Math.min(1.6,i/99+.35)*_;a.globalAlpha=(.44+.34*Math.sin(j*(g.h+.7)+g.a*15))*M,x?(a.globalAlpha=.97*o.rocks,oe(a,W,C,(.014+g.m*.045)*H,g.ink)):g.spark?(E(a,W,C,V*5,g.ink,.46),ke(a,W,C,V*3.1,g.ink)):(a.fillStyle=g.ink,a.fillRect(W,C,V,V))}a.restore()}}function la(e,t,a){const c=Math.min(27,Math.max(13,t.u*.16));for(const{id:o,x:l,y:i,r:u,b:n}of Re(t,a)){const d=o?"#83e3ff":"#ffbd50";e.save(),e.beginPath(),e.ellipse(t.x,t.y,u,n,a.tilt,0,me),e.strokeStyle=d,e.lineWidth=1.6,e.stroke(),E(e,l,i,2.4*c,d,.77),D(e,l,i,c*1.23,d),oe(e,l,i,c,o?"#80ecff":"#ffac29"),e.restore()}}function ca(e,t,a,c){var l;const o=a.key==="cloud";for(const i of Ce(t,c.yaw,c.pitch,c.time,c.collected)){if(i.t>=1)continue;const u=((l=c.drag)==null?void 0:l.id)===i.id,{x:n,y:d}=u?c.drag:i,h=c.time+i.id,z=Math.max(18,Math.min(28,t.u*.218))*(u?1.16:1),f=o?"#ffe298":"#97fbea";e.save(),e.globalAlpha=1-i.t,E(e,n,d,3*z,f,.47);for(let j=0;j<23;j++){const p=h+j*3.88,m=z*(.41+1.35*j/23);D(e,n+m*Math.cos(p),d+m*Math.sin(p),.65+j%4*.43,f)}e.beginPath(),e.arc(n,d,z+Math.sin(h*2)*2,0,me),e.strokeStyle=f,e.lineWidth=1.5,e.stroke(),o?(E(e,n,d,.94*z,"#ff9b34",.95),ke(e,n,d,z*.92,"#fff9d8"),D(e,n,d,z*.19,"#fff")):(oe(e,n,d,z*.69,"#dcac86"),oe(e,n+.54*z,d+.36*z,.3*z,"#af8466")),e.restore()}}function da(e,t,a){const c=t.getContext("2d"),o={},l=ra(),i=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});let u,n;function d(){e.hidden=!0,n||(n=xe({sun:"painted-sun.png",land:"painted-earth-sphere-v6.png",stone:"painted-moon.png",ice:"painted-moon.png",bands:"painted-jupiter-cutout.png",hole:"painted-corona.png"},(p,m)=>{o[p]=m,a()}))}function h(){try{u=i&&ia(i),u&&(e.hidden=!1,o.sky&&u.paint(o.sky))}catch(p){console.warn(p),u=null}u||d()}const z=p=>{p.preventDefault(),u=null,d(),a()},f=()=>{h(),a()};h(),e.addEventListener("webglcontextlost",z),e.addEventListener("webglcontextrestored",f);const j=xe({sky:"gouache-nebula.png",land:"painted-earth-sphere-v6.png"},(p,m)=>{o[p]=m,p==="sky"&&(u==null||u.paint(m)),a()});return{draw(p,m,y){const{w,h:g}=p;if(!(w>0&&g>0))return;for(const x of[t,e]){const T=Math.min(devicePixelRatio,x===e?1.6:2,Math.sqrt((x===e?125e4:24e5)/(w*g))),M=Math.round(w*T),P=Math.round(g*T);(x.width!==M||x.height!==P)&&(x.width=M,x.height=P)}c.setTransform(t.width/w,0,0,t.height/g,0,0),c.clearRect(0,0,w,g);let v=p;if(m.body==="compact"){const{x,y:T}=ve(p,m.radio);v={...p,x,y:T};const M=y.receiver;if(m.key==="pulsar"&&m.radio<1){const P=y.startPhase-M.phase,L=Math.atan2(Math.sin(P),Math.cos(P));m.basis=$(y.startTilt+(M.angle-y.startTilt)*m.radio,M.phase+L*(1-m.radio))}else m.basis=m.key==="pulsar"?$(M.angle,M.phase):$(.34+y.pitch-.42,y.time*.56+y.yaw)}u?u.draw(v,m,y):sa(c,v,m,y,o),l(c,v,m,y),m.basis&&Ve(c,v,m,m.basis),m.key==="neutron"&&m.zoomCore>.8&&$e(c,p,m),m.key==="pulsar"&&m.radio>.83&&(c.save(),c.globalAlpha=(m.radio-.83)/.17,Qe(c,p,y.receiver,o,y.staticTrace),c.restore()),m.body==="remnant"&&ta(c,p,m,y),te(m.key)&&ca(c,p,m,y),m.key==="seed"&&la(c,p,y),(m.key==="hydrogen"||m.key==="helium")&&Je(c,p,y,m)},close(){j(),n==null||n(),e.removeEventListener("webglcontextlost",z),e.removeEventListener("webglcontextrestored",f),u==null||u.close()}}}const Ge=Be(q),qe={miss:Ge.pulsar.line,example:q("Wiązka sięga Ziemi. Szczyty pokazują, kiedy antena odbiera sygnał.","The beam reaches Earth. The peaks show when the antenna picks up a signal."),ready:q("Patrz na Ziemię. Czy wiązka trafi w nią przy następnym obrocie?","Watch Earth. Will the beam reach it on the next turn?"),caught:q("Jest sygnał! W tym pulsarze jeden obrót daje nam jeden impuls. Odchyl oś i porównaj.","Signal found! Earth receives one pulse each turn. Tilt the axis again."),paused:q("Wznów obrót i obserwuj Ziemię.","Resume the spin and watch Earth.")},We={nova:q("Grawitacja ściska jądro…","Gravity squeezes the core…"),cinder:q("Dużo, dużo później…","Far, far in the future…"),hole:q("Jądro zapada się…","The core collapses…"),dwarf:q("Gaz odpływa…","The gas drifts away…"),star:q("W jądrze zaczyna się fuzja…","Fusion starts in the core…"),helium:q("W sercu gwiazdy…","Deep in the star…"),giant:q("Jądro zbiera gaz…","The core gathers gas…")},ha=[q("Gwiazda","Star"),q("Planeta","Planet"),q("Czarna dziura","Black hole"),q("Pulsar","Pulsar")],Ee=["painted-sun.png","painted-earth-sphere-v6.png","painted-corona.png","painted-sun.png"],ua=e=>({yaw:0,pitch:.42,tilt:-.19,time:0,elapsed:0,key:e,from:e,collected:[],receiver:De(),drag:null,preview:null,lamp:[-.34,.29]}),ae=e=>e.collected.filter(t=>t!=null).length,ma=e=>Math.max(.15,Math.min(1.47,e));function pa({enabled:e,reduced:t}){const a=R.useRef(),c=R.useRef(),o=R.useRef(),l=R.useRef(),i=R.useRef(),[u]=R.useState(()=>{const r=new URLSearchParams(location.search).get("epilogue");return r==="neutron"?"nova":r==="1"?"crystal":"cloud"}),n=R.useRef(null);n.current||(n.current={...ua(u),from:u==="nova"&&!t?"heavy":u});const d=R.useRef(u==="crystal"?["dwarf"]:u==="nova"?["heavy"]:[]),[h,z]=R.useState(u),[f,j]=R.useState(0),[p,m]=R.useState(!1),[y,w]=R.useState(u==="nova"&&!t),[g,v]=R.useState("miss"),x=Ge[h],T=p||t;function M(){const r=n.current;if(!l.current||!i.current)return;const s=he(r.elapsed/le(r.key)),b=r.preview==null?Se(r.key,r.from,s,ae(r)):Se("cinder","crystal",r.preview);l.current.draw(i.current,b,r)}R.useLayoutEffect(()=>{const r=a.current,s=o.current;l.current=da(c.current,r,M);function b(){const A=r.getBoundingClientRect(),F=s.getBoundingClientRect(),B=A.width,Y=A.height,Z=F.width,re=F.height;i.current={w:B,h:Y,width:Z,height:re,x:F.left-A.left+Z/2,y:F.top-A.top+re/2,u:Math.max(1,Math.min(re/3.46,Z/3.75)),spacing:Math.max(.92,Math.min(1.35,Z/re*.92))},M()}const k=new ResizeObserver(b);return k.observe(r),k.observe(s),b(),()=>{k.disconnect(),l.current.close(),l.current=null}},[]);function P(r,s=!1,b=!1){const k=n.current;!s&&r!=="cloud"&&r!==k.key&&(d.current[d.current.length-1]===r?d.current.pop():d.current.push(k.key)),r==="cloud"&&(d.current=[]);const A=b||T||s||r===k.key||r==="cloud"||r==="twins"&&k.key!=="rock"&&k.key!=="giant";k.key==="seed"&&r!=="seed"&&(k.pitch=.42),r==="seed"&&(k.pitch=.83),Object.assign(k,{from:A?r:k.key,key:r,elapsed:0,drag:null,collected:[],preview:null}),r==="nova"&&!A&&(k.from="heavy"),r==="pulsar"&&!A&&(k.startTilt=.34+k.pitch-.42,k.startPhase=k.time*.56+k.yaw),r==="beam"&&(k.lamp=[-.34,.29]),r==="pulsar"&&(k.staticTrace=T,k.receiver=De(),T&&(k.receiver.phase=0),v("miss")),(Me.includes(r)||r==="hole")&&Object.assign(k,{pitch:r==="hole"?.25:.42,tilt:-.19,yaw:0}),w(!A&&!!We[r]),j(0),z(r),M()}function L(r,s=!1){const b=n.current;if(!te(b.key)||b.collected[r]!=null)return;b.collected[r]=T||s?b.time-1:b.time;const k=ae(b);j(k),k===3&&T?P(Q[b.key][0]):M()}function I(r){const s=n.current;if(te(s.key)){const b=[0,1,2].find(k=>s.collected[k]==null);b!=null&&L(b)}else Q[s.key][r]&&P(Q[s.key][r])}function N(r){const s=n.current.receiver;n.current.elapsed=Math.max(n.current.elapsed,le("pulsar")),T&&(s.phase=0,n.current.staticTrace=!0),Pe(s,r),v(ce(s.angle)?T?"example":s.caught?"caught":"ready":"miss"),M()}Oe(e&&!T,r=>{const s=n.current;if(s.time+=r,s.elapsed+=r,s.key==="pulsar"){const b=s.receiver.caught;Fe(s.receiver,r),!b&&s.receiver.caught&&v("caught")}y&&s.elapsed>le(s.key)*.62&&w(!1),ae(s)===3&&s.time-Math.max(...s.collected)>.84?P(Q[s.key][0]):M()}),R.useLayoutEffect(()=>{const r=n.current;if(r.staticTrace=t,r.key==="pulsar"){const s=n.current.receiver;t&&(s.phase=0,Pe(s,s.angle)),v(ce(s.angle)?t?"example":s.caught?"caught":"ready":"miss"),M()}},[T,t]),R.useLayoutEffect(()=>{if(!t)return;const r=n.current;w(!1),r.from=r.key,r.collected=r.collected.map(()=>r.time-1),ae(r)===3?P(Q[r.key][0]):M()},[t]);function U(r,s){const b=n.current;b.pitch=Math.max(b.key==="seed"?.56:0,ma(b.pitch+s)),b.yaw+=r,b.tilt=-.19+.23*Math.sin(b.yaw),M()}function J(){n.current.drag=null,n.current.preview=null,M()}function _(r,s){n.current.lamp=_e(i.current,r,s),M()}const H=Ue(e,{resetKey:h,begin(r){const s=n.current,b=i.current,k=r.x*r.width,A=r.y*r.height;if(s.key==="pulsar")return s.drag={angle:s.receiver.angle,caught:s.receiver.caught},{x:k,y:A,angle:s.receiver.angle,moved:!1};const F=s.key==="seed"&&Re(b,s).find(Z=>Math.hypot(Z.x-k,Z.y-A)<Math.max(31,b.u*.27)),B=te(s.key)&&Ce(b,s.yaw,s.pitch,s.time,s.collected).find(Z=>s.collected[Z.id]==null&&Math.hypot(Z.x-k,Z.y-A)<Math.max(34,b.u*.29));B&&(s.drag={x:k,y:A,id:B.id});const Y=Math.hypot(k-b.x,A-b.y)<b.u*1.32||h==="crystal"&&Math.abs(k-b.x)<b.u*1.4&&A>b.y&&A<b.y+b.u*1.65;return Y&&h==="beam"&&_(k,A),{x:k,y:A,match:B,choice:F,over:Y,yaw:s.yaw,pitch:s.pitch,moved:!1}},move(r,s){const b=r.x*r.width,k=r.y*r.height,A=n.current;if(Math.hypot(b-s.x,k-s.y)>7&&(s.moved=!0),h==="pulsar"){s.moved&&N(Ae(i.current,s,b,k));return}s.over&&h==="beam"?_(b,k):s.over&&h==="crystal"&&s.moved?(A.preview=he((b-s.x)/(1.46*i.current.u)),M()):A.drag?(Object.assign(A.drag,{x:b,y:k}),M()):s.moved&&U(s.yaw-A.yaw+(b-s.x)*.009,s.pitch-A.pitch+(s.y-k)*.007)},finish(r,s){const b=i.current,k=r.x*r.width,A=r.y*r.height,F=Math.hypot(k-b.x,A-b.y);if(h==="pulsar"){n.current.drag=null;const Y=s.moved?Ae(b,s,k,A):ce(s.angle)?ge:ne;N(Math.abs(Y-ne)<.17?ne:Y);return}const B=n.current.preview;if(B!=null&&B>.25){P("cinder"),T||(n.current.elapsed=B*le("cinder")),M();return}if(J(),s.over&&h==="beam"){_(k,A);return}if(s.over&&h==="crystal"&&!s.moved){I(0);return}s.match?(!s.moved||F<Math.max(50,b.u*.81))&&L(s.match.id,s.moved):s.moved||(s.choice?I(s.choice.id):h==="twins"&&Math.hypot(Math.abs(k-b.x)-b.spacing*b.u,A-b.y)<b.u*1.08?I(k<b.x?0:1):F<Math.max(48,b.u*1.32)&&(h==="star"||h==="heart"||h==="helium"?I(1):h==="ring"||h==="rock"||h==="giant"?U(.8,n.current.pitch>.87?-.75:.45):h!=="twins"&&h!=="seed"&&I(0)))},cancel(){const r=n.current;r.key==="pulsar"&&r.drag&&(r.receiver.caught=r.drag.caught,N(r.drag.angle)),J()}}),W=q("Przeciągnij, żeby obrócić widok","Drag to turn the view"),C=h==="pulsar",X=g!=="miss",ee=C?qe[p&&g==="ready"?"paused":g]:x.line,V=C?[X?q("Odchyl oś","Tilt back"):q("Przechyl oś","Tilt the axis"),...x.actions]:x.actions,se=C?ee:h==="beam"?q("Dotknij powierzchni, żeby ją oświetlić","Touch the surface to light it up"):h==="crystal"?q("Przesuń w prawo, żeby przewinąć czas","Swipe right to fast forward"):W;return S.jsxs("div",{className:"origin-stage","data-beat":h,children:[S.jsx("canvas",{className:"origin-sky",ref:c,"aria-hidden":"true"}),S.jsx("canvas",{className:"origin-touch",ref:a,...H,"aria-label":x.title+". "+se,role:"img",onContextMenu:r=>r.preventDefault()}),S.jsx("nav",{className:"origin-chapters","aria-label":q("Rozdziały","Chapters"),children:Me.map((r,s)=>S.jsxs("button",{type:"button","data-part":r,onClick:()=>P(r),"aria-current":r===pe(h)?"step":void 0,children:[r==="nova"?S.jsx("span",{className:"origin-magnetic","aria-hidden":"true",children:S.jsx("img",{src:je(Ee[s]),alt:"",draggable:"false"})}):S.jsx("img",{src:je(Ee[s]),alt:"",draggable:"false"}),ha[s]]},r))}),S.jsx("div",{className:"origin-space",ref:o,children:S.jsxs("div",{className:"origin-tools",children:[!t&&S.jsx("button",{type:"button",className:"origin-pause","aria-label":p?q("Wznów","Resume"):q("Pauza","Pause"),onClick:()=>{ae(n.current)===3&&P(Q[h][0],!1,!0),m(!p)},children:S.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",children:S.jsx("path",{d:p?"M4 2L18 10L4 18Z":"M4 2h4v16H4zm8 0h4v16h-4z"})})}),!C&&S.jsxs("button",{type:"button",className:"origin-orbit","aria-label":q("Obróć widok 3D","Turn 3D view"),title:W,onKeyDown:r=>{const s={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]}[r.key];s&&(r.preventDefault(),U(...s))},onClick:()=>U(.91,n.current.pitch>1?-1:.43),children:[S.jsxs("svg",{width:"30",height:"28",viewBox:"0 0 32 28",fill:"none",stroke:"currentColor",strokeWidth:"1.7","aria-hidden":"true",children:[S.jsx("circle",{cx:"16",cy:"14",r:"10"}),S.jsx("path",{d:"M6 12C-11 25 25 21 30 11Q32 6 25 7M10 15l4 4-4 4"})]}),S.jsx("span",{children:q("Obróć","Rotate")})]}),h==="beam"&&S.jsx("button",{type:"button",className:"origin-light","aria-label":q("Przesuń reflektor","Move the light"),onKeyDown:r=>{const s={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[r.key];if(!s)return;r.preventDefault();const[b,k]=n.current.lamp,A=i.current;_(A.x+(b+s[0])*1.14*A.u,A.y-(k+s[1])*1.14*A.u)},onClick:()=>{const[r,s]=n.current.lamp,b=Math.atan2(s,r)+Math.PI*.52;n.current.lamp=[.62*Math.cos(b),.62*Math.sin(b)],M()},children:S.jsx("svg",{width:"26",height:"26",viewBox:"0 0 26 26",fill:"none",stroke:"currentColor",strokeWidth:"1.8","aria-hidden":"true",children:S.jsx("path",{d:"M3 19l7-7 4 4-7 7zM10 12l1-5 8 8-5 1M16 7l2-4m1 7 4-4m-1 7 3-1"})})}),S.jsxs(Ne,{label:q("Dlaczego?","Why?"),title:x.title,children:[S.jsx("p",{children:x.why}),!C&&h!=="cinder"&&h!=="beam"&&S.jsx("p",{children:q("To model 3D. Zmieniamy powiększenie, a miliony lub miliardy lat oglądamy w kilka chwil.","This 3D model changes magnification and shows millions or billions of years in moments.")})]})]})}),S.jsxs("div",{className:"origin-caption","data-entering":y,children:[S.jsxs("div",{"aria-live":"polite","aria-atomic":"true",children:[S.jsx("h3",{children:y?We[h]:x.title}),C?S.jsx("p",{className:"origin-reception",children:Object.entries(qe).map(([r,s])=>S.jsx("span",{"aria-hidden":s!==ee,children:s},r))}):S.jsx("p",{style:y?{visibility:"hidden"}:void 0,children:ee})]}),S.jsxs("div",{className:"origin-actions",children:[d.current.length>0&&S.jsx("button",{type:"button",className:"origin-back","aria-label":q("Poprzednia scena","Previous scene"),onClick:()=>P(d.current.pop(),!0),children:S.jsx("svg",{viewBox:"0 0 22 22",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"2.2","aria-hidden":"true",children:S.jsx("path",{d:"M10 4l-7 7 7 7M3 11h17"})})}),V.map((r,s)=>C&&!s?S.jsx("button",{type:"button",className:"origin-tilt","aria-pressed":X,onClick:()=>N(X?ge:ne),onKeyDown:b=>{const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1}[b.key];k&&(b.preventDefault(),N(n.current.receiver.angle+.14*k))},children:r},s):S.jsxs("button",{type:"button","data-choice":s,onClick:()=>I(C?s-1:s),children:[r,te(h)&&S.jsxs("span",{className:"origin-counter",children:[f," / 3"]})]},s))]})]})]})}function ba({topic:e,reducedMotion:t}){return S.jsx(Le,{title:e.title,eyebrow:q("Opowieść 3D","3D story"),className:"hands-on origins-room",sceneLabel:e.question,children:({enabled:a})=>S.jsx(pa,{enabled:a,reduced:t})})}export{ba as default};
