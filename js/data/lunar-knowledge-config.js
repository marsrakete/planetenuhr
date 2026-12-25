/** Lunar coordinates, sources and static diagrams. North and east are positive. */
window.PLANETENUHR_LUNAR_KNOWLEDGE = {
  "reviewedOn": "2026-12-25",
  "craters": [
    {
      "name": "Tycho",
      "lat": -43.3,
      "lon": -11.2,
      "diameter": 85
    },
    {
      "name": "Copernicus",
      "lat": 9.6,
      "lon": -20.1,
      "diameter": 96
    },
    {
      "name": "Plato",
      "lat": 51.6,
      "lon": -9.4,
      "diameter": 101
    },
    {
      "name": "Clavius",
      "lat": -58.6,
      "lon": -14.7,
      "diameter": 231
    },
    {
      "name": "Aristarchus",
      "lat": 23.7,
      "lon": -47.5,
      "diameter": 40
    },
    {
      "name": "Kepler",
      "lat": 8.1,
      "lon": -38,
      "diameter": 29
    }
  ],
  "apollo": [
    {
      "name": "Apollo 11",
      "year": 1969,
      "lat": 0.67416,
      "lon": 23.47314
    },
    {
      "name": "Apollo 12",
      "year": 1969,
      "lat": -3.0128,
      "lon": -23.4219
    },
    {
      "name": "Apollo 14",
      "year": 1971,
      "lat": -3.64589,
      "lon": -17.47194
    },
    {
      "name": "Apollo 15",
      "year": 1971,
      "lat": 26.13239,
      "lon": 3.6333
    },
    {
      "name": "Apollo 16",
      "year": 1972,
      "lat": -8.9734,
      "lon": 15.5011
    },
    {
      "name": "Apollo 17",
      "year": 1972,
      "lat": 20.1911,
      "lon": 30.7723
    }
  ],
  "robots": [
    {
      "name": "Luna 9",
      "year": 1966,
      "lat": 7.13,
      "lon": -64.37,
      "type": "landing",
      "approximate": true
    },
    {
      "name": "Surveyor 3",
      "year": 1967,
      "lat": -3.0162,
      "lon": -23.418,
      "type": "landing"
    },
    {
      "name": "Luna 16",
      "year": 1970,
      "lat": -0.5137,
      "lon": 56.3638,
      "type": "sample"
    },
    {
      "name": "Chang’e 3",
      "year": 2013,
      "lat": 44.1214,
      "lon": -19.5117,
      "type": "landing"
    },
    {
      "name": "Chang’e 4",
      "year": 2019,
      "lat": -45.4561,
      "lon": 177.5885,
      "type": "landing"
    },
    {
      "name": "LCROSS / Centaur",
      "year": 2009,
      "lat": -84.6796,
      "lon": -48.7093,
      "type": "impact"
    }
  ],
  "labels": {
    "near": {
      "de": "Vorderseite · Norden oben",
      "en": "Near side · north up",
      "fr": "Face visible · nord en haut"
    },
    "far": {
      "de": "Rückseite · Norden oben",
      "en": "Far side · north up",
      "fr": "Face cachée · nord en haut"
    },
    "landing": {
      "de": "Weiche Landung",
      "en": "Soft landing",
      "fr": "Alunissage en douceur"
    },
    "sample": {
      "de": "Probenrückführung",
      "en": "Sample return",
      "fr": "Retour d’échantillons"
    },
    "impact": {
      "de": "Gezielter Einschlag",
      "en": "Deliberate impact",
      "fr": "Impact volontaire"
    },
    "select": {
      "de": "Ort hervorheben",
      "en": "Highlight location",
      "fr": "Mettre le lieu en évidence"
    },
    "mapNote": {
      "de": "Orthografisch · Ost rechts · Symbole vergrößert",
      "en": "Orthographic · east right · enlarged symbols",
      "fr": "Orthographique · est à droite · symboles agrandis"
    }
  },
  "concepts": {
    "moon-south-pole": {
      "viewBox": "0 0 360 290",
      "caption": {
        "de": "Schnitt durch einen polnahen Krater. Sonnenwinkel, Breite und Tiefe sind schematisch. Dauerhafter Schatten ist keine Garantie für gewinnbares Eis.",
        "en": "Section through a polar crater. Sun angle, width and depth are schematic. Permanent shadow does not guarantee recoverable ice.",
        "fr": "Coupe d’un cratère polaire, angles et dimensions schématiques. L’ombre permanente ne garantit pas de glace exploitable."
      },
      "shapes": [
        {
          "tag": "path",
          "attrs": {
            "d": "M 10 126 L 72 102 L 108 188 L 238 188 L 278 101 L 350 125 L 350 224 L 10 224 Z",
            "fill": "#68768b",
            "stroke": "#8e9bad"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 108 188 L 238 188 L 278 101 L 205 156 L 132 162 Z",
            "fill": "#17243b",
            "stroke": "none"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 12 65 L 295 72 l -8 -4 m 8 4 l -8 3",
            "stroke": "#ffd36a",
            "fill": "none"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 12 80 L 295 87 l -8 -4 m 8 4 l -8 3",
            "stroke": "#ffd36a",
            "fill": "none"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 12 95 L 295 102 l -8 -4 m 8 4 l -8 3",
            "stroke": "#ffd36a",
            "fill": "none"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 20,
            "y": 30,
            "font-size": 15
          },
          "text": {
            "de": "Sonne am Horizont",
            "en": "Sun near the horizon",
            "fr": "Soleil près de l’horizon"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 22,
            "y": 249,
            "font-size": 13
          },
          "text": {
            "de": "Shackleton · etwa 21 km breit",
            "en": "Shackleton · about 21 km across",
            "fr": "Shackleton · environ 21 km de large"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 118,
            "y": 181,
            "font-size": 10
          },
          "text": {
            "de": "Dauerschatten",
            "en": "Permanent shadow",
            "fr": "Ombre permanente"
          }
        }
      ]
    },
    "moon-water-ice": {
      "viewBox": "0 0 360 398",
      "caption": {
        "de": "Mögliche Nutzungskette. Jeder Schritt benötigt Technik und Energie. Eisnachweis und betriebsfähige Förderung sind unterschiedliche Aussagen.",
        "en": "Possible processing chain. Every step needs technology and energy. Detecting ice does not establish operational extraction.",
        "fr": "Chaîne possible. Chaque étape demande technologie et énergie. Détecter de la glace ne prouve pas une extraction opérationnelle."
      },
      "shapes": [
        {
          "tag": "rect",
          "attrs": {
            "x": 12,
            "y": 16,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 81,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#7dc9ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 30,
            "cy": 34,
            "r": 10,
            "fill": "#7dc9ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 30,
            "y": 38,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "1"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 68 96 l 17 -30 l 13 17 l 11 -9 l 13 22 Z",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 79,
            "cy": 102,
            "r": 2,
            "fill": "#7dc9ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 94,
            "cy": 102,
            "r": 2,
            "fill": "#7dc9ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 108,
            "cy": 102,
            "r": 2,
            "fill": "#7dc9ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 141,
            "font-size": 12
          },
          "text": {
            "de": "Eis",
            "en": "Locate",
            "fr": "Repérer"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 156,
            "font-size": 12
          },
          "text": {
            "de": "erkunden",
            "en": "ice",
            "fr": "la glace"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 188,
            "y": 16,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 81,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#7dc9ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 206,
            "cy": 34,
            "r": 10,
            "fill": "#7dc9ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 206,
            "y": 38,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "2"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 245 64 v 34 q 23 14 46 0 v -34 M 243 64 h 50",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 257 87 l 5 -10 l 7 11 l 9 -15",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 256 56 q -6 -7 0 -12 M 268 56 q -6 -7 0 -12 M 280 56 q -6 -7 0 -12",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 141,
            "font-size": 12
          },
          "text": {
            "de": "Abbauen und",
            "en": "Excavate",
            "fr": "Extraire"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 156,
            "font-size": 12
          },
          "text": {
            "de": "erwärmen",
            "en": "and heat",
            "fr": "et chauffer"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 188,
            "y": 212,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 277,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#7dc9ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 206,
            "cy": 230,
            "r": 10,
            "fill": "#7dc9ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 206,
            "y": 234,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "3"
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 250,
            "y": 253,
            "width": 36,
            "height": 51,
            "rx": 8,
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 255 288 q 13 -7 26 0",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 263 253 v -8 h 10 v 8",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 337,
            "font-size": 12
          },
          "text": {
            "de": "Reinigen und",
            "en": "Purify",
            "fr": "Purifier"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 352,
            "font-size": 12
          },
          "text": {
            "de": "speichern",
            "en": "and store",
            "fr": "et stocker"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 12,
            "y": 212,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 277,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#7dc9ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 30,
            "cy": 230,
            "r": 10,
            "fill": "#7dc9ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 30,
            "y": 234,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "4"
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 273,
            "r": 10,
            "fill": "#7dc9ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 73,
            "cy": 290,
            "r": 6,
            "fill": "#7dc9ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 111,
            "cy": 290,
            "r": 6,
            "fill": "#7dc9ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 83 277 l -6 9 M 101 277 l 6 9",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 92,
            "y": 309,
            "font-size": 13,
            "text-anchor": "middle"
          },
          "text": "H₂O"
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 337,
            "font-size": 12
          },
          "text": {
            "de": "Wasser nutzen",
            "en": "Use /",
            "fr": "Utiliser /"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 352,
            "font-size": 12
          },
          "text": {
            "de": "/ spalten",
            "en": "split water",
            "fr": "séparer l’eau"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 175 100 h 10 l -4 -4 m 4 4 l -4 4",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 1.5
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 268 191 v 15 l -4 -4 m 4 4 l 4 -4",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 1.5
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 185 297 h -10 l 4 -4 m -4 4 l 4 4",
            "fill": "none",
            "stroke": "#7dc9ff",
            "stroke-width": 1.5
          }
        }
      ]
    },
    "moon-regolith": {
      "viewBox": "0 0 360 290",
      "caption": {
        "de": "Vergrößerter Konzeptschnitt. Regolith enthält viele Korngrößen. Die Grafik stellt keine allgemeingültige Schichtenfolge dar.",
        "en": "Enlarged conceptual section. Regolith contains many grain sizes; this is not a universal sequence of layers.",
        "fr": "Coupe conceptuelle agrandie. Plusieurs granulométries, sans succession universelle de couches."
      },
      "shapes": [
        {
          "tag": "path",
          "attrs": {
            "d": "M 15 71 L 70 63 L 111 75 L 178 65 L 242 73 L 345 61 V 205 H 15 Z",
            "fill": "#66758b",
            "stroke": "#8e9bad"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 25 84 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 78 121 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 131 158 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 184 100 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 237 137 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 290 174 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 40 116 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 93 153 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 146 95 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 199 132 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 252 169 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 305 111 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 55 148 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 108 90 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 161 127 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 214 164 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 267 106 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 320 143 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 70 85 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 123 122 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 176 159 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 229 101 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 282 138 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 32 175 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 85 117 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 138 154 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 191 96 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 244 133 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 297 170 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 47 112 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 100 149 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 153 91 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 206 128 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 259 165 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 312 107 l 8 -5 l 7 11 l -11 4 Z",
            "fill": "#b9c1cd",
            "stroke": "#e0e5ed",
            "stroke-width": 0.7
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 15,
            "y": 205,
            "width": 330,
            "height": 35,
            "fill": "#39475d",
            "stroke": "#8e9bad"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 20,
            "y": 35,
            "font-size": 14
          },
          "text": {
            "de": "Einschläge zerkleinern Gestein",
            "en": "Impacts fragment rock",
            "fr": "Les impacts fragmentent la roche"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 32,
            "y": 228,
            "font-size": 13
          },
          "text": {
            "de": "Fester Untergrund",
            "en": "Solid bedrock",
            "fr": "Substrat rocheux"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 22,
            "y": 265,
            "font-size": 12
          },
          "text": {
            "de": "Blöcke · Splitter · Glas · Staub",
            "en": "Blocks · fragments · glass · dust",
            "fr": "Blocs · fragments · verre · poussière"
          }
        }
      ]
    },
    "moon-habitat": {
      "viewBox": "0 0 360 290",
      "caption": {
        "de": "Konzept eines geschützten Habitats. Abdeckung und druckdichte Hülle sind verschiedene Bauteile. Keine maßstäbliche oder nachgewiesen sichere Schichtdicke.",
        "en": "Habitat concept. Cover and pressure vessel are distinct structures. No scale or validated safe covering thickness is implied.",
        "fr": "Concept d’habitat. Couverture et enceinte pressurisée sont distinctes. Aucune épaisseur protectrice validée n’est indiquée."
      },
      "shapes": [
        {
          "tag": "path",
          "attrs": {
            "d": "M 10 213 L 53 187 Q 180 9 307 187 L 350 213 V 246 H 10 Z",
            "fill": "#728096",
            "stroke": "#8e9bad"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 86 215 V 165 Q 180 56 274 165 V 215 Z",
            "fill": "#16243b",
            "stroke": "#7dc9ff",
            "stroke-width": 3
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 274,
            "y": 176,
            "width": 52,
            "height": 39,
            "fill": "#33465f",
            "stroke": "#7dc9ff"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 106,
            "y": 183,
            "width": 44,
            "height": 30,
            "fill": "#63758f",
            "stroke": "#7dc9ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 20,
            "y": 29,
            "font-size": 15
          },
          "text": {
            "de": "Abdeckung aus Regolith",
            "en": "Regolith cover",
            "fr": "Couverture de régolithe"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 113,
            "y": 169,
            "font-size": 12
          },
          "text": {
            "de": "Druckhülle",
            "en": "Pressure shell",
            "fr": "Enceinte pressurisée"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 279,
            "y": 167,
            "font-size": 11
          },
          "text": {
            "de": "Schleuse",
            "en": "Airlock",
            "fr": "Sas"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 25,
            "y": 271,
            "font-size": 12
          },
          "text": {
            "de": "Schutz · Tragwerk · Lebenserhaltung",
            "en": "Shielding · structure · life support",
            "fr": "Protection · structure · survie"
          }
        }
      ]
    },
    "moon-oxygen": {
      "viewBox": "0 0 360 398",
      "caption": {
        "de": "Laborprinzip der Sauerstoffgewinnung. Sauerstoff ist in Mineralen gebunden; metallhaltige Produkte brauchen weitere Verarbeitung.",
        "en": "Laboratory principle. Oxygen is bound in minerals; metal-bearing products need further processing.",
        "fr": "Principe de laboratoire. L’oxygène est lié aux minéraux ; les produits métalliques demandent encore un traitement."
      },
      "shapes": [
        {
          "tag": "rect",
          "attrs": {
            "x": 12,
            "y": 16,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 81,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#ffd36a",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 30,
            "cy": 34,
            "r": 10,
            "fill": "#ffd36a"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 30,
            "y": 38,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "1"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 68 97 l 8 -28 l 18 -5 l 17 20 l -9 16 Z",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 76 69 l 15 16 l 16 -1 M 91 85 l -7 17",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 141,
            "font-size": 12
          },
          "text": {
            "de": "Regolith",
            "en": "Prepare",
            "fr": "Préparer le"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 156,
            "font-size": 12
          },
          "text": {
            "de": "vorbereiten",
            "en": "regolith",
            "fr": "régolithe"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 188,
            "y": 16,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 81,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#ffd36a",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 206,
            "cy": 34,
            "r": 10,
            "fill": "#ffd36a"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 206,
            "y": 38,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "2"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 245 64 v 34 q 23 14 46 0 v -34 M 243 64 h 50",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 257 52 v 35 M 279 52 v 35 M 251 52 h 12 M 273 52 h 12",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 2
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 271,
            "cy": 77,
            "r": 2,
            "fill": "#ffd36a",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 271,
            "cy": 87,
            "r": 2,
            "fill": "#ffd36a",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 271,
            "cy": 97,
            "r": 2,
            "fill": "#ffd36a",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 141,
            "font-size": 12
          },
          "text": {
            "de": "Energie +",
            "en": "Energy +",
            "fr": "Énergie +"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 156,
            "font-size": 12
          },
          "text": {
            "de": "Elektrolyse",
            "en": "electrolysis",
            "fr": "électrolyse"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 188,
            "y": 212,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 277,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#ffd36a",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 206,
            "cy": 230,
            "r": 10,
            "fill": "#ffd36a"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 206,
            "y": 234,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "3"
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 256,
            "cy": 277,
            "r": 13,
            "fill": "#ffd36a",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 280,
            "cy": 277,
            "r": 13,
            "fill": "#ffd36a",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 268,
            "y": 308,
            "font-size": 14,
            "text-anchor": "middle"
          },
          "text": "O₂"
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 337,
            "font-size": 12
          },
          "text": {
            "de": "O₂ sammeln",
            "en": "Collect and",
            "fr": "Recueillir et"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 352,
            "font-size": 12
          },
          "text": {
            "de": "und reinigen",
            "en": "purify O₂",
            "fr": "purifier O₂"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 12,
            "y": 212,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 277,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#ffd36a",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 30,
            "cy": 230,
            "r": 10,
            "fill": "#ffd36a"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 30,
            "y": 234,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "4"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 66 294 h 52 l -7 -12 h -38 Z M 74 278 h 36 l -7 -12 h -22 Z",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 2
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 92 254 v -10 M 72 260 l -7 -7 M 112 260 l 7 -7",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 337,
            "font-size": 12
          },
          "text": {
            "de": "Metalle",
            "en": "Process metal",
            "fr": "Transformer"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 352,
            "font-size": 12
          },
          "text": {
            "de": "weiterverarbeiten",
            "en": "products",
            "fr": "les métaux"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 175 100 h 10 l -4 -4 m 4 4 l -4 4",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 1.5
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 268 191 v 15 l -4 -4 m 4 4 l 4 -4",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 1.5
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 185 297 h -10 l 4 -4 m -4 4 l 4 4",
            "fill": "none",
            "stroke": "#ffd36a",
            "stroke-width": 1.5
          }
        }
      ]
    },
    "moon-helium3": {
      "viewBox": "0 0 360 398",
      "caption": {
        "de": "Helium-3. Vier offene Hürden zwischen einem Isotop im Regolith und nutzbarem Strom. Keine bestehende Produktionskette.",
        "en": "Helium-3. Four unresolved hurdles between an isotope in regolith and usable electricity. No operating production chain.",
        "fr": "Hélium-3. Quatre obstacles entre un isotope du régolithe et de l’électricité utilisable. Aucune chaîne existante."
      },
      "shapes": [
        {
          "tag": "rect",
          "attrs": {
            "x": 12,
            "y": 16,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 81,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#c7b1ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 30,
            "cy": 34,
            "r": 10,
            "fill": "#c7b1ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 30,
            "y": 38,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "1"
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 78,
            "cy": 81,
            "r": 12,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 94 65 l 20 -5 M 97 81 h 20 M 94 97 l 20 5",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 114,
            "cy": 68,
            "r": 2,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 114,
            "cy": 81,
            "r": 2,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 114,
            "cy": 94,
            "r": 2,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 141,
            "font-size": 12
          },
          "text": {
            "de": "Vorkommen",
            "en": "Survey",
            "fr": "Prospecter"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 156,
            "font-size": 12
          },
          "text": {
            "de": "erkunden ?",
            "en": "deposits ?",
            "fr": "le sol ?"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 188,
            "y": 16,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 81,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#c7b1ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 206,
            "cy": 34,
            "r": 10,
            "fill": "#c7b1ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 206,
            "y": 38,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "2"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 245 64 v 34 q 23 14 46 0 v -34 M 243 64 h 50",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 256,
            "cy": 90,
            "r": 4,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 90,
            "r": 4,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 280,
            "cy": 90,
            "r": 4,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 240 107 h 56",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 141,
            "font-size": 12
          },
          "text": {
            "de": "Gewinnen und",
            "en": "Extract and",
            "fr": "Extraire et"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 156,
            "font-size": 12
          },
          "text": {
            "de": "trennen ?",
            "en": "separate ?",
            "fr": "séparer ?"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 188,
            "y": 212,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 277,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#c7b1ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 206,
            "cy": 230,
            "r": 10,
            "fill": "#c7b1ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 206,
            "y": 234,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "3"
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 268 249 q -20 17 -11 40 h 22 q 9 -23 -11 -40 Z",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 268,
            "cy": 270,
            "r": 5,
            "fill": "#c7b1ff",
            "stroke": "#152743",
            "stroke-width": 1
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 258 284 l -11 15 l 14 -6 M 278 284 l 11 15 l -14 -6 M 263 296 l 5 12 l 5 -12",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 337,
            "font-size": 12
          },
          "text": {
            "de": "Energie und",
            "en": "Energy and",
            "fr": "Énergie et"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 200,
            "y": 352,
            "font-size": 12
          },
          "text": {
            "de": "Transport ?",
            "en": "transport ?",
            "fr": "transport ?"
          }
        },
        {
          "tag": "rect",
          "attrs": {
            "x": 12,
            "y": 212,
            "width": 160,
            "height": 170,
            "rx": 14,
            "fill": "#17283f",
            "stroke": "#3d5270",
            "stroke-width": 1
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 92,
            "cy": 277,
            "r": 37,
            "fill": "#253c56",
            "stroke": "#c7b1ff",
            "stroke-width": 0.8
          }
        },
        {
          "tag": "circle",
          "attrs": {
            "cx": 30,
            "cy": 230,
            "r": 10,
            "fill": "#c7b1ff"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 30,
            "y": 234,
            "font-size": 11,
            "text-anchor": "middle",
            "fill": "#112139"
          },
          "text": "4"
        },
        {
          "tag": "ellipse",
          "attrs": {
            "cx": 92,
            "cy": 277,
            "rx": 26,
            "ry": 19,
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 3
          }
        },
        {
          "tag": "ellipse",
          "attrs": {
            "cx": 92,
            "cy": 277,
            "rx": 15,
            "ry": 10,
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 1
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 76 293 v 9 M 108 293 v 9",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 2
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 92,
            "y": 282,
            "font-size": 18,
            "text-anchor": "middle"
          },
          "text": "?"
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 337,
            "font-size": 12
          },
          "text": {
            "de": "Fusionskraftwerk",
            "en": "Fusion power",
            "fr": "Centrale"
          }
        },
        {
          "tag": "text",
          "attrs": {
            "x": 24,
            "y": 352,
            "font-size": 12
          },
          "text": {
            "de": "?",
            "en": "plant ?",
            "fr": "de fusion ?"
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 175 100 h 10 l -4 -4 m 4 4 l -4 4",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 1.5
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 268 191 v 15 l -4 -4 m 4 4 l 4 -4",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 1.5
          }
        },
        {
          "tag": "path",
          "attrs": {
            "d": "M 185 297 h -10 l 4 -4 m -4 4 l 4 4",
            "fill": "none",
            "stroke": "#c7b1ff",
            "stroke-width": 1.5
          }
        }
      ]
    }
  },
  "mapCaptions": {
    "moon-craters": {
      "de": "Sechs markante Krater auf dem SVG-Mond der Planetenuhr. Die Durchmesser sind gerundet und die Ortsmarkierungen vergrößert.",
      "en": "Six prominent craters on the Planetenuhr SVG Moon. Diameters are rounded and location markers enlarged.",
      "fr": "Six cratères remarquables sur la Lune SVG de Planetenuhr. Diamètres arrondis et repères agrandis."
    },
    "moon-apollo-sites": {
      "de": "Alle sechs Apollo-Landeplätze liegen auf der erdzugewandten Seite. Die Nummern folgen der zeitlichen Reihenfolge der Landungen.",
      "en": "All six Apollo landing sites are on the side facing Earth. Numbers follow the chronological order of the landings.",
      "fr": "Les six sites Apollo sont sur la face tournée vers la Terre. Les numéros suivent l’ordre chronologique des alunissages."
    },
    "moon-robot-sites": {
      "de": "Historische Auswahl. Kreis = weiche Landung, Quadrat = Probenrückführung, Kreuz = gezielter Einschlag. Zwei Ansichten mit 0° und 180° Zentralmeridian. Luna 9 nur ungefähr.",
      "en": "Historical selection. Circle = soft landing, square = sample return, cross = deliberate impact. Views centred on 0° and 180° longitude. Luna 9 is approximate.",
      "fr": "Sélection historique. Cercle = alunissage, carré = retour d’échantillons, croix = impact volontaire. Vues centrées à 0° et 180°. Luna 9 approximative."
    }
  },
  "sources": {
    "moon-craters": [
      {"label":"USGS · Tycho","url":"https://planetarynames.wr.usgs.gov/Feature/6163"},
      {"label":"USGS · Copernicus","url":"https://planetarynames.wr.usgs.gov/Feature/1296"},
      {"label":"USGS · Plato","url":"https://planetarynames.wr.usgs.gov/Feature/4757"},
      {"label":"USGS · Clavius","url":"https://planetarynames.wr.usgs.gov/Feature/1236"},
      {"label":"USGS · Aristarchus","url":"https://planetarynames.wr.usgs.gov/Feature/380"},
      {"label":"USGS · Kepler","url":"https://planetarynames.wr.usgs.gov/Feature/2990"},
      {
        "label": "USGS · Lunar nomenclature (KMZ)",
        "url": "https://asc-planetarynames-data.s3.us-west-2.amazonaws.com/MOON_nomenclature_center_pts.kmz"
      },
      {
        "label": "NASA · Observing the Moon",
        "url": "https://science.nasa.gov/moon/viewing-tips/"
      }
    ],
    "moon-apollo-sites": [
      {
        "label": "NASA · Apollo landing coordinates",
        "url": "https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_sites.html"
      },
      {
        "label": "NASA · Apollo landings",
        "url": "https://nssdc.gsfc.nasa.gov/planetary/lunar/apolloland.html"
      }
    ],
    "moon-robot-sites": [
      {
        "label": "NASA · Lunar spacecraft locations",
        "url": "https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html"
      },
      {
        "label": "NASA · LCROSS",
        "url": "https://science.nasa.gov/mission/lcross/"
      }
    ],
    "moon-south-pole": [
      {
        "label": "NASA · Shackleton",
        "url": "https://science.nasa.gov/resource/shackleton-craters-illuminated-rim-shadowed-interior/"
      },
      {
        "label": "NASA · Shackleton topography",
        "url": "https://science.nasa.gov/svs/visualizing-shackleton-crater/"
      }
    ],
    "moon-water-ice": [
      {
        "label": "NASA · Lunar water and ices",
        "url": "https://science.nasa.gov/moon/moon-water-and-ices/"
      },
      {
        "label": "NASA · LCROSS",
        "url": "https://science.nasa.gov/mission/lcross/"
      }
    ],
    "moon-regolith": [
      {
        "label": "NASA · Lunar regolith",
        "url": "https://science.nasa.gov/biological-physical/what-is-lunar-regolith/"
      },
      {
        "label": "ESA · Living off the land",
        "url": "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Exploration/Living_off_the_land"
      }
    ],
    "moon-habitat": [
      {"label":"Lunar regolith radiation shielding · Review","url":"https://pubmed.ncbi.nlm.nih.gov/42296993/"},
      {"label":"Cosmic rays in a lunar habitat","url":"https://pubmed.ncbi.nlm.nih.gov/20095856/"},
      {
        "label": "ESA · Living off the land",
        "url": "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Exploration/Living_off_the_land"
      },
      {
        "label": "NASA · Radiation shielding",
        "url": "https://www.nasa.gov/wp-content/uploads/2019/04/radiation_shielding.pdf"
      }
    ],
    "moon-oxygen": [
      {
        "label": "ESA · Oxygen from moondust",
        "url": "https://www.esa.int/Enabling_Support/Space_Engineering_Technology/ESA_opens_oxygen_plant_making_air_out_of_moondust"
      },
      {
        "label": "ESA · Turning Moon dust into oxygen",
        "url": "https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/turning-moon-dust-into-oxygen"
      }
    ],
    "moon-helium3": [
      {"label":"NASA · Lunar helium-3 mining concepts","url":"https://ntrs.nasa.gov/citations/20210012628"},
      {"label":"Energy · Lunar helium-3 extraction (2026)","url":"https://doi.org/10.1016/j.energy.2026.142258"},
      {
        "label": "ESA · Helium-3",
        "url": "https://www.esa.int/Enabling_Support/Preparing_for_the_Future/Space_for_Earth/Energy/Helium-3_mining_on_the_lunar_surface"
      },
      {
        "label": "NASA · Lunar regolith",
        "url": "https://science.nasa.gov/biological-physical/what-is-lunar-regolith/"
      }
    ]
  }
};
