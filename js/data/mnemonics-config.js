/**
 * Reviewed astronomy sayings and facts. Texts are UTF-8; original sayings retain their language.
 * Each entry provides a stable id, kind, de/en/fr texts and supporting sources.
 * ownWording marks app-authored wording; moon-quarters-fr summarizes a documented method.
 * Original references checked 2026-10-19. Extreme-object references checked 2026-11-17.
 * Solar System and astronomy diagrams added on 2026-12-03 have their own sources.
 * Regional limitations belong to the visible localized notes.
 */
window.PLANETENUHR_MNEMONICS = {
  "reviewedOn": "2026-10-19",
  "entries": [
    {
      "id": "planet-order-de",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Planeten der Reihe nach",
          "explanation": "Die Anfangsbuchstaben stehen von der Sonne aus für Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus und Neptun."
        },
        "en": {
          "title": "The planets in order",
          "explanation": "The German initials stand for Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus and Neptun, outward from the Sun.",
          "subtitle": "My father explains our night sky to me every Sunday."
        },
        "fr": {
          "title": "Les planètes dans l’ordre",
          "explanation": "Les initiales allemandes correspondent à Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus et Neptun, en s’éloignant du Soleil.",
          "subtitle": "Mon père m’explique notre ciel nocturne chaque dimanche."
        }
      },
      "sources": [
        {
          "label": "Goethe-Institut · Planeten-Merksatz",
          "url": "https://www.goethe.de/prj/dlp/dlapi/v1/index.cfm?endpoint=%2Ftlm%2Fdownload&file_ID=2161&tlm_ID=382"
        }
      ],
      "original": {
        "language": "de",
        "text": "Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel."
      }
    },
    {
      "id": "compass",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Himmelsrichtungen",
          "explanation": "N–O–S–W: Norden, Osten, Süden, Westen – im Uhrzeigersinn."
        },
        "en": {
          "title": "Compass directions",
          "explanation": "N–O–S–W are the German initials for north, east, south and west, clockwise. Osten means east.",
          "subtitle": "Never wash without soap."
        },
        "fr": {
          "title": "Les points cardinaux",
          "explanation": "N–O–S–W sont les initiales allemandes de nord, est, sud et ouest, dans le sens horaire. Osten signifie est.",
          "subtitle": "Ne jamais se laver sans savon."
        }
      },
      "sources": [
        {
          "label": "DPSG · Himmelsrichtungen",
          "url": "https://dpsg.de/sites/default/files/2021-05/zeltgefluester_2019_2.pdf"
        }
      ],
      "original": {
        "language": "de",
        "text": "Nie ohne Seife waschen."
      }
    },
    {
      "id": "moon-brackets",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Die Mondsichel lesen",
          "explanation": "Die Form ) erinnert an die zunehmende Sichel, die Form ( an die abnehmende. „Zu“ und „zunehmend“ beginnen gleich.",
          "note": "Orientierung für nördliche mittlere Breiten. Den Mond aufrecht gedacht betrachten; am Himmel kann er gekippt erscheinen."
        },
        "en": {
          "title": "Reading the lunar crescent",
          "explanation": "The shape ) suggests waxing; ( suggests waning. In German, zu and zunehmend share their opening letters.",
          "subtitle": "Closing bracket: waxing. Opening bracket: waning.",
          "note": "A guide for northern mid-latitudes. Imagine the Moon upright; it can appear tilted in the sky."
        },
        "fr": {
          "title": "Lire le croissant de Lune",
          "explanation": "La forme ) rappelle la Lune croissante, la forme ( la Lune décroissante. En allemand, zu et zunehmend commencent de la même façon.",
          "subtitle": "Parenthèse fermante : Lune croissante. Parenthèse ouvrante : Lune décroissante.",
          "note": "Repère pour les latitudes moyennes de l’hémisphère Nord. Imaginer la Lune redressée ; elle peut paraître inclinée."
        }
      },
      "sources": [
        {
          "label": "ESERO Germany · Mondphasen",
          "url": "https://esero.de/wp-interface/wp-content/uploads/Erde_Weltall_Mondphasen_Daumenkino_MOND.pdf"
        }
      ],
      "original": {
        "language": "de",
        "text": "Klammer zu: zunehmend. Klammer auf: abnehmend."
      }
    },
    {
      "id": "spectral-classes",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Sterne von heiß nach kühl",
          "explanation": "O–B–A–F–G–K–M ist die klassische Folge der Spektralklassen von heiß nach kühl. „Gibt’s“ liefert das G. Noch kühlere Klassen sind hier nicht enthalten."
        },
        "en": {
          "title": "Stars from hot to cool",
          "explanation": "O–B–A–F–G–K–M is the classical spectral sequence from hot to cool. The German word gibt’s supplies G. Still cooler classes are not included.",
          "subtitle": "Oh, all fixed stars have distinguishing features."
        },
        "fr": {
          "title": "Des étoiles chaudes aux froides",
          "explanation": "O–B–A–F–G–K–M est la suite classique des classes spectrales, du chaud au froid. Le mot allemand gibt’s donne le G. Les classes encore plus froides ne figurent pas ici.",
          "subtitle": "Oh, toutes les étoiles fixes ont des caractéristiques distinctives."
        }
      },
      "sources": [
        {
          "label": "LMU · Sternentwicklung",
          "url": "https://cms-cdn.lmu.de/media/17-physik/17-fakultaet-physik/cecilia/sternentwicklung-mit-aktivitaeten_scorza_smolla-2.pdf"
        }
      ],
      "original": {
        "language": "de",
        "text": "Oh, bei allen Fixsternen gibt’s kennzeichnende Merkmale."
      }
    },
    {
      "id": "star-colors",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Die Farbe verrät die Temperatur",
          "explanation": "Gemeint ist die Oberflächentemperatur. Die Farbe allein sagt nicht, wie groß oder insgesamt leuchtkräftig ein Stern ist."
        },
        "en": {
          "title": "Colour reveals temperature",
          "explanation": "This refers to surface temperature. Colour alone does not tell you a star’s size or total luminosity.",
          "subtitle": "Blue stars have hotter surfaces than red stars."
        },
        "fr": {
          "title": "La couleur révèle la température",
          "explanation": "Il s’agit de la température de surface. La couleur seule n’indique ni la taille ni la luminosité totale d’une étoile.",
          "subtitle": "Les étoiles bleues ont des surfaces plus chaudes que les rouges."
        }
      },
      "sources": [
        {
          "label": "NASA · Stars",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        }
      ],
      "original": {
        "language": "de",
        "text": "Blaue Sterne haben heißere Oberflächen als rote Sterne."
      },
      "ownWording": true
    },
    {
      "id": "meteor-terms",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Drei Namen für Himmelsgestein",
          "explanation": "Meteoroid heißt der kleine Körper im All. Meteor heißt die Leuchterscheinung beim Eintritt in die Atmosphäre. Ein übrig gebliebener Fund am Boden heißt Meteorit."
        },
        "en": {
          "title": "Three names for space rocks",
          "explanation": "A meteoroid is the small body in space. A meteor is the light phenomenon during atmospheric entry. Material that reaches the ground is a meteorite.",
          "subtitle": "In space a meteoroid, as a flash a meteor, on the ground a meteorite."
        },
        "fr": {
          "title": "Trois noms pour les roches spatiales",
          "explanation": "Le petit corps dans l’espace est un météoroïde. Le phénomène lumineux à l’entrée dans l’atmosphère est un météore. Un fragment arrivé au sol est une météorite.",
          "subtitle": "Dans l’espace, météoroïde ; en lumière, météore ; au sol, météorite."
        }
      },
      "sources": [
        {
          "label": "NASA · Meteors & Meteorites",
          "url": "https://science.nasa.gov/solar-system/meteors-meteorites/facts/"
        }
      ],
      "original": {
        "language": "de",
        "text": "Im All ein Meteoroid, als Leuchten ein Meteor, am Boden ein Meteorit."
      },
      "ownWording": true
    },
    {
      "id": "light-year",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Eine Strecke aus Licht",
          "explanation": "Ein Lichtjahr ist die Strecke, die Licht im Vakuum in einem Jahr zurücklegt: rund 9,46 Billionen Kilometer. Es ist eine Entfernungseinheit."
        },
        "en": {
          "title": "A distance measured with light",
          "explanation": "A light-year is the distance light travels through a vacuum in one year: about 9.46 trillion kilometres. It is a unit of distance.",
          "subtitle": "A light-year is a year’s journey."
        },
        "fr": {
          "title": "Une distance mesurée par la lumière",
          "explanation": "Une année-lumière est la distance parcourue par la lumière dans le vide en un an : environ 9 460 milliards de kilomètres. C’est une unité de distance.",
          "subtitle": "Une année-lumière est un chemin d’une année."
        }
      },
      "sources": [
        {
          "label": "NASA · Light-year",
          "url": "https://science.nasa.gov/exoplanets/what-is-a-light-year/"
        }
      ],
      "original": {
        "language": "de",
        "text": "Ein Lichtjahr ist ein Jahresweg."
      },
      "ownWording": true
    },
    {
      "id": "arcturus-spica",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Ein Wegweiser am Frühlingshimmel",
          "explanation": "Verlängere den Bogen der Deichsel des Großen Wagens bis zum hellen Arktur und dann weiter zu Spica. Besonders nützlich am Frühlingsabend in nördlichen Breiten.",
          "subtitle": "Im Bogen zu Arktur, dann weiter zu Spica."
        },
        "en": {
          "title": "A spring sky signpost",
          "explanation": "Extend the curve of the Big Dipper’s handle to bright Arcturus, then continue toward Spica. Especially useful on spring evenings at northern latitudes."
        },
        "fr": {
          "title": "Un repère du ciel de printemps",
          "explanation": "Prolonger la courbe du manche de la Grande Casserole jusqu’à Arcturus, puis vers Spica. Surtout utile les soirs de printemps aux latitudes nord.",
          "subtitle": "En arc vers Arcturus, puis filer vers Spica."
        }
      },
      "sources": [
        {
          "label": "University of Arkansas at Little Rock · Arcturus & Spica",
          "url": "https://ualr.edu/tv/2018/04/26/may-2018-feature-arc-to-arcturus/"
        }
      ],
      "original": {
        "language": "en",
        "text": "Arc to Arcturus, speed on to Spica."
      }
    },
    {
      "id": "galilean-moons",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Jupiters vier große Monde",
          "explanation": "I–E–G–C: Io, Europa, Ganymed, Callisto. Das ist die Reihenfolge der Bahnen nach wachsendem Abstand zu Jupiter, nicht ihre momentane Anordnung im Teleskop.",
          "subtitle": "Ich esse grüne Karotten."
        },
        "en": {
          "title": "Jupiter’s four large moons",
          "explanation": "I–E–G–C: Io, Europa, Ganymede, Callisto. This is their orbital order outward from Jupiter, not their momentary arrangement in a telescope."
        },
        "fr": {
          "title": "Les quatre grandes lunes de Jupiter",
          "explanation": "I–E–G–C : Io, Europe, Ganymède, Callisto. C’est l’ordre des orbites en s’éloignant de Jupiter, pas leur disposition à un instant donné au télescope.",
          "subtitle": "Je mange des carottes vertes."
        }
      },
      "sources": [
        {
          "label": "Swarthmore College · Jupiter’s Moons",
          "url": "https://astro.swarthmore.edu/astro1/labs/Astro1_S14_lab3_Jupiters_Moons_update.pdf"
        }
      ],
      "original": {
        "language": "en",
        "text": "I Eat Green Carrots."
      }
    },
    {
      "id": "moon-quarters-fr",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Erstes oder letztes Viertel?",
          "explanation": "Beim ersten Viertel ist die rechte Hälfte hell: Denke dir links einen Strich nach unten dazu – ein p. Beim letzten Viertel ist links hell: Ein Strich rechts nach oben ergibt ein d.",
          "subtitle": "p wie erstes, d wie letztes Viertel.",
          "note": "Orientierung für nördliche mittlere Breiten. Den Mond aufrecht gedacht betrachten; am Himmel kann er gekippt erscheinen."
        },
        "en": {
          "title": "First or last quarter?",
          "explanation": "At first quarter the right half is bright: imagine a stroke extending down on the left to make p. At last quarter the left half is bright: an upward stroke on the right makes d.",
          "subtitle": "p for premier (first), d for dernier (last).",
          "note": "A guide for northern mid-latitudes. Imagine the Moon upright; it can appear tilted in the sky."
        },
        "fr": {
          "title": "Premier ou dernier quartier ?",
          "explanation": "Au premier quartier, la moitié droite est éclairée : prolonger le bord gauche vers le bas pour former p. Au dernier, la moitié gauche est éclairée : prolonger le bord droit vers le haut pour former d.",
          "note": "Repère pour les latitudes moyennes de l’hémisphère Nord. Imaginer la Lune redressée ; elle peut paraître inclinée."
        }
      },
      "sources": [
        {
          "label": "Éduscol · Phases lunaires",
          "url": "https://eduscol.education.fr/document/25414/download"
        }
      ],
      "original": {
        "language": "fr",
        "text": "p comme premier, d comme dernier."
      }
    },
    {
      "id": "planet-order-fr",
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Planeten merken auf Französisch",
          "explanation": "M–V–T–M–J–S–U–N: Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune – von der Sonne nach außen. Terre ist die Erde.",
          "subtitle": "Hier bin ich ganz nass, ich bin eine Wolke."
        },
        "en": {
          "title": "Remembering planets in French",
          "explanation": "M–V–T–M–J–S–U–N: Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune, outward from the Sun. Terre means Earth.",
          "subtitle": "Here I am all wet, I am a cloud."
        },
        "fr": {
          "title": "Retenir les planètes",
          "explanation": "M–V–T–M–J–S–U–N : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune, en s’éloignant du Soleil."
        }
      },
      "sources": [
        {
          "label": "La main à la pâte · Ombres & Astronomie",
          "url": "https://metz.centres-pilotes-lamap.org/sites/default/files/document_pedago_cp/parcours-ombres-et-astronomie-version-2024_pdf_doc_peda.pdf"
        }
      ],
      "original": {
        "language": "fr",
        "text": "Me voici toute mouillée, je suis un nuage."
      }
    },
    {
      "id": "mercury-year",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Ein Merkurjahr dauert nur 88 Erdentage.",
          "explanation": "Der sonnennächste Planet umrundet die Sonne in knapp drei Erdmonaten."
        },
        "en": {
          "title": "A year on Mercury lasts just 88 Earth days.",
          "explanation": "The planet closest to the Sun completes an orbit in just under three Earth months."
        },
        "fr": {
          "title": "Une année sur Mercure dure seulement 88 jours terrestres.",
          "explanation": "La planète la plus proche du Soleil boucle son orbite en un peu moins de trois mois terrestres."
        }
      },
      "sources": [
        {
          "label": "NASA · Mercury",
          "url": "https://science.nasa.gov/mercury/facts/"
        }
      ]
    },
    {
      "id": "venus-heat",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Venus ist heißer als Merkur.",
          "explanation": "Ihre dichte, kohlendioxidreiche Atmosphäre erzeugt einen extremen Treibhauseffekt. Venus hat die heißeste Oberfläche aller Planeten unseres Sonnensystems."
        },
        "en": {
          "title": "Venus is hotter than Mercury.",
          "explanation": "Its dense, carbon-dioxide-rich atmosphere creates an extreme greenhouse effect. Venus has the hottest surface of any planet in our solar system."
        },
        "fr": {
          "title": "Vénus est plus chaude que Mercure.",
          "explanation": "Son atmosphère dense, riche en dioxyde de carbone, produit un effet de serre extrême. Sa surface est la plus chaude des planètes du Système solaire."
        }
      },
      "sources": [
        {
          "label": "NASA · Venus",
          "url": "https://science.nasa.gov/venus/venus-facts/"
        },
        {
          "label": "NASA · Mercury",
          "url": "https://science.nasa.gov/mercury/facts/"
        }
      ]
    },
    {
      "id": "venus-rotation",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Venus dreht sich langsamer um sich selbst als um die Sonne.",
          "explanation": "Eine Eigendrehung dauert rund 243 Erdentage, ein Sonnenumlauf etwa 225. Gemeint ist die Rotation gegenüber den Sternen, nicht die Zeit zwischen zwei Sonnenaufgängen."
        },
        "en": {
          "title": "Venus rotates more slowly than it orbits the Sun.",
          "explanation": "One rotation takes about 243 Earth days; one orbit takes about 225. This is rotation relative to the stars, not the interval between sunrises."
        },
        "fr": {
          "title": "Vénus tourne sur elle-même plus lentement qu’autour du Soleil.",
          "explanation": "Une rotation dure environ 243 jours terrestres, une révolution environ 225. Il s’agit de la rotation par rapport aux étoiles, pas de l’intervalle entre deux levers de Soleil."
        }
      },
      "sources": [
        {
          "label": "NASA · Venus",
          "url": "https://science.nasa.gov/venus/venus-facts/"
        }
      ]
    },
    {
      "id": "earth-life",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Die Erde ist der einzige bekannte belebte Planet.",
          "explanation": "Bislang wurde auf keinem anderen Planeten Leben nachgewiesen. Das bedeutet nicht, dass es anderswo keines gibt."
        },
        "en": {
          "title": "Earth is the only planet known to host life.",
          "explanation": "Life has not yet been confirmed on any other planet. This does not mean it cannot exist elsewhere."
        },
        "fr": {
          "title": "La Terre est la seule planète connue abritant la vie.",
          "explanation": "Aucune vie n’a encore été confirmée sur une autre planète. Cela ne signifie pas qu’elle n’existe pas ailleurs."
        }
      },
      "sources": [
        {
          "label": "NASA · Solar System",
          "url": "https://science.nasa.gov/solar-system/solar-system-facts/"
        }
      ]
    },
    {
      "id": "mars-rust",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Mars verdankt seine rote Farbe dem Rost.",
          "explanation": "Eisenhaltige Mineralien im Oberflächenmaterial sind oxidiert. Dieser rötliche Staub prägt das Aussehen des Planeten."
        },
        "en": {
          "title": "Mars gets its red colour from rust.",
          "explanation": "Iron-bearing minerals in its surface material have oxidised. This reddish dust shapes the planet’s appearance."
        },
        "fr": {
          "title": "Mars doit sa couleur rouge à la rouille.",
          "explanation": "Des minéraux contenant du fer se sont oxydés à sa surface. Cette poussière rougeâtre donne à la planète son aspect."
        }
      },
      "sources": [
        {
          "label": "NASA · Mars",
          "url": "https://science.nasa.gov/mars/facts/"
        }
      ]
    },
    {
      "id": "jupiter-size",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Jupiter ist der größte Planet unseres Sonnensystems.",
          "explanation": "Sein Durchmesser beträgt ungefähr das Elffache des Erddurchmessers."
        },
        "en": {
          "title": "Jupiter is the largest planet in our solar system.",
          "explanation": "Its diameter is about eleven times Earth’s."
        },
        "fr": {
          "title": "Jupiter est la plus grande planète du Système solaire.",
          "explanation": "Son diamètre est environ onze fois celui de la Terre."
        }
      },
      "sources": [
        {
          "label": "NASA · Jupiter",
          "url": "https://science.nasa.gov/jupiter/jupiter-facts/"
        }
      ]
    },
    {
      "id": "jupiter-spin",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Jupiter rotiert in knapp zehn Stunden.",
          "explanation": "Mit rund 9,9 Stunden pro Eigendrehung hat er die kürzeste Rotationsdauer aller Planeten unseres Sonnensystems."
        },
        "en": {
          "title": "Jupiter rotates in just under ten hours.",
          "explanation": "At about 9.9 hours per rotation, it has the shortest rotation period of any planet in our solar system."
        },
        "fr": {
          "title": "Jupiter tourne sur elle-même en moins de dix heures.",
          "explanation": "Avec environ 9,9 heures par rotation, elle a la période de rotation la plus courte des planètes du Système solaire."
        }
      },
      "sources": [
        {
          "label": "NASA · Jupiter",
          "url": "https://science.nasa.gov/jupiter/jupiter-facts/"
        }
      ]
    },
    {
      "id": "saturn-density",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Saturn hat eine geringere mittlere Dichte als Wasser.",
          "explanation": "Trotz seiner enormen Größe besteht er überwiegend aus leichten Elementen, vor allem Wasserstoff und Helium."
        },
        "en": {
          "title": "Saturn’s average density is lower than water’s.",
          "explanation": "Despite its enormous size, it consists mainly of light elements, especially hydrogen and helium."
        },
        "fr": {
          "title": "La densité moyenne de Saturne est inférieure à celle de l’eau.",
          "explanation": "Malgré sa taille immense, elle se compose surtout d’éléments légers, principalement d’hydrogène et d’hélium."
        }
      },
      "sources": [
        {
          "label": "NASA · Saturn",
          "url": "https://science.nasa.gov/saturn/facts/"
        }
      ]
    },
    {
      "id": "uranus-tilt",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Uranus rollt gewissermaßen auf der Seite um die Sonne.",
          "explanation": "Seine Rotationsachse ist um rund 98° gegenüber der Senkrechten auf seine Bahnebene geneigt. Dadurch entstehen extreme Jahreszeiten."
        },
        "en": {
          "title": "Uranus orbits the Sun almost on its side.",
          "explanation": "Its rotation axis is tilted about 98° from the perpendicular to its orbital plane. This produces extreme seasons."
        },
        "fr": {
          "title": "Uranus tourne autour du Soleil presque couchée sur le côté.",
          "explanation": "Son axe de rotation est incliné d’environ 98° par rapport à la perpendiculaire au plan de son orbite. Cela produit des saisons extrêmes."
        }
      },
      "sources": [
        {
          "label": "NASA · Uranus",
          "url": "https://science.nasa.gov/uranus/facts/"
        }
      ]
    },
    {
      "id": "neptune-year",
      "kind": "planet",
      "texts": {
        "de": {
          "title": "Ein Neptunjahr dauert rund 165 Erdenjahre.",
          "explanation": "Der äußerste der acht Planeten benötigt so lange für einen vollständigen Umlauf um die Sonne."
        },
        "en": {
          "title": "A year on Neptune lasts about 165 Earth years.",
          "explanation": "The outermost of the eight planets takes that long to complete one orbit around the Sun."
        },
        "fr": {
          "title": "Une année sur Neptune dure environ 165 années terrestres.",
          "explanation": "La plus lointaine des huit planètes met tout ce temps pour accomplir une révolution autour du Soleil."
        }
      },
      "sources": [
        {
          "label": "NASA · Neptune",
          "url": "https://science.nasa.gov/neptune/neptune-facts/"
        }
      ]
    },
    {
      "id": "sirius-brightness",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Sirius ist der hellste Stern am irdischen Nachthimmel.",
          "explanation": "Gemeint ist seine scheinbare Helligkeit von der Erde aus. Andere Sterne strahlen insgesamt mehr Energie ab, sind aber weiter entfernt."
        },
        "en": {
          "title": "Sirius is the brightest star in Earth’s night sky.",
          "explanation": "This means apparent brightness as seen from Earth. Other stars emit more energy overall but are farther away."
        },
        "fr": {
          "title": "Sirius est l’étoile la plus brillante du ciel nocturne terrestre.",
          "explanation": "Il s’agit de son éclat apparent vu de la Terre. D’autres étoiles émettent davantage d’énergie, mais sont plus éloignées."
        }
      },
      "sources": [
        {
          "label": "NASA · Sirius",
          "url": "https://science.nasa.gov/asset/hubble/the-dog-star-sirius-and-its-tiny-companion/"
        },
        {
          "label": "IAU · Canis Major",
          "url": "https://iauarchive.eso.org/public/images/detail/cma/"
        }
      ]
    },
    {
      "id": "regulus-leo",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Regulus ist der hellste Stern im Sternbild Löwe.",
          "explanation": "Er markiert das untere Ende der auffälligen Sichelfigur des Löwen. Die Aussage bezieht sich auf seine scheinbare Helligkeit."
        },
        "en": {
          "title": "Regulus is the brightest star in Leo.",
          "explanation": "It marks the lower end of Leo’s distinctive sickle pattern. This refers to its apparent brightness."
        },
        "fr": {
          "title": "Régulus est l’étoile la plus brillante du Lion.",
          "explanation": "Elle marque le bas de la figure caractéristique en faucille du Lion. Il s’agit de sa luminosité apparente."
        }
      },
      "sources": [
        {
          "label": "NASA · Regulus",
          "url": "https://science.nasa.gov/image-article/apod-1999-august-02-regulus-occulted/"
        },
        {
          "label": "IAU · Leo",
          "url": "https://iauarchive.eso.org/public/images/detail/leo/"
        }
      ]
    },
    {
      "id": "betelgeuse-supergiant",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Beteigeuze ist ein roter Überriese im Orion.",
          "explanation": "Sein Durchmesser beträgt viele Hundert Sonnendurchmesser. Er ist kein gesicherter Größenrekordhalter; der genaue Durchmesser solcher Sterne ist schwer zu bestimmen."
        },
        "en": {
          "title": "Betelgeuse is a red supergiant in Orion.",
          "explanation": "Its diameter is many hundreds of solar diameters. It is not an established size record-holder; precise diameters of such stars are difficult to measure."
        },
        "fr": {
          "title": "Bételgeuse est une supergéante rouge dans Orion.",
          "explanation": "Son diamètre représente plusieurs centaines de diamètres solaires. Ce n’est pas une détentrice établie du record de taille ; le diamètre exact de ces étoiles est difficile à mesurer."
        }
      },
      "sources": [
        {
          "label": "NASA · Betelgeuse",
          "url": "https://science.nasa.gov/universe/what-is-betelgeuse-inside-the-strange-volatile-star/"
        },
        {
          "label": "IAU · Orion",
          "url": "https://iauarchive.eso.org/public/images/detail/ori/"
        }
      ]
    },
    {
      "id": "proxima-neighbor",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Proxima Centauri ist nach der Sonne unser nächster Stern.",
          "explanation": "Ihr Licht braucht rund 4,25 Jahre bis zu uns. Dieser kleine rote Zwerg ist mit bloßem Auge nicht sichtbar."
        },
        "en": {
          "title": "Proxima Centauri is our nearest star after the Sun.",
          "explanation": "Its light takes about 4.25 years to reach us. This small red dwarf is not visible to the naked eye."
        },
        "fr": {
          "title": "Proxima du Centaure est notre étoile la plus proche après le Soleil.",
          "explanation": "Sa lumière met environ 4,25 ans à nous parvenir. Cette petite naine rouge est invisible à l’œil nu."
        }
      },
      "sources": [
        {
          "label": "NASA · Proxima Centauri",
          "url": "https://science.nasa.gov/exoplanets/other-stars-other-worlds/our-nearest-celestial-neighbor-an-exotic-3-star-system/"
        }
      ]
    },
    {
      "id": "polaris-north",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Der Polarstern zeigt ungefähr nach Norden.",
          "explanation": "Er steht nahe dem Himmelsnordpol und scheint deshalb fast an derselben Stelle zu bleiben. Er ist nicht der hellste Stern am Nachthimmel.",
          "note": "Orientierung auf der Nordhalbkugel."
        },
        "en": {
          "title": "Polaris points approximately north.",
          "explanation": "It lies near the north celestial pole, so it seems to stay almost in the same place. It is not the brightest star in the night sky.",
          "note": "A guide in the Northern Hemisphere."
        },
        "fr": {
          "title": "L’étoile Polaire indique approximativement le nord.",
          "explanation": "Proche du pôle Nord céleste, elle semble presque immobile. Ce n’est pas l’étoile la plus brillante du ciel nocturne.",
          "note": "Repère dans l’hémisphère Nord."
        }
      },
      "sources": [
        {
          "label": "NASA · Polaris",
          "url": "https://science.nasa.gov/solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it/"
        }
      ]
    },
    {
      "id": "sunlight-delay",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Wir sehen die Sonne mit rund acht Minuten Verzögerung.",
          "explanation": "Von der Sonnenoberfläche zur Erde braucht Licht im Mittel etwa 8 Minuten und 20 Sekunden. Die genaue Zeit ändert sich mit dem Erdabstand."
        },
        "en": {
          "title": "We see the Sun with a delay of about eight minutes.",
          "explanation": "Light takes about 8 minutes and 20 seconds on average from the Sun’s surface to Earth. The exact time varies with Earth’s distance."
        },
        "fr": {
          "title": "Nous voyons le Soleil avec environ huit minutes de retard.",
          "explanation": "La lumière met en moyenne environ 8 minutes et 20 secondes de la surface du Soleil à la Terre. La durée exacte varie avec la distance."
        }
      },
      "sources": [
        {
          "label": "NASA · The Sun",
          "url": "https://spaceplace.nasa.gov/all-about-the-sun/en/"
        }
      ]
    },
    {
      "id": "stellar-temperature",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Die Farbe eines Sterns verrät seine Oberflächentemperatur.",
          "explanation": "Blaue Sterne haben heißere Oberflächen als rote Sterne. Dabei ist „heißer“ keine Aussage über die Gesamtleuchtkraft."
        },
        "en": {
          "title": "A star’s colour reveals its surface temperature.",
          "explanation": "Blue stars have hotter surfaces than red stars. “Hotter” does not describe total luminosity."
        },
        "fr": {
          "title": "La couleur d’une étoile révèle sa température de surface.",
          "explanation": "Les étoiles bleues ont des surfaces plus chaudes que les rouges. « Plus chaude » ne décrit pas la luminosité totale."
        }
      },
      "sources": [
        {
          "label": "NASA · Stars",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        }
      ]
    },
    {
      "id": "sun-age",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Unsere Sonne ist etwa 4,6 Milliarden Jahre alt.",
          "explanation": "Sie befindet sich noch auf der Hauptreihe: In ihrem Kern wird Wasserstoff zu Helium verschmolzen."
        },
        "en": {
          "title": "Our Sun is about 4.6 billion years old.",
          "explanation": "It is still on the main sequence: hydrogen fuses into helium in its core."
        },
        "fr": {
          "title": "Notre Soleil a environ 4,6 milliards d’années.",
          "explanation": "Il est encore sur la séquence principale : dans son cœur, l’hydrogène fusionne en hélium."
        }
      },
      "sources": [
        {
          "label": "NASA · Sun Facts",
          "url": "https://science.nasa.gov/sun/facts/"
        }
      ]
    },
    {
      "id": "stellar-fusion",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Sterne wie unsere Sonne leuchten durch Kernfusion.",
          "explanation": "Während ihrer Hauptreihenphase verschmelzen sie im Kern Wasserstoff zu Helium. Dabei wird Energie frei."
        },
        "en": {
          "title": "Stars like our Sun shine through nuclear fusion.",
          "explanation": "During their main-sequence phase they fuse hydrogen into helium in their cores, releasing energy."
        },
        "fr": {
          "title": "Les étoiles comme le Soleil brillent grâce à la fusion nucléaire.",
          "explanation": "Pendant la séquence principale, elles fusionnent l’hydrogène en hélium dans leur cœur, ce qui libère de l’énergie."
        }
      },
      "sources": [
        {
          "label": "NASA · Star Types",
          "url": "https://science.nasa.gov/universe/stars/types/"
        }
      ]
    },
    {
      "id": "white-dwarf",
      "kind": "star",
      "texts": {
        "de": {
          "title": "Ein Weißer Zwerg kann Erdgröße und eine sonnenähnliche Masse haben.",
          "explanation": "Diese kompakten Sternreste sind außerordentlich dicht. Nach dem Abstoßen der äußeren Hülle bleibt der heiße Kern eines früheren Sterns zurück."
        },
        "en": {
          "title": "A white dwarf can be Earth-sized with a Sun-like mass.",
          "explanation": "These compact stellar remnants are extraordinarily dense. After a star sheds its outer layers, its hot core remains."
        },
        "fr": {
          "title": "Une naine blanche peut avoir la taille de la Terre et une masse proche de celle du Soleil.",
          "explanation": "Ces vestiges stellaires compacts sont extrêmement denses. Après l’éjection des couches externes d’une étoile, son cœur chaud subsiste."
        }
      },
      "sources": [
        {
          "label": "NASA · Star Types",
          "url": "https://science.nasa.gov/universe/stars/types/"
        }
      ]
    },
    {
      "id": "neutron-stars-pulsars",
      "kind": "extreme",
      "texts": {
        "de": {
          "title": "Neutronensterne und Pulsare",
          "explanation": "Ein Neutronenstern kann mehr Masse als die Sonne in eine Kugel von rund 20 Kilometern Durchmesser packen. Das ist ungefähr die Breite einer Großstadt. Bei einem Pulsar dreht sich ein gebündelter Strahl mit dem Stern. Streicht er wie ein Leuchtturm über unsere Blickrichtung, messen wir einen Puls."
        },
        "en": {
          "title": "Neutron stars and pulsars",
          "explanation": "A neutron star can hold more mass than the Sun in a sphere about 20 kilometres across, roughly the width of a large city. A pulsar’s beam turns with the star. When it sweeps across our line of sight like a lighthouse beam, we detect a pulse."
        },
        "fr": {
          "title": "Étoiles à neutrons et pulsars",
          "explanation": "Une étoile à neutrons peut concentrer davantage de masse que le Soleil dans une sphère d’environ 20 kilomètres de diamètre, soit la largeur d’une grande ville. Le faisceau d’un pulsar tourne avec l’étoile. Lorsqu’il balaie notre ligne de visée comme un phare, nous détectons une impulsion."
        }
      },
      "sources": [
        {"label": "NASA · Neutron Stars", "url": "https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html"},
        {"label": "NASA · Pulsars", "url": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-pulsars/"}
      ]
    },
    {
      "id": "black-holes",
      "kind": "extreme",
      "texts": {
        "de": {
          "title": "Schwarze Löcher",
          "explanation": "Hinter dem Ereignishorizont kann selbst Licht nicht mehr entkommen. Das Leuchten um manche Schwarze Löcher stammt von heißem Gas in der Akkretionsscheibe. Bei gleicher Masse wie die Sonne hätte der Ereignishorizont eines nicht rotierenden Schwarzen Lochs nur rund sechs Kilometer Durchmesser."
        },
        "en": {
          "title": "Black holes",
          "explanation": "Even light cannot escape from inside the event horizon. The glow around some black holes comes from hot gas in an accretion disk. A non-spinning black hole with the Sun’s mass would have an event horizon only about six kilometres across."
        },
        "fr": {
          "title": "Trous noirs",
          "explanation": "Même la lumière ne peut plus s’échapper depuis l’intérieur de l’horizon des événements. La lueur autour de certains trous noirs provient du gaz chaud de leur disque d’accrétion. Pour un trou noir sans rotation de même masse que le Soleil, l’horizon ne ferait qu’environ six kilomètres de diamètre."
        }
      },
      "sources": [
        {"label": "NASA · Anatomy of a Black Hole", "url": "https://science.nasa.gov/universe/black-holes/anatomy/"},
        {"label": "NASA · Schwarzschild Radius", "url": "https://imagine.gsfc.nasa.gov/science/objects/black_holes2.html"}
      ]
    },
    {
      "id": "supernovae",
      "kind": "extreme",
      "texts": {
        "de": {
          "title": "Supernovae",
          "explanation": "Am Ende des Lebens eines massereichen Sterns kann sein Kern kollabieren. Eine Explosion schleudert die äußeren Schichten ins All und kann kurzzeitig heller leuchten als eine ganze Galaxie. Der Auswurf verteilt unter anderem Sauerstoff und Schwefel. Das Material kann später in neue Sterne und Planeten eingehen."
        },
        "en": {
          "title": "Supernovae",
          "explanation": "At the end of a massive star’s life, its core can collapse. An explosion throws the outer layers into space and can briefly outshine an entire galaxy. The debris spreads elements including oxygen and sulfur. This material can later become part of new stars and planets."
        },
        "fr": {
          "title": "Supernovas",
          "explanation": "À la fin de la vie d’une étoile massive, son cœur peut s’effondrer. Une explosion projette ses couches externes dans l’espace et peut brièvement briller davantage qu’une galaxie entière. Les débris dispersent notamment de l’oxygène et du soufre. Cette matière pourra entrer dans la composition de nouvelles étoiles et planètes."
        }
      },
      "sources": [
        {"label": "NASA · Stellar Explosions", "url": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/"},
        {"label": "NASA · Stars in an Exoplanet World", "url": "https://science.nasa.gov/exoplanets/stars/"}
      ]
    },
    {
      "id": "gravitational-waves",
      "kind": "extreme",
      "texts": {
        "de": {
          "title": "Gravitationswellen",
          "explanation": "Wenn etwa zwei Schwarze Löcher umeinander kreisen und verschmelzen, senden sie Wellen in der Raumzeit aus. Eine vorbeiziehende Welle kann Abstände in einer Richtung strecken und quer dazu stauchen. LIGO misst mit Laserlicht Längenänderungen in zwei je vier Kilometer langen Armen, die bei typischen Signalen rund zehntausendmal kleiner als der Durchmesser eines Protons sind."
        },
        "en": {
          "title": "Gravitational waves",
          "explanation": "When two black holes spiral together and merge, they send waves through spacetime. A passing wave can stretch distances in one direction and squeeze them at right angles. LIGO uses laser light to measure length changes in two four-kilometre arms. For a typical signal these changes are about ten thousand times smaller than the width of a proton."
        },
        "fr": {
          "title": "Ondes gravitationnelles",
          "explanation": "Lorsque deux trous noirs tournent l’un autour de l’autre et fusionnent, ils émettent des ondes dans l’espace-temps. Au passage d’une onde, les distances peuvent s’allonger dans une direction et se raccourcir dans la direction perpendiculaire. LIGO mesure au laser des variations de longueur dans deux bras de quatre kilomètres. Pour un signal typique, elles sont environ dix mille fois plus petites que le diamètre d’un proton."
        }
      },
      "sources": [
        {"label": "LIGO Lab · What are Gravitational Waves?", "url": "https://www.ligo.caltech.edu/LA/page/what-are-gw"},
        {"label": "LIGO Scientific Collaboration · FAQ", "url": "https://ligo.org/faq/"}
      ]
    },
    {
      "id": "asteroid-belt",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Viel Platz zwischen Mars und Jupiter","explanation":"Die meisten bekannten Asteroiden kreisen im Hauptgürtel zwischen Mars und Jupiter. Die Brocken sind über eine riesige Region verteilt. In einer Übersicht müssen die Punkte stark vergrößert werden, damit man sie überhaupt sieht."},
        "en": {"title":"Room between Mars and Jupiter","explanation":"Most known asteroids orbit in the main belt between Mars and Jupiter. The rocks are spread across a vast region. On a diagram, their dots have to be greatly enlarged to be visible."},
        "fr": {"title":"Beaucoup d’espace entre Mars et Jupiter","explanation":"La plupart des astéroïdes connus orbitent dans la ceinture principale, entre Mars et Jupiter. Ces corps sont dispersés dans une vaste région. Sur un schéma, leurs points sont fortement agrandis pour rester visibles."}
      },
      "sources": [{"label":"NASA · Asteroid Facts","url":"https://science.nasa.gov/solar-system/asteroids/facts/"}]
    },
    {
      "id": "kirkwood-gaps",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Jupiter hinterlässt Lücken","explanation":"Bei der 3:1-Resonanz dauert ein Jupiterumlauf so lange wie drei Umläufe eines Asteroiden. Jupiters Anziehung wirkt dabei wiederholt in derselben Phase und kann die Asteroidenbahn verändern. In der Verteilung der Bahngrößen entsteht eine Kirkwood-Lücke."},
        "en": {"title":"Jupiter leaves gaps","explanation":"At the 3:1 resonance, Jupiter takes as long to orbit once as an asteroid takes to orbit three times. Jupiter’s gravity tugs repeatedly at the same orbital phase and can change the asteroid’s orbit. This leaves a Kirkwood gap in the distribution of orbit sizes."},
        "fr": {"title":"Jupiter creuse des lacunes","explanation":"À la résonance 3:1, Jupiter fait un tour pendant qu’un astéroïde en fait trois. Son attraction agit de façon répétée à la même phase et peut modifier l’orbite de l’astéroïde. Une lacune de Kirkwood apparaît dans la distribution des tailles d’orbite."}
      },
      "sources": [{"label":"NASA/JPL · Asteroid Main-Belt Distribution","url":"https://ssd.jpl.nasa.gov/diagrams/mb_hist.html"}]
    },
    {
      "id": "heliopause-boundary",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Wo der Sonnenwind an seine Grenze stößt","explanation":"Der Sonnenwind, ein Strom geladener Teilchen, formt um die Sonne die Heliosphäre. Die Heliopause trennt das Plasma des Sonnenwinds vom Plasma im interstellaren Raum."},
        "en": {"title":"Where the solar wind reaches its boundary","explanation":"The solar wind, a stream of charged particles, forms the heliosphere around the Sun. The heliopause separates solar-wind plasma from plasma in interstellar space."},
        "fr": {"title":"Où le vent solaire atteint sa limite","explanation":"Le vent solaire, un flux de particules chargées, forme l’héliosphère autour du Soleil. L’héliopause sépare le plasma du vent solaire de celui de l’espace interstellaire."}
      },
      "sources": [{"label":"NASA · Components of the Heliosphere","url":"https://science.nasa.gov/learn/heat/resource/components-of-the-heliosphere/"}]
    },
    {
      "id": "voyager-heliopause",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Zwei Voyager, zwei Grenzübertritte","explanation":"Voyager 1 überquerte die Heliopause 2012 in rund 122 astronomischen Einheiten Entfernung von der Sonne. Voyager 2 folgte 2018 in einer anderen Richtung bei rund 119 astronomischen Einheiten. Eine astronomische Einheit (AE) entspricht etwa dem mittleren Abstand Erde–Sonne."},
        "en": {"title":"Two Voyagers, two crossings","explanation":"Voyager 1 crossed the heliopause in 2012 about 122 astronomical units from the Sun. Voyager 2 crossed in another direction in 2018 at about 119 astronomical units. One astronomical unit (AU) is approximately the average Earth–Sun distance."},
        "fr": {"title":"Deux Voyager, deux franchissements","explanation":"Voyager 1 a franchi l’héliopause en 2012, à environ 122 unités astronomiques du Soleil. Voyager 2 l’a traversée dans une autre direction en 2018, à environ 119 unités astronomiques. Une unité astronomique (UA) correspond à peu près à la distance moyenne Terre–Soleil."}
      },
      "sources": [{"label":"Nature Astronomy · Voyager heliopause measurements","url":"https://www.nature.com/articles/s41550-019-0920-y"}]
    },
    {
      "id": "solar-filament",
      "kind": "star",
      "texts": {
        "de": {"title":"Ein Plasmabogen, zwei Ansichten","explanation":"Über der Sonnenoberfläche hält ein Magnetfeld dichtes, vergleichsweise kühles Plasma. Am Sonnenrand sehen wir die Struktur als Protuberanz vor dem Weltraum. Vor der hellen Sonnenscheibe kann dieselbe Struktur als dunkles Filament erscheinen."},
        "en": {"title":"One plasma arch, two views","explanation":"A magnetic field holds dense, relatively cool plasma above the Sun’s surface. At the limb, we see it as a prominence against space. Against the bright solar disk, the same structure can appear as a dark filament."},
        "fr": {"title":"Un arc de plasma, deux points de vue","explanation":"Un champ magnétique maintient un plasma dense et relativement froid au-dessus de la surface solaire. Au bord du Soleil, on voit une protubérance sur le fond du ciel. Devant le disque brillant, la même structure peut apparaître comme un filament sombre."}
      },
      "sources": [{"label":"ESA · A solar prominence hovers over the Sun","url":"https://www.esa.int/media/a-solar-prominence-hovers-over-the-sun"}]
    },
    {
      "id": "eruptive-prominence",
      "kind": "star",
      "texts": {
        "de": {"title":"Wenn ein Plasmabogen ausbricht","explanation":"Das Magnetfeld der Sonne kann eine Protuberanz wochenlang oder sogar monatelang halten. Wird die magnetische Struktur instabil, kann sich der Plasmabogen von der Sonne weg ausdehnen und Material nach außen schleudern."},
        "en": {"title":"When a plasma arch erupts","explanation":"The Sun’s magnetic field can hold a prominence for weeks or even months. When the magnetic structure becomes unstable, the plasma arch can expand away from the Sun and throw material outward."},
        "fr": {"title":"Quand un arc de plasma entre en éruption","explanation":"Le champ magnétique du Soleil peut maintenir une protubérance pendant des semaines, voire des mois. Si la structure magnétique devient instable, l’arc de plasma peut s’éloigner du Soleil et projeter de la matière vers l’extérieur."}
      },
      "sources": [{"label":"NASA · What Is a Solar Prominence?","url":"https://www.nasa.gov/image-article/what-solar-prominence/"}]
    },
    {
      "id": "moon-libration",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Warum wir mehr als die Hälfte des Mondes sehen","explanation":"Der Mond zeigt der Erde im Mittel dieselbe Seite. Durch die scheinbare Schaukelbewegung, die Libration, kommen an verschiedenen Tagen zusätzliche Gebiete am Rand in Sicht. Über längere Zeit sind von der Erde aus etwa 59 Prozent der Mondoberfläche sichtbar."},
        "en": {"title":"Why we can see more than half of the Moon","explanation":"On average, the same side of the Moon faces Earth. Its apparent wobble, called libration, brings extra areas around the edge into view on different days. Over time, about 59 percent of the Moon’s surface can be seen from Earth."},
        "fr": {"title":"Pourquoi on voit plus de la moitié de la Lune","explanation":"La Lune présente en moyenne la même face à la Terre. Son balancement apparent, la libration, dévoile selon les jours des régions près du bord. Au fil du temps, environ 59 % de la surface lunaire sont visibles depuis la Terre."}
      },
      "sources": [{"label":"NASA · Moon Viewing Tips","url":"https://science.nasa.gov/moon/viewing-tips/"}]
    },
    {
      "id": "red-lunar-eclipse",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Warum der Mond bei einer Finsternis rot wird","explanation":"Bei einer totalen Mondfinsternis steht der Mond im Kernschatten der Erde. Ein Teil des Sonnenlichts wird durch die Erdatmosphäre in den Schatten gelenkt. Die Atmosphäre streut blaues Licht stärker, daher erreicht vor allem rötliches Licht den Mond."},
        "en": {"title":"Why the Moon turns red during an eclipse","explanation":"During a total lunar eclipse, the Moon is inside Earth’s umbra. Some sunlight is bent into that shadow by Earth’s atmosphere. Blue light scatters more strongly, so mostly reddish light reaches the Moon."},
        "fr": {"title":"Pourquoi la Lune rougit pendant une éclipse","explanation":"Lors d’une éclipse totale de Lune, la Lune se trouve dans l’ombre de la Terre. L’atmosphère terrestre dévie une partie de la lumière solaire vers cette ombre. La lumière bleue est davantage diffusée, si bien que la lumière qui atteint la Lune est surtout rougeâtre."}
      },
      "sources": [{"label":"NASA · Eclipses and the Moon","url":"https://science.nasa.gov/moon/eclipses/"}]
    },
    {
      "id": "comet-tails",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Kometen haben zwei Schweife","explanation":"In Sonnennähe gibt ein Komet Gas und Staub ab. Der Sonnenwind drückt ionisiertes Gas von der Sonne weg und erzeugt den geraden Ionenschweif. Beim Staub wirken Sonnenlicht und die Bewegung der Teilchen auf ihren Bahnen zusammen. Sein Schweif ist oft gekrümmt."},
        "en": {"title":"Comets have two tails","explanation":"Near the Sun, a comet releases gas and dust. The solar wind pushes ionized gas away from the Sun, making a straight ion tail. Sunlight and the dust particles’ orbital motion shape the dust tail, which often curves."},
        "fr": {"title":"Les comètes ont deux queues","explanation":"Près du Soleil, une comète libère du gaz et de la poussière. Le vent solaire repousse le gaz ionisé loin du Soleil et forme une queue ionique droite. La lumière solaire et le mouvement orbital des grains façonnent la queue de poussière, souvent courbée."}
      },
      "sources": [{"label":"NASA · Comets, the Sun, and You","url":"https://science.nasa.gov/learning-resources/science-activation/helio-and-you-comets-the-sun-and-you/"}]
    },
    {
      "id": "mars-retrograde",
      "kind": "planet",
      "texts": {
        "de": {"title":"Warum Mars scheinbar rückwärts läuft","explanation":"Auf ihrer inneren Bahn umrundet die Erde die Sonne schneller als Mars. Beim Überholen ändert sich unsere Blickrichtung so, dass Mars vor den Hintergrundsternen vorübergehend nach Westen wandert. Seine Bahn um die Sonne ändert dabei ihren Umlaufsinn nicht."},
        "en": {"title":"Why Mars seems to move backward","explanation":"Earth orbits the Sun faster than Mars on an inner track. As Earth overtakes Mars, our line of sight changes so that Mars briefly moves westward against the background stars. Mars continues orbiting the Sun in the same direction."},
        "fr": {"title":"Pourquoi Mars semble reculer","explanation":"La Terre parcourt son orbite intérieure plus vite que Mars. En la dépassant, notre ligne de visée change et Mars semble se déplacer un temps vers l’ouest devant les étoiles de fond. Mars continue de tourner autour du Soleil dans le même sens."}
      },
      "sources": [{"label":"NASA · Retrograde Mars","url":"https://science.nasa.gov/image-article/apod-2010-june-13-retrograde-mars/"}]
    },
    {
      "id": "stellar-absorption",
      "kind": "star",
      "texts": {
        "de": {"title":"Ein Stern, mehrere Farben","explanation":"Ein Prisma zerlegt Sternlicht nach Wellenlängen. Im Spektrum erscheinen dunkle Linien, wenn Atome in kühleren Schichten bestimmte Wellenlängen absorbieren. Das Muster verrät, welche Elemente in der Sternatmosphäre vorkommen."},
        "en": {"title":"One star, many colours","explanation":"A prism separates starlight by wavelength. Dark lines appear in the spectrum when atoms in cooler layers absorb particular wavelengths. Their pattern reveals which elements are present in the star’s atmosphere."},
        "fr": {"title":"Une étoile, plusieurs couleurs","explanation":"Un prisme sépare la lumière d’une étoile selon ses longueurs d’onde. Des raies sombres apparaissent lorsque des atomes dans les couches plus froides absorbent certaines longueurs d’onde. Leur motif révèle les éléments présents dans l’atmosphère de l’étoile."}
      },
      "sources": [{"label":"NASA · Spectroscopy 101","url":"https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-types-of-spectra-and-spectroscopy/"}]
    },
    {
      "id": "meteor-shower-radiant",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Warum gibt es Sternschnuppenschauer?","explanation":"Kreuzt die Erde eine Staubspur, leuchten viele Körnchen beim Eintritt in die Atmosphäre auf. Ihre Bahnen sind fast parallel. Durch die Perspektive scheinen die Leuchtspuren aus einem Punkt zu kommen, dem Radianten. Bei den Geminiden liegt er in den Zwillingen. Die Körnchen stammen vom Asteroiden 3200 Phaethon."},
        "en": {"title":"Why do meteor showers happen?","explanation":"When Earth crosses a trail of dust, many grains glow as they enter the atmosphere. They travel on nearly parallel paths. Perspective makes the streaks appear to come from a single point, the radiant. The Geminid radiant lies in Gemini. The grains come from asteroid 3200 Phaethon."},
        "fr": {"title":"Pourquoi y a-t-il des pluies d’étoiles filantes ?","explanation":"Lorsque la Terre traverse une traînée de poussière, de nombreux grains brillent en entrant dans l’atmosphère. Leurs trajectoires sont presque parallèles. Par effet de perspective, les traînées semblent partir d’un même point, le radiant. Celui des Géminides se trouve dans les Gémeaux. Les grains proviennent de l’astéroïde 3200 Phaéton."}
      },
      "sources": [{"label":"NASA · Geminids Meteor Shower","url":"https://science.nasa.gov/solar-system/meteors-meteorites/geminids/"}]
    },
    {
      "id": "moon-apparent-size",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Warum ist der Mond manchmal größer?","explanation":"Auf seiner elliptischen Bahn kommt der Mond der Erde unterschiedlich nah. In Erdnähe (Perigäum) nimmt dieselbe Mondscheibe am Himmel einen größeren Winkel ein als in Erdferne (Apogäum). Fällt der Vollmond nahe ans Perigäum, wird er oft Supermond genannt. Ohne direkten Vergleich fällt der Größenunterschied kaum auf."},
        "en": {"title":"Why does the Moon sometimes look bigger?","explanation":"The Moon’s elliptical orbit takes it nearer to and farther from Earth. At perigee the same lunar disc covers a wider angle in the sky than it does at apogee. A full Moon near perigee is often called a supermoon. The size difference is subtle without a side-by-side comparison."},
        "fr": {"title":"Pourquoi la Lune paraît-elle parfois plus grande ?","explanation":"Sur son orbite elliptique, la Lune s’approche et s’éloigne de la Terre. Au périgée, le même disque lunaire occupe un angle plus grand dans le ciel qu’à l’apogée. Une pleine lune proche du périgée est souvent appelée super Lune. L’écart de taille est discret sans comparaison directe."}
      },
      "sources": [{"label":"NASA · Supermoons","url":"https://science.nasa.gov/moon/supermoons/"}]
    },
    {
      "id": "solstice-sunset",
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Warum liegt der früheste Sonnenuntergang vor dem kürzesten Tag?","explanation":"Zur Wintersonnenwende ist die Zeit zwischen Sonnenauf- und Sonnenuntergang am kürzesten. Rund um die Dezember-Sonnenwende wandert der wahre Sonnenmittag auf der Uhr nach hinten. Diese Verschiebung zieht Aufgang und Untergang gemeinsam mit. In mittleren nördlichen Breiten kommt der früheste Untergang deshalb vor der Sonnenwende und der späteste Aufgang danach."},
        "en": {"title":"Why does the earliest sunset come before the shortest day?","explanation":"The winter solstice has the shortest interval between sunrise and sunset. Around the December solstice, solar noon gets later by the clock, shifting both sunrise and sunset later. At mid-northern latitudes this puts the earliest sunset before the solstice and the latest sunrise after it."},
        "fr": {"title":"Pourquoi le Soleil se couche-t-il le plus tôt avant le jour le plus court ?","explanation":"Au solstice d’hiver, l’intervalle entre le lever et le coucher du Soleil est le plus court. Autour du solstice de décembre, le midi solaire se décale vers une heure plus tardive et entraîne avec lui le lever et le coucher. Aux latitudes moyennes de l’hémisphère Nord, le coucher le plus précoce précède donc le solstice et le lever le plus tardif lui succède."}
      },
      "sources": [{"label":"USNO · Sunrise and Sunset Times Near the Solstices","url":"https://aa.usno.navy.mil/faq/rs_solstices"}]
    },
    {
      "id": "coronagraph",
      "kind": "star",
      "texts": {
        "de": {"title":"Warum Teleskope manchmal einen Stern abdecken","explanation":"Ein Stern kann einen nahen Begleiter so stark überstrahlen, dass er im Teleskopbild untergeht. Ein Koronograf unterdrückt das Sternlicht. Dadurch können schwächere Strukturen sichtbar werden, etwa ein Planet oder eine Staubscheibe."},
        "en": {"title":"Why telescopes sometimes cover a star","explanation":"A star’s glare can hide a nearby companion in a telescope image. A coronagraph suppresses the star’s light. That can reveal much fainter objects, such as a planet or a dust disk."},
        "fr": {"title":"Pourquoi les télescopes masquent parfois une étoile","explanation":"L’éclat d’une étoile peut masquer un compagnon proche sur une image. Un coronographe atténue la lumière de l’étoile. Des objets plus faibles, comme une planète ou un disque de poussière, peuvent alors devenir visibles."}
      },
      "sources": [{"label":"NASA · Webb’s Scientific Instruments","url":"https://science.nasa.gov/mission/webb/science-overview/science-explainers/webbs-scientific-instruments/"}]
    },
    {
      "id": "cosmic-wood",
      "kind": "material",
      "texts": {
        "de": {"title":"Seltener als Gold?","subtitle":"Warum Holz im Universum etwas Besonderes ist","explanation":"Gold und winzige Diamanten kommen auch außerhalb der Erde vor. Holz entsteht beim Wachstum verholzender Pflanzen. Die Erde ist der einzige bekannte Himmelskörper mit Bäumen.","closing":"Was auf der Erde alltäglich ist, kann im Kosmos eine Kostbarkeit sein.","note":"Ob es anderswo Holz gibt, wissen wir nicht."},
        "en": {"title":"Rarer than gold?","subtitle":"Why wood is special in the universe","explanation":"Gold and tiny diamonds occur beyond Earth. Wood forms as woody plants grow. Earth is the only world known to have trees.","closing":"What is commonplace on Earth may be precious in the cosmos.","note":"We do not know whether wood exists elsewhere."},
        "fr": {"title":"Plus rare que l’or ?","subtitle":"Pourquoi le bois est singulier dans l’Univers","explanation":"L’or et de minuscules diamants existent hors de la Terre. Le bois se forme pendant la croissance des plantes ligneuses. La Terre est le seul astre connu où poussent des arbres.","closing":"Ce qui est ordinaire sur Terre peut être précieux dans le cosmos.","note":"On ignore si le bois existe ailleurs."}
      },
      "sources": [
        {"label":"NASA · Cosmic gold","url":"https://science.nasa.gov/universe/stars/neutron-stars/magnetars/where-does-gold-come-from-nasa-data-has-clues/"},
        {"label":"NASA · Meteoritic nanodiamonds","url":"https://ntrs.nasa.gov/citations/20030111202"},
        {"label":"NASA · Astrobiology","url":"https://astrobiology.nasa.gov/about/"}
      ]
    },
    {
      "id": "cosmic-carbon",
      "kind": "material",
      "texts": {
        "de": {"title":"Was haben Holz und Diamant gemeinsam?","subtitle":"Kohlenstoff in Bindung und Kristall","explanation":"Im Holz steckt Kohlenstoff in Verbindungen wie Zellulose. Graphit und Diamant bestehen aus Kohlenstoff. Im Graphit sind die Atome in Schichten angeordnet, im Diamanten bilden sie ein räumliches Netzwerk."},
        "en": {"title":"What do wood and diamond have in common?","subtitle":"Carbon in compounds and crystals","explanation":"Wood contains carbon in compounds such as cellulose. Graphite and diamond consist of carbon. In graphite the atoms form layers, while in diamond they form a three-dimensional network."},
        "fr": {"title":"Quel point commun entre le bois et le diamant ?","subtitle":"Le carbone dans les composés et les cristaux","explanation":"Dans le bois, le carbone entre dans la composition de substances comme la cellulose. Le graphite et le diamant sont faits de carbone. Dans le graphite, les atomes forment des couches. Dans le diamant, ils forment un réseau tridimensionnel."}
      },
      "sources": [
        {"label":"NIH PubChem · Carbon","url":"https://pubchem.ncbi.nlm.nih.gov/element/Carbon"},
        {"label":"NIH PubChem · Cellulose","url":"https://pubchem.ncbi.nlm.nih.gov/compound/Cellulose"},
        {"label":"IUPAC · Diamond","url":"https://goldbook.iupac.org/terms/view/D01671"}
      ]
    },
    {
      "id": "cosmic-iron",
      "kind": "material",
      "texts": {
        "de": {"title":"Vom Stern in den Erdkern?","subtitle":"Eisen im Kosmos","explanation":"In massereichen Sternen entstehen gegen Ende ihres Lebens Atomkerne der Eisengruppe. Viele Eisenmeteoriten sind Bruchstücke der Metallkerne kleiner Himmelskörper. Auch der Erdkern besteht überwiegend aus Eisen."},
        "en": {"title":"From a star to Earth’s core?","subtitle":"Iron in the cosmos","explanation":"Massive stars produce iron-group nuclei late in their lives. Many iron meteorites are fragments of small bodies’ metallic cores. Earth’s core is also mostly iron."},
        "fr": {"title":"D’une étoile au noyau terrestre ?","subtitle":"Le fer dans le cosmos","explanation":"En fin de vie, les étoiles massives produisent des noyaux du groupe du fer. De nombreuses météorites de fer sont des fragments de noyaux métalliques de petits astres. Le noyau terrestre est lui aussi principalement composé de fer."}
      },
      "sources": [
        {"label":"NASA · Massive stars","url":"https://science.nasa.gov/exoplanets/stars/"},
        {"label":"Lunar and Planetary Institute · Meteorite origins","url":"https://www.lpi.usra.edu/science/kring/epo_web/meteorites/origin.html"},
        {"label":"NASA · Earth facts","url":"https://science.nasa.gov/earth/facts/"}
      ]
    }
  ]
};
