/**
 * Reviewed astronomy sayings and facts. Texts are UTF-8; original sayings retain their language.
 * Each entry provides a stable id, kind, de/en/fr texts and supporting sources.
 * ownWording marks app-authored wording; moon-quarters-fr summarizes a documented method.
 * Original references checked 2026-10-19. Extreme-object references checked 2026-11-17.
 * Solar System and astronomy diagrams added on 2026-12-03 have their own sources.
 * Six life/search entries reviewed 2026-12-25 distinguish observations, assumptions and fiction.
 * Regional limitations belong to the visible localized notes.
 */
window.PLANETENUHR_MNEMONICS = {
  // Shared reading sequence for the app and all book editions, including lunar additions.
  "readingOrder": [
    "meteor-terms",
    "compass",
    "polaris-north",
    "moon-brackets",
    "moon-quarters-fr",
    "moon-apparent-size",
    "red-lunar-eclipse",
    "solar-eclipses",
    "earth-seasons",
    "earth-sun-distance",
    "planet-order-de",
    "meteor-shower-radiant",
    "solstice-sunset",
    "dipper-polaris",
    "regulus-leo",
    "planet-order-fr",
    "mercury-year",
    "venus-heat",
    "venus-rotation",
    "mars-rust",
    "jupiter-size",
    "jupiter-spin",
    "galilean-moons",
    "saturn-density",
    "planetary-rings",
    "uranus-tilt",
    "neptune-year",
    "rogue-planets",
    "exoplanet-detection",
    "habitable-zone",
    "asteroid-belt",
    "kirkwood-gaps",
    "comet-tails",
    "mars-retrograde",
    "tides",
    "moon-tidal-locking",
    "moon-libration",
    "moon-craters",
    "moon-apollo-sites",
    "moon-robot-sites",
    "moon-south-pole",
    "moon-water-ice",
    "moon-regolith",
    "moon-habitat",
    "moon-oxygen",
    "moon-helium3",
    "sunlight-delay",
    "light-year",
    "proxima-neighbor",
    "weight-on-worlds",
    "gravitational-constant",
    "heliopause-boundary",
    "voyager-heliopause",
    "sirius-brightness",
    "star-colors",
    "stellar-temperature",
    "spectral-classes",
    "stellar-absorption",
    "sun-age",
    "star-formation",
    "stellar-fusion",
    "brown-dwarfs",
    "star-clusters",
    "binary-stars",
    "stellar-mass-transfer",
    "solar-filament",
    "eruptive-prominence",
    "auroras",
    "coronagraph",
    "betelgeuse-supergiant",
    "white-dwarf",
    "planetary-nebulae",
    "novae",
    "supernovae",
    "neutron-stars-pulsars",
    "magnetars",
    "black-holes",
    "hypervelocity-stars",
    "quasars",
    "blazars",
    "compact-binaries",
    "gravitational-waves",
    "cosmic-iron",
    "cosmic-carbon",
    "cosmic-wood",
    "cosmic-history",
    "cosmological-redshift",
    "hubble-constant",
    "universe-age",
    "hubble-tension",
    "gravitational-lensing",
    "dark-matter",
    "dark-energy",
    "earth-life",
    "radio-reach",
    "seti-search",
    "wow-signal",
    "drake-equation",
    "fermi-paradox",
    "dark-forest"
  ],
  /** Stand des gesamten Katalogs einschließlich nachgeladener Karten.
   * Keine Parameter. @returns {string|null} Ältestes Prüfdatum oder null bei fehlenden Angaben.
   */
  get reviewedOn() {
    let oldest = null;
    for (const entry of this.entries) {
      if (!entry.reviewedOn) return null;
      if (!oldest || entry.reviewedOn < oldest) oldest = entry.reviewedOn;
    }
    return oldest;
  },
  "entries": [
    {
      "id": "blazars",
      "kind": "extreme",
      "related": [
        "quasars",
        "black-holes"
      ],
      "texts": {
        "de": {
          "title": "Was unterscheidet einen Blazar von einem Quasar?",
          "explanation": "Stell dir vor, du siehst eine Taschenlampe zuerst von der Seite und dann direkt im Lichtkegel. Ähnlich wichtig ist die Blickrichtung bei einem Blazar. So nennen wir einen aktiven Galaxienkern, dessen Jet fast genau zur Erde zeigt. Die Teilchen im Jet bewegen sich nahezu mit Lichtgeschwindigkeit. Dadurch wird ihre Strahlung in Flugrichtung gebündelt. Wir sehen den Jet besonders hell und können rasche Helligkeitswechsel beobachten.",
          "note": "Beim Quasar geht es um die enorme Leuchtkraft des Kerns, beim Blazar um den Blick in den Jet. Ein Objekt kann beides sein."
        },
        "en": {
          "title": "How does a blazar differ from a quasar?",
          "explanation": "Imagine looking at a torch from the side and then straight into its beam. Viewing direction matters just as much for a blazar. A blazar is an active galactic nucleus with a jet pointing almost straight at Earth. Particles in the jet travel at nearly the speed of light. This concentrates their radiation in the direction of motion. The jet looks especially bright to us and we can see rapid changes in brightness.",
          "note": "Quasar describes an exceptionally luminous nucleus. Blazar describes our view down a jet. One object can be both."
        },
        "fr": {
          "title": "Quelle différence entre un blazar et un quasar ?",
          "explanation": "Imagine une lampe de poche vue de côté, puis dans l’axe du faisceau. L’angle de vue compte aussi pour un blazar. On appelle ainsi un noyau actif de galaxie dont un jet pointe presque droit vers la Terre. Les particules du jet se déplacent presque à la vitesse de la lumière. Leur rayonnement se concentre donc dans le sens du mouvement. Le jet nous paraît très brillant et son éclat peut varier rapidement.",
          "note": "Le terme quasar souligne la luminosité exceptionnelle du noyau. Le terme blazar indique que nous regardons presque dans l’axe du jet. Un objet peut être les deux."
        }
      },
      "sources": [
        {
          "label": "NASA · Extreme Blazars",
          "url": "https://www.nasa.gov/universe/nasas-fermi-discovers-the-most-extreme-blazars-yet/"
        },
        {
          "label": "NASA Fermi · Active Galactic Nuclei",
          "url": "https://fermi.gsfc.nasa.gov/science/eteu/agn/"
        },
        {
          "label": "Giommi et al. · A simplified view of blazars",
          "url": "https://arxiv.org/abs/1205.0647"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "hypervelocity-stars",
      "kind": "star",
      "related": [
        "binary-stars",
        "black-holes",
        "supernovae"
      ],
      "texts": {
        "de": {
          "title": "Kann ein Stern aus der Milchstraße fliegen?",
          "explanation": "Ja. Hypergeschwindigkeitssterne können schnell genug sein, um die Anziehung unserer Galaxie zu überwinden. Eine mögliche Schleuder ist ihr zentrales Schwarzes Loch. Kommt ihm ein Doppelstern zu nahe, kann das Paar auseinandergerissen werden. Ein Stern bleibt gefangen, der andere gewinnt Bewegungsenergie und fliegt davon. Auch Supernovae und Begegnungen mehrerer Sterne können Sterne stark beschleunigen.",
          "note": "Schnell bedeutet nicht automatisch ungebunden. Entscheidend ist die örtliche Fluchtgeschwindigkeit im Schwerefeld der gesamten Galaxie."
        },
        "en": {
          "title": "Can a star escape the Milky Way?",
          "explanation": "Yes. Hypervelocity stars can travel fast enough to escape our galaxy’s gravity. Its central black hole is one possible slingshot. If a binary star approaches too closely, the pair can be torn apart. One star remains captured while the other gains kinetic energy and flies away. Supernovae and encounters between several stars can also accelerate stars strongly.",
          "note": "Fast does not automatically mean unbound. What matters is the local escape speed in the gravitational field of the whole galaxy."
        },
        "fr": {
          "title": "Une étoile peut-elle s’échapper de la Voie lactée ?",
          "explanation": "Oui. Les étoiles hypervéloces peuvent aller assez vite pour échapper à l’attraction de notre galaxie. Son trou noir central peut servir de fronde. Si une étoile binaire s’en approche trop, le couple peut se séparer. Une étoile reste captive, tandis que l’autre gagne de l’énergie cinétique et s’enfuit. Les supernovas et les rencontres entre plusieurs étoiles peuvent aussi fortement accélérer des étoiles.",
          "note": "Une grande vitesse ne garantit pas une fuite. Il faut dépasser la vitesse de libération locale dans le champ gravitationnel de toute la galaxie."
        }
      },
      "sources": [
        {
          "label": "Brown · Hypervelocity Stars (Review)",
          "url": "https://lweb.cfa.harvard.edu/~wbrown/Files/ARAA2015.pdf"
        },
        {
          "label": "Brown et al. · Gaia and Hypervelocity Stars",
          "url": "https://iopscience.iop.org/article/10.3847/1538-4357/aadb8e"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "binary-stars",
      "kind": "star",
      "related": [
        "stellar-mass-transfer",
        "compact-binaries",
        "exoplanet-detection"
      ],
      "texts": {
        "de": {
          "title": "Wie tanzen zwei Sterne umeinander?",
          "explanation": "In einem echten Doppelsternsystem hält die Schwerkraft zwei Sterne zusammen. Beide umlaufen ihren gemeinsamen Schwerpunkt. Der massereichere Stern zieht dabei die kleinere Bahn. Manche Paare lassen sich im Teleskop trennen. Andere verraten sich durch wechselnde Verschiebungen ihrer Spektrallinien. Blicken wir fast entlang der Bahnebene, können sich die Sterne gegenseitig verdecken und das gemeinsame Licht wird schwächer.",
          "note": "Zwei nahe Lichtpunkte am Himmel müssen kein Paar sein. Ein optischer Doppelstern kann aus weit voneinander entfernten Sternen bestehen."
        },
        "en": {
          "title": "How do two stars dance around each other?",
          "explanation": "In a true binary system, gravity binds two stars together. Both orbit their common centre of mass. The more massive star follows the smaller orbit. Some pairs can be resolved through a telescope. Others reveal themselves through changing shifts in their spectral lines. When we look nearly along the orbital plane, the stars can eclipse each other and their combined light dims.",
          "note": "Two nearby points of light need not be a pair. An optical double can consist of stars that are far apart in space."
        },
        "fr": {
          "title": "Comment deux étoiles dansent-elles ensemble ?",
          "explanation": "Dans un véritable système binaire, la gravité lie deux étoiles. Toutes deux tournent autour de leur centre de masse commun. L’étoile la plus massive décrit la plus petite orbite. Certains couples se distinguent au télescope. D’autres se révèlent par les déplacements de leurs raies spectrales. Si nous regardons presque dans le plan orbital, les étoiles peuvent s’éclipser et leur éclat total diminue.",
          "note": "Deux points lumineux voisins ne forment pas forcément un couple. Une étoile double optique peut réunir des astres très éloignés dans l’espace."
        }
      },
      "sources": [
        {
          "label": "NASA · Binary Star Systems",
          "url": "https://imagine.gsfc.nasa.gov/science/objects/binary_stars1.html"
        },
        {
          "label": "ESA · How Gaia Detects Binary Stars",
          "url": "https://www.esa.int/media/how-gaia-detects-binary-stars"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "stellar-mass-transfer",
      "kind": "star",
      "related": [
        "binary-stars",
        "novae",
        "neutron-stars-pulsars"
      ],
      "texts": {
        "de": {
          "title": "Kann ein Stern seinen Nachbarn anzapfen?",
          "explanation": "Wächst ein Stern in einem engen Doppelsternsystem stark an, kann Gas zum Begleiter hinüberströmen. Dabei überschreitet es die Roche-Grenzfläche, die den gravitativen Einflussbereich im mitrotierenden System umschließt. Das Gas kann eine heiße Scheibe bilden. Bei Röntgendoppelsternen mit einem Neutronenstern oder Schwarzen Loch als Empfänger wird es besonders stark erhitzt. Der Austausch verändert Masse, Entwicklung und Umlaufbahn beider Partner.",
          "note": "Getrennte Systeme füllen ihre Roche-Grenzflächen nicht aus. Bei halbgetrennten füllt ein Stern seine aus. Kontaktsysteme besitzen eine gemeinsame äußere Hülle."
        },
        "en": {
          "title": "Can a star siphon gas from its neighbour?",
          "explanation": "When a star expands greatly in a close binary, gas can flow towards its companion. It crosses the Roche lobe, the boundary of its gravitational domain in the rotating system. The gas can form a hot disc. In X-ray binaries with a neutron star or black hole receiving the gas, it becomes especially hot. The exchange changes the partners’ masses, evolution and orbit.",
          "note": "Detached systems do not fill their Roche lobes. In a semi-detached system one star fills its lobe. Contact systems share an outer envelope."
        },
        "fr": {
          "title": "Une étoile peut-elle prélever du gaz à sa voisine ?",
          "explanation": "Lorsqu’une étoile gonfle dans un couple serré, du gaz peut s’écouler vers sa compagne. Il franchit le lobe de Roche, limite de son domaine gravitationnel dans le système en rotation. Le gaz peut former un disque chaud. Dans une binaire X dont le receveur est une étoile à neutrons ou un trou noir, il chauffe particulièrement. L’échange modifie les masses, l’évolution et l’orbite du couple.",
          "note": "Dans un système détaché, aucun lobe de Roche n’est rempli. Dans un système semi-détaché, un seul l’est. Un couple en contact partage une enveloppe externe."
        }
      },
      "sources": [
        {
          "label": "ESO · The Brightest Stars Don’t Live Alone",
          "url": "https://www.eso.org/public/news/eso1230/"
        },
        {
          "label": "NASA · X-ray Binary Stars",
          "url": "https://imagine.gsfc.nasa.gov/science/objects/binary_stars1.html"
        },
        {
          "label": "Penn State · Accretion in Binary Systems",
          "url": "https://courses.ems.psu.edu/astro801/content/l6_p6.html"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "novae",
      "kind": "star",
      "related": [
        "white-dwarf",
        "stellar-mass-transfer",
        "supernovae"
      ],
      "texts": {
        "de": {
          "title": "Warum leuchtet plötzlich ein neuer Stern auf?",
          "explanation": "Eine klassische Nova ist kein neugeborener Stern. Ein Weißer Zwerg sammelt wasserstoffreiches Gas von einem Begleiter auf seiner Oberfläche. Unter zunehmendem Druck und hoher Temperatur setzt dort eine rasch anwachsende Kernfusion ein. Die Hülle wird teilweise ins All geschleudert und das System leuchtet stark auf. Der Weiße Zwerg bleibt erhalten und kann später erneut Material ansammeln.",
          "note": "Nova und Supernova sind verschiedene Ereignisse. Eine klassische Nova zerstört den Weißen Zwerg nicht. Wiederkehrende Novae können mehrfach ausbrechen."
        },
        "en": {
          "title": "Why does a new star suddenly appear?",
          "explanation": "A classical nova is not a newborn star. A white dwarf collects hydrogen-rich gas from a companion on its surface. As pressure and temperature rise, runaway nuclear fusion begins there. Part of the accumulated envelope is expelled into space and the system brightens dramatically. The white dwarf survives and can later collect more material.",
          "note": "Novae and supernovae are different events. A classical nova does not destroy the white dwarf. Recurrent novae can erupt repeatedly."
        },
        "fr": {
          "title": "Pourquoi une nouvelle étoile apparaît-elle soudain ?",
          "explanation": "Une nova classique n’est pas une étoile qui vient de naître. Une naine blanche accumule à sa surface du gaz riche en hydrogène provenant d’une compagne. Quand pression et température augmentent, une fusion nucléaire s’emballe dans cette couche. Une partie de l’enveloppe accumulée est éjectée et le système devient très lumineux. La naine blanche survit et peut ensuite recueillir de nouveau du gaz.",
          "note": "Nova et supernova sont des événements différents. Une nova classique ne détruit pas la naine blanche. Les novae récurrentes peuvent connaître plusieurs éruptions."
        }
      },
      "sources": [
        {
          "label": "NASA · What’s a Nova?",
          "url": "https://science.nasa.gov/universe/whats-a-nova-inside-the-chaos-of-erupting-and-exploding-stars/"
        },
        {
          "label": "NASA · Stars in an Exoplanet World",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "compact-binaries",
      "kind": "extreme",
      "related": [
        "binary-stars",
        "gravitational-waves",
        "neutron-stars-pulsars"
      ],
      "texts": {
        "de": {
          "title": "Was passiert, wenn zwei Sternreste zusammenrücken?",
          "explanation": "Auch Weiße Zwerge, Neutronensterne und Schwarze Löcher können Paare bilden. Beim Umlauf tragen Gravitationswellen Energie aus dem System fort. Bei genügend engen Paaren schrumpft die Bahn merklich und die Umläufe werden schneller. Schließlich können die Partner verschmelzen. Das Signal verrät Eigenschaften der beteiligten Körper. Bei der Neutronensternverschmelzung GW170817 wurden zusätzlich Licht und andere elektromagnetische Strahlung beobachtet.",
          "note": "Nicht jede Verschmelzung leuchtet auf. Zwei Schwarze Löcher ohne umgebendes Gas lassen keinen vergleichbaren Lichtblitz erwarten. Bei Weißen Zwergen kann auch stabiler Massentransfer einsetzen."
        },
        "en": {
          "title": "What happens when two stellar remnants draw closer?",
          "explanation": "White dwarfs, neutron stars and black holes can also form pairs. As they orbit, gravitational waves carry energy away. In sufficiently close pairs, the orbit shrinks appreciably and the stars circle faster. Eventually the partners may merge. The signal reveals properties of the bodies involved. The neutron star merger GW170817 was also observed in light and other electromagnetic radiation.",
          "note": "Not every merger lights up. Two black holes without surrounding gas are not expected to produce a comparable flash. White dwarf pairs can instead begin stable mass transfer."
        },
        "fr": {
          "title": "Que se passe-t-il quand deux restes d’étoiles se rapprochent ?",
          "explanation": "Les naines blanches, les étoiles à neutrons et les trous noirs peuvent aussi former des couples. Pendant leur révolution, les ondes gravitationnelles emportent de l’énergie. Pour des couples assez serrés, l’orbite rétrécit sensiblement et la révolution s’accélère. Les partenaires peuvent finir par fusionner. Le signal révèle leurs propriétés. La fusion d’étoiles à neutrons GW170817 a également été observée en lumière et dans d’autres rayonnements électromagnétiques.",
          "note": "Toutes les fusions ne produisent pas de lumière. Deux trous noirs sans gaz environnant ne devraient pas donner d’éclair comparable. Deux naines blanches peuvent aussi entamer un transfert de masse stable."
        }
      },
      "sources": [
        {
          "label": "LIGO · Colliding Stars and Black Holes",
          "url": "https://ligo.org/science-summaries/s6pe/"
        },
        {
          "label": "LIGO · Multi-messenger GW170817",
          "url": "https://ligo.org/science-summaries/gw170817mma/"
        },
        {
          "label": "LISA Consortium · White Dwarf Binaries",
          "url": "https://www.lisamission.org/compact-object-binary/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "exoplanet-detection",
      "kind": "planet",
      "related": [
        "rogue-planets",
        "habitable-zone",
        "binary-stars"
      ],
      "texts": {
        "de": {
          "title": "Wie findet man einen Planeten, den man nicht sehen kann?",
          "explanation": "Planeten anderer Sterne heißen Exoplaneten. Sie hinterlassen Spuren im Licht ihres Sterns. Zieht er von uns aus vor dessen Scheibe vorbei, sinkt die gemessene Helligkeit etwas. Das heißt Transit. Außerdem umlaufen Stern und Planet einen gemeinsamen Schwerpunkt. Die Bewegung des Sterns zu uns und von uns weg verschiebt seine Spektrallinien. Diese Radialgeschwindigkeitsmethode liefert eine Untergrenze der Planetenmasse. Zusammen mit einem Transit lässt sich die Masse genauer bestimmen.",
          "note": "Nicht jede Bahn ermöglicht einen Transit. Wiederholte Messungen und zusätzliche Prüfungen unterscheiden Planeten von Flecken auf Sternen oder unbemerkten Doppelsternen."
        },
        "en": {
          "title": "How do we find a planet we cannot see?",
          "explanation": "Planets around other stars are called exoplanets. They can reveal themselves through their stars. When it crosses the stellar disc as seen from Earth, the measured brightness dips slightly. This is a transit. Star and planet also orbit a common centre of mass. The star’s motion towards and away from us shifts its spectral lines. This radial velocity method gives a lower limit on planetary mass. Combining it with a transit gives a better mass estimate.",
          "note": "Not every orbit produces a transit. Repeated observations and additional checks distinguish planets from starspots or unnoticed binary stars."
        },
        "fr": {
          "title": "Comment trouver une planète que l’on ne voit pas ?",
          "explanation": "Les planètes autour d’autres étoiles sont appelées exoplanètes. Elles peuvent se révéler grâce à leur étoile. Si elle passe devant le disque stellaire vu de la Terre, la luminosité mesurée baisse un peu. C’est un transit. L’étoile et la planète tournent aussi autour d’un centre de masse commun. Les mouvements de l’étoile vers nous ou à l’opposé déplacent ses raies spectrales. Cette méthode des vitesses radiales donne une masse minimale. Associée au transit, elle permet de mieux déterminer la masse.",
          "note": "Toutes les orbites ne produisent pas de transit. Des mesures répétées et des vérifications distinguent les planètes des taches stellaires ou des étoiles binaires cachées."
        }
      },
      "sources": [
        {
          "label": "NASA · Exoplanet Facts",
          "url": "https://science.nasa.gov/exoplanets/facts/"
        },
        {
          "label": "NASA · Discovering Worlds Around Other Stars",
          "url": "https://science.nasa.gov/astrobiology/learning-resources/alp/discover-worlds-around-other-stars/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "habitable-zone",
      "kind": "planet",
      "related": [
        "exoplanet-detection",
        "earth-life",
        "drake-equation"
      ],
      "texts": {
        "de": {
          "title": "Ist ein Planet in der bewohnbaren Zone wirklich bewohnbar?",
          "explanation": "Die bewohnbare Zone bezeichnet Abstände von einem Stern, in denen auf einer geeigneten Planetenoberfläche flüssiges Wasser möglich wäre. Dazu braucht es auch eine passende Atmosphäre. Bei leuchtkräftigen Sternen liegt die Zone weiter außen, bei lichtschwachen weiter innen. Ob ein bestimmter Planet lebensfreundlich ist, hängt zusätzlich von seiner Atmosphäre, seinem Wasservorrat und seiner Entwicklung ab.",
          "note": "Die Zone ist kein Nachweis von Leben und keine Garantie für Wasser. Unterirdische Ozeane können auch außerhalb dieser Zone existieren, etwa in Eismonden."
        },
        "en": {
          "title": "Is a planet in the habitable zone really habitable?",
          "explanation": "The habitable zone describes distances from a star where liquid water could exist on a suitable planetary surface. A suitable atmosphere is also needed. Around luminous stars the zone lies farther out, while around faint stars it lies closer in. Whether a particular planet offers conditions for life also depends on its atmosphere, water supply and history.",
          "note": "The zone is neither evidence of life nor a guarantee of water. Subsurface oceans can exist outside it, for example inside icy moons."
        },
        "fr": {
          "title": "Une planète en zone habitable est-elle vraiment habitable ?",
          "explanation": "La zone habitable désigne les distances à une étoile auxquelles de l’eau liquide pourrait exister sur une surface planétaire adaptée. Une atmosphère appropriée est également nécessaire. Autour d’une étoile lumineuse, cette zone est plus éloignée. Autour d’une étoile faible, elle est plus proche. Les conditions favorables à la vie dépendent aussi de l’atmosphère, des réserves d’eau et de l’histoire de la planète.",
          "note": "Cette zone ne prouve ni la présence de vie ni celle d’eau. Des océans souterrains peuvent exister en dehors, notamment dans des lunes glacées."
        }
      },
      "sources": [
        {
          "label": "NASA · What Is the Habitable Zone?",
          "url": "https://science.nasa.gov/resource/what-is-the-habitable-zone/"
        },
        {
          "label": "NASA · Beginnings: Life on Our World and Others",
          "url": "https://science.nasa.gov/universe/search-for-life/beginnings-life-on-our-world-and-others/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "tides",
      "kind": "solar_system",
      "related": [
        "moon-tidal-locking",
        "gravitational-constant",
        "earth-sun-distance"
      ],
      "texts": {
        "de": {
          "title": "Warum gibt es oft zweimal am Tag Hochwasser?",
          "explanation": "Der Mond zieht die mondnahe Erdseite stärker an als den Erdmittelpunkt und die ferne Seite schwächer. Dieser Unterschied erzeugt im einfachen Modell zwei Gezeitenberge entlang der Erde-Mond-Linie. Die Erde dreht sich relativ zu dieser Linie ungefähr in 24 Stunden und 50 Minuten einmal herum. Daher treten an vielen Küsten zwei Hochwasser pro Mondtag auf. Auch die Sonne trägt zu den Gezeiten bei.",
          "note": "Die realen Ozeane folgen dem einfachen Modell nur eingeschränkt. Küsten, Meerestiefe und Strömungen verändern Zeiten und Höhen. Manche Orte haben nur ein Hochwasser pro Mondtag."
        },
        "en": {
          "title": "Why do many places have two high tides a day?",
          "explanation": "The Moon pulls more strongly on Earth’s near side than on its centre, and less strongly on the far side. In a simple model, this difference produces two tidal bulges along the Earth–Moon line. Earth rotates relative to this line about once every 24 hours and 50 minutes. Many coasts therefore have two high tides per lunar day. The Sun also contributes to tides.",
          "note": "Real oceans only partly follow this simple model. Coasts, water depth and currents alter timing and height. Some places have only one high tide per lunar day."
        },
        "fr": {
          "title": "Pourquoi y a-t-il souvent deux marées hautes par jour ?",
          "explanation": "La Lune attire plus fortement la face proche de la Terre que son centre, et moins fortement la face éloignée. Dans un modèle simple, cette différence produit deux renflements selon l’axe Terre–Lune. La Terre tourne par rapport à cet axe en environ 24 heures et 50 minutes. Beaucoup de côtes connaissent donc deux marées hautes par jour lunaire. Le Soleil contribue également aux marées.",
          "note": "Les océans réels ne suivent que partiellement ce modèle. Les côtes, la profondeur et les courants modifient horaires et hauteurs. Certains lieux n’ont qu’une marée haute par jour lunaire."
        }
      },
      "sources": [
        {
          "label": "NOAA · How Frequent Are Tides?",
          "url": "https://oceanservice.noaa.gov/facts/tidefrequency.html"
        },
        {
          "label": "NOAA · How Many High Tides Per Day?",
          "url": "https://oceanservice.noaa.gov/facts/high-tide.html"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "moon-tidal-locking",
      "kind": "solar_system",
      "related": [
        "moon-libration",
        "tides",
        "moon-craters"
      ],
      "texts": {
        "de": {
          "title": "Warum zeigt uns der Mond immer dieselbe Seite?",
          "explanation": "Der Mond dreht sich tatsächlich um seine eigene Achse. Für eine Drehung braucht er genauso lange wie für einen Umlauf um die Erde, bezogen auf die fernen Sterne rund 27,3 Tage. So bleibt uns ungefähr dieselbe Hälfte zugewandt. Gezeitenreibung bremste seine frühere Rotation bis zu dieser gebundenen Rotation. Ein Gedankenexperiment hilft: Gehe um einen Tisch und schaue dabei immer zur Mitte. Auch du drehst dich einmal.",
          "note": "Durch die Libration sehen wir im Laufe der Zeit etwas mehr als die Hälfte. Die Rückseite ist nicht dauerhaft dunkel. Auch sie erlebt Tag und Nacht."
        },
        "en": {
          "title": "Why does the Moon always show us the same side?",
          "explanation": "The Moon really does rotate on its axis. One rotation takes as long as one orbit around Earth, about 27.3 days relative to distant stars. Roughly the same half therefore keeps facing us. Tidal friction slowed its earlier rotation until it reached this synchronous state. Try a thought experiment: walk around a table while always facing its centre. You also turn around once.",
          "note": "Libration lets us see slightly more than half over time. The far side is not permanently dark. It also experiences day and night."
        },
        "fr": {
          "title": "Pourquoi la Lune nous montre-t-elle toujours la même face ?",
          "explanation": "La Lune tourne bien sur elle-même. Une rotation dure autant qu’une révolution autour de la Terre, environ 27,3 jours par rapport aux étoiles lointaines. Elle nous présente donc à peu près la même moitié. Les frottements dus aux marées ont ralenti son ancienne rotation jusqu’à cet état synchrone. Imagine que tu marches autour d’une table en regardant toujours son centre. Toi aussi, tu tournes une fois sur toi-même.",
          "note": "La libration permet de voir un peu plus de la moitié au fil du temps. La face cachée n’est pas toujours sombre. Elle connaît aussi le jour et la nuit."
        }
      },
      "sources": [
        {
          "label": "NASA · Tidal Locking",
          "url": "https://science.nasa.gov/moon/tidal-locking/"
        },
        {
          "label": "NASA · Moon Facts",
          "url": "https://science.nasa.gov/moon/facts/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "star-formation",
      "kind": "star",
      "related": [
        "stellar-fusion",
        "brown-dwarfs",
        "star-clusters"
      ],
      "texts": {
        "de": {
          "title": "Wie wird aus einer Gaswolke ein Stern?",
          "explanation": "In einer kalten Gas- und Staubwolke kann ein dichter Bereich unter seiner eigenen Schwerkraft zusammenfallen. Im Zentrum sammelt sich Materie zu einem Protostern. Beim Zusammenziehen wird Gravitationsenergie frei und das Innere wird heißer. Oft entsteht eine Scheibe aus einströmendem Material. Erreicht der Kern genügend Temperatur und Druck für anhaltende Wasserstofffusion, beginnt die lange Hauptreihenphase des Sterns.",
          "note": "Nicht jede Verdichtung wird ein Stern. Bei zu geringer Masse kommt keine dauerhafte Wasserstofffusion zustande. Ein Brauner Zwerg kann zurückbleiben."
        },
        "en": {
          "title": "How does a gas cloud become a star?",
          "explanation": "Inside a cold cloud of gas and dust, a dense region can collapse under its own gravity. Matter collects at the centre to form a protostar. Contraction releases gravitational energy and heats the interior. Infalling material often forms a disc. If the core reaches sufficient temperature and pressure for sustained hydrogen fusion, the star begins its long main-sequence phase.",
          "note": "Not every dense clump becomes a star. With too little mass, sustained hydrogen fusion never starts. A brown dwarf may result instead."
        },
        "fr": {
          "title": "Comment un nuage de gaz devient-il une étoile ?",
          "explanation": "Dans un nuage froid de gaz et de poussière, une région dense peut s’effondrer sous sa propre gravité. La matière s’accumule au centre et forme une protoétoile. La contraction libère de l’énergie gravitationnelle et chauffe l’intérieur. La matière entrante forme souvent un disque. Si le cœur atteint une température et une pression suffisantes pour entretenir la fusion de l’hydrogène, l’étoile commence sa longue phase de séquence principale.",
          "note": "Toutes les concentrations de gaz ne deviennent pas des étoiles. Une masse trop faible ne permet pas une fusion durable de l’hydrogène. Une naine brune peut alors se former."
        }
      },
      "sources": [
        {
          "label": "NASA · A Star Is Born",
          "url": "https://science.nasa.gov/exoplanets/resources/life-and-death/chapter-1/"
        },
        {
          "label": "NASA Webb · Star Lifecycle",
          "url": "https://science.nasa.gov/mission/webb/star-lifecycle/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "planetary-nebulae",
      "kind": "star",
      "related": [
        "white-dwarf",
        "star-formation",
        "supernovae"
      ],
      "texts": {
        "de": {
          "title": "Was haben planetarische Nebel mit Planeten zu tun?",
          "explanation": "Der Name stammt vom Aussehen in frühen Teleskopen. Manche Nebel erinnerten an kleine Planetenscheibchen. Tatsächlich sehen wir abgestoßenes Gas eines alternden Sterns. Sein freigelegter heißer Kern sendet ultraviolette Strahlung aus, die das Gas ionisiert und zum Leuchten bringt. Der Kern entwickelt sich zum Weißen Zwerg. Die Hülle dehnt sich aus und verblasst schließlich.",
          "note": "Ein planetarischer Nebel ist kein entstehendes Planetensystem und kein Supernovaüberrest. Er gehört zu einem anderen Entwicklungsweg eines Sterns."
        },
        "en": {
          "title": "What do planetary nebulae have to do with planets?",
          "explanation": "Their name comes from their appearance in early telescopes. Some looked like tiny planetary discs. In reality, we see gas shed by an ageing star. Its exposed hot core emits ultraviolet radiation that ionises the gas and makes it glow. The core evolves into a white dwarf. The envelope expands and eventually fades.",
          "note": "A planetary nebula is neither a forming planetary system nor a supernova remnant. It belongs to a different path of stellar evolution."
        },
        "fr": {
          "title": "Quel rapport entre nébuleuses planétaires et planètes ?",
          "explanation": "Le nom vient de leur aspect dans les premiers télescopes. Certaines évoquaient de petits disques planétaires. En réalité, nous voyons du gaz expulsé par une étoile vieillissante. Son cœur chaud mis à nu émet un rayonnement ultraviolet qui ionise le gaz et le fait briller. Le cœur évolue vers une naine blanche. L’enveloppe se dilate puis finit par s’estomper.",
          "note": "Une nébuleuse planétaire n’est ni un système planétaire en formation ni un reste de supernova. Elle appartient à une autre voie d’évolution stellaire."
        }
      },
      "sources": [
        {
          "label": "ESA · The Colourful Demise of a Sun-like Star",
          "url": "https://www.esa.int/Science_Exploration/Space_Science/The_colourful_demise_of_a_Sun-like_star"
        },
        {
          "label": "ESA · A Cosmic Trick of the Eye",
          "url": "https://www.esa.int/ESA_Multimedia/Images/2016/04/A_cosmic_trick_of_the_eye"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "star-clusters",
      "kind": "star",
      "related": [
        "star-formation",
        "star-colors",
        "binary-stars"
      ],
      "texts": {
        "de": {
          "title": "Warum stehen manche Sterne so dicht zusammen?",
          "explanation": "Ein Sternhaufen ist eine echte räumliche Gruppe von Sternen, die durch ihre Schwerkraft zusammengehalten wird. Offene Haufen wie die Plejaden sind locker aufgebaut und enthalten oft junge Sterne. Kugelsternhaufen sind viel dichter und bestehen in der Milchstraße überwiegend aus sehr alten Sternen. Offene Haufen können mit der Zeit Mitglieder verlieren und sich auflösen.",
          "note": "Ein Sternbild ist etwas anderes. Seine scheinbare Figur verbindet Sterne, die sehr unterschiedlich weit von uns entfernt sein können. Kugelsternhaufen können mehrere Sternpopulationen enthalten."
        },
        "en": {
          "title": "Why are some stars crowded together?",
          "explanation": "A star cluster is a real group of stars in space, held together by gravity. Open clusters such as the Pleiades are loosely arranged and often contain young stars. Globular clusters are much denser and, in the Milky Way, consist mostly of very old stars. Open clusters can lose members and disperse over time.",
          "note": "A constellation is different. Its apparent pattern connects stars that may lie at very different distances. Globular clusters can contain several stellar populations."
        },
        "fr": {
          "title": "Pourquoi certaines étoiles sont-elles si serrées ?",
          "explanation": "Un amas stellaire est un véritable groupe d’étoiles dans l’espace, lié par la gravité. Les amas ouverts comme les Pléiades sont peu serrés et contiennent souvent de jeunes étoiles. Les amas globulaires sont beaucoup plus denses et, dans la Voie lactée, rassemblent surtout de très vieilles étoiles. Les amas ouverts peuvent perdre des membres et se disperser avec le temps.",
          "note": "Une constellation est différente. Son dessin apparent relie des étoiles parfois situées à des distances très diverses. Un amas globulaire peut contenir plusieurs populations stellaires."
        }
      },
      "sources": [
        {
          "label": "NASA · Star Clusters",
          "url": "https://science.nasa.gov/universe/star-clusters-inside-the-universes-stellar-collections/"
        },
        {
          "label": "NASA Hubble · Star Clusters",
          "url": "https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-star-clusters/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "auroras",
      "kind": "solar_system",
      "related": [
        "eruptive-prominence",
        "heliopause-boundary",
        "stellar-absorption"
      ],
      "texts": {
        "de": {
          "title": "Wie bringt die Sonne unseren Himmel zum Leuchten?",
          "explanation": "Der Sonnenwind überträgt Energie auf die Magnetosphäre der Erde. Dort beschleunigte geladene Teilchen gelangen entlang des Magnetfelds in die obere Atmosphäre, besonders in den Polarregionen. Zusammenstöße regen Sauerstoff und Stickstoff an. Wenn diese Energie wieder abgeben, entsteht Polarlicht. Sauerstoff kann grün oder rot leuchten, Stickstoff trägt unter anderem blaue und rosafarbene Anteile bei.",
          "note": "Die Farbe hängt auch von Höhe und Teilchenenergie ab. Polarlicht entsteht in der Erdatmosphäre. Es ist kein auf Wolken reflektiertes Sonnenlicht."
        },
        "en": {
          "title": "How does the Sun make our night sky glow?",
          "explanation": "The solar wind transfers energy to Earth’s magnetosphere. Charged particles accelerated there travel along the magnetic field into the upper atmosphere, especially near the poles. Collisions excite oxygen and nitrogen. When they release this energy, auroras appear. Oxygen can glow green or red, while nitrogen contributes blue and pink shades among others.",
          "note": "Colour also depends on altitude and particle energy. Auroras form in Earth’s atmosphere. They are not sunlight reflected from clouds."
        },
        "fr": {
          "title": "Comment le Soleil fait-il briller notre ciel nocturne ?",
          "explanation": "Le vent solaire transfère de l’énergie à la magnétosphère terrestre. Des particules chargées qui y sont accélérées suivent le champ magnétique vers la haute atmosphère, surtout près des pôles. Les collisions excitent l’oxygène et l’azote. Quand ils restituent cette énergie, une aurore apparaît. L’oxygène peut émettre du vert ou du rouge, tandis que l’azote contribue notamment au bleu et au rose.",
          "note": "La couleur dépend aussi de l’altitude et de l’énergie des particules. Les aurores naissent dans l’atmosphère terrestre. Ce ne sont pas des reflets du Soleil sur les nuages."
        }
      },
      "sources": [
        {
          "label": "NASA · Auroras",
          "url": "https://science.nasa.gov/sun/auroras/"
        },
        {
          "label": "NASA · The Atmosphere After Dark",
          "url": "https://science.nasa.gov/sun/the-atmosphere-after-dark/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "planetary-rings",
      "kind": "solar_system",
      "related": [
        "saturn-density",
        "tides",
        "asteroid-belt"
      ],
      "texts": {
        "de": {
          "title": "Warum hat Saturn Ringe und die Erde keine?",
          "explanation": "Saturns helle Ringe bestehen überwiegend aus unzähligen Eispartikeln. Jedes Teilchen umläuft den Planeten auf seiner eigenen Bahn. Nahe am Planeten können Gezeitenkräfte verhindern, dass lose Teilchen zu einem großen Mond zusammenwachsen. Für einen Ring muss aber auch Material vorhanden sein und erhalten bleiben. Jupiter, Uranus und Neptun besitzen ebenfalls Ringe. Die Erde hat heute kein vergleichbares natürliches Ringsystem.",
          "note": "Die Roche-Grenze hängt vom Planeten und vom Material des Begleiters ab. Sie ist keine feste Grenze für jeden Körper und erzeugt allein noch keinen Ring."
        },
        "en": {
          "title": "Why does Saturn have rings while Earth does not?",
          "explanation": "Saturn’s bright rings consist mainly of countless icy particles. Each particle follows its own orbit around the planet. Close to a planet, tidal forces can prevent loose particles from assembling into a large moon. A ring also needs a supply of material that can persist. Jupiter, Uranus and Neptune have rings too. Earth has no comparable natural ring system today.",
          "note": "The Roche limit depends on the planet and the companion’s material. It is not a fixed boundary for every object and does not create a ring by itself."
        },
        "fr": {
          "title": "Pourquoi Saturne a-t-elle des anneaux et pas la Terre ?",
          "explanation": "Les anneaux brillants de Saturne se composent surtout d’innombrables particules de glace. Chaque particule suit sa propre orbite. Près d’une planète, les forces de marée peuvent empêcher des particules peu liées de s’assembler en une grande lune. Mais un anneau exige aussi une réserve de matière qui puisse subsister. Jupiter, Uranus et Neptune ont également des anneaux. La Terre n’a pas de système naturel comparable aujourd’hui.",
          "note": "La limite de Roche dépend de la planète et du matériau du compagnon. Elle n’est pas identique pour tous les corps et ne crée pas à elle seule un anneau."
        }
      },
      "sources": [
        {
          "label": "NASA Cassini · Rings FAQ",
          "url": "https://science.nasa.gov/mission/cassini/faq/"
        },
        {
          "label": "NASA · Saturn Facts",
          "url": "https://science.nasa.gov/saturn/facts/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "solar-eclipses",
      "kind": "solar_system",
      "related": [
        "moon-apparent-size",
        "red-lunar-eclipse",
        "coronagraph"
      ],
      "texts": {
        "de": {
          "title": "Wie kann der kleine Mond die große Sonne verdecken?",
          "explanation": "Die Sonne ist im Durchmesser rund 400-mal größer als der Mond, aber auch ungefähr 400-mal weiter entfernt. Deshalb erscheinen beide ähnlich groß. Bei passender Ausrichtung an Neumond kann der Mond die Sonne vollständig bedecken. Ist seine scheinbare Scheibe kleiner, bleibt ein heller Ring sichtbar. Da die Mondbahn gegen die Erdbahnebene geneigt ist, gibt es nicht bei jedem Neumond eine Finsternis.",
          "note": "Ob eine Finsternis total, ringförmig oder partiell erscheint, hängt auch vom Beobachtungsort ab. Die scheinbaren Größen ändern sich mit den Abständen."
        },
        "en": {
          "title": "How can the small Moon cover the enormous Sun?",
          "explanation": "The Sun is about 400 times wider than the Moon, but also roughly 400 times farther away. They therefore look similar in size. With the right alignment at new moon, the Moon can cover the Sun completely. If its apparent disc is smaller, a bright ring remains visible. Because the lunar orbit is tilted relative to Earth’s orbital plane, eclipses do not happen at every new moon.",
          "note": "Whether an eclipse appears total, annular or partial also depends on the observer’s location. Apparent sizes change as the distances vary."
        },
        "fr": {
          "title": "Comment la petite Lune peut-elle cacher l’immense Soleil ?",
          "explanation": "Le diamètre du Soleil est environ 400 fois celui de la Lune, mais il se trouve aussi à peu près 400 fois plus loin. Leurs tailles apparentes sont donc voisines. Lors d’un bon alignement à la nouvelle lune, la Lune peut masquer tout le Soleil. Si son disque apparent est plus petit, un anneau lumineux reste visible. L’orbite lunaire étant inclinée sur le plan orbital terrestre, il n’y a pas d’éclipse à chaque nouvelle lune.",
          "note": "L’aspect total, annulaire ou partiel dépend aussi du lieu d’observation. Les tailles apparentes changent avec les distances."
        }
      },
      "sources": [
        {
          "label": "NASA · Eclipses and the Moon",
          "url": "https://science.nasa.gov/moon/eclipses/"
        },
        {
          "label": "NASA · Why Do Eclipses Happen?",
          "url": "https://science.nasa.gov/eclipses/geometry/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "quasars",
      "kind": "extreme",
      "related": [
        "black-holes",
        "gravitational-lensing",
        "blazars"
      ],
      "texts": {
        "de": {
          "title": "Was ist ein Quasar und warum leuchtet er so hell?",
          "explanation": "Im Teleskop sehen viele Quasare wie einzelne Sterne aus. Tatsächlich ist ein Quasar der außergewöhnlich leuchtkräftige Kern einer Galaxie. Dort sammelt sich Gas in einer rotierenden Scheibe um ein supermassereiches Schwarzes Loch. Während das Gas nach innen wandert, wird ein Teil seiner Bewegungsenergie in Wärme umgewandelt. Die heiße Scheibe kann mehr Licht aussenden als alle Sterne der Galaxie zusammen.",
          "note": "Manche Quasare erzeugen außerdem schmale Teilchenströme, sogenannte Jets. Zeigt ein starker Jet fast genau auf uns, sehen wir zugleich einen Blazar."
        },
        "en": {
          "title": "What is a quasar and why is it so bright?",
          "explanation": "Many quasars look like single stars through a telescope. A quasar is actually the exceptionally luminous core of a galaxy. Gas gathers in a rotating disc around a supermassive black hole. As the gas spirals inwards, some of its kinetic energy turns into heat. The hot disc can outshine all the stars in the galaxy combined.",
          "note": "Some quasars also launch narrow streams of particles called jets. If a powerful jet points almost straight at us, the quasar is also a blazar."
        },
        "fr": {
          "title": "Qu’est-ce qu’un quasar et pourquoi brille-t-il autant ?",
          "explanation": "Au télescope, bien des quasars ressemblent à des étoiles isolées. Un quasar est en réalité le noyau exceptionnellement lumineux d’une galaxie. Du gaz forme un disque en rotation autour d’un trou noir supermassif. En spiralant vers le centre, le gaz transforme une partie de son énergie cinétique en chaleur. Le disque chaud peut briller plus que toutes les étoiles de la galaxie réunies.",
          "note": "Certains quasars émettent aussi de fins faisceaux de particules appelés jets. Si un jet puissant pointe presque droit vers nous, le quasar est aussi un blazar."
        }
      },
      "sources": [
        {
          "label": "NASA · Hubble Quasars",
          "url": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-quasars/"
        },
        {
          "label": "NASA · Active Galactic Nuclei",
          "url": "https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-are-active-galactic-nuclei/"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "magnetars",
      "kind": "extreme",
      "related": [
        "neutron-stars-pulsars",
        "supernovae"
      ],
      "texts": {
        "de": {
          "title": "Wie magnetisch kann ein Stern sein?",
          "explanation": "Nach einer Supernova kann der winzige, extrem dichte Kern eines massereichen Sterns übrig bleiben. Besitzt dieser Neutronenstern ein außergewöhnlich starkes Magnetfeld, nennen wir ihn Magnetar. Veränderungen des Feldes können die Sternkruste unter Spannung setzen und heftige Ausbrüche von Röntgen- und Gammastrahlung auslösen.",
          "note": "Manche Magnetare zeigen auch regelmäßige Strahlungspulse. Die Begriffe Magnetar und Pulsar beschreiben unterschiedliche Eigenschaften eines Neutronensterns."
        },
        "en": {
          "title": "How magnetic can a star be?",
          "explanation": "A supernova can leave behind the tiny, extremely dense core of a massive star. When this neutron star has an exceptionally strong magnetic field, we call it a magnetar. Changes in the field can strain the star’s crust and trigger powerful outbursts of X-rays and gamma rays.",
          "note": "Some magnetars also show regular radiation pulses. Magnetar and pulsar describe different properties of a neutron star."
        },
        "fr": {
          "title": "Jusqu’où peut aller le magnétisme d’une étoile ?",
          "explanation": "Après une supernova, il peut rester le cœur minuscule et extrêmement dense d’une étoile massive. Lorsque cette étoile à neutrons possède un champ magnétique exceptionnellement intense, on l’appelle magnétar. Des changements du champ peuvent mettre sa croûte sous tension et déclencher de puissantes bouffées de rayons X et gamma.",
          "note": "Certains magnétars présentent aussi des pulsations régulières. Magnétar et pulsar décrivent des propriétés différentes d’une étoile à neutrons."
        }
      },
      "sources": [
        {
          "label": "NASA · Magnetar hot spots",
          "url": "https://science.nasa.gov/svs/nasas-nicer-tracks-a-magnetars-hot-spots-3/"
        },
        {
          "label": "Chandra · Neutron stars",
          "url": "https://chandra.si.edu/xray_sources/neutron_stars.html"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "brown-dwarfs",
      "kind": "star",
      "related": [
        "stellar-fusion",
        "rogue-planets",
        "stellar-temperature"
      ],
      "texts": {
        "de": {
          "title": "Wann reicht es für einen Stern?",
          "explanation": "Eine Gaswolke zieht sich zusammen und wird im Inneren heiß. Doch bei einem Braunen Zwerg reicht die Masse nicht aus, um dauerhaft gewöhnlichen Wasserstoff zu Helium zu verschmelzen. Er strahlt gespeicherte Wärme ab und kühlt mit der Zeit aus. Im Infrarot lässt sich sein Leuchten besonders gut untersuchen.",
          "note": "Ausreichend massereiche Braune Zwerge können vorübergehend Deuterium, schweren Wasserstoff, fusionieren. Die Abgrenzung zu Riesenplaneten hängt auch von ihrer Entstehung ab."
        },
        "en": {
          "title": "What does it take to become a star?",
          "explanation": "A gas cloud contracts and heats up inside. But a brown dwarf has too little mass to sustain the fusion of ordinary hydrogen into helium. It radiates stored heat and cools over time. Infrared observations are particularly useful for studying its glow.",
          "note": "Brown dwarfs with enough mass can briefly fuse deuterium, a heavy form of hydrogen. Their distinction from giant planets also involves how they formed."
        },
        "fr": {
          "title": "Que faut-il pour devenir une étoile ?",
          "explanation": "Un nuage de gaz se contracte et chauffe en son centre. Mais une naine brune n’a pas assez de masse pour entretenir durablement la fusion de l’hydrogène ordinaire en hélium. Elle rayonne sa chaleur accumulée et refroidit avec le temps. L’infrarouge permet particulièrement bien d’étudier cette lueur.",
          "note": "Les naines brunes assez massives peuvent fusionner temporairement du deutérium, une forme lourde d’hydrogène. Leur distinction avec les planètes géantes dépend aussi de leur formation."
        }
      },
      "sources": [
        {
          "label": "NASA · Aging brown dwarfs",
          "url": "https://science.nasa.gov/missions/hubble/nasas-hubble-finds-that-aging-brown-dwarfs-grow-lonely/"
        },
        {
          "label": "Canadian Space Agency · Brown dwarfs",
          "url": "https://www.asc-csa.gc.ca/eng/astronomy/beyond-our-solar-system/brown-dwarfs.asp"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id": "rogue-planets",
      "kind": "planet",
      "related": [
        "brown-dwarfs",
        "gravitational-lensing",
        "jupiter-size"
      ],
      "texts": {
        "de": {
          "title": "Kann ein Planet ohne eigene Sonne existieren?",
          "explanation": "Ein vagabundierender Planet zieht durch die Galaxie, ohne einen Stern zu umkreisen. Manche wurden durch die Schwerkraft anderer Körper aus ihrem Planetensystem geschleudert. Verraten kann sie ein kurzer Helligkeitsanstieg eines fernen Sterns. Zieht ein solcher Planet aus unserer Sicht davor vorbei, bündelt seine Schwerkraft dessen Licht. Das heißt Gravitationsmikrolinseneffekt.",
          "note": "Ein kurzer Mikrolinseneffekt allein beweist noch nicht, dass der Planet frei fliegt. Ein weit entfernter Begleitstern kann unentdeckt bleiben."
        },
        "en": {
          "title": "Can a planet exist without a sun of its own?",
          "explanation": "A rogue planet travels through the galaxy without orbiting a star. Some were flung out of their planetary systems by gravitational interactions with other bodies. A brief brightening of a distant star can reveal one. When such a planet passes in front of the star from our viewpoint, its gravity magnifies the star’s light. This is gravitational microlensing.",
          "note": "A short microlensing event alone does not prove that the planet is free-floating. A widely separated host star may remain undetected."
        },
        "fr": {
          "title": "Une planète peut-elle vivre sans son propre soleil ?",
          "explanation": "Une planète errante traverse la galaxie sans tourner autour d’une étoile. Certaines ont été éjectées de leur système par les interactions gravitationnelles avec d’autres corps. Un bref éclaircissement d’une étoile lointaine peut les révéler. Quand une telle planète passe devant l’étoile de notre point de vue, sa gravité amplifie la lumière de celle-ci. C’est l’effet de microlentille gravitationnelle.",
          "note": "Un bref événement de microlentille ne prouve pas à lui seul que la planète est isolée. Une étoile hôte très éloignée peut passer inaperçue."
        }
      },
      "sources": [
        {
          "label": "NASA · Roman microlensing",
          "url": "https://science.nasa.gov/mission/roman-space-telescope/microlensing/"
        },
        {
          "label": "NASA NTRS · Free-floating or wide-orbit planets",
          "url": "https://ntrs.nasa.gov/citations/20210012890"
        }
      ],
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      }
    },
    {
      "id":"gravitational-constant", "kind":"physics", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "related":["weight-on-worlds","gravitational-lensing","black-holes"],
      "constantValueSI":6.67430e-11,
      "texts":{
        "de":{"title":"Gravitationskonstante G: Wie stark zieht Masse an?","subtitle":"Erde und Mond ziehen einander mit gleich großen Kräften an. Wie groß diese Kräfte sind, hängt von beiden Massen, ihrem Abstand und der Gravitationskonstante G ab.","explanation":"Newtons Gravitationsgesetz lautet F = G · m₁ · m₂ / r². F ist die anziehende Kraft in Newton (N), m₁ und m₂ sind die beiden Massen, r ihr Abstand von Mittelpunkt zu Mittelpunkt. G beträgt ungefähr 6,67430 × 10⁻¹¹ N·m²/kg².","closing":"Doppelte Masse eines Körpers bedeutet bei gleichem Abstand doppelte Kraft. Doppelter Abstand bedeutet bei gleichen Massen nur ein Viertel der Kraft. Beide Körper ziehen gleich stark aneinander.","note":"G ist nicht das kleine g: g ist die örtliche Schwerebeschleunigung, die sich zwischen Himmelskörpern und Standorten unterscheidet. Die Formel gilt für Punktmassen beziehungsweise außerhalb kugelsymmetrischer Körper; Lichtablenkung und starke Gravitationsfelder verlangen Einsteins Relativitätstheorie."},
        "en":{"title":"Gravitational constant G: How strongly does mass attract?","subtitle":"Earth and the Moon pull on each other with equal force. The strength of that pull depends on both masses, their separation and the gravitational constant G.","explanation":"Newton’s law is F = G · m₁ · m₂ / r². F is the attractive force in newtons (N), m₁ and m₂ are the two masses, and r is their centre-to-centre distance. G is about 6.67430 × 10⁻¹¹ N·m²/kg².","closing":"Doubling one mass at the same distance doubles the force. Doubling the distance with the same masses leaves one quarter of the force. Both bodies pull equally strongly on each other.","note":"G is not lowercase g: g is the local gravitational acceleration, which varies among worlds and locations. This law applies to point masses or outside spherically symmetric bodies; light bending and strong gravitational fields require Einstein’s relativity."},
        "fr":{"title":"Constante gravitationnelle G : quelle attraction entre masses ?","subtitle":"La Terre et la Lune s’attirent avec des forces de même intensité. Celle-ci dépend des deux masses, de leur distance et de la constante de gravitation G.","explanation":"La loi de Newton est F = G · m₁ · m₂ / r². F est la force d’attraction en newtons (N), m₁ et m₂ les deux masses, et r la distance entre leurs centres. G vaut environ 6,67430 × 10⁻¹¹ N·m²/kg².","closing":"Doubler une masse à distance égale double la force. Doubler la distance à masses égales divise la force par quatre. Les deux corps s’attirent avec des forces de même intensité.","note":"G n’est pas le petit g : g est l’accélération locale de la pesanteur, variable selon l’astre et le lieu. Cette loi s’applique aux masses ponctuelles ou à l’extérieur de corps sphériques symétriques ; la déviation de la lumière et les champs forts exigent la relativité d’Einstein."}
      },
      "sources":[{"label":"NIST · CODATA 2022 constants","url":"https://physics.nist.gov/cuu/pdf/all.pdf"},{"label":"NASA · Gravity definitions","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/fact_notes.html"},
        {"label":"University of Alabama · Universal gravitation","url":"https://pages.physics.ua.edu/faculty/fabi/ph101/classnotes/9Grav101.pdf"}
      ]
    },
    {
      "id":"weight-on-worlds", "kind":"physics", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "related":["gravitational-constant","jupiter-size","moon-apparent-size"],
      "comparison":{"massKg":70,"earthReferenceMps2":9.82,"bodies":[{"key":"earth","gravityMps2":9.82},{"key":"moon","gravityMps2":1.62},{"key":"mars","gravityMps2":3.73},{"key":"jupiter","gravityMps2":25.92},{"key":"sun","gravityMps2":274}]},
      "texts":{
        "de":{"title":"Was würdest du auf anderen Himmelskörpern wiegen?","subtitle":"Stell dir vor, deine Masse beträgt 70 kg. Auf dem Mond könntest du höher springen. Was würde eine mitgebrachte Federwaage anzeigen?","explanation":"Die Gewichtskraft berechnet sich mit F = m · g: Masse mal örtliche Schwerebeschleunigung. Die Grafik zeigt für dieselbe Person die Kraft in Newton (N) und die theoretische kg-Anzeige einer Vergleichswaage. Diese rechnet überall mit demselben Erd-Bezugswert g = 9,82 m/s².","closing":"Auf dem Mond würde die Waage etwa 11,5 kg anzeigen, auf Jupiter rund 184,8 kg. Das sind keine neuen Körpermassen: Die Person hat weiterhin 70 kg Masse.","note":"Theoretischer Vergleich mit gerundeten Schwerewerten. Jupiter: mittlerer Radius der 1-bar-Druckfläche, ohne Rotationskorrektur. Sonne: sichtbare Photosphäre. Beide haben keinen festen Boden für eine Waage. Breite und Höhe verändern reale Werte; die gezeichneten Kugeln sind nur Symbole."},
        "en":{"title":"What would you weigh on other worlds?","subtitle":"Imagine your mass is 70 kg. You could jump higher on the Moon. What would a spring scale brought from Earth read?","explanation":"Weight force is F = m · g: mass times local gravitational acceleration. The graphic shows the same person’s force in newtons (N) and the theoretical kg reading of a comparison scale. It always converts using the same Earth reference g = 9.82 m/s².","closing":"On the Moon, the scale would read about 11.5 kg; on Jupiter, about 184.8 kg. These are not new body masses: the person still has a mass of 70 kg.","note":"Theoretical comparison using rounded gravity values. Jupiter: mean radius of the 1-bar pressure level, without a rotation correction. Sun: visible photosphere. Neither has solid ground for a scale. Latitude and height affect real values; drawn spheres are only symbols."},
        "fr":{"title":"Combien pèserais-tu sur d’autres astres ?","subtitle":"Imagine que ta masse soit de 70 kg. Sur la Lune, tu pourrais sauter plus haut. Qu’indiquerait une balance à ressort apportée de la Terre ?","explanation":"Le poids est F = m · g : la masse multipliée par la pesanteur locale. Le dessin montre la force en newtons (N) et l’indication théorique en kg d’une balance comparative. Celle-ci utilise toujours la même référence terrestre g = 9,82 m/s².","closing":"Sur la Lune, la balance indiquerait environ 11,5 kg ; sur Jupiter, environ 184,8 kg. Ce ne sont pas de nouvelles masses corporelles : la personne conserve une masse de 70 kg.","note":"Comparaison théorique avec des valeurs arrondies. Jupiter : rayon moyen du niveau de pression de 1 bar, sans correction de rotation. Soleil : photosphère visible. Aucun des deux n’a de sol solide pour une balance. Latitude et hauteur influent sur les valeurs ; les sphères sont symboliques."}
      },
      "sources":[{"label":"NASA · Earth gravity reference","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"},{"label":"NASA · Moon","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html"},{"label":"NASA · Mars","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html"},{"label":"NASA · Jupiter: mean 1-bar gravity","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html"},{"label":"NASA · Sun","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"}]
    },
    {
      "id":"hubble-constant", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["hubble-tension","cosmological-redshift","dark-energy"],
      "texts":{
        "de":{"title":"Hubble-Konstante: Wie schnell wächst der Raum?","subtitle":"Mit jedem zusätzlichen Megaparsec Abstand nimmt die Geschwindigkeit, mit der sich zwei Galaxien durch die Expansion voneinander entfernen, im Mittel um denselben Betrag zu.","explanation":"Auf großen Skalen wachsen die Abstände zwischen Galaxien mit dem Raum. Heute gilt für diese gemittelte Expansion v = H₀ · d: d ist der Abstand, v seine momentane Zunahme und H₀ die heutige Expansionsrate. Je weiter eine Galaxie entfernt ist, desto mehr expandierender Raum liegt dazwischen.","closing":"Mit dem Beispielwert H₀ = 70 km/s/Mpc ergeben 10 Megaparsec Abstand 700 km/s und 20 Megaparsec 1.400 km/s. Ein Megaparsec entspricht rund 3,26 Millionen Lichtjahren.","note":"H₀ ist keine Geschwindigkeit eines einzelnen Objekts. Eigenbewegungen überlagern die Expansion. Gravitation hält Galaxien und Sonnensysteme zusammen; sie dehnen sich nicht einfach mit. Das Bandmodell hat keinen ausgezeichneten Mittelpunkt."},
        "en":{"title":"Hubble constant: How fast does space grow?","subtitle":"For every extra megaparsec of distance, the speed at which cosmic expansion separates two galaxies increases by the same amount on average.","explanation":"On large scales, distances between galaxies grow with space. For this averaged expansion today, v = H₀ · d: d is distance, v its current rate of increase, and H₀ today’s expansion rate. More distant galaxies have more expanding space between them and us.","closing":"With an example H₀ of 70 km/s/Mpc, 10 megaparsecs gives 700 km/s and 20 megaparsecs 1,400 km/s. One megaparsec is about 3.26 million light-years.","note":"H₀ is not the speed of one object. Peculiar motions add to expansion. Gravity binds galaxies and solar systems; they do not simply expand along with space. The band model has no privileged centre."},
        "fr":{"title":"Constante de Hubble : à quel rythme l’espace grandit-il ?","subtitle":"Pour chaque mégaparsec de distance supplémentaire, la vitesse à laquelle l’expansion éloigne deux galaxies l’une de l’autre augmente en moyenne de la même valeur.","explanation":"À grande échelle, les distances entre galaxies augmentent avec l’espace. Pour cette expansion moyenne actuelle, v = H₀ · d : d est la distance, v son rythme d’augmentation et H₀ le taux d’expansion actuel. Une galaxie lointaine est séparée de nous par davantage d’espace en expansion.","closing":"Avec H₀ = 70 km/s/Mpc comme exemple, 10 mégaparsecs donnent 700 km/s et 20 mégaparsecs 1 400 km/s. Un mégaparsec vaut environ 3,26 millions d’années-lumière.","note":"H₀ n’est pas la vitesse d’un objet isolé. Les mouvements propres s’ajoutent à l’expansion. La gravité lie galaxies et systèmes solaires, qui ne s’étirent pas simplement avec l’espace. La bande n’a pas de centre privilégié."}
      },
      "sources":[{"label":"NASA · Hubble Constant and Tension","url":"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/"},{"label":"NIST · Measuring cosmic expansion","url":"https://www.nist.gov/measuring-cosmos/how-fast-universe-expanding"}]
    },
    {
      "id":"hubble-tension", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["hubble-constant","universe-age","cosmic-history"],
      "texts":{
        "de":{"title":"Hubble-Spannung: Zwei Wege, zwei Ergebnisse?","subtitle":"Verschiedene Messverfahren liefern unterschiedliche Werte für die heutige Expansionsrate des Universums; warum, ist bislang ungeklärt.","explanation":"Das Team von SH0ES bestimmte Entfernungen mithilfe pulsierender Sterne und Supernovae vom Typ Ia. Es erhielt für H₀ einen Wert von 73,04 ± 1,04 km/s/Mpc. Das Planck-Team leitete aus der kosmischen Hintergrundstrahlung mit dem Standardmodell ΛCDM 67,4 ± 0,5 km/s/Mpc ab.","closing":"Beide Werte beschreiben die Expansion heute. Ihr Abstand ist deutlich größer als die angegebenen Unsicherheiten. Diese Diskrepanz heißt Hubble-Spannung.","note":"Verglichen werden die Planck-Auswertung von 2018 und die SH0ES-Studie von 2022. Andere Datensätze und Modellannahmen können andere Werte liefern."},
        "en":{"title":"Hubble tension: Two routes, two answers?","subtitle":"Different measurement methods yield different values for today’s expansion rate of the universe; the reason remains unresolved.","explanation":"The SH0ES team measured distances using pulsating stars and Type Ia supernovae. It obtained H₀ = 73.04 ± 1.04 km/s/Mpc. Using the standard ΛCDM model, the Planck team inferred 67.4 ± 0.5 km/s/Mpc from the cosmic microwave background.","closing":"Both values describe expansion today. The gap between them is much larger than the quoted uncertainties. This discrepancy is called the Hubble tension.","note":"This comparison uses the Planck 2018 results and the 2022 SH0ES study. Other datasets and model assumptions can give different values."},
        "fr":{"title":"Tension de Hubble : deux voies, deux résultats ?","subtitle":"Différentes méthodes donnent des valeurs différentes du taux d’expansion actuel de l’Univers ; la raison reste inexpliquée.","explanation":"L’équipe SH0ES a mesuré des distances à l’aide d’étoiles pulsantes et de supernovas de type Ia. Elle a obtenu H₀ = 73,04 ± 1,04 km/s/Mpc. À partir du fond diffus cosmologique et du modèle standard ΛCDM, l’équipe Planck a déduit une valeur de 67,4 ± 0,5 km/s/Mpc.","closing":"Les deux valeurs décrivent l’expansion actuelle. Leur écart dépasse largement les incertitudes annoncées. C’est ce qu’on appelle la tension de Hubble.","note":"Cette comparaison porte sur les résultats Planck de 2018 et l’étude SH0ES de 2022. D’autres données ou hypothèses peuvent donner des valeurs différentes."}
      },
      "sources":[{"label":"NIST · Hubble tension","url":"https://www.nist.gov/measuring-cosmos/how-fast-universe-expanding"},{"label":"NASA · Two measurement approaches","url":"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/"},
        {"label":"Planck 2018 VI · Cosmological parameters","url":"https://arxiv.org/abs/1807.06209"},
        {"label":"Riess et al. · SH0ES","url":"https://arxiv.org/abs/2112.04510"}
      ]
    },
    {
      "id":"cosmological-redshift", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["hubble-constant","stellar-absorption","cosmic-history"],
      "texts":{
        "de":{"title":"Rotverschiebung – wie aus violettem Licht Infrarot wird","explanation":"Während Licht durch den expandierenden Kosmos reist, wird seine Wellenlänge gestreckt. Die kosmologische Rotverschiebung z vergleicht empfangene und ausgesandte Wellenlänge: z = (empfangene Wellenlänge / ausgesandte Wellenlänge) − 1. Aus 400 Nanometern werden im Beispiel 800 Nanometer: z = 1.","closing":"Bei z = 1 hat sich die kosmische Längenskala seit der Aussendung verdoppelt. Längere Wellenlängen können auch im unsichtbaren Infrarot liegen – das Licht muss nicht sichtbar rot aussehen.","note":"Hier geht es um die Ausdehnung des Raums, nicht nur um einen gewöhnlichen Dopplereffekt. Für die Entfernung braucht man zusätzlich ein kosmologisches Modell; v = c · z ist bei großen Rotverschiebungen keine allgemeine Umrechnung."},
        "en":{"title":"Redshift – how violet light becomes infrared","explanation":"Light travelling through the expanding cosmos has its wavelength stretched. Cosmological redshift z compares received and emitted wavelengths: z = (received wavelength / emitted wavelength) − 1. In this example, 400 nanometres becomes 800 nanometres: z = 1.","closing":"At z = 1, the cosmic length scale has doubled since emission. Longer wavelengths may lie in invisible infrared: the light need not look visibly red.","note":"This is expansion of space, not just ordinary Doppler motion. Converting redshift to distance also requires a cosmological model; v = c · z is not a general conversion at large redshift."},
        "fr":{"title":"Décalage vers le rouge – du violet à l’infrarouge","explanation":"La longueur d’onde de la lumière s’étire lorsqu’elle traverse l’Univers en expansion. Le décalage cosmologique z compare longueurs d’onde reçue et émise : z = (longueur d’onde reçue / longueur d’onde émise) − 1. Dans l’exemple, 400 nanomètres deviennent 800 nanomètres : z = 1.","closing":"À z = 1, l’échelle cosmique des longueurs a doublé depuis l’émission. Les longueurs d’onde peuvent atteindre l’infrarouge invisible : la lumière ne paraît pas forcément rouge à l’œil.","note":"Il s’agit de l’expansion de l’espace, pas simplement d’un effet Doppler ordinaire. Une distance exige aussi un modèle cosmologique ; v = c · z n’est pas une conversion générale aux grands décalages."}
      },
      "sources":[{"label":"NASA · Cosmological Redshift","url":"https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/"},{"label":"Hogg · Distance measures in cosmology","url":"https://arxiv.org/abs/astro-ph/9905116"}]
    },
    {
      "id":"universe-age", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["cosmic-history","hubble-tension","sun-age"],
      "texts":{
        "de":{"title":"Woher kennen wir das Alter des Universums?","explanation":"Rund 13,8 Milliarden Jahre ergibt das kosmologische Standardmodell aus Beobachtungen, besonders dem Muster der Hintergrundstrahlung. Dabei wird die gesamte Expansionsgeschichte zurückgerechnet: Wie wirkten Strahlung, Materie und dunkle Energie im Lauf der Zeit? Auch alte Sterne dienen als Gegenprüfung.","closing":"Ein grober Überschlag gelingt mit dem Kehrwert der heutigen Expansionsrate. Für H₀ = 70 km/s/Mpc beträgt diese Hubble-Zeit 1/H₀ rund 14 Milliarden Jahre. Die Nähe zum berechneten Weltalter ist kein allgemeines Gesetz.","note":"Das Alter ist modellabhängig erschlossen, keine direkt abgelesene Stoppuhr. H₀ beschreibt die heutige Rate; die Expansion verlief früher anders. Die Lichtlaufzeit zu einem einzelnen Objekt liefert nicht einfach das Alter des gesamten Universums."},
        "en":{"title":"How do we know the universe’s age?","explanation":"The standard cosmological model gives about 13.8 billion years from observations, especially the microwave background pattern. It works back through the whole expansion history: how did radiation, matter and dark energy influence it over time? Old stars provide a cross-check.","closing":"The reciprocal of today’s expansion rate gives a rough time scale. For H₀ = 70 km/s/Mpc, this Hubble time, 1/H₀, is about 14 billion years. Its close agreement with the age of the universe is no general rule.","note":"The age is inferred using a model, not read from a stopwatch. H₀ describes today’s rate; expansion differed in the past. Light-travel time to one object is not simply the age of the entire universe."},
        "fr":{"title":"Comment connaît-on l’âge de l’Univers ?","explanation":"Le modèle cosmologique standard donne environ 13,8 milliards d’années à partir des observations, notamment du fond diffus cosmologique. On remonte toute l’histoire de l’expansion et le rôle du rayonnement, de la matière et de l’énergie sombre. Les étoiles anciennes servent de vérification.","closing":"L’inverse du taux d’expansion actuel donne un ordre de grandeur. Pour H₀ = 70 km/s/Mpc, ce temps de Hubble, 1/H₀, vaut environ 14 milliards d’années. Sa proximité avec l’âge de l’Univers n’est pas une règle générale.","note":"L’âge est déduit d’un modèle, pas lu sur un chronomètre. H₀ décrit le taux actuel ; l’expansion était différente autrefois. Le trajet de la lumière d’un objet ne donne pas simplement l’âge de tout l’Univers."}
      },
      "sources":[{"label":"NASA · What is the Universe?","url":"https://science.nasa.gov/exoplanets/what-is-the-universe/"},{"label":"ESA · Planck and the cosmic background","url":"https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background"}]
    },
    {
      "id":"cosmic-history", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["universe-age","cosmological-redshift","stellar-fusion"],
      "texts":{
        "de":{"title":"Eine kurze Geschichte des Universums","explanation":"Aus einer heißen, dichten Frühphase entwickelte sich der heutige Kosmos. Nach wenigen Minuten entstanden leichte Atomkerne. Nach rund 380.000 Jahren bildeten sich neutrale Atome; Licht konnte weitgehend frei reisen. Später entstanden erste Sterne und Galaxien. Unser Sonnensystem kam erst vor rund 4,6 Milliarden Jahren hinzu.","closing":"Das Licht, das sich seit der Bildung neutraler Atome frei ausbreitet, erreicht uns noch heute. Durch die Expansion sind seine Wellenlängen inzwischen so lang, dass wir es als Mikrowellen messen. Es bildet die kosmische Hintergrundstrahlung.","note":"Die Zeitleiste ist nicht zeitproportional; Daten sind gerundet, die ersten Sterne und Galaxien zeitlich nur ungefähr eingeordnet. Der Urknall war keine Explosion von einem Mittelpunkt in einen schon vorhandenen leeren Raum."},
        "en":{"title":"A short history of the universe","explanation":"Today’s cosmos evolved from a hot, dense early phase. Light atomic nuclei formed within minutes. After about 380,000 years, neutral atoms formed and light could travel largely freely. The first stars and galaxies followed later. Our solar system arrived only about 4.6 billion years ago.","closing":"Light that began travelling freely when neutral atoms formed still reaches us today. Expansion has stretched its wavelengths into the microwave range. We call this glow the cosmic microwave background.","note":"Timeline spacing is not proportional to time; dates are rounded and the first stars and galaxies placed approximately. The Big Bang was not an explosion from a central point into pre-existing empty space."},
        "fr":{"title":"Une courte histoire de l’Univers","explanation":"Le cosmos actuel s’est développé à partir d’une phase chaude et dense. Des noyaux légers se sont formés en quelques minutes. Après environ 380 000 ans, les atomes neutres ont permis à la lumière de voyager presque librement. Étoiles et galaxies sont venues ensuite. Notre Système solaire n’a que 4,6 milliards d’années environ.","closing":"La lumière qui a commencé à circuler librement lors de la formation des atomes neutres nous parvient encore. L’expansion a étiré ses longueurs d’onde jusque dans le domaine des micro-ondes. C’est le fond diffus cosmologique.","note":"Les espacements ne sont pas proportionnels au temps ; les dates sont arrondies et les premiers astres situés approximativement. Le Big Bang n’était pas une explosion centrale dans un espace vide préexistant."}
      },
      "sources":[{"label":"NASA · Cosmic history","url":"https://science.nasa.gov/universe/overview/"},{"label":"ESA · The first freely travelling light","url":"https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background"}]
    },
    {
      "id":"dark-matter", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["gravitational-lensing","dark-energy","cosmic-history"],
      "texts":{
        "de":{"title":"Dunkle Materie: Wo steckt die unsichtbare Masse?","explanation":"In den Außenbereichen vieler Galaxien kreisen Sterne und Gas schneller, als man aus der sichtbaren Masse allein erwarten würde. Auch Gravitationslinsen und das Muster der Hintergrundstrahlung weisen auf zusätzliche gravitative Wirkung hin. Im Standardmodell erklärt dunkle Materie diese Befunde.","closing":"Die Grafik zeigt, wie schnell Sterne in verschiedenen Abständen vom Zentrum einer Spiralgalaxie kreisen. Bleibt die Geschwindigkeit weit draußen fast gleich, spricht das für zusätzliche Masse, die weit über die helle Scheibe hinausreicht.","note":"Woraus dunkle Materie besteht, ist ungeklärt. Sie ist nicht dasselbe wie dunkle Energie. Die Rotationskurven sind eine qualitative Skizze, keine Messdaten einer bestimmten Galaxie."},
        "en":{"title":"Dark matter: Where is the invisible mass?","explanation":"Stars and gas in many galaxies’ outer regions orbit faster than expected from visible mass alone. Gravitational lensing and the microwave background pattern also indicate additional gravitational effects. Dark matter explains these findings in the standard model.","closing":"The graph shows how fast stars orbit at different distances from the centre of a spiral galaxy. If speeds stay nearly constant far out, that suggests extra mass extending well beyond the bright disc.","note":"What dark matter consists of is unknown. It is not the same as dark energy. The rotation curves are qualitative sketches, not measurements of a particular galaxy."},
        "fr":{"title":"Matière noire : où se cache la masse invisible ?","explanation":"Aux bords de nombreuses galaxies, étoiles et gaz tournent plus vite que prévu avec la seule masse visible. Les lentilles gravitationnelles et le fond diffus cosmologique indiquent aussi des effets gravitationnels supplémentaires. La matière noire explique ces observations dans le modèle standard.","closing":"Le graphique indique la vitesse des étoiles en fonction de leur distance au centre d’une galaxie spirale. Une vitesse presque constante en périphérie suggère la présence de masse supplémentaire bien au-delà du disque lumineux.","note":"La nature de la matière noire reste inconnue. Ce n’est pas l’énergie sombre. Les courbes de rotation sont qualitatives, sans données d’une galaxie particulière."}
      },
      "sources":[{"label":"NASA · Dark Matter","url":"https://science.nasa.gov/dark-matter/"},{"label":"ESO · Galaxy rotation and dark matter","url":"https://elt.eso.org/science/cosmodm/"}]
    },
    {
      "id":"dark-energy", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["hubble-constant","dark-matter","universe-age"],
      "texts":{
        "de":{"title":"Dunkle Energie: Warum beschleunigt die Expansion?","explanation":"Beobachtungen ferner Supernovae und weitere kosmologische Messungen zeigen, dass sich die Expansion in der jüngeren Geschichte des Universums beschleunigt hat. Dunkle Energie ist die Bezeichnung für die dafür angenommene Komponente im Standardmodell. Sie wirkt auf die großräumige Entwicklung des Raums.","closing":"Eine mögliche Erklärung ist die kosmologische Konstante. In diesem Modell bleibt die Energiedichte des Vakuums gleich, während sich die Materie mit der Expansion auf ein immer größeres Volumen verteilt. So gewinnt die dunkle Energie an Einfluss.","note":"Dunkle Energie ist kein anderer Name für dunkle Materie und kein Treibstoff, der Galaxien durch den Raum schiebt. Die Grafik zeigt nur das Prinzip der späten Beschleunigung, nicht die gesamte Expansionsgeschichte."},
        "en":{"title":"Dark energy: Why is expansion accelerating?","explanation":"Distant supernovae and other cosmological measurements show that expansion accelerated during the universe’s more recent history. Dark energy names the component invoked to explain this in the standard model. It affects space’s large-scale evolution.","closing":"One possible explanation is the cosmological constant. In this model, the energy density of the vacuum stays constant while matter spreads through an ever larger volume. Dark energy therefore becomes more influential over time.","note":"Dark energy is not another name for dark matter or fuel pushing galaxies through space. The graphic illustrates late acceleration only, not the whole expansion history."},
        "fr":{"title":"Énergie sombre : pourquoi l’expansion accélère-t-elle ?","explanation":"Les supernovas lointaines et d’autres mesures cosmologiques montrent une accélération de l’expansion dans l’histoire récente de l’Univers. L’énergie sombre est la composante invoquée pour l’expliquer dans le modèle standard. Elle agit sur l’évolution de l’espace à grande échelle.","closing":"La constante cosmologique offre une explication possible. Dans ce modèle, la densité d’énergie du vide reste constante tandis que la matière se répartit dans un volume croissant. L’influence de l’énergie sombre augmente donc avec le temps.","note":"L’énergie sombre n’est pas la matière noire ni un carburant poussant les galaxies dans l’espace. Le dessin illustre seulement l’accélération tardive, pas toute l’histoire de l’expansion."}
      },
      "sources":[{"label":"NASA · Dark Energy","url":"https://science.nasa.gov/dark-energy/"},{"label":"NASA · Expansion history","url":"https://science.nasa.gov/universe/overview/"}]
    },
    {
      "id":"gravitational-lensing", "kind":"cosmology", "reviewedOn":"2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related":["dark-matter","cosmological-redshift","gravitational-constant"],
      "texts":{
        "de":{"title":"Gravitationslinsen: Wenn Masse Licht umlenkt","explanation":"Eine Vordergrundgalaxie oder ein Galaxienhaufen krümmt die Raumzeit. Licht einer weiter entfernten Quelle kann uns dadurch auf verschiedenen Wegen erreichen. Es entstehen verzerrte Bögen, mehrere Bilder derselben Quelle oder bei passender Ausrichtung ein Einsteinring.","closing":"Licht, das uns aus zwei Richtungen erreicht, lässt die Quelle an zwei Stellen am Himmel erscheinen. Aus den Bildpositionen und Verzerrungen lässt sich die Massenverteilung der Linse erschließen, einschließlich der dunklen Materie. Die Vergrößerung kann zudem ferne Galaxien sichtbar machen.","note":"Keine Glaslinse: Entscheidend ist die Gravitation. Die Skizze zeigt zwei mögliche Lichtwege, keine maßstäbliche Strahlenrechnung. Ein vollständiger Ring verlangt eine besonders passende Ausrichtung; nicht jede Linse erzeugt einen."},
        "en":{"title":"Gravitational lenses: When mass bends light","explanation":"A foreground galaxy or galaxy cluster curves spacetime. Light from a more distant source can then reach us along different paths. We may see distorted arcs, multiple images of one source, or an Einstein ring with suitable alignment.","closing":"Light arriving from two directions makes the same source appear in two places on the sky. Image positions and distortions help map the mass of the lens, including dark matter. Magnification can also bring distant galaxies into view.","note":"Not a glass lens: gravity is responsible. The sketch shows two possible light paths, not a ray calculation to scale. A complete ring requires special alignment; not every lens produces one."},
        "fr":{"title":"Lentilles gravitationnelles : la masse dévie la lumière","explanation":"Une galaxie ou un amas au premier plan courbe l’espace-temps. La lumière d’une source plus lointaine peut alors nous parvenir par plusieurs chemins. On voit des arcs déformés, plusieurs images de la même source ou, avec un bon alignement, un anneau d’Einstein.","closing":"Si la lumière nous parvient de deux directions, la même source apparaît à deux endroits du ciel. La position et la déformation des images renseignent sur la répartition de la masse de la lentille, matière noire comprise. Le grossissement peut aussi révéler des galaxies lointaines.","note":"Pas une lentille en verre : c’est la gravité qui agit. Le schéma montre deux chemins possibles, sans calcul à l’échelle. Un anneau complet demande un alignement particulier ; toutes les lentilles n’en forment pas."}
      },
      "sources":[{"label":"NASA · Hubble Gravitational Lenses","url":"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/"},{"label":"ESA/Hubble · Gravitational lensing","url":"https://esahubble.org/wordbank/gravitational-lensing/"}]
    },
    {
      "id": "drake-equation",
      "kind": "life",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related": ["fermi-paradox", "seti-search", "earth-life"],
      "texts": {
        "de": {
          "title": "Drake: Wie viele könnten da draußen sein?",
          "explanation": "Wie viele Zivilisationen in der Milchstraße senden zur gleichen Zeit nachweisbare Signale aus? Frank Drake zerlegte die Frage in sieben Faktoren. Einer davon ist die Dauer L. Probiere aus, wie viel sie ausmacht.",
          "facts": [
            ["R★", "Geeignete neue Sterne pro Jahr. Beispiel: 2/Jahr."],
            ["fₚ", "Anteil dieser Sterne mit Planeten. Beispiel: 0,5."],
            ["nₑ", "Im Mittel geeignete Lebensräume pro Planetensystem. Beispiel: 2."],
            ["fₗ", "Anteil geeigneter Welten, auf denen Leben entsteht. Beispiel: 0,1."],
            ["fᵢ", "Anteil belebter Welten, auf denen Intelligenz entsteht. Beispiel: 0,1."],
            ["f꜀", "Anteil intelligenter Zivilisationen mit nachweisbarer Kommunikation. Beispiel: 0,1."],
            ["L", "Dauer dieser nachweisbaren Phase. Beispiel: 10.000 Jahre."]
          ],
          "closing": "Mit 10.000 Jahren für L ergibt sich N = 20. Bei nur 100 Jahren sinkt der Erwartungswert auf 0,2. Das entspricht im Mittel einer Zivilisation je fünf vergleichbaren Galaxien.",
          "note": "Gedankenrechnung, keine belastbare Schätzung. Besonders die Faktoren für Leben, Intelligenz und Kommunikationsdauer sind unbekannt. Die Gleichung beweist nicht, dass andere Zivilisationen existieren."
        },
        "en": {
          "title": "Drake: How many could be out there?",
          "explanation": "How many civilizations in the Milky Way emit detectable signals at the same time? Frank Drake broke this question down into seven factors. One is the duration L. See how much it matters.",
          "facts": [
            ["R★", "Suitable new stars per year. Example: 2/year."],
            ["fₚ", "Fraction of those stars with planets. Example: 0.5."],
            ["nₑ", "Average suitable habitats per planetary system. Example: 2."],
            ["fₗ", "Fraction of suitable worlds where life emerges. Example: 0.1."],
            ["fᵢ", "Fraction of inhabited worlds where intelligence emerges. Example: 0.1."],
            ["f꜀", "Fraction of intelligent civilizations with detectable communication. Example: 0.1."],
            ["L", "Duration of that detectable phase. Example: 10,000 years."]
          ],
          "closing": "With L set to 10,000 years, N = 20. Shorten L to 100 years and the expected value falls to 0.2. That works out to one civilization per five comparable galaxies on average.",
          "note": "An illustrative calculation, not a reliable estimate. Factors for life, intelligence and communication lifetime are especially uncertain. The equation does not prove that other civilizations exist."
        },
        "fr": {
          "title": "Drake : combien pourraient-ils être ?",
          "explanation": "Combien de civilisations de la Voie lactée émettent en même temps des signaux détectables ? Frank Drake a décomposé la question en sept facteurs. Voyons ce que change la durée L.",
          "facts": [
            ["R★", "Nouvelles étoiles adaptées par an. Exemple : 2/an."],
            ["fₚ", "Proportion de ces étoiles ayant des planètes. Exemple : 0,5."],
            ["nₑ", "Nombre moyen de milieux propices à la vie par système. Exemple : 2."],
            ["fₗ", "Proportion des mondes propices où la vie apparaît. Exemple : 0,1."],
            ["fᵢ", "Proportion des mondes habités où apparaît l’intelligence. Exemple : 0,1."],
            ["f꜀", "Proportion des civilisations intelligentes ayant une communication détectable. Exemple : 0,1."],
            ["L", "Durée de cette phase détectable. Exemple : 10 000 ans."]
          ],
          "closing": "Pour L = 10 000 ans, on obtient N = 20. Avec seulement 100 ans, la valeur attendue tombe à 0,2. Cela représente en moyenne une civilisation pour cinq galaxies comparables.",
          "note": "Calcul illustratif, pas une estimation fiable. Les facteurs liés à la vie, à l’intelligence et à la durée des communications restent très incertains. L’équation ne prouve pas l’existence d’autres civilisations."
        }
      },
      "sources": [{"label":"SETI Institute · Drake Equation","url":"https://www.seti.org/research/seti-101/drake-equation"},{"label":"NASA · Life in the Universe","url":"https://science.nasa.gov/universe/exoplanets/life-in-the-universe-what-are-the-odds/"}]
    },
    {
      "id": "fermi-paradox",
      "kind": "life",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related": ["drake-equation", "dark-forest", "seti-search"],
      "texts": {
        "de": {"title":"Fermi: Wo sind sie alle?","explanation":"1950 fragte Enrico Fermi beim Mittagessen in Los Alamos sinngemäß, wo denn alle seien. Viele Sterne sind älter als die Sonne. Wenn technische Zivilisationen häufig entstehen und sich über lange Zeit ausbreiten, warum haben wir dann noch keine eindeutigen Spuren gefunden?","closing":"Diese Spannung heißt Fermi-Paradoxon. Vielleicht entstehen solche Zivilisationen selten. Vielleicht sind ihre Spuren nur kurz sichtbar oder wir suchen am falschen Ort.","note":"Eine offene Frage, kein Beweis für Einsamkeit. Viele Planeten bedeuten nicht automatisch viele Zivilisationen. Stand der Einordnung: Dezember 2026."},
        "en": {"title":"Fermi: Where is everybody?","explanation":"Over lunch at Los Alamos in 1950, Enrico Fermi asked where everybody was. Many stars are older than the Sun. If technological civilizations arise often and spread over long periods, why have we found no clear traces of them?","closing":"This puzzle is known as the Fermi paradox. Perhaps such civilizations are rare, their traces are short-lived or we are looking in the wrong places.","note":"An open question, not proof that we are alone. Many planets do not automatically mean many civilizations. Assessment: December 2026."},
        "fr": {"title":"Fermi : où sont-ils tous ?","explanation":"En 1950, lors d’un déjeuner à Los Alamos, Enrico Fermi se demande où est passé tout le monde. Bien des étoiles sont plus anciennes que le Soleil. Si des civilisations technologiques apparaissent souvent et se propagent pendant longtemps, pourquoi n’en avons-nous trouvé aucune trace certaine ?","closing":"C’est le paradoxe de Fermi. Peut-être ces civilisations sont-elles rares, leurs traces éphémères ou nos recherches mal orientées.","note":"Une question ouverte, pas une preuve de solitude. Beaucoup de planètes ne signifie pas forcément beaucoup de civilisations. Bilan : décembre 2026."}
      },
      "sources": [{"label":"SETI Institute · Fermi Paradox","url":"https://www.seti.org/research/seti-101/fermi-paradox"},{"label":"SETI Institute · Detection FAQ","url":"https://www.seti.org/about/faq"},{"label":"E. M. Jones · Fermi’s question","url":"https://digital.library.unt.edu/ark:/67531/metadc1096088/"}]
    },
    {
      "id": "dark-forest",
      "kind": "life",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related": ["fermi-paradox", "radio-reach", "seti-search"],
      "texts": {
        "de": {"title":"Dunkler Wald: Warum könnten alle schweigen?","explanation":"Stell dir einen dunklen Wald vor. Du hörst Schritte, weißt aber nicht, wer sich nähert. Würdest du rufen? In Cixin Lius Roman „Der dunkle Wald“ stehen Zivilisationen vor einer ähnlichen Wahl. Wer sendet, könnte seine Position verraten.","closing":"Lichtlaufzeiten erschweren jedes Gespräch: Bei 100 Lichtjahren Entfernung kommt eine Nachricht nach 100 Jahren an. Eine sofortige Antwort wäre frühestens nach insgesamt 200 Jahren zurück.","note":"Science-Fiction und Spekulation, kein belegtes Naturgesetz. Allgemeine Feindseligkeit ist eine Annahme. Seltenes Leben, große Entfernungen und begrenzte Suche sind andere mögliche Erklärungen für fehlende Signale."},
        "en": {"title":"Dark forest: Why might everyone stay silent?","explanation":"Imagine a dark forest. You hear footsteps but have no idea who is approaching. Would you call out? In Cixin Liu’s novel The Dark Forest, civilizations face a similar choice. Sending a signal could give away their location.","closing":"Light-travel times make conversation difficult: across 100 light-years, a message arrives after 100 years. An immediate reply could return no sooner than 200 years after transmission.","note":"Science fiction and speculation, not an established law of nature. Universal hostility is an assumption. Rare life, large distances and limited searches are other possible explanations for missing signals."},
        "fr": {"title":"Forêt sombre : pourquoi garder le silence ?","explanation":"Imagine une forêt sombre. Tu entends des pas, sans savoir qui approche. Appellerais-tu à voix haute ? Dans le roman La Forêt sombre de Cixin Liu, les civilisations font face à un choix semblable. Émettre un signal pourrait révéler leur position.","closing":"Le temps de trajet de la lumière complique tout dialogue : à 100 années-lumière, un message arrive après 100 ans. Une réponse immédiate ne reviendrait pas avant 200 ans au total.","note":"Science-fiction et spéculation, pas une loi naturelle établie. L’hostilité universelle est une hypothèse. La rareté de la vie, les distances et une recherche limitée sont d’autres explications possibles au silence."}
      },
      "sources": [{"label":"Kirkus Reviews · The Dark Forest","url":"https://www.kirkusreviews.com/book-reviews/cixin-liu/the-dark-forest/"},{"label":"SETI Institute · Fermi Paradox","url":"https://www.seti.org/research/seti-101/fermi-paradox"},{"label":"NASA · Light-year","url":"https://science.nasa.gov/exoplanets/what-is-a-light-year/"}]
    },
    {
      "id": "seti-search",
      "kind": "life",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related": ["wow-signal", "radio-reach", "drake-equation"],
      "texts": {
        "de": {"title":"SETI – kommt das Signal wirklich von dort?","explanation":"SETI steht für die Suche nach außerirdischer Intelligenz. Forschende suchen nach möglichen technischen Spuren: etwa sehr schmalbandigen Radiosignalen oder kurzen Lichtpulsen. Ein auffälliger Kandidat wird auf irdische Störungen geprüft und möglichst erneut und unabhängig beobachtet.","closing":"Beim Blick auf Proxima Centauri fiel das Radiosignal BLC1 auf. In anderen Frequenzbereichen fanden Forschende ähnliche Muster, auch wenn das Teleskop woandershin zeigte. Das spricht für eine irdische Störung. Welches Gerät sie erzeugte, blieb offen.","note":"Ein ungewöhnliches Signal allein ist kein Nachweis einer Zivilisation. Auch natürliche Quellen und unsere eigene Technik können auffallen."},
        "en": {"title":"SETI – where did the signal really come from?","explanation":"SETI is the search for extraterrestrial intelligence. Researchers look for possible technological traces, such as very narrow-band radio signals or brief light pulses. An interesting candidate is checked for terrestrial interference and, where possible, observed again and independently.","closing":"The radio signal BLC1 stood out during observations of Proxima Centauri. Researchers found similar patterns at other frequencies even when the telescope pointed elsewhere. This pointed to interference from Earth, though the device responsible remained unidentified.","note":"An unusual signal alone is not evidence of a civilization. Natural sources and our own technology can also stand out."},
        "fr": {"title":"SETI – d’où vient vraiment le signal ?","explanation":"SETI désigne la recherche d’une intelligence extraterrestre. Les scientifiques cherchent des traces techniques possibles, comme des signaux radio à bande très étroite ou de brèves impulsions lumineuses. Un candidat est contrôlé pour exclure les interférences terrestres et, si possible, observé à nouveau et indépendamment.","closing":"Le signal radio BLC1 a attiré l’attention lors d’observations de Proxima du Centaure. À d’autres fréquences, des motifs semblables apparaissaient même quand le télescope pointait ailleurs. Tout indique une interférence terrestre, sans que l’appareil en cause ait été identifié.","note":"Un signal inhabituel ne suffit pas à démontrer une civilisation. Les phénomènes naturels et notre propre technologie peuvent aussi se distinguer."}
      },
      "sources": [{"label":"SETI Institute · A Primer on SETI","url":"https://www.seti.org/research/seti-101/a-primer-on-seti-at-the-seti-institute/"},{"label":"SETI Institute · Signal verification","url":"https://www.seti.org/about/faq"},{"label":"Breakthrough Listen · BLC1","url":"https://breakthroughinitiatives.org/news/33"}]
    },
    {
      "id": "radio-reach",
      "kind": "life",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related": ["seti-search", "light-year", "sunlight-delay"],
      "texts": {
        "de": {"title":"Wie weit sind unsere Radiosignale gekommen?","explanation":"Radiosignale breiten sich im leeren Raum mit Lichtgeschwindigkeit aus. Eine Welle, die vor 100 Jahren die Erde verließ, kann heute rund 100 Lichtjahre entfernt sein. Verglichen mit dem etwa 100.000 Lichtjahre großen Durchmesser der Milchstraße ist das nur eine winzige Nachbarschaft.","closing":"Stell dir in 100 Lichtjahren Entfernung eine zweite Erde vor. Könnte sie uns hören? Ein gebündelter Radarimpuls ist in Strahlrichtung viel leichter zu empfangen als ein schwaches Rundfunksignal. Auch Frequenz, Empfangsantenne und Beobachtungszeit spielen eine Rolle.","note":"Die 100 Jahre sind ein festes Rechenbeispiel, keine scharfe Grenze der menschlichen Radio-Geschichte. Die gedachte Signalkugel ist keine gleichmäßig gefüllte oder überall nachweisbare Funkblase."},
        "en": {"title":"How far have our radio signals travelled?","explanation":"Radio signals travel at light speed in empty space. A wave that left Earth 100 years ago can now be about 100 light-years away. Compared with the Milky Way’s roughly 100,000-light-year diameter, that is a tiny neighbourhood.","closing":"Imagine a second Earth 100 light-years away. Could it hear us? A radar pulse aimed straight at it would be much easier to detect than a faint broadcast. Frequency, receiving antenna and observing time also matter.","note":"The 100 years are a fixed example, not a sharp starting date for human radio history. The imagined sphere is neither uniformly filled nor a bubble detectable everywhere."},
        "fr": {"title":"Jusqu’où nos signaux radio ont-ils voyagé ?","explanation":"Dans le vide, les signaux radio voyagent à la vitesse de la lumière. Une onde partie de la Terre il y a 100 ans peut aujourd’hui se trouver à environ 100 années-lumière. Face aux quelque 100 000 années-lumière de diamètre de la Voie lactée, c’est un tout petit voisinage.","closing":"Imagine une seconde Terre à 100 années-lumière. Pourrait-elle nous entendre ? Une impulsion radar dirigée vers elle serait bien plus facile à détecter qu’une faible émission de radio. La fréquence, l’antenne et la durée d’observation comptent aussi.","note":"Les 100 ans sont un exemple fixe, pas une date précise de début de l’histoire radio humaine. La sphère imaginée n’est ni uniformément remplie ni détectable partout."}
      },
      "sources": [{"label":"SETI Institute · Earth Detecting Earth","url":"https://www.seti.org/news/earth-detecting-earth/"},{"label":"NASA · Milky Way","url":"https://science.nasa.gov/universe/galaxies/"},{"label":"Sheikh et al. · Earth Detecting Earth","url":"https://arxiv.org/abs/2502.02614"}]
    },
    {
      "id": "wow-signal",
      "kind": "life",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "related": ["seti-search", "fermi-paradox"],
      "texts": {
        "de": {"title":"Wow!-Signal: 72 Sekunden voller Fragen","explanation":"Am 15. August 1977 zeichnete das Radioteleskop Big Ear ein auffälliges Signal über sechs Messintervalle von je rund zwölf Sekunden auf. Jerry Ehman markierte den Ausdruck mit „Wow!“. Die Folge 6EQUJ5 codiert steigende und wieder fallende Signalstärke, keine entschlüsselte Botschaft.","closing":"Pro Zyklus maß Big Ear zehn Sekunden lang. Der Rechner brauchte rund zwei weitere Sekunden. Auf dem Ausdruck steht E für 14, Q für 26, U für 30 und J für 19. Der höchste Messwert lag also bei mindestens 30 und unter 31.","note":"Das Signal wurde nicht eindeutig wiederholt beobachtet. Seine Herkunft ist nicht gesichert; auch natürliche Erklärungen werden untersucht. Kein bestätigter Nachweis außerirdischer Technik. Die 72 Sekunden sind das Beobachtungsfenster, nicht die bewiesene gesamte Sendedauer."},
        "en": {"title":"Wow! signal: 72 seconds of questions","explanation":"On 15 August 1977, the Big Ear radio telescope recorded an unusual signal across six measurement intervals of about twelve seconds each. Jerry Ehman marked the printout with “Wow!”. The sequence 6EQUJ5 encodes rising and falling signal strength, not a decoded message.","closing":"Big Ear measured for ten seconds per cycle. Processing took about two more seconds. On the printout E stands for 14, Q for 26, U for 30 and J for 19. The strongest reading therefore fell in the range from 30 up to, but below, 31.","note":"The signal has not been unambiguously detected again. Its origin is unsettled; natural explanations are also being studied. It is not confirmed alien technology. The 72 seconds are the observing window, not a proven total transmission duration."},
        "fr": {"title":"Signal Wow! : 72 secondes de questions","explanation":"Le 15 août 1977, le radiotélescope Big Ear a enregistré un signal inhabituel pendant six intervalles d’environ douze secondes. Jerry Ehman a annoté l’imprimé d’un « Wow! ». La suite 6EQUJ5 code une intensité qui monte puis redescend, pas un message déchiffré.","closing":"À chaque cycle, Big Ear mesurait le signal pendant dix secondes. Le traitement prenait environ deux secondes de plus. Sur le relevé, E vaut 14, Q vaut 26, U vaut 30 et J vaut 19. La valeur maximale était donc comprise entre 30 inclus et 31 exclu.","note":"Le signal n’a pas été redétecté de manière certaine. Son origine reste incertaine ; des explications naturelles sont aussi étudiées. Ce n’est pas une preuve de technologie extraterrestre. Les 72 secondes correspondent à la fenêtre d’observation, pas à une durée totale d’émission établie."}
      },
      "sources": [{"label":"Big Ear · Jerry Ehman: Wow! report","url":"https://www.bigear.org/wow20th.htm"},{"label":"Méndez et al. (2025) · Archival reanalysis (preprint)","url":"https://arxiv.org/abs/2508.10657"},{"label":"J. Ehman · 6EQUJ5","url":"https://bigear.org/6equj5.htm"}]
    },
    {
      "id": "planet-order-de",
      "related": ["planet-order-fr","mercury-year","neptune-year"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Planeten der Reihe nach",
          "explanation": "Lies die Anfangsbuchstaben von links nach rechts. Von der Sonne aus folgen Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus und Neptun. Das erste M steht für Merkur, das zweite für Mars."
        },
        "en": {
          "title": "The planets in order",
          "explanation": "Read the initials of the German words from left to right. Moving out from the Sun, they give Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The first M is Mercury and the second is Mars.",
          "subtitle": "My father explains our night sky to me every Sunday."
        },
        "fr": {
          "title": "Les planètes dans l’ordre",
          "explanation": "Lis les initiales de la phrase allemande en partant du Soleil. Elles donnent Mercure, Vénus, la Terre (Erde en allemand), Mars, Jupiter, Saturne, Uranus et Neptune. Le E de la troisième place rappelle Erde.",
          "subtitle": "Mon père m’explique notre ciel nocturne chaque dimanche."
        }
      },
      "sources": [
        {
          "label": "DLR · Planeten-Merksatz",
          "url": "https://www.dlr.de/de/next/schule-und-ausbildung/scienceathome/das-sonnensystem-fur-zu-hause"
        },
        {"label":"NASA · Planets","url":"https://science.nasa.gov/solar-system/planets/"}
      ],
      "original": {
        "language": "de",
        "text": "Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel."
      }
    },
    {
      "id": "compass",
      "related": ["polaris-north","dipper-polaris"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Himmelsrichtungen",
          "explanation": "Schau nach Norden und drehe dich in Gedanken jeweils eine Vierteldrehung nach rechts. Du blickst nacheinander nach Osten, Süden und Westen. Die Anfangsbuchstaben des Merksatzes ergeben N–O–S–W."
        },
        "en": {
          "title": "Compass directions",
          "explanation": "Face north and turn right a quarter turn at a time. You face east, south and west in turn. The German phrase gives N–O–S–W because east is Osten. An English compass reads N–E–S–W.",
          "subtitle": "Never wash without soap."
        },
        "fr": {
          "title": "Les points cardinaux",
          "explanation": "Face au nord, tourne d’un quart de tour vers la droite à chaque fois. Tu regardes successivement vers l’est, le sud et l’ouest. En allemand, Osten signifie est et Westen signifie ouest. La phrase donne donc N–O–S–W, contre N–E–S–O sur la boussole française.",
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
      "related": ["moon-quarters-fr","moon-apparent-size","red-lunar-eclipse"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Die Mondsichel lesen",
          "explanation": "Die Form ) erinnert an die zunehmende Sichel, die Form ( an die abnehmende. „Zu“ und „zunehmend“ beginnen gleich.",
          "note": "Faustregel für mittlere nördliche Breiten. Die Sichel kann am Himmel schräg liegen. Eine schmale Sichel kurz nach Sonnenuntergang im Westen nimmt zu, vor Sonnenaufgang im Osten nimmt sie ab."
        },
        "en": {
          "title": "Reading the lunar crescent",
          "explanation": "The shape ) suggests waxing; ( suggests waning. In German, zu and zunehmend share their opening letters.",
          "subtitle": "Closing bracket: waxing. Opening bracket: waning.",
          "note": "A guide for northern mid-latitudes. The crescent may appear tilted. A thin crescent in the west just after sunset is waxing. In the east just before sunrise it is waning."
        },
        "fr": {
          "title": "Lire le croissant de Lune",
          "explanation": "La forme ) rappelle la Lune croissante, la forme ( la Lune décroissante. En allemand, zu et zunehmend commencent de la même façon.",
          "subtitle": "Parenthèse fermante : Lune croissante. Parenthèse ouvrante : Lune décroissante.",
          "note": "Ce repère vaut aux latitudes moyennes du Nord. Le croissant peut sembler incliné. Si tu vois un fin croissant à l’ouest juste après le coucher du Soleil, la Lune croît. À l’est juste avant son lever, la Lune décroît."
        }
      },
      "sources": [
        {"label":"NASA · Moon phases","url":"https://science.nasa.gov/moon/moon-phases/"},
        {
          "label": "ESERO Germany · Mondphasen",
          "url": "https://esero.de/files/8f615a1d-2aab-4584-9dd8-63a4fbcba7a0/download/erde_weltall_mondphasen_daumenkino_mond.pdf"
        }
      ],
      "original": {
        "language": "de",
        "text": "Klammer zu: zunehmend. Klammer auf: abnehmend."
      }
    },
    {
      "id": "spectral-classes",
      "related": ["star-colors","stellar-absorption"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Sterne von heiß nach kühl",
          "explanation": "Die Anfangsbuchstaben O–B–A–F–G–K–M ordnen die klassischen Spektralklassen nach abnehmender Oberflächentemperatur. Unsere Sonne gehört zur Klasse G. Im Merksatz findest du sie im Wort „gibt’s“."
        },
        "en": {
          "title": "Stars from hot to cool",
          "explanation": "The initials of the German words give O–B–A–F–G–K–M, the classical spectral classes in order of decreasing surface temperature. Our Sun belongs to class G. Look for the word “gibt’s” in the phrase.",
          "subtitle": "Oh, all fixed stars have distinguishing features."
        },
        "fr": {
          "title": "Des étoiles chaudes aux froides",
          "explanation": "Les initiales des mots allemands donnent O–B–A–F–G–K–M, les classes spectrales classiques par température de surface décroissante. Le Soleil appartient à la classe G. Dans la phrase, c’est le G de « gibt’s ».",
          "subtitle": "Oh, toutes les étoiles fixes ont des caractéristiques distinctives."
        }
      },
      "sources": [
        {"label":"NASA · Stars","url":"https://science.nasa.gov/exoplanets/stars/"},
        {"label":"NASA · Solar spectral class","url":"https://science.nasa.gov/learn/basics-of-space-flight/chapter1-1/"},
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
      "related": [
        "stellar-temperature",
        "spectral-classes",
        "betelgeuse-supergiant"
      ],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 60
      },
      "texts": {
        "de": {
          "title": "Die Eigenfarbe verrät die Temperatur",
          "explanation": "Vergleiche zwei gegenüberliegende Ecken des Orion. Rigel leuchtet blauweiß, Beteigeuze rötlich. Je heißer die Oberfläche eines Sterns ist, desto größer ist der Anteil blauen Lichts im Vergleich zum roten. Staub auf dem Lichtweg kann einen Stern röter erscheinen lassen."
        },
        "en": {
          "title": "Intrinsic colour reveals temperature",
          "explanation": "Compare opposite corners of Orion. Rigel looks blue-white and Betelgeuse reddish. The hotter a star’s surface, the more blue light it emits relative to red light. Dust along the way can make a star look redder.",
          "subtitle": "Blue stars have hotter surfaces than red stars."
        },
        "fr": {
          "title": "La couleur intrinsèque révèle la température",
          "explanation": "Compare deux coins opposés d’Orion. Rigel paraît blanc bleuté et Bételgeuse rougeâtre. Plus la surface est chaude, plus l’étoile émet de lumière bleue par rapport à la lumière rouge. La poussière peut rougir la lumière qui nous parvient.",
          "subtitle": "Les étoiles bleues ont des surfaces plus chaudes que les rouges."
        }
      },
      "sources": [
        {
          "label": "NASA · Rigel and Betelgeuse",
          "url": "https://science.nasa.gov/universe/stories/quick-reads/discovering-the-universe-through-the-constellation-orion/"
        },
        {
          "label": "NASA · Stars",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        },
        {
          "label": "NASA · Interstellar reddening",
          "url": "https://science.nasa.gov/missions/hubble/hubble-captures-a-cluster-in-the-heart-of-the-milky-way/"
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
      "related": ["meteor-shower-radiant","asteroid-belt"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Was genau ist eine Sternschnuppe?",
          "explanation": "Ein kleiner Gesteins- oder Metallbrocken im All heißt Meteoroid. Tritt er in die Atmosphäre ein, kann eine Leuchtspur entstehen. Diese Sternschnuppe heißt Meteor. Erreicht ein Rest den Boden, ist er ein Meteorit."
        },
        "en": {
          "title": "What exactly is a shooting star?",
          "explanation": "A small piece of rock or metal in space is a meteoroid. When it enters the atmosphere, it can produce a streak of light. That shooting star is a meteor. A fragment that reaches the ground is a meteorite.",
          "subtitle": "In space a meteoroid, as a flash a meteor, on the ground a meteorite."
        },
        "fr": {
          "title": "Qu’est-ce qu’une étoile filante ?",
          "explanation": "Un petit fragment de roche ou de métal dans l’espace est un météoroïde. Son entrée dans l’atmosphère peut produire une traînée lumineuse. Cette étoile filante est un météore. Un fragment qui atteint le sol est une météorite.",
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
      "related": ["sunlight-delay","proxima-neighbor","cosmological-redshift"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Eine Strecke aus Licht",
          "explanation": "Licht legt im Vakuum in einer Sekunde fast 300.000 Kilometer zurück. In einem Jahr sind es rund 9,46 Billionen Kilometer. Diese Strecke heißt Lichtjahr. Einen Stern in zehn Lichtjahren Entfernung siehst du deshalb so, wie er vor zehn Jahren aussah."
        },
        "en": {
          "title": "A distance measured with light",
          "explanation": "Light travels almost 300,000 kilometres in one second in a vacuum. In a year it covers about 9.46 trillion kilometres. That distance is one light-year. You see a star ten light-years away as it was ten years ago.",
          "subtitle": "A light-year is a year’s journey."
        },
        "fr": {
          "title": "Une distance mesurée par la lumière",
          "explanation": "Dans le vide, la lumière parcourt près de 300 000 kilomètres en une seconde et environ 9 460 milliards de kilomètres en un an. Cette distance est une année-lumière. Une étoile située à dix années-lumière nous apparaît telle qu’elle était il y a dix ans.",
          "subtitle": "Une année-lumière, c’est le trajet de la lumière en un an."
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
      "id": "dipper-polaris",
      "related": [
        "regulus-leo",
        "polaris-north"
      ],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 60
      },
      "texts": {
        "de": {
          "title": "Wie finde ich den Polarstern mit dem Großen Wagen?",
          "explanation": "Suche die sieben Sterne des Großen Wagens. Drei bilden die Deichsel, vier den Kasten. Nimm die Kante gegenüber der Deichsel. Gehe vom Kastenboden bei Merak zum Rand bei Dubhe. Verlängere diese Linie ab Dubhe um etwa fünf solcher Abstände. Dort findest du den Polarstern am Ende der Deichsel des Kleinen Wagens.",
          "note": "Auf der Nordhalbkugel liegt der Nordpunkt am Horizont ungefähr senkrecht unter dem Polarstern."
        },
        "en": {
          "title": "How do I find Polaris with the Big Dipper?",
          "explanation": "Find the seven stars of the Big Dipper. Three form the handle and four form the bowl. On the side opposite the handle, start at Merak at the bottom and trace a line to Dubhe at the rim. Continue past Dubhe for about five times that distance. Look for Polaris at the tip of the Little Dipper’s handle.",
          "note": "In the Northern Hemisphere, the point on the horizon directly below Polaris is close to true north."
        },
        "fr": {
          "title": "Comment trouver la Polaire avec la Grande Casserole ?",
          "explanation": "Repère les sept étoiles de la Grande Casserole. Trois dessinent le manche et quatre la cuve. Du côté opposé au manche, pars de Merak, au fond, et rejoins Dubhe, sur le bord. Prolonge cette ligne au-delà de Dubhe d’environ cinq fois la distance entre ces deux étoiles. Tu trouveras la Polaire au bout du manche de la Petite Casserole.",
          "note": "Dans l’hémisphère Nord, le point de l’horizon à la verticale de la Polaire indique approximativement le nord."
        }
      },
      "sources": [
        {
          "label": "LPI · Polaris",
          "url": "https://www.lpi.usra.edu/education/skytellers/polaris/"
        },
        {
          "label": "NASA · Polaris",
          "url": "https://science.nasa.gov/solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it/"
        }
      ]
    },
    {
      "id": "galilean-moons",
      "related": ["jupiter-size","jupiter-spin"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Jupiters vier große Monde",
          "explanation": "I–E–G–K: Io, Europa, Ganymed, Kallisto. Die Bahnen folgen von innen nach außen in dieser Reihenfolge. Im Fernrohr kann Kallisto trotzdem näher an Jupiter erscheinen, wenn du fast genau entlang der Verbindungslinie zwischen beiden blickst.",
          "mnemonic": "Ich esse grüne Karotten."
        },
        "en": {
          "title": "Jupiter’s four large moons",
          "explanation": "I–E–G–C: Io, Europa, Ganymede, Callisto. Their orbits are listed from the innermost to the outermost. In a telescope, even distant Callisto can appear close to Jupiter when the two nearly line up along your line of sight.",
          "mnemonic": "I Eat Green Carrots."
        },
        "fr": {
          "title": "Les quatre grandes lunes de Jupiter",
          "explanation": "I–E–G–C : Io, Europe, Ganymède, Callisto. Les orbites sont classées de la plus proche à la plus éloignée de Jupiter. Au télescope, même Callisto peut sembler proche de Jupiter quand les deux astres sont presque alignés dans notre direction.",
          "mnemonic": "Il est grand, Charles !"
        }
      },
      "sources": [
        {
          "label": "Swarthmore College · Jupiter’s Moons",
          "url": "https://astro.swarthmore.edu/astro1/labs/Astro1_S14_lab3_Jupiters_Moons_update.pdf"
        },
        {
          "label": "Wikilivres · Liste de mnémoniques",
          "url": "https://fr.wikibooks.org/wiki/Liste_de_mn%C3%A9moniques#Ordre_des_quatre_lunes_principales_de_Jupiter"
        },
        {"label":"NASA · Galilean satellites","url":"https://science.nasa.gov/photojournal/the-galilean-satellites/"}
      ]
    },
    {
      "id": "moon-quarters-fr",
      "related": ["moon-brackets","moon-apparent-size"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Erstes oder letztes Viertel?",
          "explanation": "Beim ersten Viertel ist die rechte Hälfte hell: Denke dir links einen Strich nach unten dazu – ein p. Beim letzten Viertel ist links hell: Ein Strich rechts nach oben ergibt ein d.",
          "subtitle": "p wie premier (erstes Viertel), d wie dernier (letztes Viertel).",
          "note": "Die Skizze gilt für mittlere nördliche Breiten und kann am Himmel gedreht erscheinen. „Viertel“ bezeichnet den Fortschritt im Phasenzyklus. Von der Mondscheibe sehen wir bei beiden Vierteln die Hälfte beleuchtet."
        },
        "en": {
          "title": "First or last quarter?",
          "explanation": "At first quarter the right half is bright: imagine a stroke extending down on the left to make p. At last quarter the left half is bright: an upward stroke on the right makes d.",
          "subtitle": "p for premier (first), d for dernier (last).",
          "note": "The sketch is for northern mid-latitudes and may appear tilted in the sky. “Quarter” refers to progress through the lunar cycle. At both quarters we see half of the Moon’s disc lit up."
        },
        "fr": {
          "title": "Premier ou dernier quartier ?",
          "explanation": "Au premier quartier, la moitié droite est éclairée : prolonger le bord gauche vers le bas pour former p. Au dernier, la moitié gauche est éclairée : prolonger le bord droit vers le haut pour former d.",
          "note": "Le dessin vaut aux latitudes moyennes du Nord et peut paraître incliné dans le ciel. Le mot « quartier » indique où en est la lunaison. Dans les deux cas, la moitié du disque lunaire est éclairée à nos yeux."
        }
      },
      "sources": [
        {"label":"NASA · Moon phases","url":"https://science.nasa.gov/moon/moon-phases/"},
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
      "related": ["planet-order-de","mercury-year","neptune-year"],
      "kind": "mnemonic",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":60},
      "texts": {
        "de": {
          "title": "Planeten merken auf Französisch",
          "explanation": "Von der Sonne nach außen folgen Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus und Neptune. Der dritte Buchstabe ist hier ein T. Das französische Wort für Erde lautet Terre.",
          "subtitle": "Hier bin ich ganz nass, ich bin eine Wolke."
        },
        "en": {
          "title": "Remembering planets in French",
          "explanation": "Read the French initials outward from the Sun. They stand for Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus and Neptune. The third letter is T because Earth is Terre in French.",
          "subtitle": "Here I am all wet, I am a cloud."
        },
        "fr": {
          "title": "Retenir les planètes",
          "explanation": "En partant du Soleil, les initiales donnent Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus et Neptune. Pour distinguer les deux M, retiens que « Me » évoque Mercure et « mouillée » rappelle Mars."
        }
      },
      "sources": [
        {"label":"NASA · Planets","url":"https://science.nasa.gov/solar-system/planets/"},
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
      "related": ["venus-rotation","planet-order-de"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Ein Tag auf Merkur dauert zwei Merkurjahre",
          "explanation": "Merkur umrundet die Sonne in rund 88 Erdentagen. Während zweier Umläufe dreht er sich genau dreimal um die eigene Achse. Bis die Sonne am selben Ort wieder denselben Stand im Tageslauf erreicht, vergehen rund 176 Erdentage."
        },
        "en": {
          "title": "A day on Mercury lasts two Mercury years",
          "explanation": "Mercury orbits the Sun in about 88 Earth days. It spins exactly three times in every two orbits. One full cycle of daylight and darkness therefore takes about 176 Earth days."
        },
        "fr": {
          "title": "Sur Mercure, un jour dure deux années mercuriennes",
          "explanation": "Mercure fait le tour du Soleil en 88 jours terrestres environ. En deux révolutions, elle tourne exactement trois fois sur elle-même. Un cycle complet de jour et de nuit dure donc environ 176 jours terrestres."
        }
      },
      "sources": [
        {"label":"NASA · Mercury Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html"},
        {
          "label": "NASA · Mercury",
          "url": "https://science.nasa.gov/mercury/facts/"
        }
      ]
    },
    {
      "id": "venus-heat",
      "related": ["mercury-year","venus-rotation"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Venus ist heißer als Merkur.",
          "explanation": "Merkur liegt näher an der Sonne. Auf seiner Tagseite erreicht der Boden bis zu 430 °C, nachts kühlt er bis auf etwa −180 °C ab. Die dichte Atmosphäre der Venus enthält sehr viel Kohlendioxid. Ihr starker Treibhauseffekt hält die Oberfläche selbst nachts bei rund 467 °C."
        },
        "en": {
          "title": "Venus is hotter than Mercury.",
          "explanation": "Mercury is closer to the Sun. Its surface can reach 430 °C by day and drop to about −180 °C at night. Venus has a dense atmosphere rich in carbon dioxide. Its powerful greenhouse effect keeps the surface near 467 °C even at night."
        },
        "fr": {
          "title": "Vénus est plus chaude que Mercure.",
          "explanation": "Mercure est plus proche du Soleil. Son sol peut atteindre 430 °C le jour et descendre à environ −180 °C la nuit. Sur Vénus, l’atmosphère dense et riche en dioxyde de carbone produit un effet de serre si puissant que la température au sol reste proche de 467 °C même la nuit."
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
      "related": ["venus-heat","uranus-tilt","jupiter-spin"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Wie lange dauert ein Tag auf der Venus?",
          "explanation": "Gegenüber den Sternen dreht sich die Venus in rund 243 Erdentagen einmal um sich selbst. Für einen Umlauf um die Sonne braucht sie nur 225. Sie dreht sich entgegen ihrem Umlaufsinn. Deshalb vergehen von einem Sonnenmittag zum nächsten nur etwa 117 Erdentage."
        },
        "en": {
          "title": "How long is a day on Venus?",
          "explanation": "Venus takes about 243 Earth days to spin once relative to the stars and only 225 to orbit the Sun. It spins in the opposite direction to its orbital motion. As a result, only about 117 Earth days pass from one solar noon to the next."
        },
        "fr": {
          "title": "Combien de temps dure un jour sur Vénus ?",
          "explanation": "Vénus tourne sur elle-même en 243 jours terrestres environ par rapport aux étoiles. Elle fait le tour du Soleil en seulement 225 jours. Comme elle tourne sur elle-même dans le sens opposé à sa révolution, deux midis solaires successifs ne sont séparés que de 117 jours terrestres environ."
        }
      },
      "sources": [
        {"label":"NASA · Venus Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html"},
        {
          "label": "NASA · Venus",
          "url": "https://science.nasa.gov/venus/venus-facts/"
        }
      ]
    },
    {
      "id": "earth-life",
      "related": ["drake-equation","seti-search","cosmic-wood"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Die Erde ist der einzige bekannte belebte Planet.",
          "explanation": "Auf der Erde leben Mikroorganismen sogar in heißen Quellen und tief im Gestein. Wo Forschende anderswo flüssiges Wasser oder organische Moleküle finden, entdecken sie mögliche Zutaten für Leben. Ob dort tatsächlich etwas lebt, ist eine eigene Frage."
        },
        "en": {
          "title": "Earth is the only planet known to host life.",
          "explanation": "On Earth, microbes thrive even in hot springs and deep inside rocks. Finding liquid water or organic molecules elsewhere tells us that some ingredients for life are present. Whether anything lives there is a separate question."
        },
        "fr": {
          "title": "La Terre est la seule planète connue abritant la vie.",
          "explanation": "Sur Terre, des microbes vivent jusque dans les sources chaudes et au cœur des roches. Trouver de l’eau liquide ou des molécules organiques ailleurs révèle la présence de certains ingrédients de la vie. Reste à savoir si des êtres vivants s’y trouvent."
        }
      },
      "sources": [
        {"label":"NASA · Life in terrestrial hot springs","url":"https://astrobiology.nasa.gov/news/life-in-the-extreme-terrestrial-hot-springs/"},
        {"label":"NASA · Life in the Universe","url":"https://science.nasa.gov/universe/exoplanets/life-in-the-universe-what-are-the-odds/"},
        {
          "label": "NASA · Solar System",
          "url": "https://science.nasa.gov/solar-system/solar-system-facts/"
        }
      ]
    },
    {
      "id": "mars-rust",
      "related": ["cosmic-iron","asteroid-belt","mars-retrograde"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Warum ist Mars rot?",
          "explanation": "Feiner Staub bedeckt weite Teile des Mars. Seine rötliche Farbe stammt von oxidiertem Eisen. Welches Mineral prägt den Farbton? In Laborversuchen passte eine Mischung mit Ferrihydrit besonders gut zu den Messungen. Dieses rostähnliche Mineral kann sich in Gegenwart von Wasser bilden."
        },
        "en": {
          "title": "Why is Mars red?",
          "explanation": "Fine dust covers much of Mars. Oxidized iron gives it a reddish colour. Which mineral accounts for the shade? In laboratory tests, a mixture containing ferrihydrite matched the observations particularly well. This rust-like mineral can form in the presence of water."
        },
        "fr": {
          "title": "Pourquoi Mars est-elle rouge ?",
          "explanation": "Une fine poussière recouvre une grande partie de Mars. Le fer oxydé lui donne sa couleur rougeâtre. Quel minéral explique cette teinte ? En laboratoire, un mélange contenant de la ferrihydrite a particulièrement bien reproduit les observations. Ce minéral proche de la rouille peut se former en présence d’eau."
        }
      },
      "sources": [
        {"label":"ESA · Ferrihydrite and Martian dust","url":"https://www.esa.int/articles/about-us/directorates/science/mars-express/have-we-been-wrong-about-why-mars-is-red"},
        {
          "label": "NASA · Mars",
          "url": "https://science.nasa.gov/mars/facts/"
        }
      ]
    },
    {
      "id": "jupiter-size",
      "related": ["galilean-moons","jupiter-spin","weight-on-worlds"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Jupiter ist der größte Planet unseres Sonnensystems.",
          "explanation": "Elf Erdkugeln nebeneinander wären etwa so breit wie Jupiter. Beim Volumen wird der Unterschied viel größer. Verdoppelt man den Durchmesser einer Kugel, wächst ihr Volumen auf das Achtfache. Jupiter hat rund 1.320-mal so viel Volumen wie die Erde."
        },
        "en": {
          "title": "Jupiter is the largest planet in our solar system.",
          "explanation": "Eleven Earths side by side would span roughly the diameter of Jupiter. The difference in volume is much greater. Doubling a sphere’s diameter increases its volume eightfold. Jupiter has about 1,320 times Earth’s volume."
        },
        "fr": {
          "title": "Jupiter est la plus grande planète du Système solaire.",
          "explanation": "Onze Terres côte à côte couvriraient à peu près le diamètre de Jupiter. La différence de volume est bien plus grande. Doubler le diamètre d’une sphère multiplie son volume par huit. Le volume de Jupiter vaut environ 1 320 fois celui de la Terre."
        }
      },
      "sources": [
        {"label":"NASA · Jupiter Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html"},
        {
          "label": "NASA · Jupiter",
          "url": "https://science.nasa.gov/jupiter/jupiter-facts/"
        }
      ]
    },
    {
      "id": "jupiter-spin",
      "related": ["jupiter-size","venus-rotation"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Jupiter rotiert in knapp zehn Stunden.",
          "explanation": "In einem Erdentag dreht sich Jupiter mehr als zweimal um seine Achse. Mit rund 9,9 Stunden ist er der Planet mit der kürzesten Rotationsdauer. Die Wolken ziehen je nach geografischer Breite unterschiedlich schnell um den Gasriesen."
        },
        "en": {
          "title": "Jupiter rotates in just under ten hours.",
          "explanation": "Jupiter spins more than twice in one Earth day. A rotation takes about 9.9 hours, the shortest of all eight planets. The clouds move around the gas giant at different speeds depending on latitude."
        },
        "fr": {
          "title": "Jupiter tourne sur elle-même en moins de dix heures.",
          "explanation": "En un jour terrestre, Jupiter fait plus de deux tours sur elle-même. Avec environ 9,9 heures par tour, elle est la plus rapide des huit planètes à tourner sur son axe. Ses nuages se déplacent à des vitesses différentes selon la latitude."
        }
      },
      "sources": [
        {"label":"NASA · Jupiter Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html"},
        {"label":"NASA · Jets at Jupiter","url":"https://science.nasa.gov/photojournal/jets-at-jupiter/"},
        {
          "label": "NASA · Jupiter",
          "url": "https://science.nasa.gov/jupiter/jupiter-facts/"
        }
      ]
    },
    {
      "id": "saturn-density",
      "related": ["jupiter-size","uranus-tilt"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Saturn hat eine geringere mittlere Dichte als Wasser.",
          "explanation": "Dichte beschreibt die Masse pro Volumen. Ein Liter Wasser hat eine Masse von etwa einem Kilogramm. Bei Saturns mittlerer Dichte käme dasselbe Volumen auf nur 687 Gramm. Der Gasriese besteht vor allem aus Wasserstoff und Helium. Im Inneren ist die Materie viel dichter als außen."
        },
        "en": {
          "title": "Saturn’s average density is lower than water’s.",
          "explanation": "Density is mass per unit volume. A litre of water has a mass of about one kilogram. At Saturn’s average density, the same volume would have a mass of just 687 grams. The planet consists mainly of hydrogen and helium. Matter deep inside is much denser than in the outer layers."
        },
        "fr": {
          "title": "La densité moyenne de Saturne est inférieure à celle de l’eau.",
          "explanation": "La masse volumique indique la masse par unité de volume. Un litre d’eau a une masse d’environ un kilogramme. À la masse volumique moyenne de Saturne, ce même volume aurait une masse de seulement 687 grammes. La planète se compose surtout d’hydrogène et d’hélium. La matière est bien plus dense en profondeur."
        }
      },
      "sources": [
        {"label":"NASA · Saturn Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html"},
        {
          "label": "NASA · Saturn",
          "url": "https://science.nasa.gov/saturn/facts/"
        }
      ]
    },
    {
      "id": "uranus-tilt",
      "related": ["venus-rotation","solstice-sunset"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Uranus rollt gewissermaßen auf der Seite um die Sonne.",
          "explanation": "Die Rotationsachse ist um rund 98° gegenüber der Senkrechten auf die Bahnebene geneigt. Zur Sonnenwende weist ein Pol fast direkt zur Sonne. Bis zur nächsten Sonnenwende, wenn der andere Pol zur Sonne zeigt, vergeht ein halbes Uranusjahr. Das sind etwa 42 Erdenjahre."
        },
        "en": {
          "title": "Uranus orbits the Sun almost on its side.",
          "explanation": "The spin axis tilts about 98° from the perpendicular to the orbital plane. At a solstice, one pole points almost straight at the Sun. By the next solstice the other pole faces the Sun. Half a Uranian year has passed, about 42 Earth years."
        },
        "fr": {
          "title": "Uranus tourne autour du Soleil presque couchée sur le côté.",
          "explanation": "L’axe de rotation est incliné d’environ 98° par rapport à la perpendiculaire au plan de l’orbite. Au solstice, un pôle pointe presque vers le Soleil. Au solstice suivant, c’est l’autre pôle qui lui fait face. Une demi-année sur Uranus s’est écoulée, soit environ 42 ans sur Terre."
        }
      },
      "sources": [
        {"label":"NASA · Uranus Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html"},
        {
          "label": "NASA · Uranus",
          "url": "https://science.nasa.gov/uranus/facts/"
        }
      ]
    },
    {
      "id": "neptune-year",
      "related": ["mercury-year","planet-order-de","heliopause-boundary"],
      "kind": "planet",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Ein Neptunjahr dauert rund 165 Erdenjahre.",
          "explanation": "Astronomen entdeckten Neptun 1846. Erst 2011 vollendete der äußerste der acht Planeten seinen ersten Umlauf seit der Entdeckung. In derselben Zeit war die Erde rund 165-mal um die Sonne gezogen."
        },
        "en": {
          "title": "A year on Neptune lasts about 165 Earth years.",
          "explanation": "Astronomers discovered Neptune in 1846. Only in 2011 did the outermost of the eight planets complete its first full orbit since discovery. In the same time Earth had circled the Sun about 165 times."
        },
        "fr": {
          "title": "Une année sur Neptune dure environ 165 années terrestres.",
          "explanation": "Les astronomes ont découvert Neptune en 1846. Il a fallu attendre 2011 pour que la plus lointaine des huit planètes achève son premier tour du Soleil depuis sa découverte. Pendant ce temps, la Terre en avait fait environ 165."
        }
      },
      "sources": [
        {"label":"NASA · Neptune Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptunefact.html"},
        {
          "label": "NASA · Neptune",
          "url": "https://science.nasa.gov/neptune/neptune-facts/"
        }
      ]
    },
    {
      "id": "sirius-brightness",
      "related": ["proxima-neighbor","stellar-temperature","regulus-leo"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Sirius ist der hellste Stern am irdischen Nachthimmel.",
          "explanation": "Wie hell ein Stern für uns leuchtet, hängt auch von seiner Entfernung ab. Sirius ist nur 8,6 Lichtjahre entfernt. Was mit bloßem Auge wie ein einziger Lichtpunkt aussieht, sind zwei Sterne. Neben dem hellen Sirius A kreist der lichtschwache Weiße Zwerg Sirius B."
        },
        "en": {
          "title": "Sirius is the brightest star in Earth’s night sky.",
          "explanation": "How bright a star looks depends partly on its distance. Sirius is only 8.6 light-years away. What looks like a single point of light to the naked eye is a pair of stars. Bright Sirius A has a faint companion, the white dwarf Sirius B."
        },
        "fr": {
          "title": "Sirius est l’étoile la plus brillante du ciel nocturne terrestre.",
          "explanation": "L’éclat apparent d’une étoile dépend aussi de sa distance. Sirius se trouve à seulement 8,6 années-lumière. À l’œil nu, on voit un seul point lumineux. Il s’agit en réalité de deux étoiles, Sirius A et son compagnon bien plus faible, la naine blanche Sirius B."
        }
      },
      "sources": [
        {
          "label": "NASA · Sirius",
          "url": "https://science.nasa.gov/asset/hubble/the-dog-star-sirius-and-its-tiny-companion/"
        },
        {
          "label": "IAU · Canis Major",
          "url": "https://commons.wikimedia.org/wiki/File:Canis_Major_IAU.svg"
        }
      ]
    },
    {
      "id": "regulus-leo",
      "related": ["dipper-polaris","sirius-brightness"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Regulus ist der hellste Stern im Sternbild Löwe.",
          "explanation": "Suche im Löwen eine gebogene Sternreihe, die an ein spiegelverkehrtes Fragezeichen erinnert. Regulus bildet den Punkt darunter. Die Figur heißt auch Sichel. Von der Erde aus erscheint Regulus heller als alle anderen Sterne des Löwen."
        },
        "en": {
          "title": "Regulus is the brightest star in Leo.",
          "explanation": "Look in Leo for a curve of stars shaped like a backwards question mark. Regulus is the dot below it. The pattern is also called the Sickle. Seen from Earth, Regulus outshines the other stars in Leo."
        },
        "fr": {
          "title": "Régulus est l’étoile la plus brillante du Lion.",
          "explanation": "Dans le Lion, cherche une courbe d’étoiles qui évoque un point d’interrogation inversé. Régulus en forme le point. Ce dessin porte aussi le nom de Faucille. Vue de la Terre, Régulus brille plus que les autres étoiles du Lion."
        }
      },
      "sources": [{"label":"NASA · Leo and the Sickle","url":"https://science.nasa.gov/solar-system/skywatching/night-sky-network/celestial-wonders-in-leo/"},
        {
          "label": "NASA · Regulus",
          "url": "https://science.nasa.gov/image-article/apod-1999-august-02-regulus-occulted/"
        },
        {
          "label": "IAU · Leo",
          "url": "https://commons.wikimedia.org/wiki/File:Leo_IAU.svg"
        }
      ]
    },
    {
      "id": "betelgeuse-supergiant",
      "related": ["stellar-temperature","supernovae","stellar-fusion"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Beteigeuze ist ein roter Überriese im Orion.",
          "explanation": "An einer Schulter des Orion leuchtet Beteigeuze rötlich. Ihr Durchmesser beträgt viele Hundert Sonnendurchmesser. Die ausgedehnte Gashülle hat keinen scharfen Rand. Je nachdem, bei welcher Wellenlänge man sie beobachtet, erscheint der Stern unterschiedlich groß."
        },
        "en": {
          "title": "Betelgeuse is a red supergiant in Orion.",
          "explanation": "Look for reddish Betelgeuse at one of Orion’s shoulders. Its diameter is hundreds of times that of the Sun. Its extended atmosphere has no sharp edge, so the apparent size of the star depends on the wavelength used to observe it."
        },
        "fr": {
          "title": "Bételgeuse est une supergéante rouge dans Orion.",
          "explanation": "Bételgeuse brille d’un éclat rougeâtre à l’une des épaules d’Orion. Son diamètre vaut plusieurs centaines de fois celui du Soleil. Son atmosphère étendue n’a pas de bord net. La taille apparente de l’étoile varie donc selon la longueur d’onde observée."
        }
      },
      "sources": [
        {
          "label": "NASA · Betelgeuse",
          "url": "https://science.nasa.gov/universe/what-is-betelgeuse-inside-the-strange-volatile-star/"
        },
        {
          "label": "IAU · Orion",
          "url": "https://commons.wikimedia.org/wiki/File:Orion_IAU.svg"
        }
      ]
    },
    {
      "id": "proxima-neighbor",
      "related": ["light-year","sirius-brightness","radio-reach"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Proxima Centauri ist nach der Sonne unser nächster Stern.",
          "explanation": "Proxima Centauri ist ein lichtschwacher Roter Zwerg im System Alpha Centauri. Mit bloßem Auge sehen wir ihn trotz seiner Nähe nicht. Ein Funksignal von der Erde wäre rund 4,25 Jahre unterwegs. Eine sofortige Antwort käme nach insgesamt etwa achteinhalb Jahren zurück."
        },
        "en": {
          "title": "Proxima Centauri is our nearest star after the Sun.",
          "explanation": "Proxima Centauri is a faint red dwarf in the Alpha Centauri system. Even this close, it is invisible to the naked eye. A radio signal from Earth would take about 4.25 years to get there. An immediate reply would reach us about eight and a half years after we sent the signal."
        },
        "fr": {
          "title": "Proxima du Centaure est notre étoile la plus proche après le Soleil.",
          "explanation": "Proxima du Centaure est une naine rouge peu lumineuse du système Alpha du Centaure. Malgré sa proximité, elle reste invisible à l’œil nu. Un signal radio envoyé depuis la Terre mettrait environ 4,25 ans à l’atteindre. Une réponse immédiate nous parviendrait huit ans et demi après l’envoi."
        }
      },
      "sources": [{"label":"ESA · Alpha Centauri","url":"https://www.esa.int/articles/about-us/directorates/science/a-cool-discovery-about-the-sun-s-next-door-twin"},
        {
          "label": "NASA · Proxima Centauri",
          "url": "https://science.nasa.gov/exoplanets/other-stars-other-worlds/our-nearest-celestial-neighbor-an-exotic-3-star-system/"
        }
      ]
    },
    {
      "id": "polaris-north",
      "related": ["compass","dipper-polaris"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Der Polarstern zeigt ungefähr nach Norden.",
          "explanation": "Verlängere die Erdachse in Gedanken über den Nordpol hinaus. Sie zeigt zum Himmelsnordpol, dicht neben dem Polarstern. Während sich die Erde dreht, scheinen die anderen Sterne um diesen Punkt zu kreisen. Der Polarstern selbst beschreibt nur einen winzigen Kreis.",
          "note": "Auf der Nordhalbkugel entspricht die Höhe des Polarsterns über dem Horizont ungefähr der geografischen Breite. Bei 50° Nord sind es etwa 50°."
        },
        "en": {
          "title": "Polaris points approximately north.",
          "explanation": "Imagine extending Earth’s axis beyond the North Pole. It points to the north celestial pole, very close to Polaris. As Earth rotates, the stars appear to circle that point. Polaris itself traces only a tiny circle.",
          "note": "In the Northern Hemisphere the altitude of Polaris above the horizon roughly equals your latitude. At 50° north it is about 50°."
        },
        "fr": {
          "title": "L’étoile Polaire indique approximativement le nord.",
          "explanation": "Prolonge en pensée l’axe de la Terre au-delà du pôle Nord. Il pointe vers le pôle Nord céleste, tout près de l’étoile Polaire. La rotation terrestre donne l’impression que les étoiles tournent autour de ce point. La Polaire elle-même décrit un tout petit cercle.",
          "note": "Dans l’hémisphère Nord, la hauteur de la Polaire au-dessus de l’horizon correspond à peu près à la latitude du lieu. À 50° nord, elle vaut environ 50°."
        }
      },
      "sources": [{"label":"NASA · Latitude and Polaris","url":"https://science.nasa.gov/learn/basics-of-space-flight/chapter2-1/"},
        {
          "label": "NASA · Polaris",
          "url": "https://science.nasa.gov/solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it/"
        }
      ]
    },
    {
      "id": "sunlight-delay",
      "related": ["light-year","radio-reach","voyager-heliopause"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Wir sehen die Sonne mit rund acht Minuten Verzögerung.",
          "explanation": "Die Erde ist im Mittel rund 150 Millionen Kilometer von der Sonne entfernt. Licht legt in einer Sekunde fast 300.000 Kilometer zurück. Teilt man die beiden gerundeten Zahlen, erhält man 500 Sekunden oder 8 Minuten und 20 Sekunden. Im Jahreslauf schwankt die Entfernung etwas."
        },
        "en": {
          "title": "We see the Sun with a delay of about eight minutes.",
          "explanation": "Earth is about 150 million kilometres from the Sun on average. Light travels nearly 300,000 kilometres every second. Dividing those rounded numbers gives 500 seconds, or 8 minutes and 20 seconds. The distance varies slightly over the year."
        },
        "fr": {
          "title": "Nous voyons le Soleil avec environ huit minutes de retard.",
          "explanation": "La Terre se trouve en moyenne à 150 millions de kilomètres du Soleil environ. La lumière parcourt près de 300 000 kilomètres par seconde. En divisant ces deux nombres arrondis, on obtient 500 secondes, soit 8 minutes et 20 secondes. La distance varie légèrement au cours de l’année."
        }
      },
      "sources": [{"label":"NASA · Sun facts","url":"https://science.nasa.gov/sun/facts/"},
        {
          "label": "NASA · The Sun",
          "url": "https://spaceplace.nasa.gov/all-about-the-sun/en/"
        }
      ]
    },
    {
      "id": "stellar-temperature",
      "related": [
        "star-colors",
        "spectral-classes",
        "sirius-brightness"
      ],
      "kind": "star",
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      },
      "texts": {
        "de": {
          "title": "Wie kann ein kühlerer Stern mehr Energie abstrahlen?",
          "explanation": "Die Leuchtkraft gibt an, wie viel Energie ein Stern pro Sekunde abstrahlt. Vergleiche zwei Modellsterne. Stern B hat den achtfachen Radius von A und damit die 64-fache Oberfläche. Seine Temperatur in Kelvin ist halb so hoch. Jeder Quadratmeter strahlt deshalb nur ein Sechzehntel so viel Energie pro Sekunde ab. Insgesamt hat B die vierfache Leuchtkraft von A.",
          "note": "Wie hell ein Stern von der Erde aus erscheint, hängt auch von seiner Entfernung ab."
        },
        "en": {
          "title": "How can a cooler star radiate more energy?",
          "explanation": "Luminosity is the energy a star radiates per second. Compare two model stars. Star B has eight times the radius of A and therefore 64 times the surface area. Its temperature in kelvin is half as high. Each square metre therefore radiates only one sixteenth as much energy per second. Altogether B has four times the luminosity of A.",
          "note": "How bright a star looks from Earth also depends on its distance."
        },
        "fr": {
          "title": "Comment une étoile plus froide peut-elle rayonner davantage ?",
          "explanation": "La luminosité est l’énergie qu’une étoile rayonne par seconde. Comparons deux étoiles fictives. Le rayon de B vaut huit fois celui de A. Sa surface est donc 64 fois plus grande. Sa température en kelvins est deux fois plus basse. Chaque mètre carré rayonne ainsi seize fois moins d’énergie par seconde. Au total, B est quatre fois plus lumineuse que A.",
          "note": "L’éclat apparent d’une étoile vue de la Terre dépend aussi de sa distance."
        }
      },
      "sources": [
        {
          "label": "University of Nebraska–Lincoln · Luminosity",
          "url": "https://astro.unl.edu/naap/hr/hr_background2.html"
        },
        {
          "label": "NASA · Stars",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        }
      ]
    },
    {
      "id": "sun-age",
      "related": ["stellar-fusion","white-dwarf","universe-age"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Unsere Sonne ist etwa 4,6 Milliarden Jahre alt.",
          "explanation": "Die Sonne entstand aus einer zusammenstürzenden Wolke aus Gas und Staub. Heute verschmilzt in ihrem Kern Wasserstoff zu Helium. Diese lange, vergleichsweise ruhige Lebensphase heißt Hauptreihe. Erst in mehreren Milliarden Jahren wird sich die Sonne zu einem Roten Riesen aufblähen."
        },
        "en": {
          "title": "Our Sun is about 4.6 billion years old.",
          "explanation": "The Sun formed from a collapsing cloud of gas and dust. Today hydrogen fuses into helium in its core. Astronomers call this long, relatively steady stage the main sequence. Several billion years from now the Sun will expand into a red giant."
        },
        "fr": {
          "title": "Notre Soleil a environ 4,6 milliards d’années.",
          "explanation": "Le Soleil est né de l’effondrement d’un nuage de gaz et de poussière. Aujourd’hui, dans son cœur, l’hydrogène fusionne pour former de l’hélium. Cette longue phase relativement stable est la séquence principale. Dans plusieurs milliards d’années, le Soleil deviendra une géante rouge."
        }
      },
      "sources": [{"label":"NASA · Star types","url":"https://science.nasa.gov/universe/stars/types/"},
        {
          "label": "NASA · Sun Facts",
          "url": "https://science.nasa.gov/sun/facts/"
        }
      ]
    },
    {
      "id": "stellar-fusion",
      "related": ["sun-age","supernovae","white-dwarf"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Sterne wie unsere Sonne leuchten durch Kernfusion.",
          "explanation": "Im Sonnenkern entsteht über mehrere Zwischenschritte aus vier Wasserstoffkernen ein Heliumkern. Dabei werden zwei Protonen zu Neutronen. Die Endprodukte haben zusammen weniger Ruhemasse als die Ausgangsteilchen. Die Differenz entspricht nach E = mc² der frei werdenden Energie."
        },
        "en": {
          "title": "Stars like our Sun shine through nuclear fusion.",
          "explanation": "In the Sun’s core a series of reactions converts four hydrogen nuclei into one helium nucleus. Two protons turn into neutrons along the way. The products have less total rest mass than the starting particles. By E = mc², the difference accounts for the energy released."
        },
        "fr": {
          "title": "Les étoiles comme le Soleil brillent grâce à la fusion nucléaire.",
          "explanation": "Au cœur du Soleil, plusieurs réactions transforment quatre noyaux d’hydrogène en un noyau d’hélium. Deux protons deviennent des neutrons. La masse au repos totale des produits est inférieure à celle des particules initiales. Selon E = mc², la différence correspond à l’énergie libérée."
        }
      },
      "sources": [{"label":"DOE · Proton-proton fusion","url":"https://www.energy.gov/science/henp/articles/understanding-how-sun-shines-triton-decay-proton-proton-fusion"},
        {
          "label": "NASA · Star Types",
          "url": "https://science.nasa.gov/universe/stars/types/"
        }
      ]
    },
    {
      "id": "white-dwarf",
      "related": ["stellar-fusion","neutron-stars-pulsars","black-holes"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Ein Weißer Zwerg kann Erdgröße und eine sonnenähnliche Masse haben.",
          "explanation": "Sirius B ist ungefähr so groß wie die Erde und hat etwa die Masse der Sonne. Wie kommt so viel Materie auf so wenig Raum? Als sein Vorgängerstern die äußeren Schichten abstieß, blieb der dichte, heiße Kern zurück. Heute kühlt dieser Sternrest langsam aus."
        },
        "en": {
          "title": "A white dwarf can be Earth-sized with a Sun-like mass.",
          "explanation": "Sirius B is about the size of Earth and has roughly the mass of the Sun. How did so much matter end up in so little space? When the original star shed its outer layers, its hot, dense core remained. This stellar remnant is slowly cooling."
        },
        "fr": {
          "title": "Une naine blanche peut avoir la taille de la Terre et une masse proche de celle du Soleil.",
          "explanation": "Sirius B a environ la taille de la Terre et une masse proche de celle du Soleil. Comment autant de matière tient-elle dans si peu de place ? Quand l’étoile a expulsé ses couches externes, il est resté son cœur chaud et dense. Ce vestige stellaire refroidit lentement."
        }
      },
      "sources": [{"label":"NASA · Sirius B","url":"https://science.nasa.gov/asset/hubble/the-dog-star-sirius-and-its-tiny-companion/"},
        {
          "label": "NASA · Star Types",
          "url": "https://science.nasa.gov/universe/stars/types/"
        }
      ]
    },
    {
      "id": "neutron-stars-pulsars",
      "related": ["supernovae","magnetars","gravitational-waves"],
      "kind": "extreme",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Warum ein Pulsar zu blinken scheint",
          "explanation": "Ein Neutronenstern kann mehr Masse als die Sonne in einer Kugel von nur rund 20 Kilometern Durchmesser vereinen. Von seinen Magnetpolen können Strahlenbündel ausgehen. Streicht beim Drehen ein solcher Strahl regelmäßig über die Erde, messen wir Pulse wie bei einem Leuchtturm."
        },
        "en": {
          "title": "Why a pulsar seems to blink",
          "explanation": "A neutron star can pack more mass than the Sun into a sphere just 20 kilometres across. Beams of radiation can emerge near its magnetic poles. As the star spins, a beam may sweep across Earth repeatedly, giving us regular pulses like the flashes of a lighthouse."
        },
        "fr": {
          "title": "Pourquoi un pulsar semble clignoter",
          "explanation": "Une étoile à neutrons peut concentrer plus que la masse du Soleil dans une sphère d’environ 20 kilomètres de diamètre. Des faisceaux de rayonnement peuvent partir des pôles magnétiques. Si un faisceau balaie la Terre à chaque rotation, on détecte des impulsions régulières, comme les éclats d’un phare."
        }
      },
      "sources": [
        {"label": "NASA · Neutron Stars", "url": "https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html"},
        {"label": "NASA · Pulsars", "url": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-pulsars/"}
      ]
    },
    {
      "id": "black-holes",
      "related": ["neutron-stars-pulsars","quasars","supernovae"],
      "kind": "extreme",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Was leuchtet an einem Schwarzen Loch?",
          "explanation": "Gas kann ein Schwarzes Loch in einer heißen, leuchtenden Scheibe umkreisen. Diese Akkretionsscheibe liegt außerhalb des Ereignishorizonts. Wer diese Grenze nach innen überschreitet, kann kein Lichtsignal mehr nach außen schicken. Bei einem nicht rotierenden Schwarzen Loch mit Sonnenmasse hätte der Horizont rund sechs Kilometer Durchmesser."
        },
        "en": {
          "title": "What glows around a black hole?",
          "explanation": "Gas can orbit a black hole in a hot, glowing disc. This accretion disc lies outside the event horizon. Once you cross that boundary, no light signal you send can escape. For a non-rotating black hole with the mass of the Sun, the horizon would be about six kilometres across."
        },
        "fr": {
          "title": "Qu’est-ce qui brille autour d’un trou noir ?",
          "explanation": "Le gaz peut tourner autour d’un trou noir en formant un disque chaud et lumineux. Ce disque d’accrétion se trouve à l’extérieur de l’horizon des événements. Une fois cette limite franchie, aucun signal lumineux ne peut ressortir. Pour un trou noir sans rotation de la masse du Soleil, l’horizon mesurerait environ six kilomètres de diamètre."
        }
      },
      "sources": [
        {"label": "NASA · Anatomy of a Black Hole", "url": "https://science.nasa.gov/universe/black-holes/anatomy/"},
        {"label": "NASA · Schwarzschild Radius", "url": "https://imagine.gsfc.nasa.gov/science/objects/black_holes2.html"}
      ]
    },
    {
      "id": "supernovae",
      "related": ["neutron-stars-pulsars","black-holes","cosmic-iron"],
      "kind": "extreme",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Zwei Wege zur Supernova",
          "explanation": "Wenn der Kern eines massereichen Sterns kollabiert, kann eine Explosion die äußeren Schichten ins All schleudern. So verteilen sich Elemente wie Sauerstoff und Schwefel. Eine Supernova vom Typ Ia entsteht auf anderem Weg. In einem Doppelsternsystem setzt in einem Weißen Zwerg eine unkontrollierte Kernfusion ein."
        },
        "en": {
          "title": "Zwei Wege zur Supernova",
          "explanation": "When the core of a massive star collapses, an explosion can blast its outer layers into space, scattering elements such as oxygen and sulphur. A Type Ia supernova has a different origin. Nuclear fusion runs out of control in a white dwarf in a binary system."
        },
        "fr": {
          "title": "Deux façons de produire une supernova",
          "explanation": "Quand le cœur d’une étoile massive s’effondre, une explosion peut projeter ses couches externes dans l’espace et disperser de l’oxygène et du soufre. Une supernova de type Ia a une autre origine. La fusion nucléaire s’emballe dans une naine blanche au sein d’un système binaire."
        }
      },
      "sources": [
        {"label": "NASA · Stellar Explosions", "url": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/"},
        {"label": "NASA · Stars in an Exoplanet World", "url": "https://science.nasa.gov/exoplanets/stars/"}
      ]
    },
    {
      "id": "gravitational-waves",
      "related": ["black-holes","neutron-stars-pulsars"],
      "kind": "extreme",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {
          "title": "Gravitationswellen",
          "explanation": "Am 14. September 2015 registrierten beide LIGO-Detektoren erstmals direkt Gravitationswellen. Zwei Schwarze Löcher waren miteinander verschmolzen. Die Welle dehnte den Abstand zwischen Spiegeln in einer Richtung und stauchte ihn quer dazu. Laserlicht machte den winzigen Unterschied in den vier Kilometer langen Messarmen sichtbar."
        },
        "en": {
          "title": "Gravitational waves",
          "explanation": "On 14 September 2015 the two LIGO detectors made the first direct measurement of gravitational waves. Two black holes had merged. The wave stretched the distance between mirrors in one direction while shortening it in the perpendicular direction. Laser light revealed the tiny difference in the four-kilometre arms."
        },
        "fr": {
          "title": "Ondes gravitationnelles",
          "explanation": "Le 14 septembre 2015, les deux détecteurs LIGO ont enregistré pour la première fois directement des ondes gravitationnelles. Deux trous noirs avaient fusionné. L’onde a étiré la distance entre les miroirs dans une direction et l’a réduite dans la direction perpendiculaire. Les lasers ont révélé cet infime écart dans les bras de quatre kilomètres."
        }
      },
      "sources": [{"label":"LIGO & Virgo · GW150914","url":"https://arxiv.org/abs/1602.03837"},
        {"label": "LIGO Lab · What are Gravitational Waves?", "url": "https://www.ligo.caltech.edu/LA/page/what-are-gw"},
        {"label": "LIGO Scientific Collaboration · FAQ", "url": "https://ligo.org/faq/"}
      ]
    },
    {
      "id": "asteroid-belt",
      "related": ["kirkwood-gaps","meteor-terms","jupiter-size"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Wie dicht ist der Asteroidengürtel?","explanation":"Auf einer Karte wirkt der Hauptgürtel zwischen Mars und Jupiter wie ein dichtes Band. Dabei steht jeder Punkt für einen Asteroiden, der in diesem Maßstab meist viel kleiner als der Punkt wäre. Die meisten bekannten Asteroiden kreisen hier, verteilt über einen gewaltigen Raum."},
        "en": {"title":"How crowded is the asteroid belt?","explanation":"On a map, the main belt between Mars and Jupiter can look like a solid band. Each dot stands for an asteroid that would usually be far smaller than the dot at this scale. Most known asteroids orbit here, spread across a vast volume of space."},
        "fr": {"title":"Les astéroïdes sont-ils serrés dans la ceinture principale ?","explanation":"Sur une carte, la ceinture principale entre Mars et Jupiter semble former une bande dense. Chaque point représente un astéroïde qui, à cette échelle, serait en général bien plus petit que le point. La plupart des astéroïdes connus y circulent, répartis dans un immense volume."}
      },
      "sources": [{"label":"NASA · Solar System","url":"https://science.nasa.gov/solar-system/solar-system-facts/"},{"label":"NASA · Asteroid Facts","url":"https://science.nasa.gov/solar-system/asteroids/facts/"}]
    },
    {
      "id": "kirkwood-gaps",
      "related": ["asteroid-belt","jupiter-size"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Wo stecken die Lücken im Asteroidengürtel?","explanation":"Sortiere die Asteroiden nach der Größe ihrer Bahnen. Bei manchen Bahngrößen gibt es auffällig wenige. Ein Beispiel ist die 3:1-Resonanz. Während Jupiter die Sonne einmal umrundet, schafft ein Asteroid dort drei Umläufe. Jupiters wiederkehrender Einfluss kann die Bahn so stark verändern, dass der Asteroid diesen Bereich verlässt. Diese Lücke in der Verteilung heißt Kirkwood-Lücke."},
        "en": {"title":"Where are the gaps in the asteroid belt?","explanation":"Group asteroids by the size of their orbits. Some groups contain surprisingly few objects. At the 3:1 resonance, an asteroid completes three orbits for every one of Jupiter’s. Repeated gravitational tugs from Jupiter can change the orbit enough to remove the asteroid from that group. The resulting dip in the distribution is called a Kirkwood gap."},
        "fr": {"title":"Où sont les lacunes de la ceinture d’astéroïdes ?","explanation":"Classe les astéroïdes selon la taille de leur orbite. Certaines catégories en comptent très peu. À la résonance 3:1, un astéroïde fait trois fois le tour du Soleil pendant que Jupiter en fait un. Les effets répétés de la gravité de Jupiter peuvent modifier son orbite au point de le faire changer de catégorie. Ce creux dans la distribution est une lacune de Kirkwood."}
      },
      "sources": [{"label":"NASA · Asteroids","url":"https://science.nasa.gov/solar-system/asteroids/facts/"},{"label":"NASA/JPL · Asteroid Main-Belt Distribution","url":"https://ssd.jpl.nasa.gov/diagrams/mb_hist.html"}]
    },
    {
      "id": "heliopause-boundary",
      "related": ["voyager-heliopause","sunlight-delay"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Wo der Sonnenwind an seine Grenze stößt","explanation":"Die Sonne sendet ständig geladene Teilchen ins All. Dieser Sonnenwind bildet um uns eine riesige Blase, die Heliosphäre. An ihrer Grenze, der Heliopause, trifft das Plasma des Sonnenwinds auf das Plasma zwischen den Sternen. Die Schwerkraft der Sonne reicht weit darüber hinaus. Auch die vermutete Oortsche Wolke aus eisigen Körpern liegt viel weiter draußen."},
        "en": {"title":"Where the solar wind reaches its boundary","explanation":"The Sun continually sends charged particles into space. This solar wind creates a vast bubble around us, the heliosphere. At its boundary, the heliopause, solar wind plasma meets the plasma between stars. The Sun’s gravity reaches much farther. The proposed Oort Cloud of icy bodies lies far beyond this boundary."},
        "fr": {"title":"Où le vent solaire atteint sa limite","explanation":"Le Soleil émet en permanence des particules chargées. Ce vent solaire forme autour de nous une immense bulle, l’héliosphère. À sa limite, l’héliopause, le plasma du vent solaire rencontre le plasma interstellaire. La gravité du Soleil agit bien au-delà. Le nuage d’Oort, vaste ensemble supposé de corps glacés, se situerait beaucoup plus loin."}
      },
      "sources": [{"label":"NASA · Oort Cloud","url":"https://science.nasa.gov/solar-system/oort-cloud/facts/"},{"label":"NASA · Components of the Heliosphere","url":"https://science.nasa.gov/learn/heat/resource/components-of-the-heliosphere/"}]
    },
    {
      "id": "voyager-heliopause",
      "related": ["heliopause-boundary","sunlight-delay","light-year"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "texts": {
        "de": {"title":"Zwei Voyager, zwei Grenzübertritte","explanation":"Voyager 1 überquerte die Heliopause am 25. August 2012 in rund 122 astronomischen Einheiten (AE) Entfernung von der Sonne. Voyager 2 folgte am 5. November 2018 bei rund 119 AE. Eine AE entspricht etwa dem mittleren Abstand Erde–Sonne. Die Sonden flogen in verschiedene Richtungen und erreichten die Grenze zu unterschiedlichen Zeiten. Beide Werte beschreiben also je einen Messort und Zeitpunkt."},
        "en": {"title":"Two Voyagers, two crossings","explanation":"Voyager 1 crossed the heliopause on 25 August 2012 about 122 astronomical units (AU) from the Sun. Voyager 2 crossed on 5 November 2018 at about 119 AU. One AU is roughly the average Earth–Sun distance. The spacecraft travelled in different directions and reached the boundary at different times. Each distance describes one crossing at a particular place and time."},
        "fr": {"title":"Deux Voyager, deux franchissements","explanation":"Voyager 1 a franchi l’héliopause le 25 août 2012 à environ 122 unités astronomiques (UA) du Soleil. Voyager 2 l’a franchie le 5 novembre 2018 à environ 119 UA. Une UA correspond à peu près à la distance moyenne entre la Terre et le Soleil. Les sondes ont suivi des directions différentes. Chaque distance décrit donc un franchissement à un endroit et à une date précis."}
      },
      "sources": [{"label":"NASA · Voyager Interstellar Mission","url":"https://science.nasa.gov/mission/voyager/interstellar-mission/"},{"label":"NASA · Voyager 2 crosses the heliopause","url":"https://science.nasa.gov/missions/voyager-program/voyager-2/nasas-voyager-2-probe-enters-interstellar-space/"}]
    },
    {
      "id": "solar-filament",
      "related": ["eruptive-prominence","stellar-temperature"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Ein Plasmabogen, zwei Ansichten","explanation":"Magnetfelder halten vergleichsweise kühles, dichtes Plasma über der Sonnenoberfläche. Am Sonnenrand hebt es sich als helle Protuberanz vom dunklen Himmel ab. Vor der hellen Sonnenscheibe kann dieselbe Struktur als dunkler Faden erscheinen. Dann heißt sie Filament."},
        "en": {"title":"One plasma arch, two views","explanation":"Magnetic fields hold relatively cool, dense plasma above the Sun’s surface. At the solar limb it shines against the dark sky as a prominence. Seen against the bright solar disc, the same structure can look like a dark thread. We then call it a filament."},
        "fr": {"title":"Un arc de plasma, deux points de vue","explanation":"Des champs magnétiques maintiennent du plasma relativement froid et dense au-dessus de la surface solaire. Au bord du Soleil, il se détache sur le ciel sombre en une protubérance lumineuse. Devant le disque brillant, la même structure peut paraître sombre. On l’appelle alors un filament."}
      },
      "sources": [{"label":"NASA · Solar prominence","url":"https://www.nasa.gov/image-article/what-solar-prominence/"},{"label":"ESA · A solar prominence hovers over the Sun","url":"https://www.esa.int/media/a-solar-prominence-hovers-over-the-sun"}]
    },
    {
      "id": "eruptive-prominence",
      "related": ["solar-filament","stellar-fusion"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Wenn ein Plasmabogen ausbricht","explanation":"Eine Protuberanz kann wochenlang über der Sonnenoberfläche schweben. Wird das Magnetfeld instabil, kann sich der Plasmabogen aufrichten und ausdehnen. Ein Teil des Materials kann ins All entweichen, ein anderer Teil fällt entlang der Magnetfeldlinien zur Sonne zurück."},
        "en": {"title":"When a plasma arch erupts","explanation":"A prominence can hover above the Sun for weeks. If the magnetic configuration becomes unstable, the arch of plasma can rise and expand. Some material can escape into space while some falls back towards the Sun along magnetic field lines."},
        "fr": {"title":"Quand un arc de plasma entre en éruption","explanation":"Une protubérance peut rester suspendue au-dessus du Soleil pendant des semaines. Si la configuration magnétique devient instable, l’arc de plasma peut se soulever et se dilater. Une partie de la matière peut s’échapper dans l’espace et une autre retomber vers le Soleil le long des lignes du champ magnétique."}
      },
      "sources": [{"label":"ESA · Solar prominence","url":"https://www.esa.int/media/a-solar-prominence-hovers-over-the-sun"},{"label":"NASA · What Is a Solar Prominence?","url":"https://www.nasa.gov/image-article/what-solar-prominence/"}]
    },
    {
      "id": "moon-libration",
      "related": ["moon-brackets","moon-apparent-size"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "texts": {
        "de": {"title":"Warum wir mehr als die Hälfte des Mondes sehen","explanation":"Der Mond dreht sich während eines Umlaufs um die Erde einmal um die eigene Achse. Dabei rotiert er fast gleichmäßig, bewegt sich auf seiner elliptischen Bahn aber mal schneller, mal langsamer. So sehen wir abwechselnd etwas mehr vom östlichen und vom westlichen Rand. Auch der Blick auf die Pole verändert sich. Durch diese scheinbare Schaukelbewegung, die Libration, sehen wir im Lauf der Zeit rund 59 Prozent der Mondoberfläche."},
        "en": {"title":"Why we can see more than half of the Moon","explanation":"The Moon spins once per orbit around Earth. Its spin is nearly steady, but it speeds up and slows down along its elliptical orbit. This lets us see a little farther around the eastern and western edges in turn. Our view of the poles changes too. Thanks to this apparent rocking, called libration, we can see about 59% of the lunar surface over time."},
        "fr": {"title":"Pourquoi on voit plus de la moitié de la Lune","explanation":"La Lune tourne une fois sur elle-même en un tour de la Terre. Sa rotation est presque uniforme, mais sa vitesse sur son orbite elliptique varie. On voit donc un peu plus loin tantôt à l’est, tantôt à l’ouest. La vue sur les pôles change aussi. Ce balancement apparent, la libration, nous permet de voir au fil du temps environ 59 % de la surface lunaire."}
      },
      "sources": [{"label":"NASA · Moon Wobble","url":"https://science.nasa.gov/svs/moon-wobble/"},{"label":"NASA · Moon Viewing Tips","url":"https://science.nasa.gov/moon/viewing-tips/"}]
    },
    {
      "id": "red-lunar-eclipse",
      "related": ["moon-brackets","moon-apparent-size"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "texts": {
        "de": {"title":"Warum der Mond bei einer Finsternis rot wird","explanation":"Bei einer totalen Mondfinsternis verdeckt die Erde vom Mond aus die ganze Sonnenscheibe. Trotzdem erreicht Licht den Mond. Es wird in der Erdatmosphäre in den Kernschatten gebrochen. Auf dem langen Weg durch die Luft wird blaues Licht stärker gestreut als rotes. Aus demselben Grund sehen wir bei Sonnenuntergängen oft warme Rottöne."},
        "en": {"title":"Why the Moon turns red during an eclipse","explanation":"During a total lunar eclipse, Earth blocks the entire solar disc as seen from the Moon. Light still reaches the Moon because Earth’s atmosphere bends sunlight into the darkest part of the shadow. On its long path through the air, blue light scatters more strongly than red. The same effect gives many sunsets their warm colours."},
        "fr": {"title":"Pourquoi la Lune rougit pendant une éclipse","explanation":"Lors d’une éclipse totale de Lune, la Terre masque tout le disque solaire vu depuis la Lune. Pourtant, de la lumière parvient à la Lune. L’atmosphère terrestre dévie les rayons vers le cône d’ombre. Sur ce long trajet dans l’air, la lumière bleue est plus diffusée que la rouge. Le même phénomène donne leurs teintes chaudes à de nombreux couchers de soleil."}
      },
      "sources": [{"label":"NASA · Lunar eclipse geometry","url":"https://science.nasa.gov/solar-system/moon/an-almost-total-lunar-eclipse/"},{"label":"NASA · Eclipses and the Moon","url":"https://science.nasa.gov/moon/eclipses/"}]
    },
    {
      "id": "comet-tails",
      "related": ["meteor-shower-radiant","meteor-terms"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Warum Kometen oft zwei Schweife haben","explanation":"Fliegt ein Komet von der Sonne fort, kann sein Ionenschweif vorauseilen. In Sonnennähe entweichen Gas und Staub aus dem Kern. Der Sonnenwind und sein Magnetfeld lenken elektrisch geladene Gasteilchen von der Sonne weg. Auf den Staub wirkt der Strahlungsdruck des Sonnenlichts. Die Körner folgen eigenen Bahnen und bilden oft einen gekrümmten Schweif."},
        "en": {"title":"Why comets often have two tails","explanation":"As a comet moves away from the Sun, its ion tail can point ahead of it. Near the Sun the nucleus releases gas and dust. The solar wind and its magnetic field sweep charged gas particles away from the Sun. Sunlight exerts pressure on the dust grains. They follow their own orbits and often form a curved tail."},
        "fr": {"title":"Pourquoi les comètes ont souvent deux queues","explanation":"Quand une comète s’éloigne du Soleil, sa queue ionique peut la précéder. Près du Soleil, le noyau libère du gaz et de la poussière. Le vent solaire et son champ magnétique entraînent les particules de gaz chargées à l’opposé du Soleil. La lumière solaire exerce une pression sur les grains de poussière. Leurs trajectoires forment souvent une queue courbe."}
      },
      "sources": [{"label":"NASA · Comet facts","url":"https://science.nasa.gov/solar-system/comets/facts/"},{"label":"NASA · Comets, the Sun, and You","url":"https://science.nasa.gov/learning-resources/science-activation/helio-and-you-comets-the-sun-and-you/"},
        {"label":"NASA · Hale-Bopp","url":"https://pwg.gsfc.nasa.gov/istp/events/halebopp/disconnect/"}
      ]
    },
    {
      "id": "mars-retrograde",
      "related": [
        "mars-rust",
        "planet-order-de",
        "mercury-year"
      ],
      "kind": "planet",
      "reviewedOn": "2026-12-26",
      "review": {
        "science": "2026-12-26",
        "graphics": "2026-12-26",
        "sources": "2026-12-26",
        "language": {
          "de": "2026-12-26",
          "en": "2026-12-26",
          "fr": "2026-12-26"
        },
        "reviewIntervalMonths": 36
      },
      "texts": {
        "de": {
          "title": "Warum Mars scheinbar rückwärts läuft",
          "explanation": "Beobachte Mars über mehrere Wochen und vergleiche seine Position mit nahen Sternen. Meist wandert er nach Osten. Wenn die schnellere Erde ihn auf der inneren Bahn überholt, verschiebt sich unsere Blickrichtung. Mars scheint dann nach Westen zu laufen, obwohl er die Sonne weiter im gleichen Sinn umkreist.",
          "note": "Um die Opposition, wenn Mars am Himmel der Sonne gegenübersteht, kann seine Spur eine Schleife zeichnen. Sie heißt Oppositionsschleife. Der westwärts gerichtete Abschnitt heißt rückläufig oder retrograd."
        },
        "en": {
          "title": "Why Mars seems to move backward",
          "explanation": "Track Mars against nearby stars over several weeks. It usually drifts east. When faster-moving Earth overtakes Mars on the inside orbit, our line of sight shifts. Mars then appears to move west even as it continues around the Sun in the same direction.",
          "note": "Around opposition, when Mars appears opposite the Sun in the sky, its path can form a retrograde loop. The westward part of the loop is called retrograde motion."
        },
        "fr": {
          "title": "Pourquoi Mars semble reculer",
          "explanation": "Suis la position de Mars par rapport aux étoiles voisines pendant plusieurs semaines. Elle se déplace généralement vers l’est. Quand la Terre, plus rapide sur son orbite intérieure, dépasse Mars, notre ligne de visée change. Mars semble alors repartir vers l’ouest tout en continuant sa course autour du Soleil dans le même sens.",
          "note": "Autour de l’opposition, quand Mars se trouve à l’opposé du Soleil dans le ciel, sa trajectoire peut dessiner une boucle de rétrogradation. Le mouvement vers l’ouest est dit rétrograde."
        }
      },
      "sources": [
        {
          "label": "Ohio State University · The Wanderers",
          "url": "https://www.astronomy.ohio-state.edu/pogge.1/Ast161/Unit2/wanderers.html"
        },
        {
          "label": "NASA · Retrograde Mars",
          "url": "https://science.nasa.gov/image-article/apod-2010-june-13-retrograde-mars/"
        }
      ]
    },
    {
      "id": "stellar-absorption",
      "related": ["spectral-classes","coronagraph","cosmological-redshift"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Was verraten die dunklen Linien im Sternlicht?","explanation":"Ein Prisma zerlegt das Licht eines Sterns in seine Farben. Atome in den kühleren äußeren Schichten des Sterns absorbieren Licht bei bestimmten Wellenlängen. Genau dort erscheinen dunkle Linien im Spektrum. Vergleicht man ihr Muster mit Messungen im Labor, lassen sich Elemente wie Wasserstoff erkennen."},
        "en": {"title":"What do dark lines in starlight reveal?","explanation":"A prism separates starlight into its colours. Atoms in the star’s cooler outer layers absorb light at specific wavelengths. Dark lines appear at those positions in the spectrum. Matching the pattern to laboratory measurements reveals elements such as hydrogen."},
        "fr": {"title":"Que révèlent les raies sombres de la lumière stellaire ?","explanation":"Un prisme décompose la lumière d’une étoile en couleurs. Dans les couches externes plus froides, des atomes absorbent certaines longueurs d’onde. Des raies sombres apparaissent alors à ces endroits du spectre. On peut identifier des éléments comme l’hydrogène en comparant ces raies aux mesures de laboratoire."}
      },
      "sources": [{"label":"NASA · Stars","url":"https://science.nasa.gov/exoplanets/stars/"},{"label":"NASA · Spectroscopy 101","url":"https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-types-of-spectra-and-spectroscopy/"}]
    },
    {
      "id": "meteor-shower-radiant",
      "related": ["meteor-terms","comet-tails","asteroid-belt"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Warum gibt es Sternschnuppenschauer?","explanation":"Denk an parallele Bahngleise, die in der Ferne zusammenzulaufen scheinen. Ähnlich ist es, wenn die Erde eine Spur aus Staub und kleinen Gesteinsstücken kreuzt. Die Teilchen treffen fast parallel auf die Atmosphäre. Verlängerst du die Leuchtspuren am Himmel rückwärts, treffen sie sich ungefähr im Radianten. Bei den Geminiden liegt er im Sternbild Zwillinge. Das Material stammt vom Asteroiden 3200 Phaethon."},
        "en": {"title":"Why do meteor showers happen?","explanation":"Think of parallel railway tracks that seem to meet in the distance. When Earth crosses a trail of debris, particles enter the atmosphere along nearly parallel paths. Trace the streaks of light backwards across the sky and they appear to meet near a point called the radiant. The Geminid radiant lies in Gemini. The debris comes from asteroid 3200 Phaethon."},
        "fr": {"title":"Pourquoi y a-t-il des pluies d’étoiles filantes ?","explanation":"Imagine des rails parallèles qui semblent se rejoindre au loin. Quand la Terre traverse une traînée de débris, les particules entrent dans l’atmosphère sur des trajectoires presque parallèles. Prolonge les traces lumineuses en arrière. Elles semblent converger vers un point appelé radiant. Celui des Géminides se situe dans les Gémeaux. Les débris proviennent de l’astéroïde 3200 Phaéton."}
      },
      "sources": [{"label":"NASA · Meteors","url":"https://science.nasa.gov/solar-system/meteors-meteorites/facts/"},{"label":"NASA · Geminids Meteor Shower","url":"https://science.nasa.gov/solar-system/meteors-meteorites/geminids/"}]
    },
    {
      "id": "moon-apparent-size",
      "related": ["moon-libration","moon-brackets","weight-on-worlds"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":12},
      "texts": {
        "de": {"title":"Warum ist der Mond manchmal größer?","explanation":"Der Mond bleibt gleich groß, doch sein Abstand zur Erde verändert sich. Vergleiche zwei Vollmondfotos mit derselben Brennweite und demselben Bildausschnitt. Nahe dem erdnächsten Punkt (Perigäum) kann der Durchmesser der Mondscheibe bis zu etwa 14 % größer sein als nahe dem erdfernsten Punkt (Apogäum). Ein Vollmond nahe dem Perigäum wird oft Supermond genannt."},
        "en": {"title":"Why does the Moon sometimes look bigger?","explanation":"The Moon stays the same size, but its distance from Earth changes. Compare two full Moon photos taken with the same focal length and framing. Near its closest point to Earth (perigee), the lunar disc can appear up to about 14% wider than near its farthest point (apogee). A full Moon near perigee is often called a supermoon."},
        "fr": {"title":"Pourquoi la Lune paraît-elle parfois plus grande ?","explanation":"La taille de la Lune reste la même, mais sa distance à la Terre varie. Compare deux photos de pleine lune prises avec la même focale et le même cadrage. Au plus près de la Terre (périgée), le diamètre apparent peut dépasser d’environ 14 % celui observé au plus loin (apogée). On appelle souvent super lune une pleine lune proche du périgée."}
      },
      "sources": [{"label":"NASA · Perigee and apogee","url":"https://science.nasa.gov/solar-system/skywatching/what-is-a-supermoon/"},{"label":"NASA · Supermoons","url":"https://science.nasa.gov/moon/supermoons/"}]
    },
    {
      "id": "solstice-sunset",
      "related": ["uranus-tilt","sunlight-delay"],
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Warum liegt der früheste Sonnenuntergang vor dem kürzesten Tag?","explanation":"In mittleren nördlichen Breiten wird es abends schon wieder etwas später dunkel, während die Tage noch kürzer werden. Wie passt das zusammen? Rund um die Dezember-Sonnenwende erreicht die Sonne ihren höchsten Stand jeden Tag etwas später auf der Uhr. Dadurch verschieben sich beide Enden des Tages. Der früheste Sonnenuntergang liegt vor dem kürzesten Tag, der späteste Sonnenaufgang danach."},
        "en": {"title":"Why does the earliest sunset come before the shortest day?","explanation":"At mid-northern latitudes the Sun can set later even as the days grow shorter. How is that possible? Around the December solstice the Sun reaches its highest point a little later by the clock each day. This shifts both ends of the daylight interval. The earliest sunset comes before the shortest day and the latest sunrise comes after it."},
        "fr": {"title":"Pourquoi le Soleil se couche-t-il le plus tôt avant le jour le plus court ?","explanation":"Aux latitudes moyennes du Nord, le Soleil commence à se coucher plus tard alors que les jours raccourcissent encore. Comment est-ce possible ? Autour du solstice de décembre, le Soleil atteint son point culminant chaque jour un peu plus tard à la montre. Les deux extrémités de la journée se décalent. Le coucher le plus précoce précède le jour le plus court et le lever le plus tardif le suit."}
      },
      "sources": [{"label":"NASA · Seasons","url":"https://spaceplace.nasa.gov/seasons/en/"},{"label":"USNO · Sunrise and Sunset Times Near the Solstices","url":"https://aa.usno.navy.mil/faq/rs_solstices"}]
    },
    {
      "id": "coronagraph",
      "related": ["stellar-absorption","earth-life","gravitational-lensing"],
      "kind": "star",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Warum Teleskope manchmal einen Stern abdecken","explanation":"Ein Planet kann im Streulicht seines Sterns verschwinden. Ein Koronograf unterdrückt im Teleskop einen großen Teil des Sternlichts. Weit genug vom Stern entfernt können dadurch ein lichtschwacher Planet oder eine Staubscheibe im Bild sichtbar werden. Dicht an der Maske bleiben Begleiter verborgen."},
        "en": {"title":"Why telescopes sometimes cover a star","explanation":"A planet can be lost in the glare of its star. A coronagraph suppresses much of the starlight inside the telescope. A faint planet or dust disc may then become visible if it appears far enough from the star. Companions too close to the centre remain hidden behind the mask."},
        "fr": {"title":"Pourquoi les télescopes masquent parfois une étoile","explanation":"Une planète peut se perdre dans l’éclat de son étoile. Un coronographe atténue une grande partie de la lumière stellaire dans le télescope. Une planète peu lumineuse ou un disque de poussière peut alors apparaître si l’écart apparent avec l’étoile est suffisant. Les compagnons trop proches du centre restent cachés par le masque."}
      },
      "sources": [{"label":"NASA · Roman Coronagraph","url":"https://science.nasa.gov/blogs/roman/2026/12/22/nasas-roman-coronagraph-achieves-key-goal/"},{"label":"NASA · Webb’s Scientific Instruments","url":"https://science.nasa.gov/mission/webb/science-overview/science-explainers/webbs-scientific-instruments/"}]
    },
    {
      "id": "cosmic-wood",
      "related": ["cosmic-carbon","earth-life","cosmic-iron"],
      "kind": "material",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Seltener als Gold?","subtitle":"Warum Holz im Universum etwas Besonderes ist","explanation":"Im Querschnitt eines Baumstamms siehst du die Geschichte seines Wachstums. Direkt unter der Rinde bildet eine dünne Zellschicht, das Kambium, nach innen neues Holz. Gold kann dagegen bei kosmischen Explosionen entstehen. Sogar winzige Diamanten hat man in Meteoriten gefunden.","closing":"Was auf der Erde alltäglich ist, kann im Kosmos eine Kostbarkeit sein.","note":"Nur auf der Erde kennen wir Bäume. Wie häufig Holz im Universum im Vergleich zu Gold ist, lässt sich deshalb nicht sagen."},
        "en": {"title":"Rarer than gold?","subtitle":"Why wood is special in the universe","explanation":"Cut across a tree trunk and you can see a record of its growth. Just beneath the bark, a thin layer of cells called the cambium produces new wood on its inner side. Gold can form in cosmic explosions. Even tiny diamonds have been found in meteorites.","closing":"What is commonplace on Earth may be precious in the cosmos.","note":"Earth is the only world known to have trees. We cannot compare the cosmic abundance of wood with that of gold."},
        "fr": {"title":"Plus rare que l’or ?","subtitle":"Pourquoi le bois est singulier dans l’Univers","explanation":"Une coupe de tronc raconte la croissance de l’arbre. Sous l’écorce, une fine couche de cellules, le cambium, produit du bois vers l’intérieur du tronc. L’or peut se former lors d’explosions cosmiques. On a même trouvé de minuscules diamants dans des météorites.","closing":"Ce qui est ordinaire sur Terre peut être précieux dans le cosmos.","note":"On ne connaît d’arbres que sur Terre. Impossible donc de comparer l’abondance du bois dans l’Univers à celle de l’or."}
      },
      "sources": [
        {"label":"NASA · Cosmic gold","url":"https://science.nasa.gov/universe/stars/neutron-stars/magnetars/where-does-gold-come-from-nasa-data-has-clues/"},
        {"label":"NASA · Meteoritic nanodiamonds","url":"https://ntrs.nasa.gov/citations/20030111202"},
        {"label":"NASA · Astrobiology","url":"https://astrobiology.nasa.gov/about/"},
        {"label":"Vascular Cambium · Wood formation","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC8416278/"}
      ]
    },
    {
      "id": "cosmic-carbon",
      "related": ["cosmic-wood","stellar-fusion"],
      "kind": "material",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Was haben Holz und Diamant gemeinsam?","subtitle":"Kohlenstoff in Bindung und Kristall","explanation":"Zieh mit einem Bleistift einen Strich. Auf dem Papier bleiben winzige Graphitplättchen zurück. Im Graphit ist jedes Kohlenstoffatom mit drei Nachbarn in einer Schicht verbunden. Die Schichten gleiten leicht übereinander. Im Diamant binden sich die Atome an je vier Nachbarn und bilden ein hartes räumliches Netz. Im Holz steckt Kohlenstoff zum Beispiel in der Zellulose der Zellwände."},
        "en": {"title":"What do wood and diamond have in common?","subtitle":"Carbon in compounds and crystals","explanation":"Draw a pencil line. Tiny flakes of graphite stay on the paper. In graphite, each carbon atom bonds to three neighbours in a sheet. The sheets slide easily over one another. In diamond, each atom bonds to four neighbours in a hard three-dimensional network. Wood contains carbon in compounds such as cellulose, a building block of plant cell walls."},
        "fr": {"title":"Quel point commun entre le bois et le diamant ?","subtitle":"Le carbone dans les composés et les cristaux","explanation":"Trace un trait au crayon. De fines paillettes de graphite restent sur le papier. Dans le graphite, chaque atome de carbone se lie à trois voisins dans un feuillet. Les feuillets glissent facilement les uns sur les autres. Dans le diamant, chaque atome se lie à quatre voisins et forme avec eux un réseau tridimensionnel très dur. Dans le bois, on trouve du carbone notamment dans la cellulose des parois des cellules."}
      },
      "sources": [
        {"label":"ACS · Cellulose","url":"https://www.acs.org/molecule-of-the-week/archive/c/cellulose.html"},
        {"label":"UW–Madison · Carbon structures","url":"https://education.mrsec.wisc.edu/carbon-nanotubes-buckyballs/"}
      ]
    },
    {
      "id": "cosmic-iron",
      "related": ["supernovae","mars-rust","cosmic-carbon"],
      "kind": "material",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "texts": {
        "de": {"title":"Vom Stern in den Erdkern?","subtitle":"Eisen im Kosmos","explanation":"Wie lässt sich der Kern eines Asteroiden in die Hand nehmen? Bei Zusammenstößen können Asteroiden zerbrechen und Stücke ihres Metallkerns ins All schleudern. Viele Eisenmeteoriten sind solche Bruchstücke. Ihr Eisen ist älter als das Sonnensystem. Massereiche Sterne bilden gegen Ende ihres Lebens Kerne der Eisengruppe. Supernovae verteilen solches Material im All. Auch der Erdkern besteht größtenteils aus Eisen."},
        "en": {"title":"From a star to Earth’s core?","subtitle":"Iron in the cosmos","explanation":"How can you hold a piece of an asteroid’s core? Collisions can break asteroids apart and scatter fragments of their metallic cores. Many iron meteorites are such fragments. Their iron predates the Solar System. Late in life, massive stars produce iron-group nuclei. Supernovae spread this material through space. Earth’s core is also mostly iron."},
        "fr": {"title":"D’une étoile au noyau terrestre ?","subtitle":"Le fer dans le cosmos","explanation":"Comment tenir dans la main un morceau du noyau d’un astéroïde ? Une collision peut briser un astéroïde et disperser des fragments de son noyau métallique. Beaucoup de météorites de fer ont cette origine. Leur fer est plus ancien que le Système solaire. En fin de vie, les étoiles massives produisent des noyaux du groupe du fer. Les supernovas dispersent cette matière dans l’espace. Le noyau terrestre est lui aussi composé surtout de fer."}
      },
      "sources": [
        {"label":"NASA · Dispersion of elements","url":"https://imagine.gsfc.nasa.gov/educators/lessons/xray_spectra/background-elements.html"},
        {"label":"NASA NTRS · Iron meteorites","url":"https://ntrs.nasa.gov/citations/20230001131"},
        {"label":"NASA · Earth facts","url":"https://science.nasa.gov/earth/facts/"}
      ]
    },
    {
      "id": "earth-sun-distance",
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "related": [
        "earth-seasons",
        "solstice-sunset"
      ],
      "texts": {
        "de": {
          "title": "Im Nordwinter ist die Erde näher an der Sonne",
          "explanation": "Anfang Januar durchläuft die Erde das Perihel, den sonnennächsten Punkt ihrer Bahn. Der Abstand zur Sonne beträgt dann rund 147 Millionen Kilometer. Anfang Juli erreicht sie das Aphel, den sonnenfernsten Punkt, bei rund 152 Millionen Kilometern. Auf der ganzen Erde ändert sich der Abstand praktisch gleich. Die beiden Halbkugeln haben trotzdem entgegengesetzte Jahreszeiten."
        },
        "en": {
          "title": "Earth is closer to the Sun in northern winter",
          "explanation": "In early January Earth reaches perihelion, the closest point in its orbit to the Sun, at about 147 million kilometres. In early July it reaches aphelion, the farthest point, at about 152 million kilometres. Both hemispheres experience essentially the same change in distance, yet their seasons are opposite."
        },
        "fr": {
          "title": "La Terre est plus proche du Soleil en hiver dans le Nord",
          "explanation": "Début janvier, la Terre atteint le périhélie, le point de son orbite le plus proche du Soleil, à environ 147 millions de kilomètres. Début juillet, elle atteint l’aphélie, le point le plus éloigné, à environ 152 millions de kilomètres. La distance varie pratiquement de la même façon pour les deux hémisphères, mais leurs saisons sont inversées."
        }
      },
      "sources": [{"label":"NASA · Earth Fact Sheet","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"},
        {
          "label": "NASA · Welcome to Perihelion",
          "url": "https://science.nasa.gov/image-article/apod-2025-january-4-welcome-to-perihelion/"
        },
        {
          "label": "NASA Space Place · What causes the seasons?",
          "url": "https://spaceplace.nasa.gov/seasons/en/"
        }
      ]
    },
    {
      "id": "earth-seasons",
      "kind": "solar_system",
      "reviewedOn": "2026-12-25",
      "review":{"science":"2026-12-25","graphics":"2026-12-25","sources":"2026-12-25","language":{"de":"2026-12-25","en":"2026-12-25","fr":"2026-12-25"},"reviewIntervalMonths":36},
      "related": [
        "earth-sun-distance",
        "solstice-sunset",
        "uranus-tilt"
      ],
      "texts": {
        "de": {
          "title": "Warum ist auf der Nordhalbkugel trotzdem Winter?",
          "explanation": "Die Erdachse ist um rund 23,4° gegen die Senkrechte auf der Erdbahnebene geneigt. Bei 51° Nord steht die Sonne zur Dezember-Sonnenwende mittags nur etwa 16° über dem Horizont, zur Juni-Sonnenwende dagegen rund 62°. Im Winter verteilt sich dasselbe Lichtbündel auf eine größere Bodenfläche. Auch die Tage sind kürzer. Beides verringert die Sonnenenergie pro Quadratmeter und Tag. Auf der Südhalbkugel ist dann Sommer."
        },
        "en": {
          "title": "Why is it still winter in the north?",
          "explanation": "Earth’s axis tilts about 23.4° from the perpendicular to its orbital plane. At latitude 51° north the midday Sun is only about 16° above the horizon at the December solstice, compared with about 62° at the June solstice. In winter the same beam of light spreads over a larger patch of ground. The days are also shorter. Both effects reduce the solar energy received per square metre each day. It is then summer in the Southern Hemisphere."
        },
        "fr": {
          "title": "Pourquoi fait-il quand même hiver dans le Nord ?",
          "explanation": "L’axe terrestre est incliné d’environ 23,4° par rapport à la perpendiculaire au plan de l’orbite. À 51° de latitude nord, le Soleil culmine à environ 16° au-dessus de l’horizon au solstice de décembre, contre 62° au solstice de juin. En hiver, un même faisceau lumineux se répartit sur une plus grande surface et les jours sont plus courts. Chaque mètre carré reçoit donc moins d’énergie solaire par jour. C’est alors l’été dans l’hémisphère Sud."
        }
      },
      "sources": [{"label":"NASA · Earth facts","url":"https://science.nasa.gov/earth/facts/"},
        {
          "label": "NASA Space Place · What causes the seasons?",
          "url": "https://spaceplace.nasa.gov/seasons/en/"
        }
      ]
    }
  ]
};
