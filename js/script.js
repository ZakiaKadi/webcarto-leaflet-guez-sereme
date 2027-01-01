var map = L.map('map').setView([48.85755, 2.33985], 11);
var osmUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
var osmAttrib = 'Map data © OpenStreetMap contributors';
var osm = new L.TileLayer(osmUrl, {
  attribution: osmAttrib
}).addTo(map);

// Déclaration des fonds de carte et des couches superposées
var baseLayers = {
  'OpenStreetMap': osm
};

var coucheFontaines = L.layerGroup().addTo(map);
var overlays = {
  'Fontaine à boire': coucheFontaines
};

var gestion_couche = L.control.layers(baseLayers, overlays, {
  collapsed: false
}).addTo(map);

var sidebar = document.getElementById('layer-control-panel');
if (sidebar) {
  sidebar.appendChild(gestion_couche.getContainer());
}

var ajouter_fontaine;

async function charger_fontaine(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status} lors du chargement de ${url}`);
  }

  const fontaine = await response.json();
  console.log('On a chargé un fichier fontaine :', fontaine);

  // Vider d'éventuelles données précédentes si la fonction est rappelée
  coucheFontaines.clearLayers();

  // Rattacher la couche GeoJSON au groupe contrôlé par gestion_couche
  ajouter_fontaine = L.geoJSON(fontaine).addTo(coucheFontaines);
}

charger_fontaine('data/ilot_de_fraicheur_equi.geojson');




// var lyon = L.marker([45.746649, 4.835437])
// var paris = L.marker([48.856614, 2.3522219])
// var marseille = L.marker([43.296482, 5.36978])
// var saint_etienne = L.marker([45.439695, 4.387178])
// var bordeaux = L.marker([44.837789, -0.57918])
// var lille = L.marker([50.62925, 3.057256])
// var toulouse = L.marker([43.604652, 1.444209])
// var nantes = L.marker([47.218371, -1.553621])
// var strasbourg = L.marker([48.573405, 7.752111])
// var angers = L.marker([47.474960, -0.554691])
// var orleans = L.marker([47.907413, 1.911781])
// var limoge = L.marker([45.834493, 1.252096])
// var clermond = L.marker([45.775462, 3.092384])



// /* DEFINITION DES GROUPES*/
// var groupe_villes = L.featureGroup([lyon, paris, marseille, saint_etienne, bordeaux])
// groupe_villes.addTo(map)

// var groupe_villes_2 = L.featureGroup([angers, orleans, limoge, clermond])
// groupe_villes_2.addTo(map)

// var groupe_villes_3 = L.featureGroup([lille, toulouse, nantes, strasbourg])
// groupe_villes_3.addTo(map)

// /* gestionnaire des couches*/

// // var baseLayers = {
// //     // Les fonds de cartes
// //     "OpenStreetMap": osm
// // };
// // var overlays = {
// //     // Les couches
// //     "Grandes villes": groupe_villes,
// //     "Moyennes villes": groupe_villes_2,
// //     "Petite villes": groupe_villes_3
// // };
// // L.control.layers(baseLayers, overlays).addTo(map);



// var tramIcon = L.icon({
//     iconUrl: 'img/velo.png',
//     iconSize: [18, 18],
//     iconAnchor: [18, 36]

// });

// const fichiers = ["/data/iris_latest.json", "/data/stationvelov.json"]
// //pour la gestion des couches
// var baseLayers = {
//     // Les fonds de cartes
//     "OpenStreetMap": osm
// };
// //fin de la gestion des couches

// Promise.all(fichiers.map(url => fetch(url)
//     .then(response => response.json())))
//     .then(results => {
//         console.log('Tous les fichiers GeoJSON ont été chargés :', results)

//         var couche_n1 = L.geoJSON(results[0]).addTo(map)

//         var couche_n2 = L.geoJSON(results[1],{
//             pointToLayer : function (feature, latlng) {
//                 return L.marker(latlng, {icon: tramIcon});
//             }
//     }).addTo(map)
//                 //suite de la gestion des couches
//                 var overlays = {
//                     // Les couches
//                     "IRIS": couche_n1,
//                     "VELOV": couche_n2
//                 };
//                 L.control.layers(baseLayers, overlays).addTo(map);
//                 //fin de la gestion des couches
//             })
//             .catch(error => {
//                 console.error('Erreur lors du chargement des fichiers GeoJSON :', error)
//             });

// /* Ajouter un gestionnaire de couches*/




// var map = L.map('map').setView([45.746649, 4.835437], 10);

// L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//   maxZoom: 19,
//   attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
// }).addTo(map);

// // 1. On charge le fichier
// fetch('data/donnees.geojson')
//   .then(response => response.json())   // 2. On le transforme en objet JS
//   .then(data => {
//     // 3. On l'ajoute à la carte
//     var couche = L.geoJSON(data).addTo(map);
//     map.fitBounds(couche.getBounds()); // zoome sur la couche
//   })
//   .catch(err => console.error('Erreur de chargement :', err));





// // 1. CARTE + FOND
// var map = L.map('map').setView([45.746649, 4.835437], 10);

// var fondClair = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
//   maxZoom: 16, // ce fond ne va pas plus loin que le zoom 16
//   attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
// }).addTo(map);


// // 2. COULEUR SELON LA PART DES -20 ANS =====
// // Classes moyenne ± écart-type (moyenne = 26,8 ; σ = 3,3)
// // Palette séquentielle vert-bleu, du clair (peu de jeunes) au foncé (beaucoup)
// function getColor(v) {
//   if (v === null) return '#b5b2b2'; // gris = pas de donnée
//   return v > 30.2 ? '#a63603' : // très au-dessus de la moyenne
//     v > 28.5 ? '#e6550d' : // au-dessus
//       v > 25.2 ? '#fd8d3c' : // proche de la moyenne
//         v > 23.5 ? '#fdbe85' : // en dessous
//           '#feedde';  // très en dessous
// }

// // Style appliqué à chaque commune
// function style(feature) {
//   return {
//     fillColor: getColor(feature.properties.partdes20), // couleur selon la colonne
//     fillOpacity: 0.9,
//     color: 'white',
//     weight: 1
//   };
// }

// var communes_rhone;


// //3. ÉVÉNEMENTS SOURIS (pop-up + zoom au clic)
// // feature = les données de la commune
// // leaflet_object = le polygone dessiné sur la carte
// function mouse_events(feature, leaflet_object) {


//   var v = feature.properties.partdes20;
//   var texte;
//   if (v !== null) {
//     texte = v.toFixed(1) + ' %';
//   } else {
//     texte = 'Donnée manquante';
//   }
//   leaflet_object.bindPopup(
//     '<b>' + feature.properties.nom + '</b><br>' +
//     'Part des -20 ans : ' + texte
//   );

//   //
//   // .on('click', ...)
//   leaflet_object.on('click', function (event) {
//     var my_leaflet_object = event.target;
//     console.log('Zoom sur ' + my_leaflet_object.feature.properties.nom); // écrit dans la console (F12)
//     map.fitBounds(my_leaflet_object.getBounds());
//     var info_div = document.getElementById("info");
//     info_div.innerHTML =
//       'Nom de la commune est : ' + my_leaflet_object.feature.properties.nom + '<br>' +
//       'Part des -20 ans : ' + my_leaflet_object.feature.properties.partdes20.toFixed(1) + '%';

//   });


//   /////les contours

//   leaflet_object.on('mouseover', function (event) {
//     var my_leaflet_object = event.target;
//     var commune = event.target; // écrit dans la console (F12)
//     commune.setStyle({
//       color: '#1e76f1',
//       weight: 2
//     });
//     commune.bringToFront()
//   });
//   leaflet_object.on('mouseout', function (event) {
//     communes_rhone.resetStyle(event.target);
//   });
// }

// // 4. GROUPE DE CALQUES

// var groupeCommunes = L.layerGroup().addTo(map);

// // 5. CHARGEMENT DES DONNÉES
// fetch('data/donnees.geojson')
//   .then(response => response.json())
//   .then(data => {
//     communes_rhone = L.geoJSON(data, {
//       style: style,
//       onEachFeature: mouse_events
//     });

//     groupeCommunes.addLayer(communes_rhone);
//     map.fitBounds(communes_rhone.getBounds());
//   })
//   .catch(err => console.error('Erreur de chargement :', err));



// 6. GESTIONNAIRE DE CALQUES


// //7. contours de clic
// function setStyles(element, styles) {
//   for (const property in styles) {
//     element.style[property] = styles[property];
//   }
// }

// function click_button() {
//   var bounds = map.getBounds();
//   var coord_nord = bounds.getNorth();
//   var coord_sud = bounds.getSouth();
//   var coord_est = bounds.getEast();
//   var coord_ouest = bounds.getWest();

//   for (var i = 0; i < 1; i++) {
//     var x = Math.random() * (coord_est - coord_ouest) + coord_ouest;
//     var y = Math.random() * (coord_nord - coord_sud) + coord_sud;
//     var point_random = L.marker([y, x]).addTo(map);
//     var info_div = document.getElementById("info");
//     info_div.innerHTML = 'RIEN';
//     map.setView([45.721895, 4.916214], 10);
//   }
// }


// // 1. CARTE + FOND
// var map = L.map('map').setView([48.85755, 2.33985], 10);

// var fondClair = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
//   maxZoom: 16, // ce fond ne va pas plus loin que le zoom 16
//   attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
// }).addTo(map);


// var map_b = L.map("map_b").setView([45.746649, 4.835437], 10);

// var CyclOSM = L.tileLayer('https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png', {
// 	maxZoom: 20,
// 	attribution: '<a href="https://github.com/cyclosm/cyclosm-cartocss-style/releases" title="CyclOSM - Open Bicycle render">CyclOSM</a> | Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
// }).addTo(map_b);


// fetch('data/banc.json')
//   .then(response => response.json())
//   .then(data => {
//     var bancs = L.geoJSON(data)
//     var markers_clusters = new L.MarkerClusterGroup();
//     bancs.addTo(markers_clusters);
//     map.addLayer(markers_clusters);
//   });

// // synchronize three maps
// map.sync(map_b, {offsetFn: L.Sync.offsetHelper([0, 1], [0, 0])});
// map_b.sync(map, {offsetFn: L.Sync.offsetHelper([0, 1], [0, 0])});

// // place B below A, and show a continuous map
// //map.sync(map_b, {offsetFn: L.Sync.offsetHelper([0, 1], [0, 0])});

