const CACHE_PREFIX = "kosmiczne-laboratorium:" + self.registration.scope + ":";
const CACHE = CACHE_PREFIX + "811312d879f652b9";
const PROTECT_PRIVATE_ROUTES = true;
const PRIVATE_SERVICE_WORKER_PREFIXES = ["review","__voice-review"];
const PRECACHE_URLS = [
  "./404.html",
  "./assets/Aerobatics-CJtCBkmr.css",
  "./assets/Aerobatics-D9_06-27.js",
  "./assets/Album-C7gRng6h.css",
  "./assets/Album-Ci_Xmh3_.js",
  "./assets/CardReplay-rvKPj7ys.js",
  "./assets/Eclipses-C3UwXwSK.css",
  "./assets/Eclipses-DH-2xxaV.js",
  "./assets/Evidence-DdJDW9_n.js",
  "./assets/ExperimentRoom-CF_ZT4sB.css",
  "./assets/ExperimentRoom-lmJzz3T8.js",
  "./assets/FieldLab-B5lZ1SRv.css",
  "./assets/FieldLab-b188YFv7.js",
  "./assets/Flight-CblBonrB.js",
  "./assets/Flight-DsRPxn_6.css",
  "./assets/FlightMark-CimMr4T4.css",
  "./assets/FlightMark-CooAuSnI.js",
  "./assets/GravityAssistLab--wMMdygp.js",
  "./assets/GravityAssistLab-DNAs9jnN.css",
  "./assets/GravityWaves-DeVRNSFx.js",
  "./assets/GravityWorkbench-CPe5f5mV.js",
  "./assets/Inquiry-C8SGCHXU.css",
  "./assets/Inquiry-D3zgZSUl.js",
  "./assets/IntroExperience-CqW1hh0S.js",
  "./assets/JupiterDive-CtkSZ66j.css",
  "./assets/JupiterDive-D4oY4p3e.js",
  "./assets/MagnetWorkbench-BfNT7DgP.js",
  "./assets/MagnetWorkbench-DrdqTbiP.css",
  "./assets/Marks-C1KtF2bK.js",
  "./assets/MarsSky-COLZnmkO.js",
  "./assets/MarsSky-DWgYaF5_.css",
  "./assets/MoonLab-ByK9_Qtf.css",
  "./assets/MoonLab-w5h9njX2.js",
  "./assets/MoonSphere-Dhk-cX17.js",
  "./assets/Moonwalk-B2QMod2l.css",
  "./assets/Moonwalk-D2pJnZYC.js",
  "./assets/NarrationVolumeControl-DdU3YTzk.js",
  "./assets/NarrationVolumeControl-DpZabj6Q.css",
  "./assets/NotebookSpread-DeGl9t4A.js",
  "./assets/Observation-B0qUBD8p.css",
  "./assets/Observation-BFuUJRfG.js",
  "./assets/OfflineDownload-Di6uotfQ.js",
  "./assets/OrbitDesk-BnJ32NvF.js",
  "./assets/OrbitDesk-De2CYpL4.css",
  "./assets/Origins-1p-iJBP6.css",
  "./assets/Origins-DEHgMkrH.js",
  "./assets/PairDesk-CbEWWotN.js",
  "./assets/Pier-CJHlUouO.js",
  "./assets/Pier-CyMkp6sa.css",
  "./assets/PlayWindow-0zeOfbI-.js",
  "./assets/PlayWindow-BJqhyewB.css",
  "./assets/Playground-CHya2Nvy.js",
  "./assets/Playground-DC0lqJXU.css",
  "./assets/RaceGame-B-gH9oMO.css",
  "./assets/RaceGame-CRxrLnWN.js",
  "./assets/Radio-C0krpsif.css",
  "./assets/Radio-NrGJk2sy.js",
  "./assets/SeasonAtlasGlobe-BtAKkdyz.js",
  "./assets/SeasonAtlasGlobe-DpRRlOcL.css",
  "./assets/SeasonWorldMap-C89UB7h-.css",
  "./assets/SeasonWorldMap-CN8-4c4j.js",
  "./assets/SeasonsLab-6KutOS4l.js",
  "./assets/SeasonsLab-Bu7FRXPe.css",
  "./assets/Story-CgJ8KT85.js",
  "./assets/TrialFlight-Chdz5SA3.js",
  "./assets/Voyage-BQkiHsoP.js",
  "./assets/Voyage-CZqiTiVf.css",
  "./assets/Workbench-CJk4nvlU.css",
  "./assets/Workbench-pH8kxNqP.js",
  "./assets/atmospheres-D6ZXCt2M.js",
  "./assets/carModels-BBtKL74B.js",
  "./assets/englishTwin-DC8CwW0g.js",
  "./assets/evidence-CbwWaz4d.js",
  "./assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2",
  "./assets/fraunces-latin-wght-normal-ukD16Tqj.woff2",
  "./assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2",
  "./assets/globeSurface-BCCV98vm.js",
  "./assets/index-6gUmQqYk.js",
  "./assets/index-B84PhkCi.css",
  "./assets/index-BDSBFV2X.js",
  "./assets/index-BnPmCS2L.js",
  "./assets/index-CNHTL47a.js",
  "./assets/index-CQnlFNhE.js",
  "./assets/index-D3yBQ6xj.js",
  "./assets/index-Deyo4DqK.js",
  "./assets/instruments-B68zGrpG.css",
  "./assets/missionArtwork-vnAxKKhI.js",
  "./assets/model-E3BPIflD.js",
  "./assets/moonDiscovery-D9KJA2dQ.js",
  "./assets/paint-D86eUjrA.js",
  "./assets/paintedEarth-_xFTWYpA.js",
  "./assets/questions-B5zvBih3.js",
  "./assets/race-001-witw8hab.wav",
  "./assets/race-002-DdDyOVaW.wav",
  "./assets/race-004-DcH-1TqN.wav",
  "./assets/sceneInput-BNK83U2g.js",
  "./assets/season-country-ByCIIXO6.webp",
  "./assets/season-sun-D-5T1d_a.webp",
  "./assets/seasonCountries-CT5cho4b.js",
  "./assets/seasonDate-B7yVnDku.js",
  "./assets/seasonGlobe-W7DKbEgI.js",
  "./assets/simulationClock-ktSrCX_u.js",
  "./assets/space-Dqz5602P.js",
  "./assets/story-CT8c3Ony.css",
  "./assets/trialFlight-C1X-rL1Q.css",
  "./assets/trialFlight-CQx6vIE8.js",
  "./assets/trickView-D5-x4ZnS.js",
  "./assets/usePlayCycle-BScCz_Xb.js",
  "./assets/web-BEUO75w6.js",
  "./assets/web-B_uYsOou.js",
  "./assets/web-DsAOOook.js",
  "./assets/web-UF6Tptlq.js",
  "./build-info.json",
  "./data/offline-art.json",
  "./data/season-countries.json",
  "./en/index.html",
  "./fonts/nunito-latin-ext-variable.woff2",
  "./fonts/nunito-latin-variable.woff2",
  "./icons/app-icon-192.png",
  "./icons/app-icon-512.png",
  "./icons/apple-touch-icon.png",
  "./index.html",
  "./manifest-en.webmanifest",
  "./manifest.webmanifest"
];
const RUNTIME_URLS = new Set(["./404.html","./art/black-marble-2016.jpg","./art/blue-marble-july.jpg","./art/flight/abrolhos.jpg","./art/flight/andes.jpg","./art/flight/atacama.jpg","./art/flight/baikal.jpg","./art/flight/borneo.jpg","./art/flight/everest.jpg","./art/flight/galapagos.jpg","./art/flight/giza.jpg","./art/flight/grand-canyon.jpg","./art/flight/great-wall.jpg","./art/flight/hawaii.jpg","./art/flight/iceland.jpg","./art/flight/komodo.jpg","./art/flight/krakatau.jpg","./art/flight/london.jpg","./art/flight/machu-picchu.jpg","./art/flight/milford.jpg","./art/flight/panama.jpg","./art/flight/reef.jpg","./art/flight/rio.jpg","./art/flight/rottnest.jpg","./art/flight/sahara.jpg","./art/flight/sydney.jpg","./art/flight/tahiti.jpg","./art/flight/tasmania.jpg","./art/flight/tonga.jpg","./art/flight/warsaw.jpg","./art/gouache-discovery-treasure-book-mobile.png","./art/gouache-discovery-treasure-book.png","./art/gouache-earth-pigments.webp","./art/gouache-ember-port.webp","./art/gouache-frost-port.webp","./art/gouache-frost-ruby.webp","./art/gouache-galileo-veega-single-earth.png","./art/gouache-galileo-veega-space-v2.png","./art/gouache-galileo-veega.png","./art/gouache-iskra-dawn.webp","./art/gouache-lake-autumn.webp","./art/gouache-lake-dawn.webp","./art/gouache-lake-night.webp","./art/gouache-lake-polar.webp","./art/gouache-lake-spring.webp","./art/gouache-lake-tropical.webp","./art/gouache-lake-winter.webp","./art/gouache-magnet-workbench.jpg","./art/gouache-mission-observatory-mobile.png","./art/gouache-mission-observatory.png","./art/gouache-moon-observatory.png","./art/gouache-nebula.png","./art/gouache-observatory-night.png","./art/gouache-orbit-ball.webp","./art/gouache-orbit-rescue.png","./art/gouache-pendulums.jpg","./art/gouache-pond.jpg","./art/gouache-seasons-observatory-heliocentric.png","./art/gouache-seasons-observatory.png","./art/gouache-shadow-theatre.jpg","./art/gouache-ship-enamel.webp","./art/gouache-solar-horizon.webp","./art/gouache-sundial-pier.jpg","./art/gouache-swirl-spark.webp","./art/gouache-transition-final-mobile.png","./art/gouache-transition-magnet-mobile.jpg","./art/gouache-transition-mass-mobile.png","./art/gouache-transition-mass.jpg","./art/gouache-transition-missions-mobile.png","./art/gouache-transition-missions.jpg","./art/gouache-transition-moon-mobile.png","./art/gouache-transition-moon.jpg","./art/gouache-transition-orbit-mobile.png","./art/gouache-transition-orbit.jpg","./art/gouache-transition-playground-mobile.png","./art/gouache-transition-playground.jpg","./art/gouache-transition-race-mobile.jpg","./art/gouache-transition-race.jpg","./art/gouache-transition-seasons-mobile-v2.jpg","./art/gouache-transition-seasons-v2.jpg","./art/gouache-transition-throw-mobile.png","./art/gouache-transition-throw.jpg","./art/gouache-voyager-grand-tour.png","./art/magnet-objects/banan.png","./art/magnet-objects/dinozaur.png","./art/magnet-objects/kaczka.png","./art/magnet-objects/klocek.png","./art/magnet-objects/kulka.png","./art/magnet-objects/meteoryt.png","./art/magnet-objects/spinacz.png","./art/magnet-objects/srubka.png","./art/painted-apollo-13-docked.png","./art/painted-apollo-13.png","./art/painted-apollo-window.webp","./art/painted-apollo13.png","./art/painted-cloud-bands.webp","./art/painted-corona.png","./art/painted-dark-lens.png","./art/painted-distant-worlds.png","./art/painted-earth-sphere-v6.png","./art/painted-earth.png","./art/painted-eyepiece.webp","./art/painted-galileo.png","./art/painted-gravity-station.png","./art/painted-instruments.webp","./art/painted-jupiter-cutout.png","./art/painted-light-sail.webp","./art/painted-magnet.png","./art/painted-moon-lander.webp","./art/painted-moon.png","./art/painted-orbit-car-coral.png","./art/painted-orbit-car-mint.png","./art/painted-orbit-clouds.webp","./art/painted-orbit-toys.png","./art/painted-pilot-console.webp","./art/painted-pilot-instruments.webp","./art/painted-projectile.png","./art/painted-ring-ice.webp","./art/painted-saturn-cutout-v2.png","./art/painted-stage-lamp.png","./art/painted-star-sailor.png","./art/painted-sun.png","./art/painted-sunboat-bow.webp","./art/painted-sunboat.webp","./art/painted-uranus-cutout-v2.png","./art/painted-voyager.png","./art/painted-voyager2.png","./art/planets/jupiter.png","./art/planets/neptune.png","./art/planets/saturn.png","./art/planets/uranus.png","./art/planets/venus.png","./art/sky/book.webp","./art/sky/car-coral.webp","./art/sky/car.webp","./art/sky/crescent.webp","./art/sky/dish.webp","./art/sky/flags.webp","./art/sky/magnet.webp","./art/sky/mass.webp","./art/sky/moon.webp","./art/sky/orbit.webp","./art/sky/pendulums.webp","./art/sky/portrait.webp","./art/sky/seasons.webp","./art/sky/solo.webp","./art/sky/star.webp","./art/sky/telescope.webp","./art/sky/throw.webp","./art/sky/together.webp","./art/sky/wide.webp","./assets/Aerobatics-CJtCBkmr.css","./assets/Aerobatics-D9_06-27.js","./assets/Album-C7gRng6h.css","./assets/Album-Ci_Xmh3_.js","./assets/CardReplay-rvKPj7ys.js","./assets/Eclipses-C3UwXwSK.css","./assets/Eclipses-DH-2xxaV.js","./assets/Evidence-DdJDW9_n.js","./assets/ExperimentRoom-CF_ZT4sB.css","./assets/ExperimentRoom-lmJzz3T8.js","./assets/FieldLab-B5lZ1SRv.css","./assets/FieldLab-b188YFv7.js","./assets/Flight-CblBonrB.js","./assets/Flight-DsRPxn_6.css","./assets/FlightMark-CimMr4T4.css","./assets/FlightMark-CooAuSnI.js","./assets/GravityAssistLab--wMMdygp.js","./assets/GravityAssistLab-DNAs9jnN.css","./assets/GravityWaves-DeVRNSFx.js","./assets/GravityWorkbench-CPe5f5mV.js","./assets/Inquiry-C8SGCHXU.css","./assets/Inquiry-D3zgZSUl.js","./assets/IntroExperience-CqW1hh0S.js","./assets/JupiterDive-CtkSZ66j.css","./assets/JupiterDive-D4oY4p3e.js","./assets/MagnetWorkbench-BfNT7DgP.js","./assets/MagnetWorkbench-DrdqTbiP.css","./assets/Marks-C1KtF2bK.js","./assets/MarsSky-COLZnmkO.js","./assets/MarsSky-DWgYaF5_.css","./assets/MoonLab-ByK9_Qtf.css","./assets/MoonLab-w5h9njX2.js","./assets/MoonSphere-Dhk-cX17.js","./assets/Moonwalk-B2QMod2l.css","./assets/Moonwalk-D2pJnZYC.js","./assets/NarrationVolumeControl-DdU3YTzk.js","./assets/NarrationVolumeControl-DpZabj6Q.css","./assets/NotebookSpread-DeGl9t4A.js","./assets/Observation-B0qUBD8p.css","./assets/Observation-BFuUJRfG.js","./assets/OfflineDownload-Di6uotfQ.js","./assets/OrbitDesk-BnJ32NvF.js","./assets/OrbitDesk-De2CYpL4.css","./assets/Origins-1p-iJBP6.css","./assets/Origins-DEHgMkrH.js","./assets/PairDesk-CbEWWotN.js","./assets/Pier-CJHlUouO.js","./assets/Pier-CyMkp6sa.css","./assets/PlayWindow-0zeOfbI-.js","./assets/PlayWindow-BJqhyewB.css","./assets/Playground-CHya2Nvy.js","./assets/Playground-DC0lqJXU.css","./assets/RaceGame-B-gH9oMO.css","./assets/RaceGame-CRxrLnWN.js","./assets/Radio-C0krpsif.css","./assets/Radio-NrGJk2sy.js","./assets/SeasonAtlasGlobe-BtAKkdyz.js","./assets/SeasonAtlasGlobe-DpRRlOcL.css","./assets/SeasonWorldMap-C89UB7h-.css","./assets/SeasonWorldMap-CN8-4c4j.js","./assets/SeasonsLab-6KutOS4l.js","./assets/SeasonsLab-Bu7FRXPe.css","./assets/Story-CgJ8KT85.js","./assets/TrialFlight-Chdz5SA3.js","./assets/Voyage-BQkiHsoP.js","./assets/Voyage-CZqiTiVf.css","./assets/Workbench-CJk4nvlU.css","./assets/Workbench-pH8kxNqP.js","./assets/atmospheres-D6ZXCt2M.js","./assets/carModels-BBtKL74B.js","./assets/englishTwin-DC8CwW0g.js","./assets/evidence-CbwWaz4d.js","./assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2","./assets/fraunces-latin-wght-normal-ukD16Tqj.woff2","./assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2","./assets/globeSurface-BCCV98vm.js","./assets/index-6gUmQqYk.js","./assets/index-B84PhkCi.css","./assets/index-BDSBFV2X.js","./assets/index-BnPmCS2L.js","./assets/index-CNHTL47a.js","./assets/index-CQnlFNhE.js","./assets/index-D3yBQ6xj.js","./assets/index-Deyo4DqK.js","./assets/instruments-B68zGrpG.css","./assets/missionArtwork-vnAxKKhI.js","./assets/model-E3BPIflD.js","./assets/moonDiscovery-D9KJA2dQ.js","./assets/paint-D86eUjrA.js","./assets/paintedEarth-_xFTWYpA.js","./assets/questions-B5zvBih3.js","./assets/race-001-witw8hab.wav","./assets/race-002-DdDyOVaW.wav","./assets/race-004-DcH-1TqN.wav","./assets/sceneInput-BNK83U2g.js","./assets/season-country-ByCIIXO6.webp","./assets/season-sun-D-5T1d_a.webp","./assets/seasonCountries-CT5cho4b.js","./assets/seasonDate-B7yVnDku.js","./assets/seasonGlobe-W7DKbEgI.js","./assets/simulationClock-ktSrCX_u.js","./assets/space-Dqz5602P.js","./assets/story-CT8c3Ony.css","./assets/trialFlight-C1X-rL1Q.css","./assets/trialFlight-CQx6vIE8.js","./assets/trickView-D5-x4ZnS.js","./assets/usePlayCycle-BScCz_Xb.js","./assets/web-BEUO75w6.js","./assets/web-B_uYsOou.js","./assets/web-DsAOOook.js","./assets/web-UF6Tptlq.js","./audio/human-assist-001.m4a","./audio/human-assist-002.m4a","./audio/human-assist-003.m4a","./audio/human-assist-004.m4a","./audio/human-assist-005.m4a","./audio/human-assist-006.m4a","./audio/human-assist-007.m4a","./audio/human-assist-008.m4a","./audio/human-assist-009.m4a","./audio/human-assist-010.m4a","./audio/human-assist-011.m4a","./audio/human-assist-012.m4a","./audio/human-assist-013.m4a","./audio/human-assist-014.m4a","./audio/human-assist-015.m4a","./audio/human-assist-016.m4a","./audio/human-assist-017.m4a","./audio/human-assist-018.m4a","./audio/human-assist-019.m4a","./audio/human-assist-020.m4a","./audio/human-assist-021.m4a","./audio/human-assist-022.m4a","./audio/human-assist-023.m4a","./audio/human-assist-024.m4a","./audio/human-assist-025.m4a","./audio/human-assist-026.m4a","./audio/human-assist-027.m4a","./audio/human-assist-028.m4a","./audio/human-assist-029.m4a","./audio/human-assist-030.m4a","./audio/human-assist-031.m4a","./audio/human-assist-032.m4a","./audio/human-assist-033.m4a","./audio/human-disc-001.m4a","./audio/human-disc-002.m4a","./audio/human-disc-003.m4a","./audio/human-disc-004.m4a","./audio/human-grav-001.m4a","./audio/human-grav-002.m4a","./audio/human-grav-003.m4a","./audio/human-grav-004.m4a","./audio/human-grav-005.m4a","./audio/human-grav-006.m4a","./audio/human-grav-007.wav","./audio/human-grav-008.wav","./audio/human-grav-009.m4a","./audio/human-grav-010.m4a","./audio/human-grav-011.m4a","./audio/human-host-final-001.m4a","./audio/human-host-home-001.m4a","./audio/human-host-magnet-001.m4a","./audio/human-host-mass-001.m4a","./audio/human-host-missions-001.m4a","./audio/human-host-moon-001.m4a","./audio/human-host-notebook-001.m4a","./audio/human-host-orbit-001.m4a","./audio/human-host-playground-001.m4a","./audio/human-host-race-001.m4a","./audio/human-host-seasons-001.m4a","./audio/human-host-throw-001.m4a","./audio/human-inst-001.m4a","./audio/human-inst-002.m4a","./audio/human-inst-003.m4a","./audio/human-inst-004.m4a","./audio/human-intro-001.m4a","./audio/human-intro-002.m4a","./audio/human-intro-003.m4a","./audio/human-intro-004.m4a","./audio/human-intro-005.m4a","./audio/human-mag-001.m4a","./audio/human-mag-002.m4a","./audio/human-mag-003.m4a","./audio/human-mag-004.m4a","./audio/human-mag-005.m4a","./audio/human-mag-006.m4a","./audio/human-mag-007.m4a","./audio/human-mag-008.m4a","./audio/human-mag-009.m4a","./audio/human-mag-010.m4a","./audio/human-mag-011.m4a","./audio/human-mag-012.m4a","./audio/human-mag-013.m4a","./audio/human-mag-014.m4a","./audio/human-mag-015.m4a","./audio/human-mag-016.m4a","./audio/human-mag-017.m4a","./audio/human-mass-001.m4a","./audio/human-mass-002.m4a","./audio/human-mass-003.m4a","./audio/human-moon-001.m4a","./audio/human-moon-002.m4a","./audio/human-moon-003.m4a","./audio/human-moon-004.m4a","./audio/human-moon-005.m4a","./audio/human-moon-006.m4a","./audio/human-moon-007.m4a","./audio/human-moon-008.m4a","./audio/human-moon-009.m4a","./audio/human-play-001.m4a","./audio/human-play-002.m4a","./audio/human-play-003.m4a","./audio/human-play-004.m4a","./audio/human-play-005.m4a","./audio/human-race-001.m4a","./audio/human-race-002.m4a","./audio/human-race-003.m4a","./audio/human-race-004.m4a","./audio/human-race-005.m4a","./audio/human-seas-001.m4a","./audio/human-seas-002.m4a","./audio/human-seas-003.m4a","./audio/human-seas-004.m4a","./audio/human-seas-005.m4a","./audio/human-seas-006.m4a","./audio/human-seas-007.m4a","./audio/human-seas-008.m4a","./audio/human-seas-009.m4a","./audio/human-seas-010.m4a","./audio/human-sys-001.m4a","./audio/human-tomek-assist-open.m4a","./audio/human-tomek-play-open.m4a","./audio/music/bright-future.mp3","./audio/music/fragile-nature.mp3","./audio/music/glittering-grandeur.mp3","./audio/music/momentous-arrival.mp3","./audio/music/mother-earth.mp3","./audio/music/peaceful-reflection.mp3","./audio/music/spring-is-coming.mp3","./audio/music/winds-of-change.mp3","./audio/voice-manifest.json","./build-info.json","./data/Fraunces-OFL.txt","./data/Phosphor-Icons-MIT.txt","./data/offline-art.json","./data/season-countries-LICENSE.txt","./data/season-countries.json","./downloads/checkpoint-przed-nagraniem-2026-06-14/index.html","./downloads/checkpoint-przed-nagraniem-2026-06-14/kosmiczne-laboratorium-checkpoint-przed-nagraniem-manifest.json","./downloads/checkpoint-przed-nagraniem-2026-06-14/kosmiczne-laboratorium-checkpoint-przed-nagraniem.pdf","./downloads/nagranie-piotr-2026-06-15/Kosmiczne-laboratorium-karta-sesji-studyjnej.docx","./downloads/nagranie-piotr-2026-06-15/Kosmiczne-laboratorium-karta-sesji-studyjnej.md","./downloads/nagranie-piotr-2026-06-15/Kosmiczne-laboratorium-scenariusz-Piotr-Makowski.docx","./downloads/nagranie-piotr-2026-06-15/Kosmiczne-laboratorium-scenariusz-Piotr-Makowski.pdf","./downloads/nagranie-piotr-2026-06-15/Kosmiczne-laboratorium-scenariusz-Piotr-Makowski.rtf","./downloads/nagranie-piotr-2026-06-15/Zgoda-lektorska-Piotr-Makowski.docx","./downloads/nagranie-piotr-2026-06-15/Zgoda-lektorska-Piotr-Makowski.pdf","./downloads/nagranie-piotr-2026-06-15/index.html","./downloads/nagranie-piotr-2026-06-15/kosmiczne-laboratorium-pakiet-nagranie-piotr-2026-06-15-manifest.json","./downloads/nagranie-piotr-2026-06-15/kosmiczne-laboratorium-pakiet-nagranie-piotr-2026-06-15.docx","./downloads/nagranie-piotr-2026-06-15/kosmiczne-laboratorium-pakiet-nagranie-piotr-2026-06-15.pdf","./downloads/nagranie-piotr-2026-06-15/kosmiczne-laboratorium-pakiet-nagranie-piotr-2026-06-15.zip","./downloads/nagranie-tomek/Kosmiczne-laboratorium-karta-sesji-studyjnej.docx","./downloads/nagranie-tomek/Kosmiczne-laboratorium-karta-sesji-studyjnej.md","./downloads/nagranie-tomek/Kosmiczne-laboratorium-scenariusz-Tomek-Miller.docx","./downloads/nagranie-tomek/Kosmiczne-laboratorium-scenariusz-Tomek-Miller.pdf","./downloads/nagranie-tomek/Kosmiczne-laboratorium-scenariusz-Tomek-Miller.rtf","./downloads/nagranie-tomek/Zgoda-lektorska-Tomek-Miller.docx","./downloads/nagranie-tomek/Zgoda-lektorska-Tomek-Miller.pdf","./downloads/nagranie-tomek/index.html","./downloads/nagranie-tomek/kosmiczne-laboratorium-pakiet-przygotowawczy-tomek-manifest.json","./downloads/nagranie-tomek/kosmiczne-laboratorium-pakiet-przygotowawczy-tomek.docx","./downloads/nagranie-tomek/kosmiczne-laboratorium-pakiet-przygotowawczy-tomek.pdf","./downloads/nagranie-tomek/kosmiczne-laboratorium-pakiet-przygotowawczy-tomek.zip","./en/index.html","./fonts/nunito-latin-ext-variable.woff2","./fonts/nunito-latin-variable.woff2","./icons/app-icon-192.png","./icons/app-icon-512.png","./icons/app-icon-macos-master.png","./icons/app-icon-master.png","./icons/apple-touch-icon.png","./index.html","./manifest-en.webmanifest","./manifest.webmanifest","./privacy/index.html","./project/index.html","./project/project-index.json","./project/status/index.html","./project/status/public-status.json","./social/kosmiczne-laboratorium-og.jpg","./support/index.html"]
  .map((path) => new URL(path, self.registration.scope).href));

