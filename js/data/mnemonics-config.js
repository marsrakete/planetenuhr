/**
 * Reviewed astronomy sayings and facts. Texts are UTF-8; original sayings retain their language.
 * Each entry provides a stable id, kind, de/en/fr texts and supporting sources.
 * ownWording marks app-authored wording; moon-quarters-fr summarizes a documented method.
 * Original references checked 2026-10-19. Extreme-object references checked 2026-11-17.
 * Solar System and astronomy diagrams added on 2026-12-03 have their own sources.
 * Six life/search entries reviewed 2026-12-12 distinguish observations, assumptions and fiction.
 * Regional limitations belong to the visible localized notes.
 */
window.PLANETENUHR_MNEMONICS = {
  "reviewedOn": "2026-10-19",
  "entries": [
    {
      "id":"gravitational-constant", "kind":"physics", "reviewedOn":"2026-12-12",
      "related":["weight-on-worlds","gravitational-lensing","black-holes"],
      "constantValueSI":6.67430e-11,
      "texts":{
        "de":{"title":"Gravitationskonstante G: Wie stark zieht Masse an?","subtitle":"G bestimmt die Stärke der gegenseitigen Anziehung von Massen – das große G ist überall dieselbe Konstante.","explanation":"Newtons Gravitationsgesetz lautet F = G · m₁ · m₂ / r². F ist die anziehende Kraft in Newton (N), m₁ und m₂ sind die beiden Massen, r ihr Abstand von Mittelpunkt zu Mittelpunkt. G beträgt ungefähr 6,67430 × 10⁻¹¹ N·m²/kg².","closing":"Doppelte Masse eines Körpers bedeutet bei gleichem Abstand doppelte Kraft. Doppelter Abstand bedeutet bei gleichen Massen nur ein Viertel der Kraft. Beide Körper ziehen gleich stark aneinander.","note":"G ist nicht das kleine g: g ist die örtliche Schwerebeschleunigung, die sich zwischen Himmelskörpern und Standorten unterscheidet. Die Formel gilt für Punktmassen beziehungsweise außerhalb kugelsymmetrischer Körper; Lichtablenkung und starke Gravitationsfelder verlangen Einsteins Relativitätstheorie."},
        "en":{"title":"Gravitational constant G: How strongly does mass attract?","subtitle":"G sets the strength of the mutual attraction of masses: capital G is the same constant everywhere.","explanation":"Newton’s law is F = G · m₁ · m₂ / r². F is the attractive force in newtons (N), m₁ and m₂ are the two masses, and r is their centre-to-centre distance. G is about 6.67430 × 10⁻¹¹ N·m²/kg².","closing":"Doubling one mass at the same distance doubles the force. Doubling the distance with the same masses leaves one quarter of the force. Both bodies pull equally strongly on each other.","note":"G is not lowercase g: g is the local gravitational acceleration, which varies among worlds and locations. This law applies to point masses or outside spherically symmetric bodies; light bending and strong gravitational fields require Einstein’s relativity."},
        "fr":{"title":"Constante gravitationnelle G : quelle attraction entre masses ?","subtitle":"G fixe l’intensité de l’attraction mutuelle des masses : le grand G est la même constante partout.","explanation":"La loi de Newton est F = G · m₁ · m₂ / r². F est la force d’attraction en newtons (N), m₁ et m₂ les deux masses, et r la distance entre leurs centres. G vaut environ 6,67430 × 10⁻¹¹ N·m²/kg².","closing":"Doubler une masse à distance égale double la force. Doubler la distance à masses égales divise la force par quatre. Les deux corps s’attirent avec des forces de même intensité.","note":"G n’est pas le petit g : g est l’accélération locale de la pesanteur, variable selon l’astre et le lieu. Cette loi s’applique aux masses ponctuelles ou à l’extérieur de corps sphériques symétriques ; la déviation de la lumière et les champs forts exigent la relativité d’Einstein."}
      },
      "sources":[{"label":"NIST · CODATA 2022 constants","url":"https://physics.nist.gov/cuu/pdf/all.pdf"},{"label":"NASA · Gravity definitions","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/fact_notes.html"},
        {"label":"University of Alabama · Universal gravitation","url":"https://pages.physics.ua.edu/faculty/fabi/ph101/classnotes/9Grav101.pdf"}
      ]
    },
    {
      "id":"weight-on-worlds", "kind":"physics", "reviewedOn":"2026-12-12",
      "related":["gravitational-constant","jupiter-size","moon-apparent-size"],
      "comparison":{"massKg":70,"earthReferenceMps2":9.82,"bodies":[{"key":"earth","gravityMps2":9.82},{"key":"moon","gravityMps2":1.62},{"key":"mars","gravityMps2":3.73},{"key":"jupiter","gravityMps2":25.92},{"key":"sun","gravityMps2":274}]},
      "texts":{
        "de":{"title":"Was würdest du auf anderen Himmelskörpern wiegen?","subtitle":"Deine Masse bleibt überall 70 kg. Was sich ändert, ist die Gewichtskraft – und damit die Anzeige einer erdgeeichten Waage.","explanation":"Die Gewichtskraft berechnet sich mit F = m · g: Masse mal örtliche Schwerebeschleunigung. Die Grafik zeigt für dieselbe Person die Kraft in Newton (N) und die theoretische kg-Anzeige einer Vergleichswaage. Diese rechnet überall mit demselben Erd-Bezugswert g = 9,82 m/s².","closing":"Auf dem Mond würde die Waage etwa 11,5 kg anzeigen, auf Jupiter rund 184,8 kg. Das sind keine neuen Körpermassen: Die Person hat weiterhin 70 kg Masse.","note":"Theoretischer Vergleich mit gerundeten Schwerewerten. Jupiter: mittlerer Radius der 1-bar-Druckfläche, ohne Rotationskorrektur. Sonne: sichtbare Photosphäre. Beide haben keinen festen Boden für eine Waage. Breite und Höhe verändern reale Werte; die gezeichneten Kugeln sind nur Symbole."},
        "en":{"title":"What would you weigh on other worlds?","subtitle":"Your mass stays 70 kg everywhere. Your weight force changes, and so does the reading of an Earth-calibrated scale.","explanation":"Weight force is F = m · g: mass times local gravitational acceleration. The graphic shows the same person’s force in newtons (N) and the theoretical kg reading of a comparison scale. It always converts using the same Earth reference g = 9.82 m/s².","closing":"On the Moon, the scale would read about 11.5 kg; on Jupiter, about 184.8 kg. These are not new body masses: the person still has a mass of 70 kg.","note":"Theoretical comparison using rounded gravity values. Jupiter: mean radius of the 1-bar pressure level, without a rotation correction. Sun: visible photosphere. Neither has solid ground for a scale. Latitude and height affect real values; drawn spheres are only symbols."},
        "fr":{"title":"Combien pèserais-tu sur d’autres astres ?","subtitle":"Ta masse reste partout de 70 kg. Le poids change, et donc l’indication d’une balance étalonnée pour la Terre.","explanation":"Le poids est F = m · g : la masse multipliée par la pesanteur locale. Le dessin montre la force en newtons (N) et l’indication théorique en kg d’une balance comparative. Celle-ci utilise toujours la même référence terrestre g = 9,82 m/s².","closing":"Sur la Lune, la balance indiquerait environ 11,5 kg ; sur Jupiter, environ 184,8 kg. Ce ne sont pas de nouvelles masses corporelles : la personne conserve une masse de 70 kg.","note":"Comparaison théorique avec des valeurs arrondies. Jupiter : rayon moyen du niveau de pression de 1 bar, sans correction de rotation. Soleil : photosphère visible. Aucun des deux n’a de sol solide pour une balance. Latitude et hauteur influent sur les valeurs ; les sphères sont symboliques."}
      },
      "sources":[{"label":"NASA · Earth gravity reference","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"},{"label":"NASA · Moon","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html"},{"label":"NASA · Mars","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html"},{"label":"NASA · Jupiter: mean 1-bar gravity","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html"},{"label":"NASA · Sun","url":"https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"}]
    },
    {
      "id":"hubble-constant", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["hubble-tension","cosmological-redshift","dark-energy"],
      "texts":{
        "de":{"title":"Hubble-Konstante: Wie schnell wächst der Raum?","subtitle":"Sie beschreibt, wie schnell sich das Universum heute ausdehnt – pro Entfernungseinheit, nicht als einzelne Geschwindigkeit.","explanation":"Auf großen Skalen wachsen die Abstände zwischen Galaxien mit dem Raum. Heute gilt für diese gemittelte Expansion v = H₀ · d: d ist der Abstand, v seine momentane Zunahme und H₀ die heutige Expansionsrate. Je weiter eine Galaxie entfernt ist, desto mehr expandierender Raum liegt dazwischen.","closing":"Mit dem Beispielwert H₀ = 70 km/s/Mpc ergeben 10 Megaparsec Abstand 700 km/s und 20 Megaparsec 1.400 km/s. Ein Megaparsec entspricht rund 3,26 Millionen Lichtjahren.","note":"H₀ ist keine Geschwindigkeit eines einzelnen Objekts. Eigenbewegungen überlagern die Expansion. Gravitation hält Galaxien und Sonnensysteme zusammen; sie dehnen sich nicht einfach mit. Das Bandmodell hat keinen ausgezeichneten Mittelpunkt."},
        "en":{"title":"Hubble constant: How fast does space grow?","subtitle":"It describes how fast the universe expands today per unit of distance, rather than as one single speed.","explanation":"On large scales, distances between galaxies grow with space. For this averaged expansion today, v = H₀ · d: d is distance, v its current rate of increase, and H₀ today’s expansion rate. More distant galaxies have more expanding space between them and us.","closing":"With an example H₀ of 70 km/s/Mpc, 10 megaparsecs gives 700 km/s and 20 megaparsecs 1,400 km/s. One megaparsec is about 3.26 million light-years.","note":"H₀ is not the speed of one object. Peculiar motions add to expansion. Gravity binds galaxies and solar systems; they do not simply expand along with space. The band model has no privileged centre."},
        "fr":{"title":"Constante de Hubble : à quel rythme l’espace grandit-il ?","subtitle":"Elle décrit le rythme actuel de l’expansion de l’Univers par unité de distance, et non une vitesse unique.","explanation":"À grande échelle, les distances entre galaxies augmentent avec l’espace. Pour cette expansion moyenne actuelle, v = H₀ · d : d est la distance, v son rythme d’augmentation et H₀ le taux d’expansion actuel. Une galaxie lointaine est séparée de nous par davantage d’espace en expansion.","closing":"Avec H₀ = 70 km/s/Mpc comme exemple, 10 mégaparsecs donnent 700 km/s et 20 mégaparsecs 1 400 km/s. Un mégaparsec vaut environ 3,26 millions d’années-lumière.","note":"H₀ n’est pas la vitesse d’un objet isolé. Les mouvements propres s’ajoutent à l’expansion. La gravité lie galaxies et systèmes solaires, qui ne s’étirent pas simplement avec l’espace. La bande n’a pas de centre privilégié."}
      },
      "sources":[{"label":"NASA · Hubble Constant and Tension","url":"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/"},{"label":"NIST · Measuring cosmic expansion","url":"https://www.nist.gov/measuring-cosmos/how-fast-universe-expanding"}]
    },
    {
      "id":"hubble-tension", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["hubble-constant","universe-age","cosmic-history"],
      "texts":{
        "de":{"title":"Hubble-Spannung: Zwei Wege, zwei Ergebnisse?","subtitle":"Verschiedene Messverfahren liefern unterschiedliche Werte für die heutige Expansionsrate des Universums; warum, ist bislang ungeklärt.","explanation":"Ein Messweg baut eine Entfernungsleiter aus nahen Bezugspunkten, veränderlichen Sternen und Supernovae. Ein anderer wertet die kosmische Hintergrundstrahlung mit einem kosmologischen Modell aus. Typische Ergebnisse liegen gerundet bei rund 73 beziehungsweise 67–68 km/s/Mpc. Diese Diskrepanz heißt Hubble-Spannung.","closing":"Beide Wege bestimmen die heutige Expansionsrate. Der zweite misst nicht einfach eine damalige Hubble-Konstante, sondern schließt aus dem frühen Universum auf den heutigen Wert.","note":"Offene Forschungsfrage, Stand Dezember 2026. Ergebnisse hängen von Datensätzen, Methoden und Modellannahmen ab. Messsystematik oder neue Physik werden untersucht; die Grafik ist keine vollständige Fehleranalyse."},
        "en":{"title":"Hubble tension: Two routes, two answers?","subtitle":"Different measurement methods yield different values for today’s expansion rate of the universe; the reason remains unresolved.","explanation":"One route builds a distance ladder from nearby anchors, variable stars and supernovae. Another interprets the cosmic microwave background using a cosmological model. Typical rounded results are about 73 versus 67–68 km/s/Mpc. This discrepancy is called the Hubble tension.","closing":"Both routes estimate today’s expansion rate. The second does not simply measure an ancient Hubble constant: it uses the early universe to infer the present value.","note":"An open research question as of December 2026. Results depend on data, methods and model assumptions. Systematic errors and new physics are being investigated; the graphic is not a full uncertainty analysis."},
        "fr":{"title":"Tension de Hubble : deux voies, deux résultats ?","subtitle":"Différentes méthodes donnent des valeurs différentes du taux d’expansion actuel de l’Univers ; la raison reste inexpliquée.","explanation":"Une méthode construit une échelle des distances avec des repères proches, des étoiles variables et des supernovas. Une autre interprète le fond diffus cosmologique avec un modèle. Les résultats typiques arrondis sont proches de 73 contre 67–68 km/s/Mpc. Cet écart est la tension de Hubble.","closing":"Les deux méthodes estiment l’expansion actuelle. La seconde ne mesure pas simplement une ancienne constante : elle déduit la valeur actuelle à partir de l’Univers primordial.","note":"Question ouverte, bilan de décembre 2026. Les résultats dépendent des données, des méthodes et des hypothèses. Erreurs systématiques et nouvelle physique sont étudiées ; le dessin n’est pas une analyse complète des incertitudes."}
      },
      "sources":[{"label":"NIST · Hubble tension","url":"https://www.nist.gov/measuring-cosmos/how-fast-universe-expanding"},{"label":"NASA · Two measurement approaches","url":"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/"},
        {"label":"Planck 2018 VI · Cosmological parameters","url":"https://arxiv.org/abs/1807.06209"},
        {"label":"Riess et al. · SH0ES","url":"https://arxiv.org/abs/2112.04510"}
      ]
    },
    {
      "id":"cosmological-redshift", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["hubble-constant","stellar-absorption","cosmic-history"],
      "texts":{
        "de":{"title":"Rotverschiebung: Licht wächst mit dem Raum","explanation":"Während Licht durch den expandierenden Kosmos reist, wird seine Wellenlänge gestreckt. Die kosmologische Rotverschiebung z vergleicht empfangene und ausgesandte Wellenlänge: z = (empfangene Wellenlänge / ausgesandte Wellenlänge) − 1. Aus 400 Nanometern werden im Beispiel 800 Nanometer: z = 1.","closing":"Bei z = 1 hat sich die kosmische Längenskala seit der Aussendung verdoppelt. Längere Wellenlängen können auch im unsichtbaren Infrarot liegen – das Licht muss nicht sichtbar rot aussehen.","note":"Hier geht es um die Ausdehnung des Raums, nicht nur um einen gewöhnlichen Dopplereffekt. Für die Entfernung braucht man zusätzlich ein kosmologisches Modell; v = c · z ist bei großen Rotverschiebungen keine allgemeine Umrechnung."},
        "en":{"title":"Redshift: Light stretches with space","explanation":"Light travelling through the expanding cosmos has its wavelength stretched. Cosmological redshift z compares received and emitted wavelengths: z = (received wavelength / emitted wavelength) − 1. In this example, 400 nanometres becomes 800 nanometres: z = 1.","closing":"At z = 1, the cosmic length scale has doubled since emission. Longer wavelengths may lie in invisible infrared: the light need not look visibly red.","note":"This is expansion of space, not just ordinary Doppler motion. Converting redshift to distance also requires a cosmological model; v = c · z is not a general conversion at large redshift."},
        "fr":{"title":"Décalage vers le rouge : la lumière s’étire","explanation":"La longueur d’onde de la lumière s’étire lorsqu’elle traverse l’Univers en expansion. Le décalage cosmologique z compare longueurs d’onde reçue et émise : z = (longueur d’onde reçue / longueur d’onde émise) − 1. Dans l’exemple, 400 nanomètres deviennent 800 nanomètres : z = 1.","closing":"À z = 1, l’échelle cosmique des longueurs a doublé depuis l’émission. Les longueurs d’onde peuvent atteindre l’infrarouge invisible : la lumière ne paraît pas forcément rouge à l’œil.","note":"Il s’agit de l’expansion de l’espace, pas simplement d’un effet Doppler ordinaire. Une distance exige aussi un modèle cosmologique ; v = c · z n’est pas une conversion générale aux grands décalages."}
      },
      "sources":[{"label":"NASA · Cosmological Redshift","url":"https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/"},{"label":"Hogg · Distance measures in cosmology","url":"https://arxiv.org/abs/astro-ph/9905116"}]
    },
    {
      "id":"universe-age", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["cosmic-history","hubble-tension","sun-age"],
      "texts":{
        "de":{"title":"Woher kennen wir das Alter des Universums?","explanation":"Rund 13,8 Milliarden Jahre ergibt das kosmologische Standardmodell aus Beobachtungen, besonders dem Muster der Hintergrundstrahlung. Dabei wird die gesamte Expansionsgeschichte zurückgerechnet: Wie wirkten Strahlung, Materie und dunkle Energie im Lauf der Zeit? Auch alte Sterne dienen als Gegenprüfung.","closing":"Der Kehrwert 1/H₀ ist eine Zeitskala, die Hubble-Zeit. Für den Beispielwert 70 km/s/Mpc sind das rund 14 Milliarden Jahre. Das ist nicht automatisch das genaue Weltalter.","note":"Das Alter ist modellabhängig erschlossen, keine direkt abgelesene Stoppuhr. H₀ beschreibt die heutige Rate; die Expansion verlief früher anders. Die Lichtlaufzeit zu einem einzelnen Objekt liefert nicht einfach das Alter des gesamten Universums."},
        "en":{"title":"How do we know the universe’s age?","explanation":"The standard cosmological model gives about 13.8 billion years from observations, especially the microwave background pattern. It works back through the whole expansion history: how did radiation, matter and dark energy influence it over time? Old stars provide a cross-check.","closing":"The inverse 1/H₀ is a timescale called the Hubble time. An example 70 km/s/Mpc gives about 14 billion years. This is not automatically the exact cosmic age.","note":"The age is inferred using a model, not read from a stopwatch. H₀ describes today’s rate; expansion differed in the past. Light-travel time to one object is not simply the age of the entire universe."},
        "fr":{"title":"Comment connaît-on l’âge de l’Univers ?","explanation":"Le modèle cosmologique standard donne environ 13,8 milliards d’années à partir des observations, notamment du fond diffus cosmologique. On remonte toute l’histoire de l’expansion et le rôle du rayonnement, de la matière et de l’énergie sombre. Les étoiles anciennes servent de vérification.","closing":"L’inverse 1/H₀ est une durée caractéristique, le temps de Hubble. Avec 70 km/s/Mpc comme exemple, il vaut environ 14 milliards d’années. Ce n’est pas automatiquement l’âge exact de l’Univers.","note":"L’âge est déduit d’un modèle, pas lu sur un chronomètre. H₀ décrit le taux actuel ; l’expansion était différente autrefois. Le trajet de la lumière d’un objet ne donne pas simplement l’âge de tout l’Univers."}
      },
      "sources":[{"label":"NASA · What is the Universe?","url":"https://science.nasa.gov/exoplanets/what-is-the-universe/"},{"label":"ESA · Planck and the cosmic background","url":"https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background"}]
    },
    {
      "id":"cosmic-history", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["universe-age","cosmological-redshift","stellar-fusion"],
      "texts":{
        "de":{"title":"Eine kurze Geschichte des Universums","explanation":"Aus einer heißen, dichten Frühphase entwickelte sich der heutige Kosmos. Nach wenigen Minuten entstanden leichte Atomkerne. Nach rund 380.000 Jahren bildeten sich neutrale Atome; Licht konnte weitgehend frei reisen. Später entstanden erste Sterne und Galaxien. Unser Sonnensystem kam erst vor rund 4,6 Milliarden Jahren hinzu.","closing":"Das alte Licht der damaligen heißen Materie erreicht uns heute als kosmische Mikrowellen-Hintergrundstrahlung. Es zeigt das Universum lange vor der Entstehung der Erde.","note":"Die Zeitleiste ist nicht zeitproportional; Daten sind gerundet, die ersten Sterne und Galaxien zeitlich nur ungefähr eingeordnet. Der Urknall war keine Explosion von einem Mittelpunkt in einen schon vorhandenen leeren Raum."},
        "en":{"title":"A short history of the universe","explanation":"Today’s cosmos evolved from a hot, dense early phase. Light atomic nuclei formed within minutes. After about 380,000 years, neutral atoms formed and light could travel largely freely. The first stars and galaxies followed later. Our solar system arrived only about 4.6 billion years ago.","closing":"Ancient light from that hot matter now reaches us as the cosmic microwave background. It shows the universe long before Earth formed.","note":"Timeline spacing is not proportional to time; dates are rounded and the first stars and galaxies placed approximately. The Big Bang was not an explosion from a central point into pre-existing empty space."},
        "fr":{"title":"Une courte histoire de l’Univers","explanation":"Le cosmos actuel s’est développé à partir d’une phase chaude et dense. Des noyaux légers se sont formés en quelques minutes. Après environ 380 000 ans, les atomes neutres ont permis à la lumière de voyager presque librement. Étoiles et galaxies sont venues ensuite. Notre Système solaire n’a que 4,6 milliards d’années environ.","closing":"La lumière ancienne de cette matière chaude nous parvient aujourd’hui comme fond diffus cosmologique. Elle montre l’Univers bien avant la formation de la Terre.","note":"Les espacements ne sont pas proportionnels au temps ; les dates sont arrondies et les premiers astres situés approximativement. Le Big Bang n’était pas une explosion centrale dans un espace vide préexistant."}
      },
      "sources":[{"label":"NASA · Cosmic history","url":"https://science.nasa.gov/universe/overview/"},{"label":"ESA · The first freely travelling light","url":"https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background"}]
    },
    {
      "id":"dark-matter", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["gravitational-lensing","dark-energy","cosmic-history"],
      "texts":{
        "de":{"title":"Dunkle Materie: Wo steckt die unsichtbare Masse?","explanation":"In den Außenbereichen vieler Galaxien kreisen Sterne und Gas schneller, als man aus der sichtbaren Masse allein erwarten würde. Auch Gravitationslinsen und das Muster der Hintergrundstrahlung weisen auf zusätzliche gravitative Wirkung hin. Im Standardmodell erklärt dunkle Materie diese Befunde.","closing":"Man sieht nicht die dunkle Materie selbst, sondern erschließt ihre Verteilung aus ihren Wirkungen – ähnlich wie eine unsichtbare Hand, deren Einfluss auf andere Dinge auffällt.","note":"Woraus dunkle Materie besteht, ist ungeklärt. Sie ist nicht dasselbe wie dunkle Energie. Die Rotationskurven sind eine qualitative Skizze, keine Messdaten einer bestimmten Galaxie."},
        "en":{"title":"Dark matter: Where is the invisible mass?","explanation":"Stars and gas in many galaxies’ outer regions orbit faster than expected from visible mass alone. Gravitational lensing and the microwave background pattern also indicate additional gravitational effects. Dark matter explains these findings in the standard model.","closing":"We do not see dark matter itself: we infer its distribution from its effects, like noticing an invisible hand through what it moves.","note":"What dark matter consists of is unknown. It is not the same as dark energy. The rotation curves are qualitative sketches, not measurements of a particular galaxy."},
        "fr":{"title":"Matière noire : où se cache la masse invisible ?","explanation":"Aux bords de nombreuses galaxies, étoiles et gaz tournent plus vite que prévu avec la seule masse visible. Les lentilles gravitationnelles et le fond diffus cosmologique indiquent aussi des effets gravitationnels supplémentaires. La matière noire explique ces observations dans le modèle standard.","closing":"On ne voit pas la matière noire elle-même : on déduit sa répartition de ses effets, comme une main invisible dont on remarque l’action.","note":"La nature de la matière noire reste inconnue. Ce n’est pas l’énergie sombre. Les courbes de rotation sont qualitatives, sans données d’une galaxie particulière."}
      },
      "sources":[{"label":"NASA · Dark Matter","url":"https://science.nasa.gov/dark-matter/"},{"label":"ESO · Galaxy rotation and dark matter","url":"https://elt.eso.org/science/cosmodm/"}]
    },
    {
      "id":"dark-energy", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["hubble-constant","dark-matter","universe-age"],
      "texts":{
        "de":{"title":"Dunkle Energie: Warum beschleunigt die Expansion?","explanation":"Beobachtungen ferner Supernovae und weitere kosmologische Messungen zeigen, dass sich die Expansion in der jüngeren Geschichte des Universums beschleunigt hat. Dunkle Energie ist die Bezeichnung für die dafür angenommene Komponente im Standardmodell. Sie wirkt auf die großräumige Entwicklung des Raums.","closing":"Eine mögliche Beschreibung ist eine konstante Energiedichte des Vakuums, die kosmologische Konstante. Ob diese Beschreibung vollständig ist, wird untersucht.","note":"Dunkle Energie ist kein anderer Name für dunkle Materie und kein Treibstoff, der Galaxien durch den Raum schiebt. Die Grafik zeigt nur das Prinzip der späten Beschleunigung, nicht die gesamte Expansionsgeschichte."},
        "en":{"title":"Dark energy: Why is expansion accelerating?","explanation":"Distant supernovae and other cosmological measurements show that expansion accelerated during the universe’s more recent history. Dark energy names the component invoked to explain this in the standard model. It affects space’s large-scale evolution.","closing":"One possible description is a constant vacuum energy density, the cosmological constant. Whether this description is complete is being investigated.","note":"Dark energy is not another name for dark matter or fuel pushing galaxies through space. The graphic illustrates late acceleration only, not the whole expansion history."},
        "fr":{"title":"Énergie sombre : pourquoi l’expansion accélère-t-elle ?","explanation":"Les supernovas lointaines et d’autres mesures cosmologiques montrent une accélération de l’expansion dans l’histoire récente de l’Univers. L’énergie sombre est la composante invoquée pour l’expliquer dans le modèle standard. Elle agit sur l’évolution de l’espace à grande échelle.","closing":"Une description possible est une densité d’énergie du vide constante, la constante cosmologique. On étudie si cette description est complète.","note":"L’énergie sombre n’est pas la matière noire ni un carburant poussant les galaxies dans l’espace. Le dessin illustre seulement l’accélération tardive, pas toute l’histoire de l’expansion."}
      },
      "sources":[{"label":"NASA · Dark Energy","url":"https://science.nasa.gov/dark-energy/"},{"label":"NASA · Expansion history","url":"https://science.nasa.gov/universe/overview/"}]
    },
    {
      "id":"gravitational-lensing", "kind":"cosmology", "reviewedOn":"2026-12-12",
      "related":["dark-matter","cosmological-redshift","gravitational-constant"],
      "texts":{
        "de":{"title":"Gravitationslinsen: Wenn Masse Licht umlenkt","explanation":"Eine Vordergrundgalaxie oder ein Galaxienhaufen krümmt die Raumzeit. Licht einer weiter entfernten Quelle kann uns dadurch auf verschiedenen Wegen erreichen. Es entstehen verzerrte Bögen, mehrere Bilder derselben Quelle oder bei passender Ausrichtung ein Einsteinring.","closing":"Die Linsenwirkung hilft, die gesamte Masse der Vordergrundstruktur zu bestimmen – auch ihren dunklen Anteil. Außerdem kann sie ferne Galaxien vergrößern und heller erscheinen lassen.","note":"Keine Glaslinse: Entscheidend ist die Gravitation. Die Skizze zeigt zwei mögliche Lichtwege, keine maßstäbliche Strahlenrechnung. Ein vollständiger Ring verlangt eine besonders passende Ausrichtung; nicht jede Linse erzeugt einen."},
        "en":{"title":"Gravitational lenses: When mass bends light","explanation":"A foreground galaxy or galaxy cluster curves spacetime. Light from a more distant source can then reach us along different paths. We may see distorted arcs, multiple images of one source, or an Einstein ring with suitable alignment.","closing":"Lensing helps infer the foreground structure’s total mass, including its dark component. It can also magnify distant galaxies and make them appear brighter.","note":"Not a glass lens: gravity is responsible. The sketch shows two possible light paths, not a ray calculation to scale. A complete ring requires special alignment; not every lens produces one."},
        "fr":{"title":"Lentilles gravitationnelles : la masse dévie la lumière","explanation":"Une galaxie ou un amas au premier plan courbe l’espace-temps. La lumière d’une source plus lointaine peut alors nous parvenir par plusieurs chemins. On voit des arcs déformés, plusieurs images de la même source ou, avec un bon alignement, un anneau d’Einstein.","closing":"Cet effet permet d’estimer la masse totale de la structure au premier plan, y compris sa composante sombre. Il peut aussi agrandir des galaxies lointaines et les rendre plus brillantes.","note":"Pas une lentille en verre : c’est la gravité qui agit. Le schéma montre deux chemins possibles, sans calcul à l’échelle. Un anneau complet demande un alignement particulier ; toutes les lentilles n’en forment pas."}
      },
      "sources":[{"label":"NASA · Hubble Gravitational Lenses","url":"https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravitational-lenses/"},{"label":"ESA/Hubble · Gravitational lensing","url":"https://esahubble.org/wordbank/gravitational-lensing/"}]
    },
    {
      "id": "drake-equation",
      "kind": "life",
      "reviewedOn": "2026-12-12",
      "related": ["fermi-paradox", "seti-search", "earth-life"],
      "texts": {
        "de": {
          "title": "Drake: Wie viele könnten da draußen sein?",
          "explanation": "Die Drake-Gleichung ordnet die Frage nach gleichzeitig kommunizierenden Zivilisationen in der Milchstraße in sieben Faktoren. Man multipliziert die jährliche Entstehungsrate geeigneter Sterne mit mehreren Anteilen und der Dauer, in der eine Zivilisation nachweisbare Signale aussendet.",
          "facts": [
            ["R★", "Geeignete neue Sterne pro Jahr. Beispiel: 2/Jahr."],
            ["fₚ", "Anteil dieser Sterne mit Planeten. Beispiel: 0,5."],
            ["nₑ", "Im Mittel geeignete Lebensräume pro Planetensystem. Beispiel: 2."],
            ["fₗ", "Anteil geeigneter Welten, auf denen Leben entsteht. Beispiel: 0,1."],
            ["fᵢ", "Anteil belebter Welten, auf denen Intelligenz entsteht. Beispiel: 0,1."],
            ["f꜀", "Anteil intelligenter Zivilisationen mit nachweisbarer Kommunikation. Beispiel: 0,1."],
            ["L", "Dauer dieser nachweisbaren Phase. Beispiel: 10.000 Jahre."]
          ],
          "closing": "Mit diesen frei gewählten Werten ergibt sich N = 20. Wäre L nur 100 Jahre, ergäbe sich N = 0,2 als statistischer Mittelwert.",
          "note": "Gedankenrechnung, keine belastbare Schätzung. Besonders die Faktoren für Leben, Intelligenz und Kommunikationsdauer sind unbekannt. Die Gleichung beweist nicht, dass andere Zivilisationen existieren."
        },
        "en": {
          "title": "Drake: How many could be out there?",
          "explanation": "The Drake equation organizes the question of simultaneously communicating civilizations in the Milky Way into seven factors. A yearly rate of suitable new stars is multiplied by several fractions and the time a civilization emits detectable signals.",
          "facts": [
            ["R★", "Suitable new stars per year. Example: 2/year."],
            ["fₚ", "Fraction of those stars with planets. Example: 0.5."],
            ["nₑ", "Average suitable habitats per planetary system. Example: 2."],
            ["fₗ", "Fraction of suitable worlds where life emerges. Example: 0.1."],
            ["fᵢ", "Fraction of inhabited worlds where intelligence emerges. Example: 0.1."],
            ["f꜀", "Fraction of intelligent civilizations with detectable communication. Example: 0.1."],
            ["L", "Duration of that detectable phase. Example: 10,000 years."]
          ],
          "closing": "These freely chosen values give N = 20. With L of only 100 years, the statistical average would instead be N = 0.2.",
          "note": "An illustrative calculation, not a reliable estimate. Factors for life, intelligence and communication lifetime are especially uncertain. The equation does not prove that other civilizations exist."
        },
        "fr": {
          "title": "Drake : combien pourraient-ils être ?",
          "explanation": "L’équation de Drake organise en sept facteurs la question des civilisations qui communiquent simultanément dans la Voie lactée. On multiplie le rythme annuel de formation d’étoiles adaptées par plusieurs proportions et par la durée d’émission de signaux détectables.",
          "facts": [
            ["R★", "Nouvelles étoiles adaptées par an. Exemple : 2/an."],
            ["fₚ", "Proportion de ces étoiles ayant des planètes. Exemple : 0,5."],
            ["nₑ", "Nombre moyen de milieux propices à la vie par système. Exemple : 2."],
            ["fₗ", "Proportion des mondes propices où la vie apparaît. Exemple : 0,1."],
            ["fᵢ", "Proportion des mondes habités où apparaît l’intelligence. Exemple : 0,1."],
            ["f꜀", "Proportion des civilisations intelligentes ayant une communication détectable. Exemple : 0,1."],
            ["L", "Durée de cette phase détectable. Exemple : 10 000 ans."]
          ],
          "closing": "Ces valeurs choisies librement donnent N = 20. Avec L de seulement 100 ans, la moyenne statistique serait N = 0,2.",
          "note": "Calcul illustratif, pas une estimation fiable. Les facteurs liés à la vie, à l’intelligence et à la durée des communications restent très incertains. L’équation ne prouve pas l’existence d’autres civilisations."
        }
      },
      "sources": [{"label":"SETI Institute · Drake Equation","url":"https://www.seti.org/research/seti-101/drake-equation"}]
    },
    {
      "id": "fermi-paradox",
      "kind": "life",
      "reviewedOn": "2026-12-12",
      "related": ["drake-equation", "dark-forest", "seti-search"],
      "texts": {
        "de": {"title":"Fermi: Wo sind sie alle?","explanation":"Die Milchstraße ist alt und voller Sterne und Planeten. Falls technische Zivilisationen häufig entstehen und lange bestehen, könnte man Spuren von ihnen erwarten. Doch bisher gibt es keinen bestätigten Nachweis. Diese Spannung wird Fermi-Paradoxon genannt.","closing":"Vielleicht ist technisches Leben selten, seine Spuren sind kurzlebig oder wir haben noch nicht am richtigen Ort und auf die richtige Weise gesucht.","note":"Eine offene Frage, kein Beweis für Einsamkeit. Viele Planeten bedeuten nicht automatisch viele Zivilisationen. Stand der Einordnung: Dezember 2026."},
        "en": {"title":"Fermi: Where is everybody?","explanation":"The Milky Way is old and full of stars and planets. If technological civilizations arise frequently and persist, we might expect traces of them. Yet there is no confirmed detection. This tension is called the Fermi paradox.","closing":"Perhaps technological life is rare, its traces are short-lived, or we have not searched in the right places and ways.","note":"An open question, not proof that we are alone. Many planets do not automatically mean many civilizations. Assessment: December 2026."},
        "fr": {"title":"Fermi : où sont-ils tous ?","explanation":"La Voie lactée est ancienne et riche en étoiles et en planètes. Si les civilisations technologiques apparaissent souvent et durent longtemps, on pourrait en attendre des traces. Pourtant, aucune détection n’est confirmée. Cette tension porte le nom de paradoxe de Fermi.","closing":"La vie technologique est peut-être rare, ses traces éphémères, ou nos recherches encore mal placées ou trop limitées.","note":"Une question ouverte, pas une preuve de solitude. Beaucoup de planètes ne signifie pas forcément beaucoup de civilisations. Bilan : décembre 2026."}
      },
      "sources": [{"label":"SETI Institute · Fermi Paradox","url":"https://www.seti.org/research/seti-101/fermi-paradox"},{"label":"SETI Institute · Detection FAQ","url":"https://www.seti.org/about/faq"}]
    },
    {
      "id": "dark-forest",
      "kind": "life",
      "reviewedOn": "2026-12-12",
      "related": ["fermi-paradox", "radio-reach", "seti-search"],
      "texts": {
        "de": {"title":"Dunkler Wald: Warum könnten alle schweigen?","explanation":"In Cixin Lius Roman „Der dunkle Wald“ verbergen sich Zivilisationen aus Angst vor anderen. Eine Nachricht könnte ihren Standort verraten, ohne die Absichten der Empfänger zu kennen. Als Gedankenexperiment liefert das eine mögliche Antwort auf Fermis Frage.","closing":"Lichtlaufzeiten erschweren jedes Gespräch: Bei 100 Lichtjahren Entfernung kommt eine Nachricht nach 100 Jahren an. Eine sofortige Antwort wäre frühestens nach insgesamt 200 Jahren zurück.","note":"Science-Fiction und Spekulation, kein belegtes Naturgesetz. Allgemeine Feindseligkeit ist eine Annahme. Seltenes Leben, große Entfernungen und begrenzte Suche sind andere mögliche Erklärungen für fehlende Signale."},
        "en": {"title":"Dark forest: Why might everyone stay silent?","explanation":"In Cixin Liu’s novel The Dark Forest, civilizations hide for fear of others. A message could reveal their location without knowing a receiver’s intentions. As a thought experiment, this offers one possible answer to Fermi’s question.","closing":"Light-travel times make conversation difficult: across 100 light-years, a message arrives after 100 years. An immediate reply could return no sooner than 200 years after transmission.","note":"Science fiction and speculation, not an established law of nature. Universal hostility is an assumption. Rare life, large distances and limited searches are other possible explanations for missing signals."},
        "fr": {"title":"Forêt sombre : pourquoi garder le silence ?","explanation":"Dans le roman La Forêt sombre de Cixin Liu, les civilisations se cachent par crainte des autres. Un message pourrait révéler leur position sans connaître les intentions du destinataire. Cette expérience de pensée propose une réponse possible à la question de Fermi.","closing":"Le temps de trajet de la lumière complique tout dialogue : à 100 années-lumière, un message arrive après 100 ans. Une réponse immédiate ne reviendrait pas avant 200 ans au total.","note":"Science-fiction et spéculation, pas une loi naturelle établie. L’hostilité universelle est une hypothèse. La rareté de la vie, les distances et une recherche limitée sont d’autres explications possibles au silence."}
      },
      "sources": [{"label":"Tor / Macmillan · Cixin Liu: The Dark Forest","url":"https://us.macmillan.com/books/9780765377081/thedarkforest/"},{"label":"SETI Institute · Fermi Paradox","url":"https://www.seti.org/research/seti-101/fermi-paradox"}]
    },
    {
      "id": "seti-search",
      "kind": "life",
      "reviewedOn": "2026-12-12",
      "related": ["wow-signal", "radio-reach", "drake-equation"],
      "texts": {
        "de": {"title":"SETI: Wie können wir sie finden?","explanation":"SETI steht für die Suche nach außerirdischer Intelligenz. Forschende suchen nach möglichen technischen Spuren: etwa sehr schmalbandigen Radiosignalen oder kurzen Lichtpulsen. Ein auffälliger Kandidat wird auf irdische Störungen geprüft und möglichst erneut und unabhängig beobachtet.","closing":"Wie beim Radiohören: Ein schmaler Ausschlag im Rauschen macht neugierig. Erst weitere Prüfungen zeigen, ob er vom Himmel kommt und was ihn erzeugt.","note":"Ein ungewöhnliches Signal allein ist kein Nachweis einer Zivilisation. Auch natürliche Quellen und unsere eigene Technik können auffallen."},
        "en": {"title":"SETI: How could we find them?","explanation":"SETI is the search for extraterrestrial intelligence. Researchers look for possible technological traces, such as very narrow-band radio signals or brief light pulses. An interesting candidate is checked for terrestrial interference and, where possible, observed again and independently.","closing":"Like tuning a radio: a narrow spike in the noise attracts attention. Further checks are needed to establish whether it comes from the sky and what produces it.","note":"An unusual signal alone is not evidence of a civilization. Natural sources and our own technology can also stand out."},
        "fr": {"title":"SETI : comment les trouver ?","explanation":"SETI désigne la recherche d’une intelligence extraterrestre. Les scientifiques cherchent des traces techniques possibles, comme des signaux radio à bande très étroite ou de brèves impulsions lumineuses. Un candidat est contrôlé pour exclure les interférences terrestres et, si possible, observé à nouveau et indépendamment.","closing":"Comme lorsqu’on règle une radio : un pic étroit dans le bruit attire l’attention. Il faut d’autres vérifications pour savoir s’il vient du ciel et ce qui le produit.","note":"Un signal inhabituel ne suffit pas à démontrer une civilisation. Les phénomènes naturels et notre propre technologie peuvent aussi se distinguer."}
      },
      "sources": [{"label":"SETI Institute · A Primer on SETI","url":"https://www.seti.org/research/seti-101/a-primer-on-seti-at-the-seti-institute/"},{"label":"SETI Institute · Signal verification","url":"https://www.seti.org/about/faq"}]
    },
    {
      "id": "radio-reach",
      "kind": "life",
      "reviewedOn": "2026-12-12",
      "related": ["seti-search", "light-year", "sunlight-delay"],
      "texts": {
        "de": {"title":"Wie weit ist unser Ruf schon gekommen?","explanation":"Radiosignale breiten sich im leeren Raum mit Lichtgeschwindigkeit aus. Eine Welle, die vor 100 Jahren die Erde verließ, kann heute rund 100 Lichtjahre entfernt sein. Verglichen mit dem etwa 100.000 Lichtjahre großen Durchmesser der Milchstraße ist das nur eine winzige Nachbarschaft.","closing":"Erreicht heißt nicht erkannt: Ob ein Signal messbar wäre, hängt von seiner Leistung, Bündelung, Frequenz und dem Empfänger ab. Ein starker gerichteter Radarimpuls ist etwas anderes als schwache Rundfunk-Abstrahlung.","note":"Die 100 Jahre sind ein festes Rechenbeispiel, keine scharfe Grenze der menschlichen Radio-Geschichte. Die gedachte Signalkugel ist keine gleichmäßig gefüllte oder überall nachweisbare Funkblase."},
        "en": {"title":"How far has our call travelled?","explanation":"Radio signals travel at light speed in empty space. A wave that left Earth 100 years ago can now be about 100 light-years away. Compared with the Milky Way’s roughly 100,000-light-year diameter, that is a tiny neighbourhood.","closing":"Arrival is not detection: measurability depends on power, directionality, frequency and the receiver. A powerful directed radar pulse differs from weak broadcast leakage.","note":"The 100 years are a fixed example, not a sharp starting date for human radio history. The imagined sphere is neither uniformly filled nor a bubble detectable everywhere."},
        "fr": {"title":"Jusqu’où notre appel est-il parvenu ?","explanation":"Dans le vide, les signaux radio voyagent à la vitesse de la lumière. Une onde partie de la Terre il y a 100 ans peut aujourd’hui se trouver à environ 100 années-lumière. Face aux quelque 100 000 années-lumière de diamètre de la Voie lactée, c’est un tout petit voisinage.","closing":"Arriver ne signifie pas être détecté : cela dépend de la puissance, de la direction, de la fréquence et du récepteur. Une forte impulsion radar dirigée diffère d’une faible fuite de radiodiffusion.","note":"Les 100 ans sont un exemple fixe, pas une date précise de début de l’histoire radio humaine. La sphère imaginée n’est ni uniformément remplie ni détectable partout."}
      },
      "sources": [{"label":"SETI Institute · Earth Detecting Earth","url":"https://www.seti.org/news/earth-detecting-earth/"},{"label":"NASA · Milky Way","url":"https://science.nasa.gov/universe/galaxies/"}]
    },
    {
      "id": "wow-signal",
      "kind": "life",
      "reviewedOn": "2026-12-12",
      "related": ["seti-search", "fermi-paradox"],
      "texts": {
        "de": {"title":"Wow!-Signal: 72 Sekunden voller Fragen","explanation":"Am 15. August 1977 zeichnete das Radioteleskop Big Ear ein auffälliges Signal über sechs Messintervalle von je rund zwölf Sekunden auf. Jerry Ehman markierte den Ausdruck mit „Wow!“. Die Folge 6EQUJ5 codiert steigende und wieder fallende Signalstärke, keine entschlüsselte Botschaft.","closing":"Die Buchstaben stehen für größere Zahlen: E = 14, Q = 26, U = 30 und J = 19. Die Balken zeigen die unteren Grenzen der damaligen Messklassen.","note":"Das Signal wurde nicht eindeutig wiederholt beobachtet. Seine Herkunft ist nicht gesichert; auch natürliche Erklärungen werden untersucht. Kein bestätigter Nachweis außerirdischer Technik. Die 72 Sekunden sind das Beobachtungsfenster, nicht die bewiesene gesamte Sendedauer."},
        "en": {"title":"Wow! signal: 72 seconds of questions","explanation":"On 15 August 1977, the Big Ear radio telescope recorded an unusual signal across six measurement intervals of about twelve seconds each. Jerry Ehman marked the printout with “Wow!”. The sequence 6EQUJ5 encodes rising and falling signal strength, not a decoded message.","closing":"Letters represent larger numbers: E = 14, Q = 26, U = 30 and J = 19. The bars show the lower bounds of the original measurement bins.","note":"The signal has not been unambiguously detected again. Its origin is unsettled; natural explanations are also being studied. It is not confirmed alien technology. The 72 seconds are the observing window, not a proven total transmission duration."},
        "fr": {"title":"Signal Wow! : 72 secondes de questions","explanation":"Le 15 août 1977, le radiotélescope Big Ear a enregistré un signal inhabituel pendant six intervalles d’environ douze secondes. Jerry Ehman a annoté l’imprimé d’un « Wow! ». La suite 6EQUJ5 code une intensité qui monte puis redescend, pas un message déchiffré.","closing":"Les lettres représentent des nombres plus grands : E = 14, Q = 26, U = 30 et J = 19. Les barres indiquent les limites inférieures des classes de mesure d’origine.","note":"Le signal n’a pas été redétecté de manière certaine. Son origine reste incertaine ; des explications naturelles sont aussi étudiées. Ce n’est pas une preuve de technologie extraterrestre. Les 72 secondes correspondent à la fenêtre d’observation, pas à une durée totale d’émission établie."}
      },
      "sources": [{"label":"Big Ear · Jerry Ehman: Wow! report","url":"https://www.bigear.org/wow20th.htm"},{"label":"Méndez et al. (2025) · Archival reanalysis (preprint)","url":"https://arxiv.org/abs/2508.10657"}]
    },
    {
      "id": "planet-order-de",
      "related": ["planet-order-fr","mercury-year","neptune-year"],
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
      "related": ["polaris-north","arcturus-spica"],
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
      "related": ["moon-quarters-fr","moon-apparent-size","red-lunar-eclipse"],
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
      "related": ["stellar-temperature","spectral-classes","betelgeuse-supergiant"],
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Die Eigenfarbe verrät die Temperatur",
          "explanation": "Gemeint ist die Oberflächentemperatur. Die Farbe allein sagt nicht, wie groß oder insgesamt leuchtkräftig ein Stern ist. Interstellarer Staub kann einen Stern röter erscheinen lassen."
        },
        "en": {
          "title": "Intrinsic colour reveals temperature",
          "explanation": "This refers to surface temperature. Colour alone does not tell you a star’s size or total luminosity. Interstellar dust can make a star appear redder.",
          "subtitle": "Blue stars have hotter surfaces than red stars."
        },
        "fr": {
          "title": "La couleur intrinsèque révèle la température",
          "explanation": "Il s’agit de la température de surface. La couleur seule n’indique ni la taille ni la luminosité totale d’une étoile. La poussière interstellaire peut faire paraître une étoile plus rouge.",
          "subtitle": "Les étoiles bleues ont des surfaces plus chaudes que les rouges."
        }
      },
      "sources": [
        {
          "label": "NASA · Stars",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        },
        {"label":"NASA · Interstellar reddening","url":"https://science.nasa.gov/missions/hubble/hubble-captures-a-cluster-in-the-heart-of-the-milky-way/"}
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
      "related": ["sunlight-delay","proxima-neighbor","cosmological-redshift"],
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
      "related": ["regulus-leo","polaris-north"],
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
      "related": ["jupiter-size","jupiter-spin"],
      "kind": "mnemonic",
      "texts": {
        "de": {
          "title": "Jupiters vier große Monde",
          "explanation": "I–E–G–K: Io, Europa, Ganymed, Kallisto. Das ist die Reihenfolge der Bahnen nach wachsendem Abstand zu Jupiter, nicht ihre momentane Anordnung im Teleskop.",
          "mnemonic": "Ich esse grüne Karotten."
        },
        "en": {
          "title": "Jupiter’s four large moons",
          "explanation": "I–E–G–C: Io, Europa, Ganymede, Callisto. This is their orbital order outward from Jupiter, not their momentary arrangement in a telescope.",
          "mnemonic": "I Eat Green Carrots."
        },
        "fr": {
          "title": "Les quatre grandes lunes de Jupiter",
          "explanation": "I–E–G–C : Io, Europe, Ganymède, Callisto. C’est l’ordre des orbites en s’éloignant de Jupiter, pas leur disposition à un instant donné au télescope.",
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
      "texts": {
        "de": {
          "title": "Erstes oder letztes Viertel?",
          "explanation": "Beim ersten Viertel ist die rechte Hälfte hell: Denke dir links einen Strich nach unten dazu – ein p. Beim letzten Viertel ist links hell: Ein Strich rechts nach oben ergibt ein d.",
          "subtitle": "p wie premier (erstes Viertel), d wie dernier (letztes Viertel).",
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
      "related": ["planet-order-de","mercury-year","neptune-year"],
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
      "related": ["venus-rotation","planet-order-de"],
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
      "related": ["mercury-year","venus-rotation"],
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
      "related": ["venus-heat","uranus-tilt","jupiter-spin"],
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
      "related": ["drake-equation","seti-search","cosmic-wood"],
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
      "related": ["cosmic-iron","asteroid-belt","mars-retrograde"],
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
      "related": ["galilean-moons","jupiter-spin","weight-on-worlds"],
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
      "related": ["jupiter-size","venus-rotation"],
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
      "related": ["jupiter-size","uranus-tilt"],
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
      "related": ["venus-rotation","solstice-sunset"],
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
      "related": ["mercury-year","planet-order-de","heliopause-boundary"],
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
      "related": ["proxima-neighbor","stellar-temperature","regulus-leo"],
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
          "url": "https://commons.wikimedia.org/wiki/File:Canis_Major_IAU.svg"
        }
      ]
    },
    {
      "id": "regulus-leo",
      "related": ["arcturus-spica","sirius-brightness"],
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
          "url": "https://commons.wikimedia.org/wiki/File:Leo_IAU.svg"
        }
      ]
    },
    {
      "id": "betelgeuse-supergiant",
      "related": ["stellar-temperature","supernovae","stellar-fusion"],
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
          "url": "https://commons.wikimedia.org/wiki/File:Orion_IAU.svg"
        }
      ]
    },
    {
      "id": "proxima-neighbor",
      "related": ["light-year","sirius-brightness","radio-reach"],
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
      "related": ["compass","arcturus-spica"],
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
      "related": ["light-year","radio-reach","voyager-heliopause"],
      "kind": "star",
      "texts": {
        "de": {
          "title": "Wir sehen die Sonne mit rund acht Minuten Verzögerung.",
          "explanation": "Das Sonnenlicht braucht bis zur Erde im Mittel etwa 8 Minuten und 20 Sekunden. Die genaue Zeit ändert sich mit dem Erdabstand."
        },
        "en": {
          "title": "We see the Sun with a delay of about eight minutes.",
          "explanation": "Light takes about 8 minutes and 20 seconds on average from the Sun to Earth. The exact time varies with Earth’s distance."
        },
        "fr": {
          "title": "Nous voyons le Soleil avec environ huit minutes de retard.",
          "explanation": "La lumière met en moyenne environ 8 minutes et 20 secondes pour aller du Soleil à la Terre. La durée exacte varie avec la distance."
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
      "related": ["spectral-classes","stellar-absorption","star-colors"],
      "kind": "star",
      "texts": {
        "de": {
          "title": "Die Eigenfarbe eines Sterns verrät seine Oberflächentemperatur.",
          "explanation": "Blaue Sterne haben heißere Oberflächen als rote Sterne. Dabei ist „heißer“ keine Aussage über die Gesamtleuchtkraft. Interstellarer Staub kann einen Stern röter erscheinen lassen."
        },
        "en": {
          "title": "A star’s intrinsic colour reveals its surface temperature.",
          "explanation": "Blue stars have hotter surfaces than red stars. “Hotter” does not describe total luminosity. Interstellar dust can make a star appear redder."
        },
        "fr": {
          "title": "La couleur intrinsèque d’une étoile révèle sa température de surface.",
          "explanation": "Les étoiles bleues ont des surfaces plus chaudes que les rouges. « Plus chaude » ne décrit pas la luminosité totale. La poussière interstellaire peut faire paraître une étoile plus rouge."
        }
      },
      "sources": [
        {
          "label": "NASA · Stars",
          "url": "https://science.nasa.gov/exoplanets/stars/"
        },
        {"label":"NASA · Interstellar reddening","url":"https://science.nasa.gov/missions/hubble/hubble-captures-a-cluster-in-the-heart-of-the-milky-way/"}
      ]
    },
    {
      "id": "sun-age",
      "related": ["stellar-fusion","white-dwarf","universe-age"],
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
      "related": ["sun-age","supernovae","white-dwarf"],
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
      "related": ["stellar-fusion","neutron-stars-pulsars","black-holes"],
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
      "related": ["supernovae","black-holes","gravitational-waves"],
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
      "related": ["neutron-stars-pulsars","gravitational-waves","supernovae"],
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
      "related": ["neutron-stars-pulsars","black-holes","cosmic-iron"],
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
      "related": ["black-holes","neutron-stars-pulsars"],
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
      "related": ["kirkwood-gaps","meteor-terms","jupiter-size"],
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
      "related": ["asteroid-belt","jupiter-size"],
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
      "related": ["voyager-heliopause","sunlight-delay"],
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
      "related": ["heliopause-boundary","sunlight-delay","light-year"],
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
      "related": ["eruptive-prominence","stellar-temperature"],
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
      "related": ["solar-filament","stellar-fusion"],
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
      "related": ["moon-brackets","moon-apparent-size"],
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
      "related": ["moon-brackets","moon-apparent-size"],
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
      "related": ["meteor-shower-radiant","meteor-terms"],
      "kind": "solar_system",
      "texts": {
        "de": {"title":"Warum Kometen oft zwei Schweife haben","explanation":"In Sonnennähe gibt ein Komet Gas und Staub ab. Der Sonnenwind drückt ionisiertes Gas von der Sonne weg und erzeugt den geraden Ionenschweif. Beim Staub wirken Sonnenlicht und die Bewegung der Teilchen auf ihren Bahnen zusammen. Sein Schweif ist oft gekrümmt."},
        "en": {"title":"Why comets often have two tails","explanation":"Near the Sun, a comet releases gas and dust. The solar wind pushes ionized gas away from the Sun, making a straight ion tail. Sunlight and the dust particles’ orbital motion shape the dust tail, which often curves."},
        "fr": {"title":"Pourquoi les comètes ont souvent deux queues","explanation":"Près du Soleil, une comète libère du gaz et de la poussière. Le vent solaire repousse le gaz ionisé loin du Soleil et forme une queue ionique droite. La lumière solaire et le mouvement orbital des grains façonnent la queue de poussière, souvent courbée."}
      },
      "sources": [{"label":"NASA · Comets, the Sun, and You","url":"https://science.nasa.gov/learning-resources/science-activation/helio-and-you-comets-the-sun-and-you/"},
        {"label":"NASA · Hale-Bopp","url":"https://pwg.gsfc.nasa.gov/istp/events/halebopp/disconnect/"}
      ]
    },
    {
      "id": "mars-retrograde",
      "related": ["mars-rust","planet-order-de","mercury-year"],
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
      "related": ["spectral-classes","coronagraph","cosmological-redshift"],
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
      "related": ["meteor-terms","comet-tails","asteroid-belt"],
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
      "related": ["moon-libration","moon-brackets","weight-on-worlds"],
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
      "related": ["uranus-tilt","sunlight-delay"],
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
      "related": ["stellar-absorption","earth-life","gravitational-lensing"],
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
      "related": ["cosmic-carbon","earth-life","cosmic-iron"],
      "kind": "material",
      "texts": {
        "de": {"title":"Seltener als Gold?","subtitle":"Warum Holz im Universum etwas Besonderes ist","explanation":"Gold und winzige Diamanten kommen auch außerhalb der Erde vor. Holz entsteht beim Wachstum verholzender Pflanzen. Die Erde ist der einzige bekannte Himmelskörper mit Bäumen.","closing":"Was auf der Erde alltäglich ist, kann im Kosmos eine Kostbarkeit sein.","note":"Wir wissen nicht, ob es anderswo Holz gibt. Wie häufig es im Vergleich zu Gold ist, lässt sich deshalb nicht sagen."},
        "en": {"title":"Rarer than gold?","subtitle":"Why wood is special in the universe","explanation":"Gold and tiny diamonds occur beyond Earth. Wood forms as woody plants grow. Earth is the only world known to have trees.","closing":"What is commonplace on Earth may be precious in the cosmos.","note":"We do not know whether wood exists elsewhere, so we cannot compare its cosmic abundance with that of gold."},
        "fr": {"title":"Plus rare que l’or ?","subtitle":"Pourquoi le bois est singulier dans l’Univers","explanation":"L’or et de minuscules diamants existent hors de la Terre. Le bois se forme pendant la croissance des plantes ligneuses. La Terre est le seul astre connu où poussent des arbres.","closing":"Ce qui est ordinaire sur Terre peut être précieux dans le cosmos.","note":"On ignore si le bois existe ailleurs. Impossible donc de comparer son abondance dans l’Univers à celle de l’or."}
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
      "related": ["supernovae","mars-rust","cosmic-carbon"],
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
    },
    {
      "id": "earth-sun-distance",
      "kind": "solar_system",
      "related": [
        "earth-seasons",
        "solstice-sunset"
      ],
      "texts": {
        "de": {
          "title": "Im Nordwinter ist die Erde näher an der Sonne",
          "explanation": "Anfang Januar ist die Erde der Sonne am nächsten: rund 147 Millionen Kilometer. Anfang Juli ist sie am weitesten entfernt: rund 152 Millionen Kilometer. Das sind etwa fünf Millionen Kilometer Unterschied. Auf der Nordhalbkugel ist es ausgerechnet dann Winter, wenn die Erde der Sonne am nächsten ist."
        },
        "en": {
          "title": "Earth is closer to the Sun in northern winter",
          "explanation": "In early January, Earth is closest to the Sun at about 147 million kilometres. In early July, it is farthest away at about 152 million kilometres. That is a difference of about five million kilometres. Earth is closest to the Sun during winter in the Northern Hemisphere."
        },
        "fr": {
          "title": "La Terre est plus proche du Soleil en hiver dans le Nord",
          "explanation": "Début janvier, la Terre est au plus près du Soleil, à environ 147 millions de kilomètres. Début juillet, elle en est au plus loin, à environ 152 millions de kilomètres. Cela fait environ cinq millions de kilomètres d’écart. Dans l’hémisphère Nord, la Terre est donc au plus près du Soleil en plein hiver."
        }
      },
      "sources": [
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
      "related": [
        "earth-sun-distance",
        "solstice-sunset",
        "uranus-tilt"
      ],
      "texts": {
        "de": {
          "title": "Warum ist auf der Nordhalbkugel trotzdem Winter?",
          "explanation": "Die Erdachse ist um rund 23,4° gegen die Senkrechte auf der Erdbahn geneigt. Im Dezember neigt sich die Nordhalbkugel von der Sonne weg. In mittleren nördlichen Breiten steht die Sonne mittags tiefer. Ihre Strahlen treffen flacher auf den Boden und verteilen sich auf eine größere Fläche. Außerdem bleibt die Sonne kürzer über dem Horizont. So bekommt der Boden pro Tag weniger Sonnenenergie. Auf der Südhalbkugel ist es zur selben Zeit Sommer, obwohl beide Halbkugeln praktisch gleich weit von der Sonne entfernt sind."
        },
        "en": {
          "title": "Why is it still winter in the north?",
          "explanation": "Earth’s axis is tilted about 23.4° from the perpendicular to its orbit. In December the Northern Hemisphere tilts away from the Sun. At northern mid-latitudes the midday Sun is lower, sunlight spreads over a larger surface, and daylight lasts less time. The ground receives less solar energy each day. It is summer in the Southern Hemisphere at the same time, even though both hemispheres are practically the same distance from the Sun."
        },
        "fr": {
          "title": "Pourquoi fait-il quand même hiver dans le Nord ?",
          "explanation": "L’axe terrestre est incliné d’environ 23,4° par rapport à la perpendiculaire au plan de l’orbite. En décembre, l’hémisphère Nord est incliné à l’opposé du Soleil. Aux latitudes moyennes du Nord, le Soleil de midi est plus bas, ses rayons se répartissent sur une plus grande surface et les journées sont plus courtes. Le sol reçoit moins d’énergie solaire chaque jour. Au même moment, c’est l’été dans l’hémisphère Sud, alors que les deux hémisphères sont pratiquement à la même distance du Soleil."
        }
      },
      "sources": [
        {
          "label": "NASA Space Place · What causes the seasons?",
          "url": "https://spaceplace.nasa.gov/seasons/en/"
        }
      ]
    }
  ]
};
