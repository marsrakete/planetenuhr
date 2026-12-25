/** Static teaching diagrams: localized copy and SVG geometry, independent of date and place.
 * Coordinates use 360 × 158, 320 × 372 for portraits, or an explicit scene.viewBox for staged illustrations.
 * Captions explain the scientific meaning and scale limits.
 * Sources live with the matching entries in mnemonics-config.js. No live sky positions.
 */
{
  /** Keeps the initials in the language of the original phrase.
   * @param {string} earthInitial E for Erde or T for Terre.
   * @returns {object} Shared planet diagram with phrase-specific labels.
   */
  function planetOrderDiagram(earthInitial) {
    return {
      caption: {"de":"Reihenfolge ab der Sonne; Größen und Abstände schematisch.","en":"Order outward from the Sun; sizes and distances are schematic.","fr":"Ordre en partant du Soleil ; tailles et distances schématiques."},
      shapes: [
        {"tag":"line","attrs":{"x1":23,"y1":35,"x2":335,"y2":35,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 328 30 L 335 35 L 328 40","fill":"none","stroke":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(29 77)"},"body":"mercury","radius":11},
        {"tag":"text","attrs":{"x":29,"y":112,"text-anchor":"middle"},"text":"M"},
        {"tag":"g","attrs":{"transform":"translate(72 77)"},"body":"venus","radius":11},
        {"tag":"text","attrs":{"x":72,"y":112,"text-anchor":"middle"},"text":"V"},
        {"tag":"g","attrs":{"transform":"translate(115 77)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":11},
        {"tag":"text","attrs":{"x":115,"y":112,"text-anchor":"middle"},"text":earthInitial},
        {"tag":"g","attrs":{"transform":"translate(158 77)"},"body":"mars","radius":11},
        {"tag":"text","attrs":{"x":158,"y":112,"text-anchor":"middle"},"text":"M"},
        {"tag":"g","attrs":{"transform":"translate(201 77)"},"body":"jupiter","radius":11},
        {"tag":"text","attrs":{"x":201,"y":112,"text-anchor":"middle"},"text":"J"},
        {"tag":"g","attrs":{"transform":"translate(244 77)"},"body":"saturn","radius":11},
        {"tag":"text","attrs":{"x":244,"y":112,"text-anchor":"middle"},"text":"S"},
        {"tag":"g","attrs":{"transform":"translate(287 77)"},"body":"uranus","radius":11},
        {"tag":"text","attrs":{"x":287,"y":112,"text-anchor":"middle"},"text":"U"},
        {"tag":"g","attrs":{"transform":"translate(330 77)"},"body":"neptune","radius":11},
        {"tag":"text","attrs":{"x":330,"y":112,"text-anchor":"middle"},"text":"N"}
      ]
    };
  }
window.PLANETENUHR_KNOWLEDGE_GRAPHICS_CONFIG = {
  entries: {
    "earth-sun-distance": "earth-sun-distance",
    "earth-seasons": "earth-seasons",
    "gravitational-constant":"gravitational-constant",
    "weight-on-worlds":"weight-on-worlds",
    "hubble-constant":"hubble-constant",
    "hubble-tension":"hubble-tension",
    "cosmological-redshift":"cosmological-redshift",
    "universe-age":"universe-age",
    "cosmic-history":"cosmic-history",
    "dark-matter":"dark-matter",
    "dark-energy":"dark-energy",
    "gravitational-lensing":"gravitational-lensing",
    "drake-equation": "drake-equation",
    "fermi-paradox": "fermi-paradox",
    "dark-forest": "dark-forest",
    "seti-search": "seti-search",
    "radio-reach": "radio-reach",
    "wow-signal": "wow-signal",
    "planet-order-de": "planets",
    "compass": "compass",
    "moon-brackets": "moon",
    "spectral-classes": "spectrum",
    "star-colors": "colors",
    "meteor-terms": "meteors",
    "light-year": "lightyear",
    "arcturus-spica": "arcturus",
    "galilean-moons": "galilean",
    "moon-quarters-fr": "quarters",
    "planet-order-fr": "planets-fr",
    "mercury-year": "mercury",
    "venus-heat": "venus-heat",
    "venus-rotation": "venus-spin",
    "earth-life": "earth",
    "mars-rust": "mars",
    "jupiter-size": "jupiter-size",
    "jupiter-spin": "jupiter-spin",
    "saturn-density": "saturn-density",
    "uranus-tilt": "uranus",
    "neptune-year": "neptune",
    "sirius-brightness": "sirius",
    "regulus-leo": "regulus",
    "betelgeuse-supergiant": "betelgeuse",
    "proxima-neighbor": "proxima",
    "polaris-north": "polaris",
    "sunlight-delay": "sunlight",
    "stellar-temperature": "colors",
    "sun-age": "sun-age",
    "stellar-fusion": "fusion",
    "white-dwarf": "white-dwarf",
    "neutron-stars-pulsars": "pulsar-beam",
    "black-holes": "black-hole-disk",
    "supernovae": "supernova-ejecta",
    "gravitational-waves": "gravitational-wave-strain",
    "asteroid-belt": "asteroid-belt",
    "kirkwood-gaps": "kirkwood-gaps",
    "heliopause-boundary": "heliopause-boundary",
    "voyager-heliopause": "voyager-heliopause",
    "solar-filament": "solar-filament",
    "eruptive-prominence": "eruptive-prominence",
    "moon-libration": "moon-libration",
    "red-lunar-eclipse": "red-lunar-eclipse",
    "comet-tails": "comet-tails",
    "mars-retrograde": "mars-retrograde",
    "stellar-absorption": "stellar-absorption",
    "coronagraph": "coronagraph",
    "cosmic-wood": "cosmic-wood",
    "cosmic-carbon": "cosmic-carbon",
    "cosmic-iron": "cosmic-iron",
    "meteor-shower-radiant": "meteor-shower-radiant",
    "moon-apparent-size": "moon-apparent-size",
    "solstice-sunset": "solstice-sunset"
  },
  scenes: {
    "earth-sun-distance": {
      caption:{"de":"Die Linien vergleichen die Abstände von Mittelpunkt zu Mittelpunkt. Sonne und Erde sind vergrößert dargestellt.","en":"The lines compare centre-to-centre distances. The Sun and Earth are enlarged.","fr":"Les lignes comparent les distances de centre à centre. Le Soleil et la Terre sont agrandis."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":23,"text-anchor":"middle","font-size":14},"text":{"de":"Anfang Januar · 147 Mio. km","en":"Early January · 147 million km","fr":"Début janvier · 147 millions de km"}},
        {"tag":"path","attrs":{"d":"M 38 53 H 302.6","stroke":"#ffd36a","stroke-width":2,"fill":"none"}},
        {"tag":"circle","attrs":{"cx":38,"cy":53,"r":10,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(302.6 53)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":11},
        {"tag":"text","attrs":{"x":180,"y":104,"text-anchor":"middle","font-size":14},"text":{"de":"Anfang Juli · 152 Mio. km","en":"Early July · 152 million km","fr":"Début juillet · 152 millions de km"}},
        {"tag":"path","attrs":{"d":"M 38 132 H 311.6","stroke":"#ffd36a","stroke-width":2,"fill":"none"}},
        {"tag":"circle","attrs":{"cx":38,"cy":132,"r":10,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(311.6 132)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":11}
      ]
    },
    "earth-seasons": {
      caption: {"de":"Sonnenhöhe am Mittag der beiden Sonnenwenden bei 51° Nord. Die weißen Linien zeigen den örtlichen Horizont, die gelben Pfeile das einfallende Licht. Winkel gerundet.","en":"Solar altitude at noon on the two solstices at 51° north. White lines show the local horizon, yellow arrows the incoming sunlight. Angles are rounded.","fr":"Hauteur du Soleil à midi aux deux solstices à 51° nord. Les traits blancs indiquent l’horizon local et les flèches jaunes la lumière incidente. Angles arrondis."},
      shapes: [
        {"tag":"text","attrs":{"x":89,"y":19,"text-anchor":"middle","font-size":14},"text":{"de":"Dezember · 16°","en":"December · 16°","fr":"Décembre · 16°"}},
        {"tag":"text","attrs":{"x":263,"y":19,"text-anchor":"middle","font-size":14},"text":{"de":"Juni · 62°","en":"June · 62°","fr":"Juin · 62°"}},
        {"tag":"g","attrs":{"transform":"translate(89 89)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":33},
        {"tag":"g","attrs":{"transform":"translate(263 89)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":33},
        {"tag":"path","attrs":{"d":"M 108 45 L 70 133 M 282 45 L 244 133","stroke":"#d2e7fa","stroke-width":1.3,"fill":"none"}},
        {"tag":"text","attrs":{"x":115,"y":43,"text-anchor":"middle","font-size":11},"text":"N"},
        {"tag":"text","attrs":{"x":289,"y":43,"text-anchor":"middle","font-size":11},"text":"N"},
        {"tag":"path","attrs":{"d":"M 58 63 L 108 49 M 285 55 L 299 83","stroke":"#fff","stroke-width":1.2,"fill":"none"}},
        {"tag":"path","attrs":{"d":"M 18 57 H 80 M 73 53 L 80 57 L 73 61 M 342 74 H 292 M 299 70 L 292 74 L 299 78","stroke":"#ffd36a","stroke-width":2,"fill":"none"}},
        {"tag":"path","attrs":{"d":"M 18 87 H 52 M 46 83 L 52 87 L 46 91 M 342 98 H 300 M 306 94 L 300 98 L 306 102","stroke":"#ffd36a","stroke-width":2,"fill":"none"}},
        {"tag":"circle","attrs":{"cx":80,"cy":57,"r":2.7,"fill":"#fff"}},
        {"tag":"circle","attrs":{"cx":292,"cy":74,"r":2.7,"fill":"#fff"}},
        {"tag":"text","attrs":{"x":89,"y":151,"text-anchor":"middle","font-size":13},"text":{"de":"Sommer im Süden","en":"Summer in the south","fr":"Été au sud"}},
        {"tag":"text","attrs":{"x":263,"y":151,"text-anchor":"middle","font-size":13},"text":{"de":"Sommer im Norden","en":"Summer in the north","fr":"Été au nord"}}
      ]
    },
    "gravitational-constant": {
      caption:{"de":"Zwei Massen ziehen gleich stark aneinander: Die Pfeile zeigen die Kraftrichtungen. r ist der Abstand ihrer Mittelpunkte. Kugeln und Kraftpfeile sind schematisch; doppelter Abstand würde die Kraft auf ein Viertel verringern.","en":"Two masses pull equally strongly on each other; arrows show force directions. r is their centre-to-centre distance. Spheres and arrows are schematic; doubling distance would reduce the force to a quarter.","fr":"Deux masses s’attirent avec la même intensité ; les flèches indiquent les directions. r est la distance entre leurs centres. Sphères et flèches schématiques ; doubler la distance diviserait la force par quatre."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":26,"text-anchor":"middle","font-size":21},"text":"F = G × m₁ × m₂ / r²"},
        {"tag":"circle","attrs":{"cx":75,"cy":72,"r":12,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":285,"cy":72,"r":12,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":75,"y":52,"text-anchor":"middle","font-size":18},"text":"m₁"},
        {"tag":"text","attrs":{"x":285,"y":52,"text-anchor":"middle","font-size":18},"text":"m₂"},
        {"tag":"path","attrs":{"d":"M 95 72 H 151 M 144 66 L 151 72 L 144 78 M 265 72 H 209 M 216 66 L 209 72 L 216 78","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 75 119 H 285 M 75 114 V 124 M 285 114 V 124","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":180,"y":147,"text-anchor":"middle","font-size":20},"text":"r"}
      ]
    },
    "weight-on-worlds": {
      portrait:true,
      caption:{"de":"Für 70 kg Masse: links die theoretische Waagenanzeige in kg, rechts die Gewichtskraft in Newton. *Die Vergleichswaage verwendet überall den Erd-Bezugswert 9,82 m/s². Anzeigen sind auf eine Dezimalstelle, Kräfte auf ganze Newton gerundet; keine Balken- oder Größenskala.","en":"For a mass of 70 kg: theoretical scale reading in kg on the left, weight force in newtons on the right. *The comparison scale always uses the Earth reference 9.82 m/s². Readings are rounded to one decimal place and forces to whole newtons; no bar or size scale.","fr":"Pour une masse de 70 kg : indication théorique en kg à gauche, poids en newtons à droite. *La balance utilise toujours la référence terrestre 9,82 m/s². Indications arrondies à une décimale, forces au newton ; aucune échelle de barres ou de tailles."},
      shapes:[
        {"tag":"text","attrs":{"x":160,"y":24,"text-anchor":"middle","font-size":20},"text":{"de":"Masse bleibt: 70 kg","en":"Mass stays: 70 kg","fr":"Masse inchangée : 70 kg"}},
        {"tag":"text","attrs":{"x":60,"y":53,"font-size":17},"text":{"de":"Waage*","en":"Scale*","fr":"Balance*"}},
        {"tag":"text","attrs":{"x":300,"y":53,"text-anchor":"end","font-size":17},"text":{"de":"Gewichtskraft","en":"Weight force","fr":"Poids"}},
        {"tag":"g","attrs":{"transform":"translate(28 94)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":15},
        {"tag":"text","attrs":{"x":60,"y":87,"font-size":18},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":60,"y":109,"font-size":20,"fill":"#7dc9ff"},"text":{"de":"70,0 kg","en":"70.0 kg","fr":"70,0 kg"}},
        {"tag":"text","attrs":{"x":300,"y":109,"text-anchor":"end","font-size":17},"text":"687 N"},
        {"tag":"g","attrs":{"transform":"translate(28 149)"},"body":"moon","radius":15},
        {"tag":"text","attrs":{"x":60,"y":142,"font-size":18},"text":{"de":"Mond","en":"Moon","fr":"Lune"}},
        {"tag":"text","attrs":{"x":60,"y":164,"font-size":20,"fill":"#7dc9ff"},"text":{"de":"11,5 kg","en":"11.5 kg","fr":"11,5 kg"}},
        {"tag":"text","attrs":{"x":300,"y":164,"text-anchor":"end","font-size":17},"text":"113 N"},
        {"tag":"g","attrs":{"transform":"translate(28 204)"},"body":"mars","radius":15},
        {"tag":"text","attrs":{"x":60,"y":197,"font-size":18},"text":"Mars"},
        {"tag":"text","attrs":{"x":60,"y":219,"font-size":20,"fill":"#7dc9ff"},"text":{"de":"26,6 kg","en":"26.6 kg","fr":"26,6 kg"}},
        {"tag":"text","attrs":{"x":300,"y":219,"text-anchor":"end","font-size":17},"text":"261 N"},
        {"tag":"g","attrs":{"transform":"translate(28 259)"},"body":"jupiter","radius":15},
        {"tag":"text","attrs":{"x":60,"y":252,"font-size":18},"text":"Jupiter"},
        {"tag":"text","attrs":{"x":60,"y":274,"font-size":20,"fill":"#7dc9ff"},"text":{"de":"184,8 kg","en":"184.8 kg","fr":"184,8 kg"}},
        {"tag":"text","attrs":{"x":300,"y":274,"text-anchor":"end","font-size":17},"text":{"de":"1.814 N","en":"1,814 N","fr":"1 814 N"}},
        {"tag":"circle","attrs":{"cx":28,"cy":314,"r":15,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":60,"y":307,"font-size":18},"text":{"de":"Sonne","en":"Sun","fr":"Soleil"}},
        {"tag":"text","attrs":{"x":60,"y":329,"font-size":20,"fill":"#7dc9ff"},"text":{"de":"1.953,2 kg","en":"1,953.2 kg","fr":"1 953,2 kg"}},
        {"tag":"text","attrs":{"x":300,"y":329,"text-anchor":"end","font-size":17},"text":{"de":"19.180 N","en":"19,180 N","fr":"19 180 N"}},
        {"tag":"text","attrs":{"x":160,"y":360,"text-anchor":"middle","font-size":17},"text":{"de":"Andere Kraft, dieselbe Masse","en":"Different force, same mass","fr":"Autre poids, même masse"}}
      ]
    },
    "hubble-constant": {
      caption:{"de":"Ein gedehntes Band als Modell: Alle Abstände wachsen um denselben Anteil. Doppelte Entfernung bedeutet doppelte Abstandsänderung. Die markierte Position ist ein gewählter Bezugspunkt, kein Zentrum des Universums. Dehnung und Zeitabstand sind schematisch.","en":"A stretching-band model: all distances grow by the same fraction. Twice the distance means twice the change. The marked position is a chosen reference, not the universe’s centre. Stretch and elapsed time are schematic.","fr":"Modèle d’une bande étirée : les distances augmentent dans la même proportion. Une distance double change deux fois plus. Le repère choisi n’est pas le centre de l’Univers. Étirement et durée sont schématiques."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":22,"text-anchor":"middle","font-size":21},"text":"v = H₀ × d"},
        {"tag":"line","attrs":{"x1":45,"y1":54,"x2":180,"y2":54,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":45,"y1":110,"x2":315,"y2":110,"stroke":"#7dc9ff"}},
        {"tag":"path","attrs":{"d":"M 90 60 L 135 104 M 135 60 L 225 104 M 180 60 L 315 104","fill":"none","stroke":"#344764","stroke-dasharray":"3 4"}},
        {"tag":"circle","attrs":{"cx":45,"cy":54,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":90,"cy":54,"r":4,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":135,"cy":54,"r":4,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":180,"cy":54,"r":4,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":45,"cy":110,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":135,"cy":110,"r":4,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":225,"cy":110,"r":4,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":315,"cy":110,"r":4,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":248,"y":60,"text-anchor":"middle","font-size":18},"text":{"de":"früher","en":"earlier","fr":"avant"}},
        {"tag":"text","attrs":{"x":180,"y":150,"text-anchor":"middle","font-size":18},"text":{"de":"heute: größere Abstände","en":"today: larger distances","fr":"aujourd’hui : plus éloignés"}}
      ]
    },
    "hubble-tension": {
      caption:{"de":"Planck leitet H₀ aus der Hintergrundstrahlung ab, SH0ES nutzt die Entfernungsleiter. Punkte zeigen die Schätzwerte, Querbalken die Unsicherheit von jeweils einer Standardabweichung.","en":"Planck infers H₀ from the cosmic microwave background. SH0ES uses the distance ladder. Dots show estimates and horizontal bars span one standard deviation on either side.","fr":"Planck déduit H₀ du fond diffus cosmologique. SH0ES utilise l’échelle des distances. Les points indiquent les estimations et les barres s’étendent à un écart type de chaque côté."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":22,"text-anchor":"middle","font-size":19},"text":{"de":"H₀ heute · km/s/Mpc","en":"H₀ today · km/s/Mpc","fr":"H₀ actuel · km/s/Mpc"}},
        {"tag":"text","attrs":{"x":8,"y":66,"font-size":18},"text":"Planck"},
        {"tag":"text","attrs":{"x":8,"y":106,"font-size":18},"text":"SH0ES"},
        {"tag":"line","attrs":{"x1":180,"y1":62,"x2":330,"y2":62,"stroke":"#344764"}},
        {"tag":"line","attrs":{"x1":180,"y1":102,"x2":330,"y2":102,"stroke":"#344764"}},
        {"tag":"path","attrs":{"d":"M 231.75 62 H 239.25 M 231.75 57 v 10 M 239.25 57 v 10","stroke":"#7dc9ff","stroke-width":1.6,"fill":"none"}},
        {"tag":"circle","attrs":{"cx":235.5,"cy":62,"r":2.5,"fill":"#7dc9ff"}},
        {"tag":"path","attrs":{"d":"M 270 102 H 285.6 M 270 97 v 10 M 285.6 97 v 10","stroke":"#ffd36a","stroke-width":1.6,"fill":"none"}},
        {"tag":"circle","attrs":{"cx":277.8,"cy":102,"r":2.5,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":235.5,"y":47,"text-anchor":"middle","font-size":16},"text":{"de":"67,4 ± 0,5","en":"67.4 ± 0.5","fr":"67,4 ± 0,5"}},
        {"tag":"text","attrs":{"x":277.8,"y":87,"text-anchor":"middle","font-size":16},"text":{"de":"73,04 ± 1,04","en":"73.04 ± 1.04","fr":"73,04 ± 1,04"}},
        {"tag":"path","attrs":{"d":"M 180 126 H 330 M 180 122 V 130 M 255 122 V 130 M 330 122 V 130","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":180,"y":151,"text-anchor":"middle","font-size":18},"text":"60"},
        {"tag":"text","attrs":{"x":255,"y":151,"text-anchor":"middle","font-size":18},"text":"70"},
        {"tag":"text","attrs":{"x":330,"y":151,"text-anchor":"middle","font-size":18},"text":"80"}
      ]
    },
    "cosmological-redshift": {
      caption:{"de":"Gleicher gezeichneter Weg, doppelte Wellenlänge: unten passen halb so viele Schwingungen hinein. 400 → 800 nm ergibt z = 1. 800 nm liegt bereits im Infrarot; die Farben sind nur eine Darstellungshilfe. Weg und Amplitude sind schematisch.","en":"Same drawn span, twice the wavelength: half as many cycles fit below. 400 → 800 nm gives z = 1. 800 nm is already infrared; colours are illustrative. Path length and amplitude are schematic.","fr":"Même longueur dessinée, longueur d’onde double : deux fois moins d’oscillations en bas. 400 → 800 nm donne z = 1. 800 nm est déjà infrarouge ; couleurs illustratives. Trajet et amplitude schématiques."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":23,"text-anchor":"middle","font-size":20},"text":"z = 800 / 400 − 1 = 1"},
        {"tag":"text","attrs":{"x":8,"y":68,"font-size":18},"text":"400 nm"},
        {"tag":"text","attrs":{"x":8,"y":118,"font-size":18},"text":"800 nm"},
        {"tag":"path","attrs":{"d":"M 100 62 Q 115 40 130 62 T 160 62 T 190 62 T 220 62 T 250 62 T 280 62 T 310 62 T 340 62","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 100 112 Q 130 90 160 112 T 220 112 T 280 112 T 340 112","fill":"none","stroke":"#ffd36a","stroke-width":2}},
        {"tag":"text","attrs":{"x":180,"y":151,"text-anchor":"middle","font-size":18},"text":{"de":"längere Wellenlänge →","en":"longer wavelength →","fr":"longueur d’onde accrue →"}}
      ]
    },
    "universe-age": {
      caption:{"de":"Das Weltalter folgt aus der gesamten Expansionsgeschichte im kosmologischen Modell. 1/H₀ ist dagegen eine heutige Zeitskala; hier mit dem Beispielwert H₀ = 70 km/s/Mpc. Die ähnlichen gerundeten Zahlen sind nicht dieselbe Rechnung.","en":"Cosmic age comes from the full modelled expansion history. In contrast, 1/H₀ is a present-day timescale, illustrated with H₀ = 70 km/s/Mpc. Similar rounded numbers do not mean the same calculation.","fr":"L’âge cosmique découle de toute l’histoire de l’expansion dans le modèle. 1/H₀ est une durée caractéristique actuelle, ici avec H₀ = 70 km/s/Mpc. Des chiffres arrondis proches ne sont pas le même calcul."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":30,"text-anchor":"middle","font-size":18},"text":{"de":"Modelliertes Weltalter","en":"Modelled cosmic age","fr":"Âge cosmique déduit"}},
        {"tag":"text","attrs":{"x":180,"y":66,"text-anchor":"middle","font-size":26,"fill":"#7dc9ff"},"text":{"de":"≈ 13,8 Mrd. Jahre","en":"≈ 13.8 billion years","fr":"≈ 13,8 milliards d’années"}},
        {"tag":"line","attrs":{"x1":35,"y1":83,"x2":325,"y2":83,"stroke":"#344764"}},
        {"tag":"text","attrs":{"x":180,"y":112,"text-anchor":"middle","font-size":19},"text":{"de":"1/H₀ ≈ 14 Mrd. Jahre","en":"1/H₀ ≈ 14 billion years","fr":"1/H₀ ≈ 14 milliards d’années"}},
        {"tag":"text","attrs":{"x":180,"y":146,"text-anchor":"middle","font-size":18},"text":{"de":"Zeitskala ≠ exaktes Weltalter","en":"Timescale ≠ exact age","fr":"Une durée, pas l’âge exact"}}
      ]
    },
    "cosmic-history": {
      "portrait": true,
      "templateId": "knowledgeCosmicHistoryTemplate",
      "viewBox": "0 0 360 1270",
      "stageStep": 210,
      "caption": {
        "de": "Eine illustrierte Geschichte vom heißen frühen Universum bis heute. Farben, Größen und Abstände sind symbolisch; die Zeitabstände sind nicht maßstäblich. Erste Sterne und Galaxien entstehen zeitlich überlappend. Das anfängliche Glühen zeigt keinen Explosionsmittelpunkt in einem leeren Außenraum.",
        "en": "An illustrated journey from the hot early universe to today. Colours, sizes and distances are symbolic; time intervals are not to scale. The formation of the first stars and galaxies overlaps. The initial glow does not depict an explosion centre in an empty outside space.",
        "fr": "Une histoire illustrée de l’Univers chaud jusqu’à aujourd’hui. Couleurs, tailles et distances sont symboliques ; les intervalles ne sont pas à l’échelle. Premières étoiles et galaxies apparaissent à des périodes qui se chevauchent. La lueur initiale n’est pas une explosion centrale dans un vide extérieur."
      },
      "stages": [
        {
          "id": "hot",
          "symbol": "history-hot",
          "title": {
            "de": "Heißer Anfang",
            "en": "Hot early universe",
            "fr": "Un début brûlant"
          },
          "time": {
            "de": [
              "vor rund 13,8 Mrd. Jahren",
              "Atomkerne: nach wenigen Minuten"
            ],
            "en": [
              "about 13.8 billion years ago",
              "Nuclei: within a few minutes"
            ],
            "fr": [
              "il y a environ 13,8 milliards d’ans",
              "Noyaux : après quelques minutes"
            ]
          }
        },
        {
          "id": "gas",
          "symbol": "history-gas",
          "title": {
            "de": "Gas und freies Licht",
            "en": "Gas and freely travelling light",
            "fr": "Gaz et lumière libérée"
          },
          "time": {
            "de": [
              "nach rund 380.000 Jahren",
              "Wasserstoff und Helium"
            ],
            "en": [
              "after about 380,000 years",
              "Hydrogen and helium"
            ],
            "fr": [
              "après environ 380 000 ans",
              "Hydrogène et hélium"
            ]
          }
        },
        {
          "id": "stars",
          "symbol": "history-first-stars",
          "title": {
            "de": "Erste Sterne leuchten",
            "en": "The first stars light up",
            "fr": "Les premières étoiles brillent"
          },
          "time": {
            "de": [
              "nach einigen hundert",
              "Millionen Jahren"
            ],
            "en": [
              "after a few hundred",
              "million years"
            ],
            "fr": [
              "après quelques centaines",
              "de millions d’années"
            ]
          }
        },
        {
          "id": "galaxies",
          "symbol": "history-galaxies",
          "title": {
            "de": "Galaxien wachsen",
            "en": "Galaxies grow",
            "fr": "Les galaxies grandissent"
          },
          "time": {
            "de": [
              "im ersten Milliardenjahr",
              "und in den folgenden Epochen"
            ],
            "en": [
              "during the first billion years",
              "and in the eras that follow"
            ],
            "fr": [
              "durant le premier milliard d’ans",
              "et les époques suivantes"
            ]
          }
        },
        {
          "id": "solar-system",
          "symbol": "history-solar-system",
          "title": {
            "de": "Unser Sonnensystem",
            "en": "Our solar system",
            "fr": "Notre Système solaire"
          },
          "time": {
            "de": [
              "entsteht vor rund 4,6 Mrd. Jahren",
              ""
            ],
            "en": [
              "forms about 4.6 billion years ago",
              ""
            ],
            "fr": [
              "se forme il y a 4,6 milliards d’ans",
              ""
            ]
          }
        },
        {
          "id": "today",
          "symbol": "history-today",
          "title": {
            "de": "Das Universum heute",
            "en": "The universe today",
            "fr": "L’Univers aujourd’hui"
          },
          "time": {
            "de": [
              "13,8 Milliarden Jahre Entwicklung",
              ""
            ],
            "en": [
              "13.8 billion years of evolution",
              ""
            ],
            "fr": [
              "13,8 milliards d’années plus tard",
              ""
            ]
          }
        }
      ],
      "shapes": []
    },
    "dark-matter": {
      caption:{"de":"Qualitative Rotationskurven: Außen bleiben die beobachteten Umlaufgeschwindigkeiten häufig höher als aus sichtbarer Masse allein erwartet. Radien und Geschwindigkeiten haben hier keine Messskala. Die Linien sind keine Daten einer bestimmten Galaxie.","en":"Qualitative rotation curves: outer orbital speeds often remain higher than expected from visible mass alone. Radii and speeds have no measurement scale here. Lines are not data from a particular galaxy.","fr":"Courbes de rotation qualitatives : aux bords, les vitesses restent souvent supérieures aux attentes fondées sur la seule masse visible. Rayons et vitesses sans échelle de mesure ; aucune galaxie particulière n’est représentée."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":22,"text-anchor":"middle","font-size":18},"text":{"de":"Umlaufgeschwindigkeit","en":"Orbital speed","fr":"Vitesse orbitale"}},
        {"tag":"path","attrs":{"d":"M 30 35 V 126 H 335 M 329 121 L 335 126 L 329 131","fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 36 119 C 55 100 70 60 100 65 C 150 82 210 103 325 112","fill":"none","stroke":"#ffd36a","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 36 119 C 55 100 70 60 100 65 C 165 68 245 68 325 68","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"text","attrs":{"x":243,"y":53,"text-anchor":"middle","font-size":18,"fill":"#7dc9ff"},"text":{"de":"beobachtet","en":"observed","fr":"observée"}},
        {"tag":"text","attrs":{"x":223,"y":101,"text-anchor":"middle","font-size":18,"fill":"#ffd36a"},"text":{"de":"nur sichtbare Masse","en":"visible mass only","fr":"masse visible seule"}},
        {"tag":"text","attrs":{"x":180,"y":153,"text-anchor":"middle","font-size":18},"text":{"de":"Abstand vom Zentrum →","en":"Distance from centre →","fr":"Distance au centre →"}}
      ]
    },
    "dark-energy": {
      caption:{"de":"Prinzip der späten Beschleunigung: Abstände mitbewegter, nicht gebundener Galaxien wachsen immer schneller. Die gestrichelte Gerade ist ein Vergleich mit gleichmäßiger Zunahme. Beide Linien sind schematisch und zeigen nicht die frühe, überwiegend gebremste Expansion.","en":"Late acceleration in principle: distances between unbound comoving galaxies grow faster and faster. The dashed straight line compares uniform growth. Both lines are schematic and do not show early expansion, which largely decelerated.","fr":"Principe de l’accélération tardive : les distances entre galaxies comobiles non liées croissent de plus en plus vite. La droite pointillée représente une croissance uniforme. Tracés schématiques, sans l’expansion initiale surtout décélérée."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":22,"text-anchor":"middle","font-size":18},"text":{"de":"Abstand mitbewegter Galaxien","en":"Distance of comoving galaxies","fr":"Distance des galaxies comobiles"}},
        {"tag":"path","attrs":{"d":"M 32 35 V 126 H 335 M 329 121 L 335 126 L 329 131","fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 40 120 L 315 90","fill":"none","stroke":"#91a2c4","stroke-dasharray":"4 4"}},
        {"tag":"path","attrs":{"d":"M 40 120 C 130 110 235 100 315 40","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"text","attrs":{"x":228,"y":57,"text-anchor":"middle","font-size":18,"fill":"#7dc9ff"},"text":{"de":"beschleunigt","en":"accelerating","fr":"accélérée"}},
        {"tag":"text","attrs":{"x":180,"y":153,"text-anchor":"middle","font-size":18},"text":{"de":"kosmische Zeit →","en":"cosmic time →","fr":"temps cosmique →"}}
      ]
    },
    "gravitational-lensing": {
      caption:{"de":"Quelle links, Linsenmasse in der Mitte, Beobachter rechts: Zwei mögliche Lichtwege erreichen denselben Beobachter aus verschiedenen Richtungen. Die Krümmung und Abstände sind zur Erklärung überzeichnet; keine maßstäbliche Strahlenrechnung.","en":"Source left, lens mass in the middle, observer right: two possible light paths reach the same observer from different directions. Curvature and distances are exaggerated for explanation, not a ray calculation to scale.","fr":"Source à gauche, masse au centre, observateur à droite : deux chemins atteignent le même observateur par des directions différentes. Courbure et distances sont exagérées ; ce n’est pas un calcul à l’échelle."},
      shapes:[
        {"tag":"text","attrs":{"x":180,"y":21,"text-anchor":"middle","font-size":18},"text":{"de":"Zwei Wege, eine Quelle","en":"Two paths, one source","fr":"Deux chemins, une source"}},
        {"tag":"circle","attrs":{"cx":180,"cy":78,"r":27,"fill":"#344764","opacity":0.6}},
        {"tag":"ellipse","attrs":{"cx":180,"cy":78,"rx":18,"ry":8,"fill":"#ffd36a","opacity":0.6}},
        {"tag":"path","attrs":{"d":"M 35 78 Q 180 -8 325 78","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 35 78 Q 180 164 325 78","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"circle","attrs":{"cx":35,"cy":78,"r":6,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":325,"cy":78,"r":5,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":35,"y":151,"text-anchor":"middle","font-size":18},"text":{"de":"Quelle","en":"Source","fr":"Source"}},
        {"tag":"text","attrs":{"x":180,"y":151,"text-anchor":"middle","font-size":18},"text":{"de":"Masse","en":"Mass","fr":"Masse"}},
        {"tag":"text","attrs":{"x":325,"y":151,"text-anchor":"middle","font-size":18},"text":{"de":"Wir","en":"Us","fr":"Nous"}}
      ]
    },
    "drake-equation": {
      caption: {"de":"N bezeichnet die geschätzte Anzahl der Zivilisationen in der Milchstraße, die zur selben Zeit nachweisbare Signale aussenden. Frei gewähltes Beispiel: 2 × 0,5 × 2 × 0,1 × 0,1 × 0,1 × 10.000 = 20. Die sieben Faktoren werden unten erklärt. Die Werte sind Annahmen, keine gemessene Zahl von Zivilisationen.","en":"N is the estimated number of civilizations in the Milky Way emitting detectable signals at the same time. Freely chosen example: 2 × 0.5 × 2 × 0.1 × 0.1 × 0.1 × 10,000 = 20. The seven factors are explained below. Assumed values, not a measured civilization count.","fr":"N est le nombre estimé de civilisations de la Voie lactée qui émettent des signaux détectables au même moment. Exemple choisi librement : 2 × 0,5 × 2 × 0,1 × 0,1 × 0,1 × 10 000 = 20. Les sept facteurs sont expliqués ci-dessous. Valeurs supposées, pas un nombre mesuré de civilisations."},
      shapes: [
        {"tag":"text","attrs":{"x":180,"y":30,"text-anchor":"middle","font-size":18},"text":{"de":"Sieben Faktoren, viele Unbekannte","en":"Seven factors, many unknowns","fr":"Sept facteurs, beaucoup d’inconnues"}},
        {"tag":"text","attrs":{"x":180,"y":72,"text-anchor":"middle","font-size":19,"fill":"#ffd36a"},"text":"N = R★ × fₚ × nₑ × fₗ × fᵢ × f꜀ × L"},
        {"tag":"line","attrs":{"x1":40,"y1":92,"x2":320,"y2":92,"stroke":"#344764"}},
        {"tag":"text","attrs":{"x":180,"y":127,"text-anchor":"middle","font-size":21},"text":{"de":"Beispiel: N = 20","en":"Example: N = 20","fr":"Exemple : N = 20"}}
      ]
    },
    "fermi-paradox": {
      caption: {"de":"Viele mögliche Welten, aber kein bestätigter Nachweis technischer Zivilisationen. Die Sterne sind Symbole, keine Zählung bewohnter Planeten.","en":"Many possible worlds, but no confirmed detection of technological civilizations. The stars are symbols, not a count of inhabited planets.","fr":"Beaucoup de mondes possibles, mais aucune détection confirmée de civilisations technologiques. Les étoiles sont des symboles, pas un décompte de planètes habitées."},
      shapes: [
        {"tag":"circle","attrs":{"cx":46,"cy":46,"r":4,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":87,"cy":28,"r":3,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":124,"cy":59,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":72,"cy":87,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":124,"cy":101,"r":3,"fill":"#ffd36a"}},
        {"tag":"ellipse","attrs":{"cx":72,"cy":87,"rx":21,"ry":12,"fill":"none","stroke":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":91,"cy":92,"r":2,"fill":"#7dc9ff"}},
        {"tag":"path","attrs":{"d":"M 153 72 H 215 M 208 66 L 215 72 L 208 78","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":272,"y":92,"text-anchor":"middle","font-size":60,"fill":"#7dc9ff"},"text":"?"},
        {"tag":"text","attrs":{"x":85,"y":142,"text-anchor":"middle","font-size":18},"text":{"de":"Viele Welten","en":"Many worlds","fr":"Tant de mondes"}},
        {"tag":"text","attrs":{"x":270,"y":142,"text-anchor":"middle","font-size":18},"text":{"de":"Wo sind sie?","en":"Where are they?","fr":"Où sont-ils ?"}}
      ]
    },
    "dark-forest": {
      caption: {"de":"Gedankenexperiment: Ein Signal verrät möglicherweise seinen Ursprung. Für 100 Lichtjahre braucht es 100 Jahre; eine sofortige Antwort wäre nach insgesamt 200 Jahren zurück. Abstände und mögliche Zivilisationen sind schematisch.","en":"Thought experiment: a signal may reveal its origin. Across 100 light-years it takes 100 years; an immediate reply returns after 200 years in total. Distances and possible civilizations are schematic.","fr":"Expérience de pensée : un signal peut révéler son origine. Il met 100 ans à parcourir 100 années-lumière ; une réponse immédiate revient après 200 ans au total. Distances et civilisations possibles sont schématiques."},
      shapes: [
        {"tag":"text","attrs":{"x":180,"y":21,"text-anchor":"middle","font-size":18},"text":{"de":"Gedankenexperiment","en":"Thought experiment","fr":"Expérience de pensée"}},
        {"tag":"circle","attrs":{"cx":65,"cy":70,"r":42,"fill":"none","stroke":"#7dc9ff","opacity":0.4}},
        {"tag":"circle","attrs":{"cx":65,"cy":70,"r":25,"fill":"none","stroke":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":65,"cy":70,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":180,"cy":65,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":295,"cy":70,"r":5,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":180,"y":100,"text-anchor":"middle","font-size":18},"text":"?"},
        {"tag":"path","attrs":{"d":"M 65 124 H 295 M 288 119 L 295 124 L 288 129","fill":"none","stroke":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":180,"y":149,"text-anchor":"middle","font-size":18},"text":{"de":"100 Lichtjahre → 100 Jahre","en":"100 light-years → 100 years","fr":"100 années-lumière → 100 ans"}}
      ]
    },
    "seti-search": {
      caption: {"de":"Schematisches Radiospektrum: Ein schmaler Ausschlag ist ein Kandidat für weitere Prüfungen, kein Beweis für Außerirdische. Frequenz und Stärke sind hier ohne Messskala dargestellt.","en":"Schematic radio spectrum: a narrow spike is a candidate for further checks, not proof of aliens. Frequency and strength are shown without a measurement scale.","fr":"Spectre radio schématique : un pic étroit mérite des vérifications, mais ne prouve pas une origine extraterrestre. Fréquence et intensité sont représentées sans échelle de mesure."},
      shapes: [
        {"tag":"text","attrs":{"x":180,"y":20,"text-anchor":"middle","font-size":18},"text":{"de":"Ein Kandidat – noch kein Nachweis","en":"A candidate, not a detection","fr":"Un candidat, pas une preuve"}},
        {"tag":"path","attrs":{"d":"M 25 37 V 123 H 335 M 329 118 L 335 123 L 329 128","fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 30 101 L 44 95 L 55 103 L 68 97 L 79 105 L 92 94 L 105 99 L 120 96 L 131 103 L 145 98 L 158 103 L 172 95 L 190 101 L 207 97 L 217 101 L 224 36 L 231 102 L 245 96 L 260 102 L 275 97 L 290 103 L 308 95 L 330 101","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"text","attrs":{"x":180,"y":149,"text-anchor":"middle","font-size":18},"text":{"de":"Frequenz →","en":"Frequency →","fr":"Fréquence →"}}
      ]
    },
    "radio-reach": {
      caption: {"de":"Zwei Maßstäbe: links 100 Lichtjahre Radius im Nahbereich, rechts dieselbe Region innerhalb einer etwa 100.000 Lichtjahre großen Milchstraße. Dort ist sie winziger als ein Bildpunkt dieser Übersicht. Der gestrichelte Ring ist nur eine vergrößerte Suchhilfe. Sonnenposition schematisch.","en":"Two scales: left, a nearby radius of 100 light-years; right, the same region inside a roughly 100,000-light-year Milky Way. There it is smaller than a pixel in this overview. The dashed ring is only an enlarged locator. Sun position schematic.","fr":"Deux échelles : à gauche, un rayon proche de 100 années-lumière ; à droite, la même région dans une Voie lactée d’environ 100 000 années-lumière. Elle y est plus petite qu’un pixel de cette vue. Le cercle pointillé est un repère agrandi. Position solaire schématique."},
      shapes: [
        {"tag":"text","attrs":{"x":80,"y":21,"text-anchor":"middle","font-size":15},"text":{"de":"Nach 100 Jahren","en":"After 100 years","fr":"Après 100 ans"}},
        {"tag":"circle","attrs":{"cx":80,"cy":78,"r":42,"fill":"#7dc9ff","opacity":0.15}},
        {"tag":"circle","attrs":{"cx":80,"cy":78,"r":42,"fill":"none","stroke":"#7dc9ff"}},
        {"tag":"path","attrs":{"d":"M 80 78 H 122 M 116 74 L 122 78 L 116 82","stroke":"#7dc9ff","stroke-width":2,"fill":"none"}},
        {"tag":"circle","attrs":{"cx":80,"cy":78,"r":4,"fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 153 78 H 190 M 184 73 L 190 78 L 184 83","fill":"none","stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":270,"cy":78,"r":65,"fill":"#344764","opacity":0.6}},
        {"tag":"path","attrs":{"d":"M 270 78 C 230 37 215 85 245 103 C 285 132 332 72 292 43 C 266 25 232 47 240 70","fill":"none","stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":294,"cy":104,"r":0.13,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":294,"cy":104,"r":7,"fill":"none","stroke":"#7dc9ff","stroke-dasharray":"2 3"}},
        {"tag":"text","attrs":{"x":84,"y":149,"text-anchor":"middle","font-size":15},"text":{"de":"100 Lichtjahre","en":"100 light-years","fr":"100 années-lumière"}},
        {"tag":"text","attrs":{"x":270,"y":153,"text-anchor":"middle","font-size":18},"text":{"de":"Milchstraße","en":"Milky Way","fr":"Voie lactée"}}
      ]
    },
    "wow-signal": {
      caption: {"de":"6EQUJ5 – Untergrenzen der Messklassen: 6, 14, 26, 30, 19, 5. Höhere Balken bedeuten stärkeres Signal relativ zum Rauschen. Jeder Messzyklus dauerte rund zwölf Sekunden. Keine codierte Nachricht.","en":"6EQUJ5 – lower bounds of the six bins: 6, 14, 26, 30, 19, 5. Taller bars mean a stronger signal relative to noise. Each measurement cycle took about twelve seconds. Not an encoded message.","fr":"6EQUJ5 – limites inférieures des six classes : 6, 14, 26, 30, 19, 5. Les barres hautes indiquent un signal plus fort par rapport au bruit. Chaque cycle durait environ douze secondes. Pas un message codé."},
      shapes: [
        {"tag":"text","attrs":{"x":180,"y":20,"text-anchor":"middle","font-size":18},"text":{"de":"Signalstärke relativ zum Rauschen","en":"Signal strength relative to noise","fr":"Intensité du signal / bruit"}},
        {"tag":"path","attrs":{"d":"M 32 35 V 120 H 330","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":25,"y":49,"text-anchor":"end","font-size":18},"text":"30"},
        {"tag":"text","attrs":{"x":25,"y":124,"text-anchor":"end","font-size":18},"text":"0"},
        {"tag":"rect","attrs":{"x":45,"y":105,"width":30,"height":15,"fill":"#7dc9ff"}},
        {"tag":"rect","attrs":{"x":90,"y":85,"width":30,"height":35,"fill":"#7dc9ff"}},
        {"tag":"rect","attrs":{"x":135,"y":55,"width":30,"height":65,"fill":"#7dc9ff"}},
        {"tag":"rect","attrs":{"x":180,"y":45,"width":30,"height":75,"fill":"#ffd36a"}},
        {"tag":"rect","attrs":{"x":225,"y":72.5,"width":30,"height":47.5,"fill":"#7dc9ff"}},
        {"tag":"rect","attrs":{"x":270,"y":107.5,"width":30,"height":12.5,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":60,"y":146,"text-anchor":"middle","font-size":18},"text":"6"},
        {"tag":"text","attrs":{"x":105,"y":146,"text-anchor":"middle","font-size":18},"text":"E"},
        {"tag":"text","attrs":{"x":150,"y":146,"text-anchor":"middle","font-size":18},"text":"Q"},
        {"tag":"text","attrs":{"x":195,"y":146,"text-anchor":"middle","font-size":18},"text":"U"},
        {"tag":"text","attrs":{"x":240,"y":146,"text-anchor":"middle","font-size":18},"text":"J"},
        {"tag":"text","attrs":{"x":285,"y":146,"text-anchor":"middle","font-size":18},"text":"5"}
      ]
    },
    "planets": planetOrderDiagram("E"),
    "planets-fr": planetOrderDiagram("T"),
    "compass": {
      caption: {"de":"Im Uhrzeigersinn: Norden, Osten, Süden, Westen.","en":"Clockwise: north, east, south, west.","fr":"Dans le sens horaire : nord, est, sud, ouest."},
      shapes: [
        {"tag":"circle","attrs":{"cx":180,"cy":76,"r":43,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":120,"y1":76,"x2":240,"y2":76,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":180,"y1":16,"x2":180,"y2":136,"stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 180 27 L 168 83 L 180 76 L 192 83 Z","fill":"#ffd36a","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":180,"y":13,"text-anchor":"middle"},"text":"N"},
        {"tag":"text","attrs":{"x":252,"y":81,"text-anchor":"middle"},"text":{"de":"O","en":"E","fr":"E"}},
        {"tag":"text","attrs":{"x":180,"y":150,"text-anchor":"middle"},"text":"S"},
        {"tag":"text","attrs":{"x":108,"y":81,"text-anchor":"middle"},"text":{"de":"W","en":"W","fr":"O"}}
      ]
    },
    "moon": {
      caption: {"de":"Rechts hell: zunehmend. Links hell: abnehmend. Schematische Ansicht für nördliche Breiten.","en":"Bright on the right: waxing. Bright on the left: waning. Schematic view for northern latitudes.","fr":"Éclairée à droite : croissante. À gauche : décroissante. Vue schématique aux latitudes nord."},
      shapes: [
        {"tag":"circle","attrs":{"cx":100,"cy":69,"r":30,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 100 39 A 30 30 0 0 1 100 99 Q 122 69 100 39 Z","fill":"#ffd36a","stroke":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":260,"cy":69,"r":30,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 260 39 A 30 30 0 0 0 260 99 Q 238 69 260 39 Z","fill":"#ffd36a","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":100,"y":126,"text-anchor":"middle"},"text":{"de":"zunehmend","en":"waxing","fr":"croissante"}},
        {"tag":"text","attrs":{"x":260,"y":126,"text-anchor":"middle"},"text":{"de":"abnehmend","en":"waning","fr":"décroissante"}}
      ]
    },
    "quarters": {
      caption: {"de":"Premier quartier: p; dernier quartier: d. Die Hilfslinien ergänzen die beleuchtete Hälfte; Ansicht für nördliche Breiten.","en":"Premier quartier: p; dernier quartier: d. Guide lines complete the lit half; view for northern latitudes.","fr":"Premier quartier : p ; dernier quartier : d. Les traits complètent la moitié éclairée ; vue aux latitudes nord."},
      shapes: [
        {"tag":"circle","attrs":{"cx":100,"cy":72,"r":27,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 100 45 A 27 27 0 0 1 100 99 Z","fill":"#ffd36a","stroke":"#ffd36a"}},
        {"tag":"line","attrs":{"x1":100,"y1":45,"x2":100,"y2":123,"stroke":"#7dc9ff","stroke-dasharray":"4 3"}},
        {"tag":"circle","attrs":{"cx":260,"cy":72,"r":27,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 260 45 A 27 27 0 0 0 260 99 Z","fill":"#ffd36a","stroke":"#ffd36a"}},
        {"tag":"line","attrs":{"x1":260,"y1":21,"x2":260,"y2":99,"stroke":"#7dc9ff","stroke-dasharray":"4 3"}},
        {"tag":"text","attrs":{"x":140,"y":79,"text-anchor":"middle","font-size":24},"text":"p"},
        {"tag":"text","attrs":{"x":300,"y":79,"text-anchor":"middle","font-size":24},"text":"d"},
        {"tag":"text","attrs":{"x":100,"y":146,"text-anchor":"middle"},"text":"premier quartier"},
        {"tag":"text","attrs":{"x":260,"y":146,"text-anchor":"middle"},"text":"dernier quartier"}
      ]
    },
    "spectrum": {
      caption: {"de":"Klassische Spektralklassen: Die Oberflächentemperatur nimmt von O nach M ab. Farben schematisch.","en":"Classic spectral classes: surface temperature decreases from O to M. Colours are schematic.","fr":"Classes spectrales classiques : la température de surface diminue de O à M. Couleurs schématiques."},
      shapes: [
        {"tag":"circle","attrs":{"cx":36,"cy":59,"r":14,"fill":"#8eaaff"}},
        {"tag":"text","attrs":{"x":36,"y":97,"text-anchor":"middle"},"text":"O"},
        {"tag":"circle","attrs":{"cx":84,"cy":59,"r":14,"fill":"#a8c2ff"}},
        {"tag":"text","attrs":{"x":84,"y":97,"text-anchor":"middle"},"text":"B"},
        {"tag":"circle","attrs":{"cx":132,"cy":59,"r":14,"fill":"#d2e2ff"}},
        {"tag":"text","attrs":{"x":132,"y":97,"text-anchor":"middle"},"text":"A"},
        {"tag":"circle","attrs":{"cx":180,"cy":59,"r":14,"fill":"#f5f3dc"}},
        {"tag":"text","attrs":{"x":180,"y":97,"text-anchor":"middle"},"text":"F"},
        {"tag":"circle","attrs":{"cx":228,"cy":59,"r":14,"fill":"#ffe598"}},
        {"tag":"text","attrs":{"x":228,"y":97,"text-anchor":"middle"},"text":"G"},
        {"tag":"circle","attrs":{"cx":276,"cy":59,"r":14,"fill":"#ffc177"}},
        {"tag":"text","attrs":{"x":276,"y":97,"text-anchor":"middle"},"text":"K"},
        {"tag":"circle","attrs":{"cx":324,"cy":59,"r":14,"fill":"#ee936f"}},
        {"tag":"text","attrs":{"x":324,"y":97,"text-anchor":"middle"},"text":"M"},
        {"tag":"text","attrs":{"x":44,"y":132,"text-anchor":"start"},"text":{"de":"heißer","en":"hotter","fr":"plus chaud"}},
        {"tag":"line","attrs":{"x1":149,"y1":128,"x2":211,"y2":128,"stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 204 123 L 211 128 L 204 133","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":316,"y":132,"text-anchor":"end"},"text":{"de":"kühler","en":"cooler","fr":"plus froid"}}
      ]
    },
    "colors": {
      caption: {"de":"Blau bedeutet eine heißere Oberfläche als Rot; die Gesamtleuchtkraft lässt sich daraus allein nicht ablesen. Farben schematisch.","en":"Blue means a hotter surface than red; colour alone does not give total luminosity. Colours are schematic.","fr":"Le bleu indique une surface plus chaude que le rouge ; la couleur seule ne donne pas la luminosité totale. Couleurs schématiques."},
      shapes: [
        {"tag":"circle","attrs":{"cx":89,"cy":65,"r":25,"fill":"#8eaaff"}},
        {"tag":"circle","attrs":{"cx":271,"cy":65,"r":25,"fill":"#ee936f"}},
        {"tag":"text","attrs":{"x":89,"y":118,"text-anchor":"middle"},"text":{"de":"heißer","en":"hotter","fr":"plus chaude"}},
        {"tag":"text","attrs":{"x":271,"y":118,"text-anchor":"middle"},"text":{"de":"kühler","en":"cooler","fr":"plus froide"}},
        {"tag":"line","attrs":{"x1":140,"y1":65,"x2":220,"y2":65,"stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 213 60 L 220 65 L 213 70","fill":"none","stroke":"#91a2c4"}}
      ]
    },
    "meteors": {
      caption: {"de":"Im All: Meteoroid. Leuchterscheinung in der Atmosphäre: Meteor. Am Boden: Meteorit. Schematischer Ablauf.","en":"In space: meteoroid. Light phenomenon in the atmosphere: meteor. On the ground: meteorite. Schematic sequence.","fr":"Dans l’espace : météoroïde. Phénomène lumineux dans l’atmosphère : météore. Au sol : météorite. Schéma simplifié."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 40 50 L 57 44 L 70 61 L 59 77 L 42 70 Z","fill":"#91a2c4","stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":83,"y1":65,"x2":123,"y2":65,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 116 60 L 123 65 L 116 70","fill":"none","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 147 40 L 185 79 M 159 33 L 194 69 M 142 54 L 172 85","fill":"none","stroke":"#ffd36a","stroke-width":3}},
        {"tag":"circle","attrs":{"cx":187,"cy":79,"r":6,"fill":"#ffd36a"}},
        {"tag":"line","attrs":{"x1":211,"y1":65,"x2":252,"y2":65,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 245 60 L 252 65 L 245 70","fill":"none","stroke":"#ffd36a"}},
        {"tag":"line","attrs":{"x1":272,"y1":91,"x2":335,"y2":91,"stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 288 90 L 292 74 L 307 71 L 319 90 Z","fill":"#f09a7d","stroke":"#f09a7d"}},
        {"tag":"text","attrs":{"x":56,"y":128,"text-anchor":"middle"},"text":{"de":"Meteoroid","en":"Meteoroid","fr":"Météoroïde"}},
        {"tag":"text","attrs":{"x":176,"y":128,"text-anchor":"middle"},"text":{"de":"Meteor","en":"Meteor","fr":"Météore"}},
        {"tag":"text","attrs":{"x":304,"y":128,"text-anchor":"middle"},"text":{"de":"Meteorit","en":"Meteorite","fr":"Météorite"}}
      ]
    },
    "lightyear": {
      caption: {"de":"Ein Lichtjahr ist eine Strecke: rund 9,46 Billionen Kilometer. Der Lichtstrahl braucht dafür ein Jahr. Schematisch.","en":"A light-year is a distance: about 9.46 trillion kilometres. Light travels it in one year. Schematic.","fr":"Une année-lumière est une distance : environ 9 460 milliards de kilomètres, parcourus par la lumière en un an. Schéma."},
      shapes: [
        {"tag":"text","attrs":{"x":42,"y":113,"text-anchor":"middle"},"text":{"de":"Start","en":"Start","fr":"Départ"}},
        {"tag":"text","attrs":{"x":310,"y":113,"text-anchor":"middle"},"text":{"de":"Ziel","en":"Finish","fr":"Arrivée"}},
        {"tag":"circle","attrs":{"cx":42,"cy":69,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":310,"cy":69,"r":5,"fill":"#7dc9ff"}},
        {"tag":"line","attrs":{"x1":62,"y1":69,"x2":290,"y2":69,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 283 64 L 290 69 L 283 74","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":180,"y":41,"text-anchor":"middle"},"text":{"de":"1 Jahr Lichtweg","en":"1 year of light travel","fr":"1 an de trajet lumineux"}}
      ]
    },
    // Stereographic J2000 positions centred on RA 194°, Dec +27°. North left, east down.
    "arcturus": {
      caption: {"de":"Folge dem Bogen vom Ende der Deichsel über Arktur zu Spica. Drehe die Karte so, dass der Große Wagen am Himmel genauso liegt.","en":"Follow the arc from the tip of the handle through Arcturus to Spica. Turn the chart to match the Big Dipper in the sky.","fr":"Suis la courbe du manche vers Arcturus puis Spica. Tourne la carte pour orienter la Grande Casserole comme dans le ciel."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 44 24 L 64 16 L 81 41 L 70 55 Z M 70 55 L 76 75 L 78 91 L 98 106","fill":"none","stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":44,"cy":24,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":64,"cy":16,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":81,"cy":41,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":70,"cy":55,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":76,"cy":75,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":78,"cy":91,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":98,"cy":106,"r":3,"fill":"#e9f0ff"}},
        {"tag":"path","attrs":{"d":"M 98 106 Q 145 142 203 143 Q 264 144 320 104","fill":"none","stroke":"#ffd36a","stroke-dasharray":"4 4"}},
        {"tag":"circle","attrs":{"cx":203,"cy":143,"r":6,"fill":"#f09a7d"}},
        {"tag":"circle","attrs":{"cx":320,"cy":104,"r":5,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":203,"y":121,"text-anchor":"middle"},"text":{"de":"Arktur","en":"Arcturus","fr":"Arcturus"}},
        {"tag":"text","attrs":{"x":313,"y":85,"text-anchor":"middle"},"text":"Spica"}
      ]
    },
    "galilean": {
      caption: {"de":"Von innen nach außen: Io, Europa, Ganymed, Kallisto. Gezeigt ist die Reihenfolge der Bahnen, keine momentane Fernrohransicht; Abstände schematisch.","en":"From inner to outer orbit: Io, Europa, Ganymede, Callisto. Orbital order, not a current telescope view; distances schematic.","fr":"Orbites de l’intérieur vers l’extérieur : Io, Europe, Ganymède, Callisto. Ordre orbital, pas une vue actuelle au télescope ; distances schématiques."},
      shapes: [
        {"tag":"line","attrs":{"x1":39,"y1":70,"x2":330,"y2":70,"stroke":"#91a2c4"}},
        {"tag":"g","attrs":{"transform":"translate(39 70)"},"body":"jupiter","radius":24},
        {"tag":"circle","attrs":{"cx":111,"cy":70,"r":5,"fill":"#e4c180"}},
        {"tag":"circle","attrs":{"cx":179,"cy":70,"r":5,"fill":"#dbe1d5"}},
        {"tag":"circle","attrs":{"cx":247,"cy":70,"r":7,"fill":"#b4a79a"}},
        {"tag":"circle","attrs":{"cx":319,"cy":70,"r":6,"fill":"#968d88"}},
        {"tag":"text","attrs":{"x":39,"y":123,"text-anchor":"middle"},"text":"Jupiter"},
        {"tag":"text","attrs":{"x":111,"y":104,"text-anchor":"middle"},"text":"Io"},
        {"tag":"text","attrs":{"x":179,"y":123,"text-anchor":"middle"},"text":{"de":"Europa","en":"Europa","fr":"Europe"}},
        {"tag":"text","attrs":{"x":247,"y":104,"text-anchor":"middle"},"text":{"de":"Ganymed","en":"Ganymede","fr":"Ganymède"}},
        {"tag":"text","attrs":{"x":319,"y":123,"text-anchor":"middle"},"text":{"de":"Kallisto","en":"Callisto","fr":"Callisto"}}
      ]
    },
    "mercury": {
      caption: {"de":"Ein Sonnenumlauf dauert rund 88 Erdentage. Zwei Umläufe ergeben einen Sonnentag. Bahn und Körpergrößen schematisch.","en":"One Mercury orbit around the Sun: about 88 Earth days. Orbit and sizes are schematic.","fr":"Une révolution de Mercure autour du Soleil : environ 88 jours terrestres. Orbite et tailles schématiques."},
      shapes: [
        {"tag":"ellipse","attrs":{"cx":180,"cy":68,"rx":112,"ry":43,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":180,"cy":68,"r":14,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(280 49)"},"body":"mercury","radius":8},
        {"tag":"path","attrs":{"d":"M 104 31 L 96 40 L 110 41","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":180,"y":135,"text-anchor":"middle","font-size":17},"text":{"de":"88 Erdentage","en":"88 Earth days","fr":"88 jours terrestres"}},
        {"tag":"text","attrs":{"x":294,"y":29,"text-anchor":"middle"},"text":{"de":"Merkur","en":"Mercury","fr":"Mercure"}}
      ]
    },
    "venus-heat": {
      caption: {"de":"Vergleich: Merkur erreicht tagsüber etwa 430 °C, die Venusoberfläche etwa 467 °C. Balken ab 0 °C; kein Vergleich zweier Mitteltemperaturen.","en":"Comparison: Mercury reaches about 430 °C in daytime; Venus’s surface is about 467 °C. Bars start at 0 °C; these are not two mean temperatures.","fr":"Comparaison : Mercure atteint environ 430 °C le jour ; la surface de Vénus est à environ 467 °C. Barres depuis 0 °C ; ce ne sont pas deux températures moyennes."},
      shapes: [
        {"tag":"text","attrs":{"x":24,"y":25,"text-anchor":"start"},"text":{"de":"Merkur · Tagesmaximum","en":"Mercury · daytime maximum","fr":"Mercure · maximum diurne"}},
        {"tag":"rect","attrs":{"x":24,"y":36,"width":258,"height":18,"fill":"#91a2c4","rx":4}},
        {"tag":"text","attrs":{"x":292,"y":50,"text-anchor":"start"},"text":"430 °C"},
        {"tag":"text","attrs":{"x":24,"y":84,"text-anchor":"start"},"text":{"de":"Venus · Oberfläche","en":"Venus · surface","fr":"Vénus · surface"}},
        {"tag":"rect","attrs":{"x":24,"y":96,"width":280.2,"height":18,"fill":"#f09a7d","rx":4}},
        {"tag":"text","attrs":{"x":313,"y":110,"text-anchor":"start","font-size":11},"text":"467 °C"}
      ]
    },
    "venus-spin": {
      caption: {"de":"Venus in Erdentagen. Eine Eigendrehung bezieht sich auf die Sterne, ein Sonnentag reicht von einem Sonnenmittag zum nächsten.","en":"Venus in Earth days. Rotation is measured relative to the stars. A solar day runs from one solar noon to the next.","fr":"Durées en jours terrestres sur Vénus. La rotation se mesure par rapport aux étoiles. Un jour solaire sépare deux midis solaires successifs."},
      shapes: [
        {"tag":"text","attrs":{"x":24,"y":21,"text-anchor":"start","font-size":16},"text":{"de":"Eigendrehung","en":"Rotation","fr":"Rotation"}},
        {"tag":"rect","attrs":{"x":24,"y":28,"width":243,"height":15,"rx":3,"fill":"#f09a7d"}},
        {"tag":"text","attrs":{"x":275,"y":41,"text-anchor":"start","font-size":15},"text":"243"},
        {"tag":"text","attrs":{"x":24,"y":70,"text-anchor":"start","font-size":16},"text":{"de":"Sonnenumlauf","en":"Orbit","fr":"Révolution"}},
        {"tag":"rect","attrs":{"x":24,"y":77,"width":225,"height":15,"rx":3,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":257,"y":90,"text-anchor":"start","font-size":15},"text":"225"},
        {"tag":"text","attrs":{"x":24,"y":119,"text-anchor":"start","font-size":16},"text":{"de":"Sonnentag","en":"Solar day","fr":"Jour solaire"}},
        {"tag":"rect","attrs":{"x":24,"y":126,"width":117,"height":15,"rx":3,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":149,"y":139,"text-anchor":"start","font-size":15},"text":"117"}
      ]
    },
    "earth": {
      caption: {"de":"Wasser, Land und ein Blatt als Symbole für die belebte Erde. Keine Karte oder Aussage über Flächenanteile.","en":"Water, land and a leaf symbolise Earth’s life. Not a map or a statement of surface proportions.","fr":"L’eau, les terres et une feuille symbolisent la vie sur Terre. Ni carte ni représentation des proportions de surface."},
      shapes: [
        {"tag":"g","attrs":{"transform":"translate(128 73)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":43},
        {"tag":"path","attrs":{"d":"M 219 97 Q 211 48 267 43 Q 273 88 219 97 Z","fill":"#80d0ac","stroke":"#80d0ac"}},
        {"tag":"path","attrs":{"d":"M 212 111 Q 229 77 253 58","fill":"none","stroke":"#e9f0ff"}},
        {"tag":"text","attrs":{"x":128,"y":139,"text-anchor":"middle"},"text":{"de":"Erde","en":"Earth","fr":"Terre"}}
      ]
    },
    "mars": {
      caption: {"de":"Roter Staub und oxidierte eisenhaltige Körner: eine symbolische Vergrößerung der Marsoberfläche.","en":"Red dust and oxidised iron-bearing grains: a symbolic close-up of Mars’s surface.","fr":"Poussière rouge et grains riches en fer oxydés : agrandissement symbolique de la surface martienne."},
      shapes: [
        {"tag":"g","attrs":{"transform":"translate(80 69)"},"body":"mars","radius":33},
        {"tag":"line","attrs":{"x1":118,"y1":49,"x2":190,"y2":31,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":118,"y1":89,"x2":190,"y2":109,"stroke":"#91a2c4"}},
        {"tag":"rect","attrs":{"x":193,"y":26,"width":141,"height":88,"fill":"#35262c","rx":4}},
        {"tag":"circle","attrs":{"cx":212,"cy":46,"r":5,"fill":"#c87f59"}},
        {"tag":"circle","attrs":{"cx":241,"cy":57,"r":9,"fill":"#c87f59"}},
        {"tag":"circle","attrs":{"cx":270,"cy":43,"r":6,"fill":"#c87f59"}},
        {"tag":"circle","attrs":{"cx":305,"cy":61,"r":8,"fill":"#c87f59"}},
        {"tag":"circle","attrs":{"cx":222,"cy":90,"r":7,"fill":"#c87f59"}},
        {"tag":"circle","attrs":{"cx":271,"cy":92,"r":5,"fill":"#c87f59"}},
        {"tag":"circle","attrs":{"cx":307,"cy":96,"r":4,"fill":"#c87f59"}},
        {"tag":"text","attrs":{"x":80,"y":129,"text-anchor":"middle"},"text":"Mars"},
        {"tag":"text","attrs":{"x":264,"y":139,"text-anchor":"middle"},"text":{"de":"oxidierte Körner","en":"oxidised grains","fr":"grains oxydés"}}
      ]
    },
    "jupiter-size": {
      caption: {"de":"Erde und Jupiter im Durchmesservergleich, rund 1 : 11. Der Abstand zwischen Erde und Jupiter ist frei gewählt.","en":"Earth and Jupiter have a diameter ratio of about 1:11. The separation between Earth and Jupiter is arbitrary.","fr":"Rapport des diamètres de la Terre et de Jupiter, environ 1 à 11. L’écart entre la Terre et Jupiter est arbitraire."},
      shapes: [
        {"tag":"g","attrs":{"transform":"translate(85 74)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":4},
        {"tag":"g","attrs":{"transform":"translate(244 74)"},"body":"jupiter","radius":44},
        {"tag":"text","attrs":{"x":85,"y":137,"text-anchor":"middle"},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":244,"y":137,"text-anchor":"middle"},"text":"Jupiter"},
        {"tag":"text","attrs":{"x":180,"y":25,"text-anchor":"middle","font-size":18},"text":"1 : 11"}
      ]
    },
    "jupiter-spin": {
      caption: {"de":"Jupiter dreht sich in etwa 9,9 Stunden einmal um seine Achse. Pfeil und Planet schematisch; keine Animation in Echtzeit.","en":"Jupiter rotates once in about 9.9 hours. Arrow and planet are schematic; this is not a real-time animation.","fr":"Jupiter effectue une rotation en environ 9,9 heures. Flèche et planète schématiques ; ce n’est pas une animation en temps réel."},
      shapes: [
        {"tag":"g","attrs":{"transform":"translate(180 69)"},"body":"jupiter","radius":33},
        {"tag":"path","attrs":{"d":"M 127 77 C 98 29 262 24 235 83","fill":"none","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 229 73 L 235 83 L 245 77","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":180,"y":139,"text-anchor":"middle","font-size":17},"text":{"de":"≈ 9,9 Stunden","en":"≈ 9.9 hours","fr":"≈ 9,9 heures"}}
      ]
    },
    "saturn-density": {
      caption: {"de":"Masse in Gramm für je einen Liter. Der Saturnwert ist aus der mittleren Dichte des ganzen Planeten berechnet. Die Wassermasse ist gerundet.","en":"Mass in grams for one litre each. The Saturn value uses the average density of the whole planet. The mass of water is rounded.","fr":"Masse en grammes pour un litre de chaque substance. Le calcul pour Saturne utilise la masse volumique moyenne de la planète entière. La masse de l’eau est arrondie."},
      shapes: [
        {"tag":"text","attrs":{"x":24,"y":34,"text-anchor":"start","font-size":16},"text":{"de":"Saturn · Mittel","en":"Saturn · average","fr":"Saturne · moyenne"}},
        {"tag":"rect","attrs":{"x":24,"y":41,"width":164.88,"height":15,"rx":3,"fill":"#f09a7d"}},
        {"tag":"text","attrs":{"x":196.88,"y":54,"text-anchor":"start","font-size":15},"text":"687 g"},
        {"tag":"text","attrs":{"x":24,"y":101,"text-anchor":"start","font-size":16},"text":{"de":"Wasser","en":"Water","fr":"Eau"}},
        {"tag":"rect","attrs":{"x":24,"y":108,"width":240,"height":15,"rx":3,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":272,"y":121,"text-anchor":"start","font-size":15},"text":"1000 g"}
      ]
    },
    "uranus": {
      caption: {"de":"Die Achse ist rund 98° gegen die Senkrechte zur Bahnebene geneigt. Lage, Winkelbogen und Körper sind schematisch.","en":"The axis tilts about 98° from the perpendicular to the orbital plane. Position, angle arc and body are schematic.","fr":"L’axe est incliné d’environ 98° par rapport à la perpendiculaire au plan orbital. Position, arc et corps schématiques."},
      shapes: [
        {"tag":"line","attrs":{"x1":35,"y1":76,"x2":325,"y2":76,"stroke":"#91a2c4","stroke-dasharray":"5 4"}},
        {"tag":"line","attrs":{"x1":180,"y1":14,"x2":180,"y2":132,"stroke":"#91a2c4","stroke-dasharray":"3 4"}},
        // Align the shared rings perpendicular to the teaching diagram's axis.
        {"tag":"g","attrs":{"transform":"translate(180 76) rotate(26)"},"body":"uranus","radius":29},
        {"tag":"line","attrs":{"x1":119,"y1":67.4,"x2":241,"y2":84.6,"stroke":"#ffd36a","stroke-width":3}},
        {"tag":"path","attrs":{"d":"M 180 31 A 45 45 0 0 1 224.56 82.26","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":237,"y":35,"text-anchor":"middle"},"text":"98°"},
        {"tag":"text","attrs":{"x":180,"y":148,"text-anchor":"middle"},"text":{"de":"Bahnebene","en":"Orbital plane","fr":"Plan orbital"}}
      ]
    },
    "neptune": {
      caption: {"de":"Ein Umlauf Neptuns um die Sonne: rund 165 Erdenjahre. Bahn und Körpergrößen schematisch.","en":"One Neptune orbit around the Sun: about 165 Earth years. Orbit and sizes are schematic.","fr":"Une révolution de Neptune autour du Soleil : environ 165 années terrestres. Orbite et tailles schématiques."},
      shapes: [
        {"tag":"ellipse","attrs":{"cx":180,"cy":68,"rx":112,"ry":43,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":180,"cy":68,"r":14,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(280 49)"},"body":"neptune","radius":8},
        {"tag":"path","attrs":{"d":"M 104 31 L 96 40 L 110 41","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":180,"y":135,"text-anchor":"middle","font-size":17},"text":{"de":"165 Erdenjahre","en":"165 Earth years","fr":"165 années terrestres"}},
        {"tag":"text","attrs":{"x":294,"y":29,"text-anchor":"middle"},"text":{"de":"Neptun","en":"Neptune","fr":"Neptune"}}
      ]
    },
    "sirius": {
      caption: {"de":"Sirius im Großen Hund hervorgehoben. Schematische Linienfigur; keine maßstäbliche Sternkarte und keine Helligkeitsskala.","en":"Sirius highlighted in Canis Major. Schematic stick figure, not a scaled star chart or brightness scale.","fr":"Sirius mise en évidence dans le Grand Chien. Figure schématique, sans échelle de position ni d’éclat."},
      shapes: [
        {"tag":"line","attrs":{"x1":167,"y1":32,"x2":155,"y2":52,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":155,"y1":52,"x2":165,"y2":60,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":165,"y1":60,"x2":179,"y2":58,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":179,"y1":58,"x2":156,"y2":97,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":156,"y1":97,"x2":150,"y2":111,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":150,"y1":111,"x2":142,"y2":113,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":142,"y1":113,"x2":132,"y2":128,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":162,"y1":125,"x2":158,"y2":119,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":158,"y1":119,"x2":150,"y2":111,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":158,"y1":119,"x2":167,"y2":97,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":167,"y1":97,"x2":190,"y2":72,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":190,"y1":72,"x2":191,"y2":92,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":190,"y1":72,"x2":208,"y2":65,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":190,"y1":72,"x2":179,"y2":58,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":162,"y1":125,"x2":173,"y2":144,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":208,"y1":132,"x2":162,"y2":125,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":165,"y1":60,"x2":167,"y2":32,"stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":167,"cy":32,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":155,"cy":52,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":165,"cy":60,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":179,"cy":58,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":156,"cy":97,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":150,"cy":111,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":142,"cy":113,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":132,"cy":128,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":162,"cy":125,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":158,"cy":119,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":167,"cy":97,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":190,"cy":72,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":191,"cy":92,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":208,"cy":65,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":173,"cy":144,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":208,"cy":132,"r":3,"fill":"#e9f0ff"}},
        {"tag":"text","attrs":{"x":180,"y":18,"text-anchor":"middle"},"text":{"de":"Großer Hund","en":"Canis Major","fr":"Grand Chien"}},
        {"tag":"text","attrs":{"x":194,"y":52,"text-anchor":"start","fill":"#ffd36a"},"text":"Sirius"}
      ]
    },
    "regulus": {
      caption: {"de":"Regulus am Fuß der Sichel im Löwen hervorgehoben. Schematische Linienfigur; keine maßstäbliche Sternkarte oder Helligkeitsskala.","en":"Regulus highlighted at the foot of Leo’s sickle. Schematic stick figure, not a scaled star chart or brightness scale.","fr":"Régulus mise en évidence au pied de la faucille du Lion. Figure schématique, sans échelle de position ni d’éclat."},
      shapes: [
        {"tag":"line","attrs":{"x1":61,"y1":112,"x2":125,"y2":110,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":125,"y1":110,"x2":238,"y2":136,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":238,"y1":136,"x2":238,"y2":102,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":238,"y1":102,"x2":217,"y2":81,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":217,"y1":81,"x2":127,"y2":74,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":127,"y1":74,"x2":61,"y2":112,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":217,"y1":81,"x2":222,"y2":55,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":222,"y1":55,"x2":260,"y2":35,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":260,"y1":35,"x2":272,"y2":50,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":127,"y1":74,"x2":125,"y2":110,"stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":238,"cy":136,"r":5,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":61,"cy":112,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":125,"cy":110,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":238,"cy":102,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":217,"cy":81,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":127,"cy":74,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":222,"cy":55,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":260,"cy":35,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":272,"cy":50,"r":3,"fill":"#e9f0ff"}},
        {"tag":"text","attrs":{"x":180,"y":18,"text-anchor":"middle"},"text":{"de":"Löwe","en":"Leo","fr":"Lion"}},
        {"tag":"text","attrs":{"x":251,"y":141,"text-anchor":"start","fill":"#ffd36a"},"text":{"de":"Regulus","en":"Regulus","fr":"Régulus"}}
      ]
    },
    "betelgeuse": {
      caption: {"de":"Beteigeuze an Orions Schulter hervorgehoben. Sternbild und Größenvergleich mit der Sonne sind schematisch, kein messbarer Größenmaßstab.","en":"Betelgeuse highlighted at Orion’s shoulder. Constellation and comparison with the Sun are schematic, not a measurable size scale.","fr":"Bételgeuse mise en évidence à l’épaule d’Orion. Constellation et comparaison au Soleil schématiques, sans échelle mesurable."},
      shapes: [
        {"tag":"line","attrs":{"x1":91,"y1":83,"x2":97,"y2":79,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":97,"y1":79,"x2":103,"y2":74,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":71,"y1":32,"x2":91,"y2":83,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":91,"y1":83,"x2":81,"y2":127,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":81,"y1":127,"x2":127,"y2":118,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":127,"y1":118,"x2":103,"y2":74,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":103,"y1":74,"x2":112,"y2":38,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":112,"y1":38,"x2":98,"y2":18,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":98,"y1":18,"x2":71,"y2":32,"stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":71,"cy":32,"r":5,"fill":"#f09a7d"}},
        {"tag":"circle","attrs":{"cx":91,"cy":83,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":97,"cy":79,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":103,"cy":74,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":81,"cy":127,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":127,"cy":118,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":112,"cy":38,"r":3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":98,"cy":18,"r":3,"fill":"#e9f0ff"}},
        {"tag":"text","attrs":{"x":100,"y":149,"text-anchor":"middle"},"text":"Orion"},
        {"tag":"circle","attrs":{"cx":262,"cy":62,"r":31,"fill":"#f09a7d"}},
        {"tag":"circle","attrs":{"cx":262,"cy":125,"r":3,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":262,"y":16,"text-anchor":"middle"},"text":{"de":"Beteigeuze","en":"Betelgeuse","fr":"Bételgeuse"}},
        {"tag":"text","attrs":{"x":262,"y":149,"text-anchor":"middle"},"text":{"de":"Sonne","en":"Sun","fr":"Soleil"}},
        {"tag":"path","attrs":{"d":"M 74 28 L 88 9 H 157 L 224 50","fill":"none","stroke":"#f09a7d","stroke-dasharray":"3 4"}}
      ]
    },
    "proxima": {
      caption: {"de":"Lichtweg von Proxima Centauri zur Erde: rund 4,25 Jahre. Größen und Abstand schematisch; Proxima ist mit bloßem Auge unsichtbar.","en":"Light travel from Proxima Centauri to Earth: about 4.25 years. Sizes and distance schematic; Proxima is invisible to the naked eye.","fr":"Trajet lumineux de Proxima du Centaure à la Terre : environ 4,25 ans. Tailles et distance schématiques ; Proxima est invisible à l’œil nu."},
      shapes: [
        {"tag":"circle","attrs":{"cx":43,"cy":69,"r":17,"fill":"#f09a7d"}},
        {"tag":"g","attrs":{"transform":"translate(316 69)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":12},
        {"tag":"line","attrs":{"x1":76,"y1":69,"x2":286,"y2":69,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 279 64 L 286 69 L 279 74","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":43,"y":113,"text-anchor":"middle"},"text":"Proxima"},
        {"tag":"text","attrs":{"x":316,"y":113,"text-anchor":"middle"},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":180,"y":41,"text-anchor":"middle","font-size":16},"text":{"de":"≈ 4,25 Lichtjahre","en":"≈ 4.25 light-years","fr":"≈ 4,25 années-lumière"}},
        {"tag":"text","attrs":{"x":180,"y":144,"text-anchor":"middle","font-size":11},"text":{"de":"Lichtlaufzeit ≈ 4,25 Jahre","en":"Light travel ≈ 4.25 years","fr":"Trajet lumineux ≈ 4,25 ans"}}
      ]
    },
    "polaris": {
      caption: {"de":"Sternspuren um den Himmelsnordpol; Polaris steht nahe daran, nicht exakt im Zentrum. Schematisch, Blick nach Norden.","en":"Star trails around the north celestial pole; Polaris is nearby, not exactly at the centre. Schematic view northward.","fr":"Traînées autour du pôle Nord céleste ; la Polaire en est proche, sans être exactement au centre. Schéma vers le nord."},
      shapes: [
        {"tag":"circle","attrs":{"cx":170,"cy":74,"r":26,"fill":"none","stroke":"#91a2c4","stroke-dasharray":"45 8"}},
        {"tag":"circle","attrs":{"cx":170,"cy":74,"r":44,"fill":"none","stroke":"#91a2c4","stroke-dasharray":"71 14"}},
        {"tag":"circle","attrs":{"cx":170,"cy":74,"r":61,"fill":"none","stroke":"#91a2c4","stroke-dasharray":"101 18"}},
        {"tag":"line","attrs":{"x1":166,"y1":74,"x2":174,"y2":74,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":170,"y1":70,"x2":170,"y2":78,"stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":178,"cy":68,"r":4,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":245,"y":65,"text-anchor":"start"},"text":{"de":"Polarstern","en":"Polaris","fr":"Polaire"}},
        {"tag":"text","attrs":{"x":170,"y":149,"text-anchor":"middle"},"text":"N"},
        {"tag":"line","attrs":{"x1":184,"y1":68,"x2":239,"y2":60,"stroke":"#ffd36a"}}
      ]
    },
    "sunlight": {
      caption: {"de":"Sonne → Erde: Licht braucht im Mittel etwa 8 Minuten und 20 Sekunden. Größen und Abstand schematisch.","en":"Sun → Earth: light takes about 8 minutes 20 seconds on average. Sizes and distance schematic.","fr":"Soleil → Terre : la lumière met en moyenne environ 8 minutes 20 secondes. Tailles et distance schématiques."},
      shapes: [
        {"tag":"circle","attrs":{"cx":43,"cy":69,"r":17,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(316 69)"},"body":"earth","radius":12},
        {"tag":"line","attrs":{"x1":76,"y1":69,"x2":286,"y2":69,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 279 64 L 286 69 L 279 74","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":43,"y":113,"text-anchor":"middle"},"text":{"de":"Sonne","en":"Sun","fr":"Soleil"}},
        {"tag":"text","attrs":{"x":316,"y":113,"text-anchor":"middle"},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":180,"y":41,"text-anchor":"middle","font-size":16},"text":"≈ 8 min 20 s"}
      ]
    },
    "sun-age": {
      caption: {"de":"Von der Entstehung bis heute: etwa 4,6 Milliarden Jahre. Die Linie zeigt das bisherige Alter, nicht die gesamte Lebensdauer der Sonne.","en":"From formation to today: about 4.6 billion years. The line shows the Sun’s age so far, not its entire lifetime.","fr":"De la formation à aujourd’hui : environ 4,6 milliards d’années. La ligne indique l’âge actuel, pas toute la durée de vie du Soleil."},
      shapes: [
        {"tag":"line","attrs":{"x1":46,"y1":72,"x2":314,"y2":72,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 307 67 L 314 72 L 307 77","fill":"none","stroke":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":46,"cy":72,"r":6,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":314,"cy":72,"r":16,"fill":"#ffd36a"}},
        {"tag":"text","attrs":{"x":46,"y":115,"text-anchor":"middle"},"text":{"de":"Entstehung","en":"Formation","fr":"Formation"}},
        {"tag":"text","attrs":{"x":314,"y":115,"text-anchor":"middle"},"text":{"de":"heute","en":"today","fr":"aujourd’hui"}},
        {"tag":"text","attrs":{"x":180,"y":34,"text-anchor":"middle"},"text":{"de":"≈ 4,6 Milliarden Jahre","en":"≈ 4.6 billion years","fr":"≈ 4,6 milliards d’années"}}
      ]
    },
    "fusion": {
      caption: {"de":"Stark vereinfachte Nettoreaktion im Sternkern: vier Wasserstoffkerne werden zu einem Heliumkern; Energie wird frei. Zwischenschritte und weitere Teilchen fehlen.","en":"Highly simplified net reaction in the stellar core: four hydrogen nuclei form one helium nucleus, releasing energy. Intermediate steps and other particles omitted.","fr":"Bilan très simplifié au cœur stellaire : quatre noyaux d’hydrogène forment un noyau d’hélium en libérant de l’énergie. Étapes intermédiaires et autres particules omises."},
      shapes: [
        {"tag":"circle","attrs":{"cx":50,"cy":53,"r":10,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":79,"cy":53,"r":10,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":50,"cy":84,"r":10,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":79,"cy":84,"r":10,"fill":"#7dc9ff"}},
        {"tag":"line","attrs":{"x1":111,"y1":69,"x2":165,"y2":69,"stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 158 64 L 165 69 L 158 74","fill":"none","stroke":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":207,"cy":59,"r":11,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":226,"cy":59,"r":11,"fill":"#f09a7d"}},
        {"tag":"circle","attrs":{"cx":207,"cy":79,"r":11,"fill":"#f09a7d"}},
        {"tag":"circle","attrs":{"cx":226,"cy":79,"r":11,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":264,"y":76,"text-anchor":"middle","font-size":20},"text":"+"},
        {"tag":"path","attrs":{"d":"M 307 43 L 292 70 L 305 70 L 296 95 L 323 61 L 309 61 Z","fill":"#ffd36a","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":65,"y":129,"text-anchor":"middle"},"text":{"de":"4 H-Kerne","en":"4 H nuclei","fr":"4 noyaux H"}},
        {"tag":"text","attrs":{"x":217,"y":129,"text-anchor":"middle"},"text":{"de":"He-Kern","en":"He nucleus","fr":"Noyau He"}},
        {"tag":"text","attrs":{"x":307,"y":129,"text-anchor":"middle"},"text":{"de":"Energie","en":"Energy","fr":"Énergie"}}
      ]
    },
    "pulsar-beam": {
      caption: {"de":"Die gestrichelte Linie ist die Drehachse. Die Strahlen stehen schräg dazu und schwenken mit dem Stern. Ein Puls erreicht uns, wenn ein Strahl über die Erde streicht. Schematische Ansicht.","en":"The dashed line is the spin axis. The tilted beams sweep around as the star turns. We receive a pulse when a beam sweeps past Earth. Schematic view.","fr":"La ligne pointillée représente l’axe de rotation. Les faisceaux inclinés tournent avec l’étoile. Une impulsion nous parvient lorsqu’un faisceau balaie la Terre. Vue schématique."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 132 82 L 34 105 L 38 119 Z M 132 82 L 301 17 L 305 42 Z","fill":"#ffd36a"}},
        {"tag":"line","attrs":{"x1":132,"y1":17,"x2":132,"y2":146,"stroke":"#d1e0ff","stroke-dasharray":"4 4"}},
        {"tag":"circle","attrs":{"cx":132,"cy":82,"r":19,"fill":"#a8beff","stroke":"#e8f1ff","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 107 52 C 83 60 84 36 107 31 M 99 27 L 107 31 L 100 36","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"g","attrs":{"transform":"translate(313 27)"},"body":"earth","radius":8},
        {"tag":"text","attrs":{"x":313,"y":66,"text-anchor":"middle","font-size":18},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":184,"y":127,"text-anchor":"middle","font-size":18},"text":"Pulsar"}
      ]
    },
    "black-hole-disk": {
      caption: {"de":"In dieser schematischen Draufsicht markiert der gestrichelte Rand den Ereignishorizont. Außen leuchtet die heiße Akkretionsscheibe. Ein beobachteter Schatten kann größer sein als der Horizont.","en":"In this schematic top view, the dashed edge marks the event horizon. The hot accretion disk glows outside it. An observed shadow can be larger than the horizon.","fr":"Dans cette vue schématique de dessus, le bord pointillé marque l’horizon des événements. Le disque d’accrétion chaud brille à l’extérieur. L’ombre observée peut être plus grande que l’horizon."},
      shapes: [
        {"tag":"circle","attrs":{"cx":180,"cy":70,"r":53,"fill":"#754055"}},
        {"tag":"circle","attrs":{"cx":180,"cy":70,"r":43,"fill":"#c47060","stroke":"#e89b65","stroke-width":2}},
        {"tag":"circle","attrs":{"cx":180,"cy":70,"r":33,"fill":"#f0a965","stroke":"#ffd36a","stroke-width":3}},
        {"tag":"circle","attrs":{"cx":180,"cy":70,"r":28,"fill":"#0d1930"}},
        {"tag":"circle","attrs":{"cx":180,"cy":70,"r":19,"fill":"#050811","stroke":"#e5ecfa","stroke-width":1.5,"stroke-dasharray":"3 3"}},
        {"tag":"path","attrs":{"d":"M 162 76 L 106 100 L 48 100 M 220 83 L 246 115 L 321 115","fill":"none","stroke":"#d4dff2","stroke-width":1.5}},
        {"tag":"text","attrs":{"x":18,"y":119,"font-size":18},"text":{"de":"Horizont","en":"Horizon","fr":"Horizon"}},
        {"tag":"text","attrs":{"x":342,"y":137,"text-anchor":"end","font-size":18},"text":{"de":"Akkretionsscheibe","en":"Accretion disk","fr":"Disque d’accrétion"}}
      ]
    },
    "supernova-ejecta": {
      caption: {"de":"Kernkollaps eines massereichen Sterns. Die Pfeile zeigen, wie sich das Gas ausbreitet. O und S stehen für Sauerstoff und Schwefel. Größen und Farben sind schematisch.","en":"Core collapse in a massive star. Arrows show the gas expanding. O and S stand for oxygen and sulphur. Sizes and colours are schematic.","fr":"Effondrement du cœur d’une étoile massive. Les flèches indiquent l’expansion du gaz. O et S désignent l’oxygène et le soufre. Tailles et couleurs schématiques."},
      shapes: [
        {"tag":"circle","attrs":{"cx":69,"cy":70,"r":32,"fill":"#d67e66","stroke":"#f0a965","stroke-width":3}},
        {"tag":"circle","attrs":{"cx":69,"cy":70,"r":13,"fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 115 70 H 170 M 162 63 L 170 70 L 162 77","fill":"none","stroke":"#e1e9f8","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 252 36 L 264 55 L 291 43 L 278 64 L 302 72 L 278 81 L 288 101 L 263 90 L 251 110 L 244 87 L 218 97 L 232 77 L 209 65 L 234 61 L 226 41 L 245 53 Z","fill":"#ac5572","stroke":"#f09a7d","stroke-width":2}},
        {"tag":"circle","attrs":{"cx":254,"cy":71,"r":13,"fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 266 53 L 289 27 M 279 29 L 289 27 L 288 37 M 279 81 L 312 92 M 305 84 L 312 92 L 302 96 M 240 84 L 219 111 M 229 108 L 219 111 L 219 101","fill":"none","stroke":"#f6b58f","stroke-width":2}},
        {"tag":"text","attrs":{"x":306,"y":34,"text-anchor":"middle","font-size":18},"text":"O"},
        {"tag":"text","attrs":{"x":324,"y":97,"text-anchor":"middle","font-size":18},"text":"S"},
        {"tag":"text","attrs":{"x":69,"y":135,"text-anchor":"middle","font-size":18},"text":{"de":"Stern","en":"Star","fr":"Étoile"}},
        {"tag":"text","attrs":{"x":266,"y":135,"text-anchor":"middle","font-size":18},"text":{"de":"Auswurf","en":"Ejecta","fr":"Éjectas"}}
      ]
    },
    "gravitational-wave-strain": {
      caption: {"de":"Momentaufnahmen beim Durchgang einer Welle. Ein Kreis aus Testteilchen wird abwechselnd seitlich und senkrecht gedehnt und jeweils quer dazu gestaucht. Die Verformung ist stark übertrieben.","en":"Snapshots as a wave passes. A ring of test particles alternately stretches sideways and vertically while squeezing in the other direction. The distortion is greatly exaggerated.","fr":"Instantanés au passage d’une onde. Un cercle de particules témoins s’étire alternativement à l’horizontale et à la verticale tout en se comprimant dans l’autre direction. La déformation est fortement exagérée."},
      shapes: [
        {"tag":"circle","attrs":{"cx":55,"cy":69,"r":29,"fill":"none","stroke":"#91a2c4","stroke-dasharray":"4 3"}},
        {"tag":"circle","attrs":{"cx":180,"cy":69,"r":29,"fill":"none","stroke":"#91a2c4","stroke-dasharray":"4 3"}},
        {"tag":"circle","attrs":{"cx":303,"cy":69,"r":29,"fill":"none","stroke":"#91a2c4","stroke-dasharray":"4 3"}},
        {"tag":"ellipse","attrs":{"cx":180,"cy":69,"rx":40,"ry":19,"fill":"none","stroke":"#ffd36a","stroke-width":2.5}},
        {"tag":"ellipse","attrs":{"cx":303,"cy":69,"rx":19,"ry":40,"fill":"none","stroke":"#7dc9ff","stroke-width":2.5}},
        {"tag":"path","attrs":{"d":"M 96 69 H 124 M 118 64 L 124 69 L 118 74 M 231 69 H 256 M 250 64 L 256 69 L 250 74","fill":"none","stroke":"#e1e9f8","stroke-width":2}},
        {"tag":"text","attrs":{"x":55,"y":134,"text-anchor":"middle","font-size":18},"text":{"de":"Ruheform","en":"At rest","fr":"Au repos"}},
        {"tag":"text","attrs":{"x":180,"y":134,"text-anchor":"middle","font-size":18},"text":{"de":"waagerecht","en":"horizontal","fr":"horizontal"}},
        {"tag":"text","attrs":{"x":303,"y":134,"text-anchor":"middle","font-size":18},"text":{"de":"senkrecht","en":"vertical","fr":"vertical"}},
        {"tag":"circle","attrs":{"cx":84,"cy":69,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":80,"cy":84,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":70,"cy":94,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":55,"cy":98,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":41,"cy":94,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":30,"cy":84,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":26,"cy":69,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":30,"cy":55,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":40,"cy":44,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":55,"cy":40,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":70,"cy":44,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":80,"cy":54,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":220,"cy":69,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":215,"cy":79,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":200,"cy":85,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":180,"cy":88,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":160,"cy":85,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":145,"cy":79,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":140,"cy":69,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":145,"cy":60,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":160,"cy":53,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":180,"cy":50,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":200,"cy":53,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":215,"cy":59,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":322,"cy":69,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":319,"cy":89,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":313,"cy":104,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":303,"cy":109,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":294,"cy":104,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":287,"cy":89,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":284,"cy":69,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":287,"cy":49,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":294,"cy":34,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":303,"cy":29,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":313,"cy":34,"r":2.3,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":319,"cy":49,"r":2.3,"fill":"#e9f0ff"}}
      ]
    },
    "white-dwarf": {
      caption: {"de":"Ähnliche Größenordnung wie die Erde, aber oft eine Masse in der Größenordnung der Sonne. Kreise schematisch; weiße Zwerge besitzen unterschiedliche Radien und Massen.","en":"Similar in size to Earth, but often with mass of the order of the Sun’s. Circles schematic; white dwarfs vary in radius and mass.","fr":"Taille comparable à la Terre, mais souvent une masse de l’ordre de celle du Soleil. Cercles schématiques ; rayons et masses variables selon la naine blanche."},
      shapes: [
        {"tag":"g","attrs":{"transform":"translate(88 66)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":27},
        {"tag":"circle","attrs":{"cx":270,"cy":66,"r":27,"fill":"#e9f0ff"}},
        {"tag":"text","attrs":{"x":180,"y":74,"text-anchor":"middle","font-size":24},"text":"≈"},
        {"tag":"text","attrs":{"x":88,"y":124,"text-anchor":"middle"},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":270,"y":124,"text-anchor":"middle"},"text":{"de":"Weißer Zwerg","en":"White dwarf","fr":"Naine blanche"}},
        {"tag":"text","attrs":{"x":180,"y":24,"text-anchor":"middle"},"text":{"de":"Größenvergleich","en":"Size comparison","fr":"Comparaison des tailles"}}
      ]
    },
    "asteroid-belt": {
      caption: {"de":"Der Hauptgürtel liegt zwischen Mars- und Jupiterbahn. Punkte, Abstände und Bahnen sind schematisch.","en":"The main belt lies between the orbits of Mars and Jupiter. Dots, distances and orbits are schematic.","fr":"La ceinture principale se trouve entre les orbites de Mars et de Jupiter. Points, distances et orbites schématiques."},
      shapes: [
        {"tag":"ellipse","attrs":{"cx":143,"cy":79,"rx":112,"ry":60,"fill":"none","stroke":"#91a2c4","opacity":0.6}},
        {"tag":"ellipse","attrs":{"cx":143,"cy":79,"rx":46,"ry":25,"fill":"none","stroke":"#f09678","opacity":0.68}},
        {"tag":"ellipse","attrs":{"cx":143,"cy":79,"rx":78,"ry":43,"fill":"none","stroke":"#91a2c4","stroke-width":13,"opacity":0.14}},
        {"tag":"circle","attrs":{"cx":62,"cy":80,"r":1.15,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":68,"cy":65,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":71,"cy":92,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":77,"cy":57,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":82,"cy":103,"r":1.7,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":85,"cy":65,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":88,"cy":48,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":94,"cy":109,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":99,"cy":53,"r":1.35,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":107,"cy":45,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":110,"cy":114,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":121,"cy":42,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":125,"cy":119,"r":1.15,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":133,"cy":37,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":138,"cy":114,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":147,"cy":45,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":152,"cy":121,"r":1.7,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":160,"cy":37,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":166,"cy":116,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":174,"cy":46,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":180,"cy":112,"r":1.35,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":190,"cy":48,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":196,"cy":104,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":201,"cy":57,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":207,"cy":98,"r":1.15,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":214,"cy":66,"r":1.7,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":218,"cy":92,"r":1.35,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":219,"cy":77,"r":1.15,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":226,"cy":84,"r":1.7,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":143,"cy":79,"r":9,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(189 79)"},"body":"mars","radius":7},
        {"tag":"g","attrs":{"transform":"translate(241 49)"},"body":"jupiter","radius":12},
        {"tag":"text","attrs":{"x":194,"y":64,"font-size":12,"text-anchor":"middle"},"text":"Mars"},
        {"tag":"text","attrs":{"x":276,"y":44,"font-size":13,"text-anchor":"start"},"text":"Jupiter"},
        {"tag":"path","attrs":{"d":"M 218 101 Q 236 114 262 115","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":267,"y":118,"font-size":13,"text-anchor":"start"},"text":{"de":"Hauptgürtel","en":"Main belt","fr":"Ceinture"}}
      ]
    },
    "kirkwood-gaps": {
      caption: {"de":"Jeder Balken zählt Asteroiden in einem Bereich der großen Halbachse, einem Maß für die Bahngröße. Der Einbruch bei 3:1 ist schematisch. Es gibt dort keinen leeren Ring im All.","en":"Each bar counts asteroids in a range of semi-major axes, a measure of orbit size. The dip at 3:1 is schematic. There is no empty ring in space.","fr":"Chaque barre représente le nombre d’astéroïdes dans un intervalle de demi-grands axes, une mesure de la taille des orbites. Le creux à 3:1 est schématique. Il ne correspond pas à un anneau vide dans l’espace."},
      shapes: [
        {"tag":"rect","attrs":{"x":136,"y":33,"width":28,"height":83,"fill":"#3e2e33","rx":4}},
        {"tag":"line","attrs":{"x1":34,"y1":116,"x2":331,"y2":116,"stroke":"#91a2c4"}},
        {"tag":"line","attrs":{"x1":34,"y1":43,"x2":34,"y2":116,"stroke":"#91a2c4"}},
        {"tag":"rect","attrs":{"x":40,"y":99,"width":10,"height":16,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":54,"y":91,"width":10,"height":24,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":68,"y":79,"width":10,"height":36,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":82,"y":66,"width":10,"height":49,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":96,"y":52,"width":10,"height":63,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":110,"y":45,"width":10,"height":70,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":124,"y":72,"width":10,"height":43,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":138,"y":104,"width":10,"height":11,"fill":"#ffd36a","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":152,"y":108,"width":10,"height":7,"fill":"#ffd36a","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":166,"y":76,"width":10,"height":39,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":180,"y":54,"width":10,"height":61,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":194,"y":43,"width":10,"height":72,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":208,"y":37,"width":10,"height":78,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":222,"y":46,"width":10,"height":69,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":236,"y":60,"width":10,"height":55,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":250,"y":54,"width":10,"height":61,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":264,"y":70,"width":10,"height":45,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":278,"y":82,"width":10,"height":33,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":292,"y":92,"width":10,"height":23,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"rect","attrs":{"x":306,"y":98,"width":10,"height":17,"fill":"#7dc9ff","opacity":0.78,"rx":1}},
        {"tag":"line","attrs":{"x1":150,"y1":29,"x2":150,"y2":104,"stroke":"#ffd36a","stroke-dasharray":"3 4"}},
        {"tag":"text","attrs":{"x":150,"y":21,"font-size":14,"text-anchor":"middle"},"text":{"de":"3:1 mit Jupiter","en":"3:1 with Jupiter","fr":"3:1 avec Jupiter"}},
        {"tag":"text","attrs":{"x":183,"y":141,"font-size":14,"text-anchor":"middle"},"text":{"de":"Kleinere → größere Bahnen","en":"Smaller → larger orbits","fr":"Orbites plus petites → plus grandes"}}
      ]
    },
    "heliopause-boundary": {
      caption: {"de":"Querschnitt ohne Maßstab: Die markierte Heliopause trennt Sonnenwind und interstellares Plasma.","en":"Cross-section without a scale: the marked heliopause separates solar wind and interstellar plasma.","fr":"Coupe sans échelle : l’héliopause indiquée sépare le vent solaire du plasma interstellaire."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 342 37 C 282 34 234 23 160 23 C 82 23 56 48 56 78 C 56 109 88 135 160 135 C 236 135 286 123 342 118","fill":"#173657","stroke":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":105,"cy":79,"r":9,"fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 122 73 Q 145 56 177 55 M 168 51 L 177 55 L 169 60 M 122 84 Q 148 105 188 104 M 180 99 L 188 104 L 180 109","fill":"none","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 11 55 H 39 M 32 51 L 39 55 L 32 59 M 11 77 H 39 M 32 73 L 39 77 L 32 81 M 11 99 H 39 M 32 95 L 39 99 L 32 103","fill":"none","stroke":"#f09678"}},
        {"tag":"text","attrs":{"x":103,"y":103,"font-size":12,"text-anchor":"middle"},"text":{"de":"Sonne","en":"Sun","fr":"Soleil"}},
        {"tag":"text","attrs":{"x":205,"y":84,"font-size":14,"text-anchor":"middle"},"text":{"de":"Sonnenwind","en":"Solar wind","fr":"Vent solaire"}},
        {"tag":"path","attrs":{"d":"M 249 18 L 235 31","fill":"none","stroke":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":250,"y":16,"font-size":13,"text-anchor":"start"},"text":{"de":"Heliopause","en":"Heliopause","fr":"Héliopause"}}
      ]
    },
    "voyager-heliopause": {
      caption: {"de":"Schematischer Schnitt durch die Heliopause. Die Punkte markieren die Grenzübertritte mit Abstand von der Sonne.","en":"Schematic cross-section of the heliopause. The dots mark the crossings, with distances from the Sun.","fr":"Coupe schématique de l’héliopause. Les points indiquent les franchissements, avec la distance au Soleil."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 172 23 C 208 30 234 49 237 73 C 240 103 215 127 182 136 C 138 149 81 140 44 117 C 14 99 10 70 29 49 C 54 21 117 10 172 23 Z","fill":"#153151","stroke":"#7dc9ff"}},
        {"tag":"path","attrs":{"d":"M 172 23 L 204 34 H 238 M 182 136 L 205 111 H 238","fill":"none","stroke":"#91a2c4","stroke-dasharray":"3 3"}},
        {"tag":"path","attrs":{"d":"M 104 79 Q 133 55 172 23 Q 188 16 214 12","fill":"none","stroke":"#ffd36a","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 104 79 Q 142 103 182 136 Q 205 142 228 146","fill":"none","stroke":"#f09678","stroke-width":2}},
        {"tag":"circle","attrs":{"cx":104,"cy":79,"r":8,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":172,"cy":23,"r":3.5,"fill":"#ffd36a","stroke":"#0d1930"}},
        {"tag":"circle","attrs":{"cx":182,"cy":136,"r":3.5,"fill":"#f09678","stroke":"#0d1930"}},
        {"tag":"g","attrs":{"transform":"translate(210 13)"},"spacecraft":"voyager1","size":24},
        {"tag":"g","attrs":{"transform":"translate(222 145)"},"spacecraft":"voyager2","size":24},
        {"tag":"text","attrs":{"x":246,"y":27,"font-size":14,"text-anchor":"start"},"text":"Voyager 1"},
        {"tag":"text","attrs":{"x":246,"y":45,"font-size":13,"text-anchor":"start"},"text":{"de":"25.08.2012","en":"25 Aug 2012","fr":"25 août 2012"}},
        {"tag":"text","attrs":{"x":246,"y":62,"font-size":13,"text-anchor":"start"},"text":{"de":"≈ 122 AE","en":"≈ 122 AU","fr":"≈ 122 UA"}},
        {"tag":"text","attrs":{"x":246,"y":104,"font-size":14,"text-anchor":"start"},"text":"Voyager 2"},
        {"tag":"text","attrs":{"x":246,"y":122,"font-size":13,"text-anchor":"start"},"text":{"de":"05.11.2018","en":"5 Nov 2018","fr":"5 nov. 2018"}},
        {"tag":"text","attrs":{"x":246,"y":139,"font-size":13,"text-anchor":"start"},"text":{"de":"≈ 119 AE","en":"≈ 119 AU","fr":"≈ 119 UA"}},
        {"tag":"text","attrs":{"x":51,"y":54,"font-size":12,"text-anchor":"start"},"text":{"de":"Heliopause","en":"Heliopause","fr":"Héliopause"}},
        {"tag":"text","attrs":{"x":104,"y":105,"font-size":12,"text-anchor":"middle"},"text":{"de":"Sonne","en":"Sun","fr":"Soleil"}}
      ]
    },
    "solar-filament": {
      caption: {"de":"Schematischer Blick auf dieselbe Struktur am Sonnenrand und vor der Sonnenscheibe.","en":"Schematic views of the same structure at the limb and against the solar disk.","fr":"Vues schématiques de la même structure, au bord et devant le disque solaire."},
      shapes: [
        {"tag":"line","attrs":{"x1":180,"y1":28,"x2":180,"y2":118,"stroke":"#91a2c4","opacity":0.5}},
        {"tag":"circle","attrs":{"cx":83,"cy":68,"r":39,"fill":"#f5a640","stroke":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":270,"cy":68,"r":39,"fill":"#f5a640","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 114 47 C 151 13 171 82 117 89 M 119 51 C 143 28 159 75 119 83","fill":"none","stroke":"#f09678","stroke-width":2.4}},
        {"tag":"path","attrs":{"d":"M 248 53 C 264 48 261 79 284 72 Q 296 68 295 57 M 245 57 C 259 54 261 86 284 78","fill":"none","stroke":"#663449","stroke-width":2.4}},
        {"tag":"text","attrs":{"x":87,"y":132,"font-size":14,"text-anchor":"middle"},"text":{"de":"Protuberanz","en":"Prominence","fr":"Protubérance"}},
        {"tag":"text","attrs":{"x":270,"y":132,"font-size":14,"text-anchor":"middle"},"text":{"de":"Filament","en":"Filament","fr":"Filament"}}
      ]
    },
    "eruptive-prominence": {
      caption: {"de":"Links hält das Magnetfeld den Plasmabogen. Rechts dehnt sich die instabile Struktur nach außen aus.","en":"Left: the field holds the arch. Right: the unstable structure expands outward.","fr":"À gauche, le champ maintient l’arc. À droite, la structure instable se dilate vers l’extérieur."},
      shapes: [
        {"tag":"line","attrs":{"x1":180,"y1":23,"x2":180,"y2":122,"stroke":"#91a2c4","opacity":0.5}},
        {"tag":"path","attrs":{"d":"M 20 103 Q 85 77 149 103 L 149 112 L 20 112 Z","fill":"#bd6635","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 209 103 Q 274 77 338 103 L 338 112 L 209 112 Z","fill":"#bd6635","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 50 96 C 46 21 121 18 123 96 M 59 94 C 59 35 108 34 115 93","fill":"none","stroke":"#f09678","stroke-width":2.1}},
        {"tag":"path","attrs":{"d":"M 241 74 C 218 40 251 27 268 27 C 300 24 322 48 311 72 M 251 65 C 239 47 252 38 269 37 C 288 35 305 51 301 64","fill":"none","stroke":"#f09678","stroke-width":2.1}},
        {"tag":"path","attrs":{"d":"M 270 24 V 10 M 265 15 L 270 10 L 275 15","fill":"none","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 244 92 Q 246 82 242 77 M 306 91 Q 305 82 310 76","fill":"none","stroke":"#a99ae6","stroke-dasharray":"3 4"}},
        {"tag":"text","attrs":{"x":84,"y":138,"font-size":14,"text-anchor":"middle"},"text":{"de":"Gehalten","en":"Held by the field","fr":"Maintenu"}},
        {"tag":"text","attrs":{"x":273,"y":138,"font-size":14,"text-anchor":"middle"},"text":{"de":"Ausbruch","en":"Eruption","fr":"Éruption"}}
      ]
    },
    "moon-libration": {
      caption: {"de":"Die gelben Streifen markieren abwechselnd sichtbare Randgebiete. Verfolge den runden Krater unten auf beiden Scheiben. Die seitliche Libration ist stark überzeichnet, die Oberflächenmerkmale sind erfunden.","en":"Yellow strips show areas that come into view in turn. Follow the round crater near the bottom of each disc. The side-to-side libration is exaggerated and the surface features are illustrative.","fr":"Les bandes jaunes indiquent les régions visibles à tour de rôle. Suis le cratère rond au bas de chaque disque. La libration en longitude est exagérée et les reliefs sont fictifs."},
      shapes: [
        {"tag":"circle","attrs":{"cx":91,"cy":70,"r":41,"fill":"#aebaca","stroke":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":269,"cy":70,"r":41,"fill":"#aebaca","stroke":"#e9f0ff"}},
        {"tag":"path","attrs":{"d":"M 91 29 A 41 41 0 0 0 91 111 A 32 41 0 0 1 91 29 Z","fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 269 29 A 41 41 0 0 1 269 111 A 32 41 0 0 0 269 29 Z","fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 96 45 Q 118 46 123 61 Q 112 74 107 69 L 93 75 Q 82 66 96 45 Z","fill":"#68788d"}},
        {"tag":"path","attrs":{"d":"M 241 45 Q 263 46 268 61 Q 257 74 252 69 L 238 75 Q 227 66 241 45 Z","fill":"#68788d"}},
        {"tag":"circle","attrs":{"cx":107,"cy":88,"r":7,"fill":"#8292a7","stroke":"#cad4e3"}},
        {"tag":"circle","attrs":{"cx":252,"cy":88,"r":7,"fill":"#8292a7","stroke":"#cad4e3"}},
        {"tag":"path","attrs":{"d":"M 140 70 H 219 M 147 65 L 140 70 L 147 75 M 212 65 L 219 70 L 212 75","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":91,"y":138,"font-size":14,"text-anchor":"middle"},"text":{"de":"Ansicht A","en":"View A","fr":"Vue A"}},
        {"tag":"text","attrs":{"x":269,"y":138,"font-size":14,"text-anchor":"middle"},"text":{"de":"Ansicht B","en":"View B","fr":"Vue B"}}
      ]
    },
    "red-lunar-eclipse": {
      caption: {"de":"Sonnenlicht wird am Rand der Erde gebrochen. Im Kernschatten erreicht vor allem rötliches Licht den Mond. Größen und Abstände sind schematisch.","en":"Sunlight bends near Earth’s limb. Mostly reddish light reaches the Moon in the umbra. Sizes and distances are schematic.","fr":"La lumière est déviée au bord de la Terre. Une lumière surtout rougeâtre atteint la Lune dans l’ombre. Tailles et distances schématiques."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 163 51 L 337 66 L 337 90 L 163 105 Z","fill":"#211f36"}},
        {"tag":"path","attrs":{"d":"M 63 51 H 158 M 63 105 H 158","fill":"none","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 158 51 Q 180 51 193 55 L 297 75 M 158 105 Q 180 105 193 101 L 297 81","fill":"none","stroke":"#f09678","stroke-width":2.5}},
        {"tag":"circle","attrs":{"cx":42,"cy":78,"r":18,"fill":"#ffd36a"}},
        {"tag":"circle","attrs":{"cx":167,"cy":78,"r":28,"fill":"none","stroke":"#7dc9ff","stroke-width":2,"opacity":0.45}},
        {"tag":"g","attrs":{"transform":"translate(167 78)"},"body":"earth","radius":25},
        {"tag":"circle","attrs":{"cx":302,"cy":78,"r":12,"fill":"#c86a5a","stroke":"#ffa480"}},
        {"tag":"circle","attrs":{"cx":299,"cy":76,"r":3,"fill":"#a6514c"}},
        {"tag":"circle","attrs":{"cx":307,"cy":82,"r":3,"fill":"#a6514c"}},
        {"tag":"text","attrs":{"x":42,"y":126,"font-size":14,"text-anchor":"middle"},"text":{"de":"Sonne","en":"Sun","fr":"Soleil"}},
        {"tag":"text","attrs":{"x":167,"y":126,"font-size":14,"text-anchor":"middle"},"text":{"de":"Erde","en":"Earth","fr":"Terre"}},
        {"tag":"text","attrs":{"x":302,"y":126,"font-size":14,"text-anchor":"middle"},"text":{"de":"Mond","en":"Moon","fr":"Lune"}}
      ]
    },
    "comet-tails": {
      caption: {"de":"Von links nach rechts passiert der Komet die Sonne. Der blaue Ionenschweif zeigt an beiden Orten von ihr weg. Der helle Staubschweif ist gekrümmt. Bahn und Schweiflängen sind schematisch.","en":"The comet passes the Sun from left to right. At both positions the blue ion tail points away from the Sun. The pale dust tail curves. The orbit and tail lengths are schematic.","fr":"La comète passe près du Soleil de gauche à droite. Aux deux positions, la queue ionique bleue pointe à l’opposé du Soleil. La queue de poussière claire est courbe. Orbite et longueurs schématiques."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 37 17.05 Q 180 202.95 323 17.05","fill":"none","stroke":"#91a2c4","stroke-dasharray":"5 5","opacity":0.65}},
        {"tag":"path","attrs":{"d":"M 61 59 L 74 59 L 74 46 M 285 46 L 298 46 L 298 59","fill":"none","stroke":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":180,"cy":55,"r":15,"fill":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 113 88 L 48 125.4 L 115 92.4 Z M 245 92.4 L 312 125.4 L 247 88 Z","fill":"#7dc9ff","opacity":0.76}},
        {"tag":"path","attrs":{"d":"M 115 88 Q 67 106 21 84 Q 64 115 114 93 Z M 243 91 Q 264 113 274 126 Q 277 112 248 88 Z","fill":"#e8c89f","opacity":0.74}},
        {"tag":"circle","attrs":{"cx":114,"cy":90.2,"r":5,"fill":"#e9f0ff"}},
        {"tag":"circle","attrs":{"cx":246,"cy":90.2,"r":5,"fill":"#e9f0ff"}},
        {"tag":"line","attrs":{"x1":39,"y1":138,"x2":57,"y2":138,"stroke":"#7dc9ff","stroke-width":3}},
        {"tag":"text","attrs":{"x":64,"y":142,"font-size":13,"text-anchor":"start"},"text":{"de":"Ionenschweif","en":"Ion tail","fr":"Queue ionique"}},
        {"tag":"line","attrs":{"x1":200,"y1":138,"x2":218,"y2":138,"stroke":"#e8c89f","stroke-width":3}},
        {"tag":"text","attrs":{"x":225,"y":142,"font-size":13,"text-anchor":"start"},"text":{"de":"Staubschweif","en":"Dust tail","fr":"Queue de poussière"}}
      ]
    },
    "mars-retrograde": {
      caption: {"de":"Links überholt die Erde Mars auf der inneren Bahn. Rechts kann seine Spur unter den Hintergrundsternen eine Schleife zeichnen. Schematisch.","en":"Left: Earth overtakes Mars along the inner orbit. Right: its apparent track among the stars can form a loop. Schematic.","fr":"À gauche, la Terre dépasse Mars sur l’orbite intérieure. À droite, sa trajectoire apparente parmi les étoiles peut dessiner une boucle. Schéma."},
      shapes: [
        {"tag":"line","attrs":{"x1":175,"y1":28,"x2":175,"y2":122,"stroke":"#91a2c4","opacity":0.45}},
        {"tag":"ellipse","attrs":{"cx":80,"cy":74,"rx":57,"ry":38,"fill":"none","stroke":"#f09678","opacity":0.7}},
        {"tag":"ellipse","attrs":{"cx":80,"cy":74,"rx":35,"ry":23,"fill":"none","stroke":"#7dc9ff","opacity":0.8}},
        {"tag":"circle","attrs":{"cx":80,"cy":74,"r":10,"fill":"#ffd36a"}},
        {"tag":"g","attrs":{"transform":"translate(113 66)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":8},
        {"tag":"g","attrs":{"transform":"translate(136 74)"},"body":"mars","radius":9},
        {"tag":"path","attrs":{"d":"M 70 46 L 63 54 L 74 55 M 55 34 L 48 43 L 60 44","fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 113 66 L 159 82","fill":"none","stroke":"#91a2c4","stroke-dasharray":"3 4"}},
        {"tag":"circle","attrs":{"cx":195,"cy":48,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":227,"cy":63,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":248,"cy":36,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":284,"cy":64,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":304,"cy":33,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":328,"cy":54,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":341,"cy":82,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":208,"cy":109,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"circle","attrs":{"cx":316,"cy":105,"r":1.8,"fill":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 194 97 C 227 96 250 88 262 66 C 279 38 243 42 239 66 C 234 87 275 111 342 83","fill":"none","stroke":"#ffd36a"}},
        {"tag":"path","attrs":{"d":"M 333 81 L 342 83 L 336 90","fill":"none","stroke":"#ffd36a"}},
        {"tag":"text","attrs":{"x":82,"y":138,"font-size":14,"text-anchor":"middle"},"text":{"de":"Umlaufbahnen","en":"Orbital paths","fr":"Orbites"}},
        {"tag":"text","attrs":{"x":258,"y":138,"font-size":14,"text-anchor":"middle"},"text":{"de":"Spur am Himmel","en":"Track in the sky","fr":"Trajet dans le ciel"}}
      ]
    },
    "stellar-absorption": {
      caption: {"de":"Im Glasprisma wird violettes Licht stärker abgelenkt als rotes. Rechts ist das Spektrum vergrößert. Die dunklen Linien sind Beispiele ohne Wellenlängenskala.","en":"The glass prism bends violet light more than red light. The enlarged spectrum on the right shows illustrative dark lines without a wavelength scale.","fr":"Le prisme de verre dévie davantage le violet que le rouge. Le spectre agrandi à droite montre des exemples de raies sombres sans échelle de longueur d’onde."},
      shapes: [
        {"tag":"line","attrs":{"x1":12,"y1":61,"x2":61,"y2":47,"stroke":"#e9f0ff","stroke-width":2}},
        {"tag":"path","attrs":{"d":"M 80 10 L 37 94 L 123 94 Z","fill":"#253d59","stroke":"#7dc9ff"}},
        {"tag":"line","attrs":{"x1":61,"y1":47,"x2":99,"y2":47,"stroke":"#e9f0ff","stroke-width":2}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":57,"stroke":"#e16762"}},
        {"tag":"rect","attrs":{"x":190,"y":51,"width":140,"height":11.2,"fill":"#e16762"}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":68,"stroke":"#f6aa5d"}},
        {"tag":"rect","attrs":{"x":190,"y":62,"width":140,"height":11.2,"fill":"#f6aa5d"}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":79,"stroke":"#eed362"}},
        {"tag":"rect","attrs":{"x":190,"y":73,"width":140,"height":11.2,"fill":"#eed362"}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":90,"stroke":"#67c486"}},
        {"tag":"rect","attrs":{"x":190,"y":84,"width":140,"height":11.2,"fill":"#67c486"}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":101,"stroke":"#35aae4"}},
        {"tag":"rect","attrs":{"x":190,"y":95,"width":140,"height":11.2,"fill":"#35aae4"}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":112,"stroke":"#5179ed"}},
        {"tag":"rect","attrs":{"x":190,"y":106,"width":140,"height":11.2,"fill":"#5179ed"}},
        {"tag":"line","attrs":{"x1":99,"y1":47,"x2":190,"y2":123,"stroke":"#7760da"}},
        {"tag":"rect","attrs":{"x":190,"y":117,"width":140,"height":11.2,"fill":"#7760da"}},
        {"tag":"rect","attrs":{"x":190,"y":59,"width":140,"height":2.5,"fill":"#071020"}},
        {"tag":"rect","attrs":{"x":190,"y":68,"width":140,"height":2.5,"fill":"#071020"}},
        {"tag":"rect","attrs":{"x":190,"y":85,"width":140,"height":2.5,"fill":"#071020"}},
        {"tag":"rect","attrs":{"x":190,"y":89,"width":140,"height":2.5,"fill":"#071020"}},
        {"tag":"rect","attrs":{"x":190,"y":108,"width":140,"height":2.5,"fill":"#071020"}},
        {"tag":"rect","attrs":{"x":190,"y":121,"width":140,"height":2.5,"fill":"#071020"}},
        {"tag":"text","attrs":{"x":80,"y":119,"text-anchor":"middle","font-size":15},"text":{"de":"Prisma","en":"Prism","fr":"Prisme"}},
        {"tag":"text","attrs":{"x":260,"y":148,"text-anchor":"middle","font-size":15},"text":{"de":"Absorptionslinien","en":"Absorption lines","fr":"Raies d’absorption"}}
      ]
    },
    "coronagraph": {
      caption: {"de":"Zwei schematische Aufnahmen desselben Sternsystems. Wird das Sternlicht unterdrückt, tritt der schwächere Begleiter hervor.","en":"Two schematic images of the same star system. Suppressing the starlight reveals the fainter companion.","fr":"Deux vues schématiques du même système. En atténuant la lumière de l’étoile, on révèle le compagnon plus faible."},
      shapes: [
        {"tag":"line","attrs":{"x1":180,"y1":23,"x2":180,"y2":120,"stroke":"#91a2c4","opacity":0.5}},
        {"tag":"circle","attrs":{"cx":78,"cy":66,"r":48,"fill":"#7d6448","opacity":0.4}},
        {"tag":"circle","attrs":{"cx":78,"cy":66,"r":34,"fill":"#c19058","opacity":0.56}},
        {"tag":"circle","attrs":{"cx":78,"cy":66,"r":21,"fill":"#ffd36a","opacity":0.8}},
        {"tag":"circle","attrs":{"cx":78,"cy":66,"r":10,"fill":"#e9f0ff"}},
        {"tag":"line","attrs":{"x1":28,"y1":66,"x2":128,"y2":66,"stroke":"#ffd36a","opacity":0.62}},
        {"tag":"line","attrs":{"x1":78,"y1":22,"x2":78,"y2":110,"stroke":"#ffd36a","opacity":0.62}},
        {"tag":"circle","attrs":{"cx":248,"cy":66,"r":19,"fill":"#10192b","stroke":"#91a2c4","stroke-dasharray":"2 4"}},
        {"tag":"circle","attrs":{"cx":283,"cy":66,"r":4,"fill":"#7dc9ff"}},
        {"tag":"path","attrs":{"d":"M 290 62 L 311 44","fill":"none","stroke":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":313,"y":40,"font-size":13,"text-anchor":"middle"},"text":{"de":"Planet","en":"Planet","fr":"Planète"}},
        {"tag":"text","attrs":{"x":83,"y":137,"font-size":14,"text-anchor":"middle"},"text":{"de":"Ohne Maske","en":"Without a mask","fr":"Sans masque"}},
        {"tag":"text","attrs":{"x":265,"y":137,"font-size":14,"text-anchor":"middle"},"text":{"de":"Mit Koronograf","en":"With a coronagraph","fr":"Avec coronographe"}}
      ]
    },
    "cosmic-wood": {
      portrait: true,
      caption: {"de":"Nanodiamanten wurden in Meteoriten nachgewiesen. Die Grafik zeigt sie stark vergrößert.","en":"Nanodiamonds have been found in meteorites. They are greatly enlarged in this diagram.","fr":"Des nanodiamants ont été trouvés dans des météorites. Ils sont fortement agrandis sur ce schéma."},
      shapes: [
        {"tag":"circle","attrs":{"cx":17,"cy":21,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":59,"cy":39,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":146,"cy":27,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":269,"cy":28,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":296,"cy":73,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":24,"cy":143,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":280,"cy":181,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":306,"cy":227,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":18,"cy":254,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":146,"cy":279,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":287,"cy":286,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":55,"cy":330,"r":1.3,"fill":"#647898"}},
        {"tag":"circle","attrs":{"cx":303,"cy":340,"r":1.3,"fill":"#647898"}},
        {"tag":"path","attrs":{"d":"M 38 116 H 146 M 174 116 H 282 M 160 110 V 123 M 38 257 H 146 M 174 257 H 282 M 160 251 V 264","fill":"none","stroke":"#344764"}},
        {"tag":"path","attrs":{"d":"M 60 59 L 72 43 L 101 40 L 116 52 L 111 70 L 87 81 L 65 73Z","fill":"#b78330","stroke":"#f1c96e"}},
        {"tag":"path","attrs":{"d":"M 72 43 L 84 58 L 101 40 M 60 59 L 84 58 L 87 81 M 84 58 L 116 52 L 111 70Z","fill":"#e5b356","stroke":"#eec577"}},
        {"tag":"path","attrs":{"d":"M -37 -5 L -24 -24 L 0 -29 L 29 -19 L 39 -1 L 25 21 L -4 28 L -28 19Z","fill":"#625c65","stroke":"#a49aa2","transform":"translate(220 59) scale(0.87)"}},
        {"tag":"path","attrs":{"d":"M -24 -24 L -12 -6 L 11 -12 L 0 -29 M -12 -6 L -26 11 L -4 28 L 1 10 L 25 21 M 11 -12 L 1 10 L 30 1 L 39 -1","fill":"none","stroke":"#8b808d","transform":"translate(220 59) scale(0.87)"}},
        {"tag":"path","attrs":{"d":"M 211 49 L 224 47 L 232 55 L 222 70 L 209 58Z","fill":"#78bde1","stroke":"#cbecff"}},
        {"tag":"path","attrs":{"d":"M 211 49 L 222 70 L 224 47 M 209 58 L 232 55","fill":"none","stroke":"#d7f0ff"}},
        {"tag":"text","attrs":{"x":88,"y":100,"font-size":15,"text-anchor":"middle"},"text":{"de":"Gold","en":"Gold","fr":"Or"}},
        {"tag":"text","attrs":{"x":223,"y":100,"font-size":15,"text-anchor":"middle"},"text":{"de":"Nanodiamanten","en":"Nanodiamonds","fr":"Nanodiamants"}},
        {"tag":"g","attrs":{"transform":"translate(81 184)"},"body":"earth","radius":39},
        {"tag":"path","attrs":{"d":"M 132 224 H 192 M 161 222 V 172 M 161 192 L 148 179 M 161 195 L 174 179","fill":"none","stroke":"#c99a69"}},
        {"tag":"path","attrs":{"d":"M 137 183 C 127 182 128 165 140 161 C 139 150 151 145 158 150 C 170 139 182 150 183 158 C 199 161 195 179 186 181 C 171 189 152 188 137 183Z","fill":"#406b56","stroke":"#83ac84"}},
        {"tag":"path","attrs":{"d":"M 161 194 V 167 M 161 181 L 151 174 M 161 185 L 175 172","fill":"none","stroke":"#b48d62"}},
        {"tag":"path","attrs":{"d":"M -38 -3 C -39 -23 -23 -35 -3 -36 C 21 -40 39 -24 40 -6 C 43 14 29 32 9 36 C -14 42 -35 29 -38 -3Z","fill":"#70452e","stroke":"#b17c54","transform":"translate(243 182) scale(1.02)"}},
        {"tag":"circle","attrs":{"cx":0,"cy":0,"r":33,"fill":"#cb975f","stroke":"#e1b380","transform":"translate(243 182) scale(1.02)"}},
        {"tag":"path","attrs":{"d":"M -27 1 C -30 -18 -14 -29 3 -28 C 21 -27 31 -14 28 1 C 27 17 10 29 -5 26 C -18 25 -27 15 -27 1Z M -21 0 C -22 -12 -10 -23 2 -22 C 15 -22 24 -12 23 0 C 22 13 10 22 -2 21 C -13 21 -20 11 -21 0Z M -15 1 C -16 -9 -7 -16 2 -16 C 12 -16 18 -8 17 0 C 16 9 8 15 0 15 C -9 15 -15 9 -15 1Z M -9 0 C -8 -9 3 -13 9 -7 C 17 3 4 14 -5 8 C -8 6 -9 3 -9 0Z M -3 1 Q 2 -5 6 0 Q 5 5 1 5 M 15 14 L 30 25","fill":"none","stroke":"#805137","transform":"translate(243 182) scale(1.02)"}},
        {"tag":"text","attrs":{"x":160,"y":244,"font-size":15,"text-anchor":"middle"},"text":{"de":"Erde · Baum · Holz","en":"Earth · Tree · Wood","fr":"Terre · Arbre · Bois"}},
        {"tag":"circle","attrs":{"cx":87,"cy":309,"r":17,"fill":"#5d4355","stroke":"#a67c95"}},
        {"tag":"path","attrs":{"d":"M 76 297 Q 82 309 99 316 M 72 310 Q 85 310 95 324","fill":"none","stroke":"#87596f"}},
        {"tag":"circle","attrs":{"cx":161,"cy":307,"r":23,"fill":"#334d6b","stroke":"#7392ab"}},
        {"tag":"path","attrs":{"d":"M 141 300 Q 162 288 181 301 M 140 312 Q 159 302 183 311 M 147 324 Q 163 316 176 323","fill":"none","stroke":"#577491"}},
        {"tag":"circle","attrs":{"cx":234,"cy":309,"r":15,"fill":"#5e544a","stroke":"#a69a84"}},
        {"tag":"path","attrs":{"d":"M 222 302 Q 233 298 244 303 M 220 314 Q 233 310 247 313","fill":"none","stroke":"#8b7b68"}},
        {"tag":"text","attrs":{"x":160,"y":355,"font-size":15,"text-anchor":"middle"},"text":{"de":"Holz auf anderen Welten?","en":"Wood on other worlds?","fr":"Du bois sur d’autres mondes ?"}}
      ]
    },
    "cosmic-carbon": {
      caption: {"de":"Das Modell zeigt die direkten Nachbarn eines Kohlenstoffatoms. Im Graphit sind es drei in derselben Schicht, im Diamant vier im Raum.","en":"The model shows the nearest neighbours of a carbon atom. In graphite there are three in one sheet. In diamond there are four in three dimensions.","fr":"Le modèle montre les voisins directs d’un atome de carbone. Dans le graphite, il en a trois dans un même feuillet. Dans le diamant, il en a quatre dans l’espace."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 118 26 V 110 M 240 26 V 110","fill":"none","stroke":"#344764"}},
        {"tag":"path","attrs":{"d":"M -38 -3 C -39 -23 -23 -35 -3 -36 C 21 -40 39 -24 40 -6 C 43 14 29 32 9 36 C -14 42 -35 29 -38 -3Z","fill":"#70452e","stroke":"#b17c54","transform":"translate(59 68) scale(0.99)"}},
        {"tag":"circle","attrs":{"cx":0,"cy":0,"r":33,"fill":"#cb975f","stroke":"#e1b380","transform":"translate(59 68) scale(0.99)"}},
        {"tag":"path","attrs":{"d":"M -27 1 C -30 -18 -14 -29 3 -28 C 21 -27 31 -14 28 1 C 27 17 10 29 -5 26 C -18 25 -27 15 -27 1Z M -21 0 C -22 -12 -10 -23 2 -22 C 15 -22 24 -12 23 0 C 22 13 10 22 -2 21 C -13 21 -20 11 -21 0Z M -15 1 C -16 -9 -7 -16 2 -16 C 12 -16 18 -8 17 0 C 16 9 8 15 0 15 C -9 15 -15 9 -15 1Z M -9 0 C -8 -9 3 -13 9 -7 C 17 3 4 14 -5 8 C -8 6 -9 3 -9 0Z M -3 1 Q 2 -5 6 0 Q 5 5 1 5 M 15 14 L 30 25","fill":"none","stroke":"#805137","transform":"translate(59 68) scale(0.99)"}},
        {"tag":"path","attrs":{"d":"M 180 70 L 152 86 M 180 70 L 208 86 M 180 70 L 180 38","fill":"none","stroke":"#c0cddd"}},
        {"tag":"circle","attrs":{"cx":180,"cy":70,"r":3.6,"fill":"#c0cddd"}},
        {"tag":"circle","attrs":{"cx":152,"cy":86,"r":3.6,"fill":"#c0cddd"}},
        {"tag":"circle","attrs":{"cx":208,"cy":86,"r":3.6,"fill":"#c0cddd"}},
        {"tag":"circle","attrs":{"cx":180,"cy":38,"r":3.6,"fill":"#c0cddd"}},
        {"tag":"path","attrs":{"d":"M 300 69 L 300 35 M 300 69 L 268 78 M 300 69 L 327 91 M 300 69 L 310 59","fill":"none","stroke":"#b8e4ff"}},
        {"tag":"circle","attrs":{"cx":300,"cy":69,"r":3.6,"fill":"#b8e4ff"}},
        {"tag":"circle","attrs":{"cx":300,"cy":35,"r":3.6,"fill":"#b8e4ff"}},
        {"tag":"circle","attrs":{"cx":268,"cy":78,"r":3.6,"fill":"#b8e4ff"}},
        {"tag":"circle","attrs":{"cx":327,"cy":91,"r":3.6,"fill":"#b8e4ff"}},
        {"tag":"circle","attrs":{"cx":310,"cy":59,"r":3.6,"fill":"#b8e4ff"}},
        {"tag":"text","attrs":{"x":59,"y":132,"font-size":15,"text-anchor":"middle"},"text":{"de":"Holz","en":"Wood","fr":"Bois"}},
        {"tag":"text","attrs":{"x":180,"y":132,"font-size":15,"text-anchor":"middle"},"text":{"de":"Graphit","en":"Graphite","fr":"Graphite"}},
        {"tag":"text","attrs":{"x":300,"y":132,"font-size":15,"text-anchor":"middle"},"text":{"de":"Diamant","en":"Diamond","fr":"Diamant"}}
      ]
    },
    "meteor-shower-radiant": {
      caption: {"de":"Links kreuzt die Erde eine Staubspur. Rechts zeigen die verlängerten Leuchtspuren zurück zum Radianten. Beide Ansichten sind schematisch.","en":"Left: Earth crosses a trail of dust. Right: tracing the meteor streaks backward leads to the radiant. Both views are schematic.","fr":"À gauche, la Terre traverse une traînée de poussière. À droite, les traces prolongées vers l’arrière convergent vers le radiant. Les deux vues sont schématiques."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 40 14 H 84 L 133 127 H 89 Z","fill":"#7f633f","opacity":0.65}},
        {"tag":"path","attrs":{"d":"M 54 22 L 99 118 M 68 20 L 114 118 M 80 29 L 121 119","fill":"none","stroke":"#ffd36a","stroke-width":3,"stroke-dasharray":"1 7"}},
        {"tag":"path","attrs":{"d":"M 22 107 Q 92 57 159 56 M 151 51 L 159 56 L 151 61","fill":"none","stroke":"#7dc9ff","stroke-width":2}},
        {"tag":"g","attrs":{"transform":"translate(88 72)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":14},
        {"tag":"text","attrs":{"x":91,"y":149,"text-anchor":"middle"},"text":{"de":"Staubspur","en":"Dust trail","fr":"Traînée de poussière"}},
        {"tag":"path","attrs":{"d":"M 179 16 V 129","stroke":"#91a2c4","opacity":0.55}},
        {"tag":"path","attrs":{"d":"M 263 70 L 235 49 M 263 70 L 278 45 M 263 70 L 299 79 M 263 70 L 249 98","fill":"none","stroke":"#91a2c4","stroke-dasharray":"3 4"}},
        {"tag":"path","attrs":{"d":"M 235 49 L 203 25 M 278 45 L 293 20 M 299 79 L 339 89 M 249 98 L 234 128","fill":"none","stroke":"#ffd36a","stroke-width":2.5}},
        {"tag":"circle","attrs":{"cx":263,"cy":70,"r":4,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":269,"y":149,"text-anchor":"middle"},"text":{"de":"Radiant","en":"Radiant","fr":"Radiant"}}
      ]
    },
    "moon-apparent-size": {
      caption: {"de":"Links ist die Mondbahn überzeichnet. Rechts stehen bei gleichem Maßstab typische Extremfälle nebeneinander. In Erdnähe kann der scheinbare Durchmesser etwa 14 % größer sein.","en":"The orbit on the left is exaggerated. The discs on the right compare typical extremes at the same scale. The apparent diameter can be about 14% larger at perigee.","fr":"L’orbite à gauche est exagérée. À droite, les disques comparent deux extrêmes typiques à la même échelle. Le diamètre apparent peut être environ 14 % plus grand au périgée."},
      shapes: [
        {"tag":"ellipse","attrs":{"cx":98,"cy":74,"rx":71,"ry":57,"fill":"none","stroke":"#91a2c4"}},
        {"tag":"path","attrs":{"d":"M 27 74 H 169","stroke":"#91a2c4","stroke-dasharray":"4 4"}},
        {"tag":"g","attrs":{"transform":"translate(140 74)","class":"knowledge-earth-unshadowed"},"body":"earth","radius":12},
        {"tag":"g","attrs":{"transform":"translate(27 74)"},"body":"moon","radius":7},
        {"tag":"g","attrs":{"transform":"translate(169 74)"},"body":"moon","radius":7},
        {"tag":"path","attrs":{"d":"M 188 16 V 139","stroke":"#91a2c4","opacity":0.55}},
        {"tag":"g","attrs":{"transform":"translate(230 74)"},"body":"moon","radius":24},
        {"tag":"g","attrs":{"transform":"translate(315 74)"},"body":"moon","radius":21},
        {"tag":"text","attrs":{"x":98,"y":150,"text-anchor":"middle"},"text":{"de":"Mondbahn","en":"Lunar orbit","fr":"Orbite lunaire"}},
        {"tag":"text","attrs":{"x":230,"y":122,"text-anchor":"middle"},"text":{"de":"Erdnähe","en":"Perigee","fr":"Périgée"}},
        {"tag":"text","attrs":{"x":315,"y":122,"text-anchor":"middle"},"text":{"de":"Erdferne","en":"Apogee","fr":"Apogée"}}
      ]
    },
    "solstice-sunset": {
      caption: {"de":"Die gelben Balken zeigen die Tageslänge. Der mittlere ist am kürzesten. Der Sonnenmittag rückt gleichzeitig zu einer späteren Uhrzeit. Die Unterschiede sind zur Verdeutlichung überzeichnet.","en":"The yellow bars represent daylight duration. The middle one is shortest. At the same time, solar noon shifts to a later clock time. Differences are exaggerated for clarity.","fr":"Les barres jaunes représentent la durée du jour. Celle du milieu est la plus courte. Le midi solaire se décale en même temps vers une heure plus tardive. Les écarts sont amplifiés."},
      shapes: [
        {"tag":"text","attrs":{"x":121,"y":20,"text-anchor":"middle","font-size":13},"text":{"de":"Aufgang","en":"Sunrise","fr":"Lever"}},
        {"tag":"text","attrs":{"x":221,"y":20,"text-anchor":"middle","font-size":13},"text":{"de":"Sonnenmittag","en":"Solar noon","fr":"Midi solaire"}},
        {"tag":"text","attrs":{"x":321,"y":20,"text-anchor":"middle","font-size":13},"text":{"de":"Untergang","en":"Sunset","fr":"Coucher"}},
        {"tag":"path","attrs":{"d":"M 117 45 H 309 M 139 83 H 317 M 146 121 H 334","stroke":"#ffd36a","stroke-width":4}},
        {"tag":"path","attrs":{"d":"M 213 45 L 228 83 L 240 121","fill":"none","stroke":"#91a2c4","stroke-dasharray":"3 4"}},
        {"tag":"path","attrs":{"d":"M 117 39 V 51 M 139 77 V 89 M 146 115 V 127 M 309 39 V 51 M 317 77 V 89 M 334 115 V 127","stroke":"#ffd36a","stroke-width":2}},
        {"tag":"circle","attrs":{"cx":213,"cy":45,"r":5,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":228,"cy":83,"r":5,"fill":"#7dc9ff"}},
        {"tag":"circle","attrs":{"cx":240,"cy":121,"r":5,"fill":"#7dc9ff"}},
        {"tag":"text","attrs":{"x":6,"y":49,"font-size":13},"text":{"de":"Davor","en":"Before","fr":"Avant"}},
        {"tag":"text","attrs":{"x":6,"y":87,"font-size":13},"text":{"de":"Sonnenwende","en":"Solstice","fr":"Solstice"}},
        {"tag":"text","attrs":{"x":6,"y":125,"font-size":13},"text":{"de":"Danach","en":"After","fr":"Après"}},
        {"tag":"path","attrs":{"d":"M 117 145 H 334 M 329 141 L 334 145 L 329 149","fill":"none","stroke":"#91a2c4"}},
        {"tag":"text","attrs":{"x":6,"y":149,"font-size":13},"text":{"de":"Uhrzeit","en":"Clock time","fr":"Heure"}}
      ]
    },
    "cosmic-iron": {
      caption: {"de":"Schematischer Vergleich eines Sterns in seiner späten Entwicklung, eines Eisenmeteoriten und des Erdinneren.","en":"Schematic comparison of a late-stage star, an iron meteorite and Earth’s interior.","fr":"Comparaison schématique d’une étoile en fin de vie, d’une météorite de fer et de l’intérieur de la Terre."},
      shapes: [
        {"tag":"path","attrs":{"d":"M 119 26 V 111 M 240 26 V 111","fill":"none","stroke":"#344764"}},
        {"tag":"circle","attrs":{"cx":60,"cy":66,"r":43,"fill":"#653645","stroke":"#9b554b"}},
        {"tag":"circle","attrs":{"cx":60,"cy":66,"r":34,"fill":"#ab5747","stroke":"#d5925f"}},
        {"tag":"circle","attrs":{"cx":60,"cy":66,"r":24,"fill":"#db8b52","stroke":"#f1ad6b"}},
        {"tag":"circle","attrs":{"cx":60,"cy":66,"r":16,"fill":"#edb573","stroke":"#ffcc8f"}},
        {"tag":"circle","attrs":{"cx":60,"cy":66,"r":8,"fill":"#ffdfaa"}},
        {"tag":"path","attrs":{"d":"M -37 -5 L -24 -24 L 0 -29 L 29 -19 L 39 -1 L 25 21 L -4 28 L -28 19Z","fill":"#625c65","stroke":"#a49aa2","transform":"translate(180 66) scale(1.03)"}},
        {"tag":"path","attrs":{"d":"M -24 -24 L -12 -6 L 11 -12 L 0 -29 M -12 -6 L -26 11 L -4 28 L 1 10 L 25 21 M 11 -12 L 1 10 L 30 1 L 39 -1","fill":"none","stroke":"#8b808d","transform":"translate(180 66) scale(1.03)"}},
        {"tag":"path","attrs":{"d":"M 151 52 L 195 78 M 148 61 L 184 86 M 168 41 L 206 65 M 161 77 L 190 49 M 170 82 L 196 56 M 180 85 L 203 63","fill":"none","stroke":"#b7adb7"}},
        {"tag":"g","attrs":{"transform":"translate(299 66)"},"body":"earth","radius":39},
        {"tag":"path","attrs":{"d":"M 299 66 L 326 38 A 39 39 0 0 1 326 94Z","fill":"#a3513f","stroke":"#d79561"}},
        {"tag":"path","attrs":{"d":"M 299 66 L 318 46 A 28 28 0 0 1 318 86Z","fill":"#dd8854"}},
        {"tag":"path","attrs":{"d":"M 299 66 L 308 57 A 13 13 0 0 1 308 75Z","fill":"#f6c880"}},
        {"tag":"text","attrs":{"x":62,"y":132,"font-size":13,"text-anchor":"middle"},"text":{"de":"Massereicher Stern","en":"Massive star","fr":"Étoile massive"}},
        {"tag":"text","attrs":{"x":180,"y":132,"font-size":15,"text-anchor":"middle"},"text":{"de":"Eisenmeteorit","en":"Iron meteorite","fr":"Météorite de fer"}},
        {"tag":"text","attrs":{"x":299,"y":132,"font-size":15,"text-anchor":"middle"},"text":{"de":"Erdkern","en":"Earth’s core","fr":"Noyau terrestre"}}
      ]
    }
  }
};

}