function scopedServiceWorkerPath(requestUrl, scopeUrl) {
  let requestPath;
  let scopePath;
  try {
    const request = new URL(requestUrl);
    const scope = new URL(scopeUrl);
    if (request.origin !== scope.origin) return null;
    requestPath = decodeURIComponent(request.pathname);
    scopePath = decodeURIComponent(scope.pathname);
  } catch {
    return null;
  }

  const normalizedScope = scopePath.endsWith("/")
    ? scopePath
    : `${scopePath}/`;
  if (!requestPath.startsWith(normalizedScope)) return null;

  return requestPath
    .slice(normalizedScope.length)
    .replace(/^\/+/, "")
    .toLowerCase();
}

function isPrivateServiceWorkerRoute(
  requestUrl,
  scopeUrl,
  prefixes = PRIVATE_SERVICE_WORKER_PREFIXES,
) {
  const path = scopedServiceWorkerPath(requestUrl, scopeUrl);
  if (path === null) return false;
  return prefixes.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

function shouldCacheServiceWorkerResponse(request, response) {
  return (
    !request.headers.has("range") &&
    !request.headers.has("authorization") &&
    request.cache !== "no-store" &&
    response.status === 200 &&
    response.ok &&
    response.type !== "opaque" &&
    !response.redirected &&
    !/(?:^|,)\s*(?:no-store|private)\b/i.test(
      response.headers?.get("cache-control") ?? "",
    )
  );
}

function serviceWorkerOfflineDocument(path) {
  if (path === "" || path === "index.html") return "./index.html";
  if (path === "en/" || path === "en/index.html") return "./en/index.html";
  return null;
}

const MEDIA = ["art/black-marble-2016.jpg","art/blue-marble-july.jpg","art/flight/abrolhos.jpg","art/flight/andes.jpg","art/flight/atacama.jpg","art/flight/baikal.jpg","art/flight/borneo.jpg","art/flight/everest.jpg","art/flight/galapagos.jpg","art/flight/giza.jpg","art/flight/grand-canyon.jpg","art/flight/great-wall.jpg","art/flight/hawaii.jpg","art/flight/iceland.jpg","art/flight/komodo.jpg","art/flight/krakatau.jpg","art/flight/london.jpg","art/flight/machu-picchu.jpg","art/flight/milford.jpg","art/flight/panama.jpg","art/flight/reef.jpg","art/flight/rio.jpg","art/flight/rottnest.jpg","art/flight/sahara.jpg","art/flight/sydney.jpg","art/flight/tahiti.jpg","art/flight/tasmania.jpg","art/flight/tonga.jpg","art/flight/warsaw.jpg","art/gouache-discovery-treasure-book-mobile.png","art/gouache-discovery-treasure-book.png","art/gouache-earth-pigments.webp","art/gouache-ember-port.webp","art/gouache-frost-port.webp","art/gouache-frost-ruby.webp","art/gouache-galileo-veega-single-earth.png","art/gouache-galileo-veega-space-v2.png","art/gouache-galileo-veega.png","art/gouache-iskra-dawn.webp","art/gouache-lake-autumn.webp","art/gouache-lake-dawn.webp","art/gouache-lake-night.webp","art/gouache-lake-polar.webp","art/gouache-lake-spring.webp","art/gouache-lake-tropical.webp","art/gouache-lake-winter.webp","art/gouache-magnet-workbench.jpg","art/gouache-mission-observatory-mobile.png","art/gouache-mission-observatory.png","art/gouache-moon-observatory.png","art/gouache-nebula.png","art/gouache-observatory-night.png","art/gouache-orbit-ball.webp","art/gouache-orbit-rescue.png","art/gouache-pendulums.jpg","art/gouache-pond.jpg","art/gouache-seasons-observatory-heliocentric.png","art/gouache-seasons-observatory.png","art/gouache-shadow-theatre.jpg","art/gouache-ship-enamel.webp","art/gouache-solar-horizon.webp","art/gouache-sundial-pier.jpg","art/gouache-swirl-spark.webp","art/gouache-transition-final-mobile.png","art/gouache-transition-magnet-mobile.jpg","art/gouache-transition-mass-mobile.png","art/gouache-transition-mass.jpg","art/gouache-transition-missions-mobile.png","art/gouache-transition-missions.jpg","art/gouache-transition-moon-mobile.png","art/gouache-transition-moon.jpg","art/gouache-transition-orbit-mobile.png","art/gouache-transition-orbit.jpg","art/gouache-transition-playground-mobile.png","art/gouache-transition-playground.jpg","art/gouache-transition-race-mobile.jpg","art/gouache-transition-race.jpg","art/gouache-transition-seasons-mobile-v2.jpg","art/gouache-transition-seasons-v2.jpg","art/gouache-transition-throw-mobile.png","art/gouache-transition-throw.jpg","art/gouache-voyager-grand-tour.png","art/magnet-objects/banan.png","art/magnet-objects/dinozaur.png","art/magnet-objects/kaczka.png","art/magnet-objects/klocek.png","art/magnet-objects/kulka.png","art/magnet-objects/meteoryt.png","art/magnet-objects/spinacz.png","art/magnet-objects/srubka.png","art/painted-apollo-13-docked.png","art/painted-apollo-13.png","art/painted-apollo-window.webp","art/painted-apollo13.png","art/painted-cloud-bands.webp","art/painted-corona.png","art/painted-dark-lens.png","art/painted-distant-worlds.png","art/painted-earth-sphere-v6.png","art/painted-earth.png","art/painted-eyepiece.webp","art/painted-galileo.png","art/painted-gravity-station.png","art/painted-instruments.webp","art/painted-jupiter-cutout.png","art/painted-light-sail.webp","art/painted-magnet.png","art/painted-moon-lander.webp","art/painted-moon.png","art/painted-orbit-car-coral.png","art/painted-orbit-car-mint.png","art/painted-orbit-clouds.webp","art/painted-orbit-toys.png","art/painted-pilot-console.webp","art/painted-pilot-instruments.webp","art/painted-projectile.png","art/painted-ring-ice.webp","art/painted-saturn-cutout-v2.png","art/painted-stage-lamp.png","art/painted-star-sailor.png","art/painted-sun.png","art/painted-sunboat-bow.webp","art/painted-sunboat.webp","art/painted-uranus-cutout-v2.png","art/painted-voyager.png","art/painted-voyager2.png","art/planets/jupiter.png","art/planets/neptune.png","art/planets/saturn.png","art/planets/uranus.png","art/planets/venus.png","art/sky/book.webp","art/sky/car-coral.webp","art/sky/car.webp","art/sky/crescent.webp","art/sky/dish.webp","art/sky/flags.webp","art/sky/magnet.webp","art/sky/mass.webp","art/sky/moon.webp","art/sky/orbit.webp","art/sky/pendulums.webp","art/sky/portrait.webp","art/sky/seasons.webp","art/sky/solo.webp","art/sky/star.webp","art/sky/telescope.webp","art/sky/throw.webp","art/sky/together.webp","art/sky/wide.webp","audio/human-assist-001.m4a","audio/human-assist-002.m4a","audio/human-assist-003.m4a","audio/human-assist-004.m4a","audio/human-assist-005.m4a","audio/human-assist-006.m4a","audio/human-assist-007.m4a","audio/human-assist-008.m4a","audio/human-assist-009.m4a","audio/human-assist-010.m4a","audio/human-assist-011.m4a","audio/human-assist-012.m4a","audio/human-assist-013.m4a","audio/human-assist-014.m4a","audio/human-assist-015.m4a","audio/human-assist-016.m4a","audio/human-assist-017.m4a","audio/human-assist-018.m4a","audio/human-assist-019.m4a","audio/human-assist-020.m4a","audio/human-assist-021.m4a","audio/human-assist-022.m4a","audio/human-assist-023.m4a","audio/human-assist-024.m4a","audio/human-assist-025.m4a","audio/human-assist-026.m4a","audio/human-assist-027.m4a","audio/human-assist-028.m4a","audio/human-assist-029.m4a","audio/human-assist-030.m4a","audio/human-assist-031.m4a","audio/human-assist-032.m4a","audio/human-assist-033.m4a","audio/human-disc-001.m4a","audio/human-disc-002.m4a","audio/human-disc-003.m4a","audio/human-disc-004.m4a","audio/human-grav-001.m4a","audio/human-grav-002.m4a","audio/human-grav-003.m4a","audio/human-grav-004.m4a","audio/human-grav-005.m4a","audio/human-grav-006.m4a","audio/human-grav-007.wav","audio/human-grav-008.wav","audio/human-grav-009.m4a","audio/human-grav-010.m4a","audio/human-grav-011.m4a","audio/human-host-final-001.m4a","audio/human-host-home-001.m4a","audio/human-host-magnet-001.m4a","audio/human-host-mass-001.m4a","audio/human-host-missions-001.m4a","audio/human-host-moon-001.m4a","audio/human-host-notebook-001.m4a","audio/human-host-orbit-001.m4a","audio/human-host-playground-001.m4a","audio/human-host-race-001.m4a","audio/human-host-seasons-001.m4a","audio/human-host-throw-001.m4a","audio/human-inst-001.m4a","audio/human-inst-002.m4a","audio/human-inst-003.m4a","audio/human-inst-004.m4a","audio/human-intro-001.m4a","audio/human-intro-002.m4a","audio/human-intro-003.m4a","audio/human-intro-004.m4a","audio/human-intro-005.m4a","audio/human-mag-001.m4a","audio/human-mag-002.m4a","audio/human-mag-003.m4a","audio/human-mag-004.m4a","audio/human-mag-005.m4a","audio/human-mag-006.m4a","audio/human-mag-007.m4a","audio/human-mag-008.m4a","audio/human-mag-009.m4a","audio/human-mag-010.m4a","audio/human-mag-011.m4a","audio/human-mag-012.m4a","audio/human-mag-013.m4a","audio/human-mag-014.m4a","audio/human-mag-015.m4a","audio/human-mag-016.m4a","audio/human-mag-017.m4a","audio/human-mass-001.m4a","audio/human-mass-002.m4a","audio/human-mass-003.m4a","audio/human-moon-001.m4a","audio/human-moon-002.m4a","audio/human-moon-003.m4a","audio/human-moon-004.m4a","audio/human-moon-005.m4a","audio/human-moon-006.m4a","audio/human-moon-007.m4a","audio/human-moon-008.m4a","audio/human-moon-009.m4a","audio/human-play-001.m4a","audio/human-play-002.m4a","audio/human-play-003.m4a","audio/human-play-004.m4a","audio/human-play-005.m4a","audio/human-race-001.m4a","audio/human-race-002.m4a","audio/human-race-003.m4a","audio/human-race-004.m4a","audio/human-race-005.m4a","audio/human-seas-001.m4a","audio/human-seas-002.m4a","audio/human-seas-003.m4a","audio/human-seas-004.m4a","audio/human-seas-005.m4a","audio/human-seas-006.m4a","audio/human-seas-007.m4a","audio/human-seas-008.m4a","audio/human-seas-009.m4a","audio/human-seas-010.m4a","audio/human-sys-001.m4a","audio/human-tomek-assist-open.m4a","audio/human-tomek-play-open.m4a","audio/music/bright-future.mp3","audio/music/fragile-nature.mp3","audio/music/glittering-grandeur.mp3","audio/music/momentous-arrival.mp3","audio/music/mother-earth.mp3","audio/music/peaceful-reflection.mp3","audio/music/spring-is-coming.mp3","audio/music/winds-of-change.mp3","audio/voice-manifest.json"];
const MB = 182;
const subscribers = new Set();
let downloading = null;

async function prepareMedia(download, notify) {
  const cache = await caches.open(CACHE);
  const known = new Set((await cache.keys()).map(request => request.url));
  const pending = MEDIA.map(path => new URL(path, self.registration.scope).href)
    .filter(url => !known.has(url));
  let done = MEDIA.length - pending.length;
  const report = state => notify({state, done, total: MEDIA.length, mb: MB});
  if (!download || !pending.length) return report(pending.length ? "available" : "ready");
  report("downloading");
  let failed = false;
  async function next() {
    while (!failed && pending.length) {
      try {
        const request = new Request(pending.pop(), {mode:"same-origin", cache:"reload"});
        const response = await fetch(request);
        if (!shouldCacheServiceWorkerResponse(request,response)) throw Error("media");
        await cache.put(request,response);
        done++;
        report("downloading");
      } catch { failed = true; }
    }
  }
  await Promise.all([next(),next(),next()]);
  const stored = new Set((await cache.keys()).map(request => request.url));
  report(!failed && MEDIA.every(path => stored.has(new URL(path,self.registration.scope).href)) ? "ready" : "error");
}

self.addEventListener("message", event => {
  const port = event.ports[0];
  if (!port || !["media-status","media-download"].includes(event.data)) return;
  if (downloading || event.data === "media-download") {
    subscribers.add(port);
    const notify = status => subscribers.forEach(channel => channel.postMessage(status));
    if (downloading) port.postMessage({state:"downloading"});
    downloading ??= prepareMedia(true,notify)
      .catch(() => notify({state:"error"}))
      .finally(() => { subscribers.clear(); downloading = null; });
    event.waitUntil(downloading);
  } else {
    event.waitUntil(prepareMedia(false, status => port.postMessage(status))
      .catch(() => port.postMessage({state:"error"})));
  }
});

// Only a complete, verified 200 is ever stored. Safari requests byte slices even offline.
async function audioSlice(request, url) {
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("range"));
  if (!range || !(range[1] || range[2]) || request.headers.has("if-range")) return fetch(request);
  const cache = await caches.open(CACHE);
  const full = await cache.match(url);
  if (!full || full.status !== 200) return fetch(request);
  const blob = await full.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0,blob.size-Number(range[2]));
  const end = range[1] && range[2] ? Math.min(blob.size-1,Number(range[2])) : blob.size-1;
  if (start > end) return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+blob.size}});
  return new Response(blob.slice(start,end+1),{status:206,headers:{
    "Accept-Ranges":"bytes", "Content-Type":blob.type || "application/octet-stream",
    "Content-Length":String(end-start+1), "Content-Range":"bytes "+start+"-"+end+"/"+blob.size,
  }});
}

async function smallIllustration(cache,path) {
  const bundle = await cache.match("./data/offline-art.json");
  const data = bundle && (await bundle.json())[path];
  if (!data?.startsWith("data:image/webp;base64,")) return Response.error();
  return fetch(data);
}

function privateRouteResponse() {
  return new Response("Not found", {
    status: 404,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  });
}

async function purgePrivateCacheEntries() {
  const keys = await caches.keys();
  await Promise.all(
    keys.map(async (key) => {
      const cache = await caches.open(key);
      const requests = await cache.keys();
      await Promise.all(
        requests
          .filter((request) =>
            isPrivateServiceWorkerRoute(
              request.url,
              self.registration.scope,
            ),
          )
          .map((request) => cache.delete(request)),
      );
    }),
  );
}

async function removeOldCaches() {
  for (const key of await caches.keys()) {
    if (key.startsWith(CACHE_PREFIX) && key !== CACHE) {
      await caches.delete(key);
    } else if (/^kosmiczne-laboratorium-[a-f0-9]{16}$/.test(key)) {
      // Legacy caches were origin-wide; remove only this installation's entries.
      const cache = await caches.open(key);
      for (const request of await cache.keys()) {
        if (scopedServiceWorkerPath(request.url, self.registration.scope) !== null) {
          await cache.delete(request);
        }
      }
      if ((await cache.keys()).length === 0) await caches.delete(key);
    }
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    removeOldCaches()
      .then(() =>
        PROTECT_PRIVATE_ROUTES ? purgePrivateCacheEntries() : undefined,
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = scopedServiceWorkerPath(request.url, self.registration.scope);
  if (path === null) return;

  if (
    PROTECT_PRIVATE_ROUTES &&
    isPrivateServiceWorkerRoute(request.url, self.registration.scope)
  ) {
    event.respondWith(Promise.resolve(privateRouteResponse()));
    return;
  }

  if (
    request.headers.has("authorization") ||
    request.cache === "no-store"
  ) return;

  if (request.headers.has("range")) {
    if (!url.search && path.startsWith("audio/") && RUNTIME_URLS.has(url.href)) {
      event.respondWith(audioSlice(request,url.href));
    }
    return;
  }

  if (request.mode === "navigate") {
    const offlineUrl = serviceWorkerOfflineDocument(path);
    if (!offlineUrl) return;
    event.respondWith(
      fetch(request)
        .catch(async () => {
          // The installed shell stays version- and language-bound.
          const cache = await caches.open(CACHE);
          return (await cache.match(offlineUrl)) ?? Response.error();
        }),
    );
    return;
  }

  // An explicit retry gives an ES module a fresh identity. Reuse only its
  // installed build entry, never cache a query URL or a failed response.
  const retry = request.destination === "script" && request.mode === "cors" &&
    path.startsWith("assets/") && path.endsWith(".js") &&
    /^(?:#[0-9]+|[?]retry=[0-9]+)$/.test(url.search + url.hash);
  if (retry) url.search = url.hash = "";
  if (url.search || !RUNTIME_URLS.has(url.href)) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(retry ? new Request(url.href, { headers: request.headers }) : request);
      if (cached) return cached;
      // addAll stores the built shell from URL strings. A module or font
      // request can carry an Origin even for the same site, so Vary: Origin
      // may miss that entry. Retry its exact install key for static files only.
      if (request.mode === "cors" && (path.startsWith("assets/") || path.startsWith("fonts/"))) {
        const installed = await cache.match(url.href);
        if (installed?.headers.get("vary")?.trim().toLowerCase() === "origin") return installed;
      }
      if (retry) return fetch(request);
      return fetch(request).then((response) => {
        if (!shouldCacheServiceWorkerResponse(request, response)) {
          return response;
        }
        const copy = response.clone();
        event.waitUntil(cache.put(request, copy).catch(() => {}));
        return response;
      }).catch(error => {
        if (path.startsWith("art/")) return smallIllustration(cache,path);
        throw error;
      });
    }),
  );
});
