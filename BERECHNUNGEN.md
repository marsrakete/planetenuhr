# Berechnungen der Planetenuhr

Diese Datei enthält die technische Beschreibung der Rechenmodelle und Formeln. [Zur Übersicht im README](README.md) · [Zu Architektur und Entwicklung](TECHNIK.md)

Eine allgemein verständliche Einordnung steht im README unter [Grenzen und Genauigkeit](README.md#grenzen-und-genauigkeit).

## Technische Beschreibung

### Datumsgekoppelte Aktualisierung

`js/core/dashboard-context.js` hält das zentrale Datum als Tagesoffset relativ zu `Date.now()`. Ohne manuelle Uhrzeitauswahl läuft die Uhrzeit weiter; nach einer Auswahl wird die gewählte Ortsuhrzeit auf das lokale Datum im Zeitzonenmodell des Beobachtungsorts gesetzt. Der Uhrzeit-Zeitraffer addiert je Schritt eine reale Stunde und trägt beim Wechsel des lokalen Kalendertags den Tagesoffset weiter. `js/core/dashboard-refresh.js` verteilt je globalem Aktualisierungslauf denselben Zeitpunkt, Ort, Ortszeitzone und Sprache. Auch die bisherigen Zugriffsfunktionen lesen während des Laufs denselben Snapshot. Die Monatssteuerung behält das native `setMonth`-Überlaufverhalten und die bestehenden Reglergrenzen.

### Mondphase

`js/models/moon-model.js` enthält die gemeinsame Berechnung für `computeMoon(date)` und `nextFullMoon(fromDate)`. Beide erhalten einen ausdrücklichen Zeitpunkt. Die bisherigen Aufrufnamen in `js/core/app.js` sind vorläufige Adapter; beide Mondanzeigen und die Tagesübersicht verwenden weiterhin dasselbe Modell.

Die Mondphase basiert auf einer mittleren synodischen Periode:

- synodischer Monat: `29.530588861` Tage
- Referenz-Neumond: `2000-01-06 18:14 UTC`

Daraus werden berechnet:

- Phasenname
- Beleuchtung
- Zyklusfortschritt

Die seit dem Referenz-Neumond verstrichenen UTC-Tage werden mit positivem Modulo auf einen Zyklus abgebildet: `Alter = ((Tage % Periode) + Periode) % Periode`, `f = Alter / Periode`. Wie bisher wird die Phase sekundengenau ausgewertet; vorhandene Millisekunden werden dabei verworfen. Die Beleuchtung ist `rund(100 · (1 − cos(2πf)) / 2)`. Phasennamen werden anhand dieser gerundeten Beleuchtung und der zunehmenden beziehungsweise abnehmenden Zyklushälfte gewählt.

Für **„Nächster Vollmond“** berechnet `nextFullMoon` den nächsten geozentrischen Vollmond mit der Phasenformel aus Jean Meeus, *Astronomical Algorithms*, 2. Auflage, Kapitel 49. Der Lunationsindex `k` ist für Vollmond eine Halbzahl. Für `T = k / 1236,85` gilt:

`JDE₀ = 2451550,09766 + 29,530588861 k + 0,00015437 T² − 0,000000150 T³ + 0,00000000073 T⁴`

Die periodischen Vollmondterme und die planetaren Terme korrigieren `JDE₀`. Die App zieht anschließend die geschätzte Differenz `ΔT = TT − UT` ab, verwendet UT als Näherung für UTC und wählt den ersten Zeitpunkt nach dem Ausgangszeitpunkt. Die Anzeige verwendet Stunden und Minuten in der Zeitzone des gewählten Standorts. Phasensymbol und Beleuchtung basieren weiterhin auf dem mittleren Zyklus. [NASA-Polynome für ΔT](https://eclipse.gsfc.nasa.gov/SEhelp/deltatpoly2004.html) · [USNO-Referenz für 2026](https://aa.usno.navy.mil/calculated/moon/phases?date=2026-01-01&format=t&nump=50)

Die SVG-Mondphase in `js/shared/celestial-bodies.js` verwendet dieselbe Phasenfraktion `f`. Die Lichtgrenze auf der projizierten Kugel ist eine Halbellipse mit horizontaler Halbachse `R · |cos(2πf)|` und vertikaler Halbachse `R`. Ihr Vorzeichen und die zunehmende bzw. abnehmende Phase bestimmen die Bogenrichtung; bei den Vierteln wird die Lichtgrenze eine Gerade. So entspricht die helle Fläche dem Anteil `(1 − cos(2πf)) / 2`. Die dunkle Fläche wird als komplementäre Lichtregion für `f + 0,5` gezeichnet.

Zunehmende Phasen sind rechts beleuchtet, abnehmende links (schematische Ansicht für nördliche Breiten, keine ortsabhängige Drehung oder Libration). Die Phase entsteht durch den Blick auf die sonnenbeschienene Mondhälfte, nicht durch Erdschatten. Finsternisabschattungen werden hier nicht simuliert.

Der Controller `js/cards/earth-moon.js` verwendet für beide datumsgebundenen Mondansichten denselben globalen Kontext. Die Animation besitzt davon unabhängig eine einzige RAF-Kette; wiederholtes `pageshow` oder Resize vervielfacht sie nicht.

Die obere Umlaufgrafik ist eine andere Perspektive: eine stark beschleunigte, schräg projizierte Draufsicht mit festem Sonnenlicht von links. Erde und Mond besitzen dort eine helle linke und dunkle rechte Seite. Der Umlauf zeigt keine datumsgenaue Mondposition. Die vereinfachten Kontinente drehen sich nicht mit der tatsächlichen Erdrotation; das Erde-Mond-Größen- und Abstandsverhältnis ist nicht maßstäblich.

### Planetenpositionen

Die Planetenpositionen basieren auf vereinfachten heliozentrischen Bahnelementen nahe J2000:

- große Halbachse `a`
- Exzentrizität `e`
- Inklination `i`
- mittlere Länge `L`
- Perihel-Longitude `p`
- aufsteigender Knoten `n`

Für das gewählte Datum wird `T` als Anzahl julianischer Jahrhunderte seit J2000 berechnet. Die Elemente werden linear fortgeschrieben, die Kepler-Gleichung iterativ gelöst und daraus die Position in der Ekliptik bestimmt.

### Sonnensystem-Darstellung

Der Controller `js/cards/solar-system.js` verwendet den gemeinsamen Aktualisierungskontext und das bestehende Planetenmodell. Er aktualisiert die vorhandenen Orbit-, Marker- und Beschriftungs-Templates; Geometrie und SVG-Grafiken bleiben erhalten. Die Bahnradien werden als feste Layoutwerte aus `js/data/solar-system-config.js` gewählt. Damit sind die inneren Planeten stärker voneinander getrennt; die äußeren Ringe nutzen die verfügbare Kreisfläche.

```text
Bildschirmradius = Scheibenbreite * radiusFractions[Planet]
Richtung = atan2(y_heliozentrisch, x_heliozentrisch)
```

Nur die Richtungen werden aus den datumsabhängigen Kepler-Positionen übernommen. Die Radien stellen weder Entfernungen noch Exzentrizitäten dar. Ring und Planetenmarker verwenden jeweils denselben Radius.

### Kleinkörper und Raumsonden

Kleinkörper- und Raumsondenkarten sind schematische Übersichten. Die Bahnen werden bewusst stilisiert oder stark komprimiert, damit unterschiedliche Distanzskalen in einer einzigen Kachel lesbar bleiben.

#### Code-Stellen zur Kleinkörper-Kachel

- `js/cards/small-bodies.js`\
  `PLANETENUHR_SMALL_BODIES_CARD` rendert Gürtel, Kometenbahnen, Labels, Hit-Flächen und Detailanzeige.
- `js/models/small-bodies-model.js`\
  `PLANETENUHR_SMALL_BODIES_MODEL` enthält Distanzkompression sowie Ellipsen- und Labelgeometrie.
- `js/data/small-bodies-config.js`\
  Liefert Gürtel- und Kometendaten.

#### Wie die Formel hier funktioniert

Die Kleinkörper-Kachel ist keine Ephemeridenansicht für den aktuellen Tag, sondern eine schematische Bahnübersicht.

Für jeden Kometen werden aus der Konfiguration verwendet:

- `q` = Perihelabstand
- `Q` = Aphelabstand
- `angle` = Rotationswinkel der Ellipse für die Darstellung

Aus `q` und `Q` wird in der Anzeige eine Ellipse konstruiert:

- die kleine Sonnennähe kommt von `q`
- die große Sonnenferne kommt von `Q`
- die Ellipse wird anschließend visuell rotiert

In der Implementierung geschieht das vereinfacht so:

`rx ≈ (r(q) + r(Q)) / 2`

`cx ≈ center + (r(q) - r(Q)) / 2`

Dabei ist `r(...)` bereits eine stark komprimierte Bildschirm-Abbildung der Distanz in AU. Die Kachel zeigt also keine numerisch exakte Bahndynamik, sondern eine gut lesbare Form der Bahnexzentrizität und Größenordnung.

#### Mathematischer Appendix

##### Warum sind die Bahnen nicht maßstäblich?

Zwischen sonnennahen Kometen und sehr weit reichenden Bahnen liegen enorme Distanzunterschiede. Würde man diese linear zeichnen, verschwänden die inneren Bahnen fast im Sonnenpunkt.

Darum benutzt die Kachel eine komprimierte Radiusfunktion. Die Aussage ist:

- `näher an der Sonne` bleibt näher
- `weiter draußen` bleibt weiter draußen
- aber die Skala wird stark zusammengedrückt

##### Was bedeuten Perihel und Aphel?

- `Perihel` = sonnennächster Punkt einer Bahn
- `Aphel` = sonnenfernster Punkt einer Bahn

Diese beiden Werte reichen hier aus, um die Bahnform anschaulich zu stilisieren.

##### Warum gibt es extra Hit-Flächen?

Viele Bahnen sind absichtlich fein gezeichnet. Damit man sie trotzdem auf Mobilgeräten treffen kann, legt die App unsichtbare breitere Hit-Areas über die Ellipsen und Gürtel. Die Anzeige bleibt also schlank, die Interaktion aber deutlich großzügiger.

#### Raumsonden

Die Raumsonden-Kachel zeigt keine exakten Ephemeridenbahnen, sondern eine stilisierte Draufsicht heliiozentrischer Distanzen mit gebogenen Flugpfaden.

#### Code-Stellen zur Raumsonden-Kachel

- `js/cards/spacecraft.js`\
  `PLANETENUHR_SPACECRAFT_CARD` rendert Ringmarken, Flugpfade, Marker und Labels.
- `js/models/spacecraft-model.js`\
  `PLANETENUHR_SPACECRAFT_MODEL` berechnet Distanzskalierung, Kurvenpunkte und Labelplatzierung.
- `js/data/phenomena-config.js`\
  Die angezeigten Missionen, Farben, Winkel und Distanzen kommen aus der Konfiguration.

#### Wie die Formel hier funktioniert

Jede Sonde besitzt in der Konfiguration im Wesentlichen:

- `distanceAu` = angenäherte heliiozentrische Distanz
- `angle` = Winkelposition in der Draufsicht
- `color` = visuelle Kennzeichnung

Die Distanz wird nicht linear, sondern logarithmisch auf den Kartenradius abgebildet:

`screenRadius = log10(1 + distanceAu) / log10(1 + maxAu) * maxRadius`

Dadurch bleiben sowohl innere Missionen wie Parker Solar Probe als auch sehr weit entfernte Sonden wie Voyager in derselben Kachel sichtbar.

Die gezeichneten Flugpfade sind kubische Bézier-Kurven vom Sonnenzentrum zum Marker. Sie sind stilisierte Richtungsbahnen, keine rekonstruierten Missions-Trajektorien.

#### Mathematischer Appendix

##### Warum logarithmische Distanz?

Zwischen `0.1 AU` und `150+ AU` liegen mehrere Größenordnungen. Eine lineare Darstellung würde:

- innere Missionen fast im Sonnenpunkt verstecken
- äußere Missionen weit außerhalb sinnvoller Kartengrößen schieben

Die logarithmische Abbildung erhält die Reihenfolge und Größenordnung, macht aber den Innenraum viel lesbarer.

##### Was ist hier bewusst vereinfacht?

Nicht dargestellt werden:

- echte 3D-Bahnneigungen
- Swing-bys und planetennahe Schleifen
- exakte Zeitentwicklung entlang der Mission
- historische Bahnabschnitte

Die Kachel ist als anschauliche Distanz- und Richtungsübersicht gedacht.

### Sichtbarkeit und Nachtfenster

Die Sichtbarkeitskarten nutzen vereinfachte astronomische Größen:

```text
Elongation = λPlanet - λSonne
```

Für die Nachtkarte wird aus Elongation näherungsweise eine Transitzeit und daraus ein Sichtfenster zwischen Abend- und Morgendämmerung abgeleitet.

#### Code-Stellen zur Sichtbarkeits-Berechnung

- `js/core/app.js`\
  `bodyEclipticLongitude(key, date)` liefert die ekliptische Länge des gewählten Körpers.
- `js/core/app.js`\
  `solarElongationForKey(key, date)` berechnet die Elongation relativ zur Sonne.
- `js/core/app.js`\
  `renderNightVisibility(date)` baut die zeitliche Nachtansicht pro Planet.
- `js/core/app.js`\
  `renderVisibility(date)` rendert die kompakte Tages-/Abend-/Morgen-Einschätzung.

#### Wie die Formel hier funktioniert

Die Sichtbarkeit ist bewusst eine grobe astronomische Näherung, keine echte Horizont-Simulation mit Höhe, Azimut, Refraktion und Extinktion.

Zentral ist die Elongation:

`elongation = lambda_planet - lambda_sun`

Die kompakte Kachel `Sichtbarkeit heute` liest diese Elongation so:

- kleine Elongation: schwierig sichtbar
- positive Elongation: eher abends sichtbar
- negative Elongation: eher morgens sichtbar
- große Elongation bei äußeren Planeten: weite Teile der Nacht sichtbar

Die Nachtkachel schätzt daraus zusätzlich eine Transitlage auf der 24h-Uhr:

`transitHour ≈ 12 + elongation / 15`

Hintergrund: `15°` Himmelswinkel entsprechen ungefähr `1` Stunde Himmelsrotation.

Danach wird stark vereinfacht angenommen:

- Aufgang etwa `6 h` vor dem Transit
- Untergang etwa `6 h` nach dem Transit

also:

`riseHour ≈ transitHour - 6`

`setHour ≈ transitHour + 6`

Anschließend wird zwischen Abend- und Morgendämmerung in kleinen Zeitschritten geprüft, ob der Planet in diesem Modell „über dem Horizont“ wäre. Daraus entstehen die Balkensegmente und der angenäherte beste Beobachtungszeitpunkt.

#### Mathematischer Appendix

##### Was ist Elongation?

Die Elongation ist der Winkelabstand eines Himmelskörpers von der Sonne am Himmel.

- große positive Elongation: meist guter Abendhimmel-Kandidat
- große negative Elongation: meist guter Morgenhimmel-Kandidat
- sehr kleine Elongation: nahe der Sonne, deshalb schwer sichtbar

##### Worin unterscheiden sich die beiden Sichtbarkeits-Kacheln?

- `Sichtbarkeit heute` ist eine schnelle qualitative Lesart der Elongation.
- `Sichtbarkeit über die Nacht` verteilt dieselbe Grundidee auf das Nachtfenster zwischen Dämmerungsende und Morgendämmerung.

Die zweite Kachel ist also zeitlicher aufgelöst, aber immer noch eine Näherung.

##### Was wird bewusst nicht gerechnet?

Nicht berücksichtigt werden unter anderem:

- exakte Horizonthöhe des Beobachters
- atmosphärische Refraktion
- lokale Hindernisse
- Helligkeitsgrenzen des Planeten
- präzise Rektaszension/Deklination und echte Auf-/Untergangszeiten

Die Sichtbarkeitskarten sind daher als anschauliche Orientierung gedacht, nicht als exakter Beobachtungsplaner.

### Sonnenaufgang, Sonnenuntergang, Dämmerung

Die Lichtzeiten verwenden in `js/models/solar-visibility-model.js` dieselbe NOAA-nahe Näherung über den gewählten Ort wie zuvor im Hauptskript:

- Sonnenaufgang / Sonnenuntergang bei `90.833°`
- bürgerliche Dämmerung bei `96°`
- Goldene Stunde angenähert über Sonnenhöhe `+6°`

Die Formatierung erfolgt in `Europe/Berlin`, die Ortswahl beeinflusst die astronomischen Zeiten, aber nicht die Zeitzone.

Das Modul trennt diese kompakte Ereignisrechnung und die bisherigen saisonalen Sinus-/Zeitgleichungsnäherungen von den geometrischen Sonnenkoordinaten. Die schematische Nachtsichtbarkeit erhält die bereits berechnete Elongation ausdrücklich; sie tastet wie bisher in 20-Minuten-Schritten ab. Der eigenständige Horizont-Explorer behält seine geometrische Sonnenhöhe und seine IANA-Tagesgrenzen. Die verschiedenen Rechenwege, ihre bisherigen lokalen Datumskonventionen und ihre Genauigkeitsgrenzen wurden bei der Auslagerung bewusst erhalten.

### Mondknoten und Finsternis-Saison

`js/models/eclipse-model.js` enthält die geometrischen Zyklen. `js/models/eclipse-location-model.js` enthält getrennt davon die Zuordnung von Datumsschlüsseln, Regionen und kuratierten Ortsprofilen. Die Modelle berechnen keine exakten lokalen Finsterniskontakte. Manuelle Stadtangaben haben wie bisher Vorrang vor einer groben Regionszuordnung aus dem gemeinsamen Kalender.

Die Kachel kombiniert zwei Näherungen:

- drakonitischer Monat für Knotennähe
- wiederkehrender Saisonzyklus von etwa `173.31` Tagen

Wichtig: Diese Kachel ist didaktisch. Sie erklärt, warum Finsternisse saisonal gehäuft auftreten, ersetzt aber keine exakte Finsternis-Ephemeride.

#### Code-Stellen zur Mondknoten-/Finsternis-Berechnung

- `js/models/eclipse-model.js`\
  `eclipseSeasonInfo(date)` berechnet Phase, Aktivität und nächstes Zentrum der angenäherten Finsternis-Saison.
- `js/models/eclipse-model.js`\
  `moonNodeDistance(date)` berechnet die genäherte Distanz des Mondes zum nächsten Knoten im drakonitischen Monat.
- `js/core/app.js`\
  `renderMoonNodes(date)` kombiniert Saisonfenster, Knotennähe und Mondphase zur erklärenden Mondknoten-Kachel.
- `js/core/app.js`\
  `renderEclipseGeometry(date)` baut die kleinere Geometrie-Anzeige in `Erde & Mond` aus Knotennähe und Phase auf.

#### Wie die Formel hier funktioniert

Die Kachel verbindet zwei voneinander getrennte Ideen:

1. `Knotennähe des Mondes`\
   Finsternisse sind nur möglich, wenn der Mond beim Neu- oder Vollmond nahe der Ekliptik-Knoten steht.

2. `Finsternis-Saison der Sonne`\
   Die Sonne muss sich zugleich in der Nähe derselben Knotenlinie befinden. Darum häufen sich Finsternisse in Saisonfenstern statt gleichmäßig über das Jahr.

Für die Knotennähe wird ein drakonitischer Monat verwendet:

`P_drac ≈ 27.2122 d`

Aus einem bekannten Knotendurchgang wird eine drakonitische Phase `f` gebildet. Da es zwei Mondknoten gibt, zählt immer der nähere der beiden:

`d_node = min(f, |f - 0.5|, 1 - f) * P_drac`

Damit ergibt sich eine genäherte Distanz des Mondes zum nächsten Knoten in Tagen.

Für die Finsternis-Saison wird ein wiederkehrender Saisonzyklus benutzt:

`P_season ≈ 173.31 d`

Die Distanz zum nächsten Saisonzentrum ist:

`d_season = min(s, P_season - s)`

wobei `s` die aktuelle Phase im Saisonzyklus ist. Aktiv wird die Saison in der App innerhalb eines halben Fensters von ungefähr:

`±17.5 d`

Die eigentliche Aussage der Kachel entsteht erst aus der Kombination mit der Mondphase:

- `Neumond + Knotennähe` begünstigt Sonnenfinsternisse
- `Vollmond + Knotennähe` begünstigt Mondfinsternisse

Darum kann die Kachel auch zeigen: Saison aktiv, aber heute trotzdem keine Finsternis-Geometrie.

#### Mathematischer Appendix

##### Was ist ein Mondknoten?

Die Mondbahn ist um etwa `5.1°` gegen die Ekliptik geneigt. Die zwei Schnittpunkte zwischen Mondbahn und Ekliptik heißen Mondknoten.

Nur wenn der Mond bei Neu- oder Vollmond nahe einem solchen Schnittpunkt steht, liegen Sonne, Erde und Mond räumlich nahe genug in einer Ebene für eine Finsternis.

##### Warum gibt es zwei Zyklen?

- Der `drakonitische Monat` beschreibt, wann der Mond wieder denselben Knoten erreicht.
- Der `synodische Monat` beschreibt die Wiederkehr der Mondphasen.
- Der `Finsternis-Saison-Zyklus` beschreibt, wann die Sonne wieder nahe genug an der Knotenlinie steht.

Weil diese Zyklen nicht gleich lang sind, passt nicht jeder Neu- oder Vollmond automatisch zu einer Finsternis.

##### Was zeigt die Grafik?

- Die Saisonleiste oben zeigt das aktuelle Fenster im angenäherten `173.31`-Tage-Rhythmus.
- Die Draufsicht zeigt die Linie Sonne-Erde-Mond relativ zur Knotenlage.
- Die Seitenansicht zeigt, ob der Mond oberhalb, unterhalb oder nahe der Ekliptikebene verläuft.

Die Grafik ist bewusst didaktisch und nicht maßstabsgetreu.

### Jahreszeiten

Die Jahreszeiten-Kachel zeigt den Jahreslauf in zwei gekoppelten Ansichten:

- Draufsicht auf die Erdbahn
- schräge Nebenansicht für Achsneigung und Sonnenstand

Die Kachel ist absichtlich anschaulich und verwendet eine glatte Jahresnäherung statt einer hochpräzisen Sonnenephemeride.

#### Code-Stellen zur Jahreszeiten-Berechnung

- `js/cards/seasons.js`\
  `seasonNameForFraction(fraction)` ordnet den Jahresfortschritt grob einer Jahreszeit zu.
- `js/cards/seasons.js`\
  `render(context)` berechnet Jahresfortschritt, Sonnen-Deklination und rendert die Orbit- und Nebenansicht.

#### Wie die Formel hier funktioniert

Zuerst wird das Datum auf eine Position im Jahr abgebildet:

`fraction = (dayOfYear - 1) / daysInYear`

Diese Zahl zwischen `0` und `1` legt fest, wo die Erde auf dem Jahreskreis gezeichnet wird.

Für die jahreszeitliche Sonnenneigung benutzt die Kachel eine einfache sinusförmige Näherung der Sonnen-Deklination:

`delta ≈ 23.44° * sin(2π * (N - 80) / daysInYear)`

mit:

- `delta` als angenäherte Sonnen-Deklination
- `N` als Tag des Jahres
- `23.44°` als Achsneigung der Erde

Das Vorzeichen von `delta` entscheidet, ob die Sonne relativ zur Erdachse stärker zur Nord- oder Südhalbkugel geneigt dargestellt wird.

#### Mathematischer Appendix

##### Warum entstehen Sommer und Winter?

Nicht der Abstand zur Sonne erzeugt die Jahreszeiten, sondern die geneigte Erdachse. Je nachdem, welche Halbkugel im Jahreslauf stärker zur Sonne zeigt:

- steigt oder fällt die Sonnenhöhe
- werden die Tage länger oder kürzer

Darum kann dieselbe Erde auf verschiedenen Positionen der Umlaufbahn sehr unterschiedliche Beleuchtungsverhältnisse zeigen.

##### Was bedeutet der Jahresfortschritt?

Der in der Kachel angezeigte Prozentwert ist einfach der Anteil des abgelaufenen Kalenderjahres seit dem `01.01.`:

`yearProgress = fraction * 100`

Er ist also kein astronomischer Winkel für die Präzession oder ähnliches, sondern eine gut lesbare Einordnung des gewählten Datums im Jahreslauf.

##### Warum zwei Ansichten?

- Die Draufsicht eignet sich gut für die Position der Erde im Kalenderjahr.
- Die schräge Nebenansicht zeigt die saisonale Beleuchtungsrichtung verständlicher als eine reine Draufsicht.

Beide Ansichten sind an dasselbe Datum gekoppelt, damit der Jahresstand und die Achs-/Sonnenlage zusammen lesbar bleiben.

### Retrograd-Phasen

Der Reiter **Berechnung** zeigt die vollständige Rückläufigkeitsphase, die dem gewählten Datum am nächsten liegt. Die Himmelsbahn trägt die fortlaufende geozentrische ekliptikale Länge waagerecht und die Breite senkrecht auf. Die beiden Umkehrpunkte ergeben sich aus dem Vorzeichenwechsel zwischen aufeinanderfolgenden Tageswerten. Pfeile markieren vor, während und nach der Rückläufigkeit die jeweilige Bewegungsrichtung. In der gemeinsamen Bahngrafik entsprechen die beiden Blicklinien den farbigen Punkten auf der Himmelsbahn. Der Abstand beträgt zehn Tage. Die Formel ergibt die mittlere Längenänderung pro Tag über diesen Zeitraum.

Die Retrograd-Kachel benutzt eine geozentrische Bahn aus zwei Koordinaten:

- geozentrische Länge
- geozentrische Breite

Damit entstehen sichtbare Schleifen oder S-Kurven statt einer bloßen Einachsen-Zeitlinie. Gelbe Punkte markieren die Stationen, der blaue Punkt die aktuelle Position im dargestellten Pfadfenster.

#### Code-Stellen zur Retrograd-Berechnung

- `js/models/retrograde-model.js`\
  `samplePath(key, date)` liefert die Plotdaten der kleinen Schleifen-/S-Kurve aus geozentrischer Länge und Breite.
- `js/cards/retrograde.js`\
  `render(context)` rendert die Kachel mit Badge, Pfad, Stationspunkten und aktuellem Marker.
- `js/core/app.js`\
  `geocentricVector(key, date)` berechnet den Vektor Planet minus Erde und damit die scheinbare Blickrichtung von der Erde aus.
- `js/core/app.js`\
  `geocentricLongitude(key, date)` leitet daraus die scheinbare geozentrische Länge ab.
- `js/core/app.js`\
  `geocentricLatitude(key, date)` ergänzt die geozentrische Breite für die sichtbare Schleife.
- `js/models/retrograde-model.js`\
  `apparentDailyMotion(key, date)` bestimmt die angenäherte tägliche scheinbare Bewegung.
- `js/models/retrograde-model.js`\
  `findNearestStationDate(key, date)` sucht den nächsten Vorzeichenwechsel der täglichen Bewegung, also eine Station.
- `js/models/planet-model.js`\
  `planetPosition(planet, date)` liefert die heliozentrische Grundposition aus den Bahnelementen.

#### Wie die Formel hier funktioniert

Die Kachel berechnet nicht direkt eine „Retrograd-Formel“ als Einzeiler, sondern in drei Schritten:

1. Aus den Bahnelementen wird zunächst die heliozentrische Position des Planeten berechnet.\
   Vereinfacht: Aus großer Halbachse `a`, Exzentrizität `e`, Inklination `i`, mittlerer Länge `L`, Perihellänge `p` und Knotenlänge `n` entsteht über Kepler-Gleichung und Koordinatentransformation die Position `(x, y, z)`.

2. Danach wird auf die Sicht von der Erde umgerechnet.\
   Dafür gilt:

   `r_geo = r_planet - r_earth`

   Also schlicht: geozentrischer Vektor = Planetenvektor minus Erdvektor.

3. Aus diesem Vektor wird die scheinbare Richtung am Himmel abgeleitet.\
   Die geozentrische Länge ist:

   `lambda_geo = atan2(y_geo, x_geo)`

   Die geozentrische Breite ist:

   `beta_geo = atan2(z_geo, sqrt(x_geo^2 + y_geo^2))`

Ob ein Planet gerade retrograd ist, wird dann über die tägliche Änderung der geozentrischen Länge angenähert:

`motion(date) ≈ signed(lambda_geo(date + 1 d) - lambda_geo(date - 1 d)) / 2`

Wenn diese scheinbare Tagesbewegung negativ wird, läuft der Planet in der Kachel als retrograd. Wenn das Vorzeichen von positiv nach negativ oder zurück wechselt, liegt eine Station vor.

Die kleine Schleife in der Kachel entsteht, weil nicht nur die Länge `lambda_geo`, sondern auch die Breite `beta_geo` über ein Zeitfenster von etwa `±90` Tagen abgetastet und als 2D-Pfad gezeichnet wird. Dadurch sieht man die typische Schleife oder S-Kurve statt nur einer simplen Vor-/Rückwärts-Skala.

#### Mathematischer Appendix

##### Heliozentrisch vs. geozentrisch

- `heliozentrisch` bedeutet: Koordinaten relativ zur Sonne
- `geozentrisch` bedeutet: Koordinaten relativ zur Erde

Für die Retrograd-Kachel ist genau dieser Wechsel entscheidend: Ein Planet bewegt sich physikalisch weiterhin prograd um die Sonne, kann aber aus der sich ebenfalls bewegenden Erde heraus zeitweise rückläufig erscheinen.

Die Umrechnung ist hier direkt als Vektordifferenz umgesetzt:

`r_geo = r_planet - r_earth`

Dabei sind `r_planet` und `r_earth` heliozentrische Positionsvektoren, `r_geo` ist der scheinbare Richtungsvektor von der Erde zum Planeten.

##### Kepler-Gleichung und Bahnposition

Die Funktion `planetPosition(...)` in `js/models/planet-model.js` berechnet aus den unverändert nach `js/data/planet-elements-config.js` ausgelagerten Bahnelementen eine heliozentrische Position. Die Elementpaare enthalten jeweils den J2000-Wert und die Änderung pro Julianischem Jahrhundert; Distanzen sind in AE und Winkel in Grad angegeben. Die Kepler-Gleichung wird wie bisher mit acht Newton-Schritten gelöst. Das Modell erhält ein ausdrückliches Datum; die globale Datumsauswahl übernehmen vorläufige Adapter in `js/core/app.js`.

Verwendet werden insbesondere:

- `a` große Halbachse
- `e` Exzentrizität
- `i` Inklination
- `L` mittlere Länge
- `p` Länge des Perihels
- `n` Länge des aufsteigenden Knotens

Die mittlere Anomalie ist:

`M = L - p`

Dann wird die Kepler-Gleichung numerisch gelöst:

`M = E - e * sin(E)`

mit:

- `M` mittlere Anomalie
- `E` exzentrische Anomalie

Aus `E` ergeben sich in der Bahnebene die kartesischen Koordinaten:

`x_p = a * (cos(E) - e)`

`y_p = a * sqrt(1 - e^2) * sin(E)`

Danach wird aus der Bahnebene in das ekliptische 3D-System rotiert. So entstehen die heliozentrischen Koordinaten `(x, y, z)`.

##### Warum hier `atan2(...)` benutzt wird

Für Winkel aus kartesischen Koordinaten ist `atan2(y, x)` robuster als ein einfaches `atan(y / x)`, weil:

- alle vier Quadranten korrekt unterschieden werden
- kein Vorzeichen verloren geht
- auch Fälle nahe `x = 0` stabiler bleiben

Darum wird die scheinbare geozentrische Länge so bestimmt:

`lambda_geo = atan2(y_geo, x_geo)`

Und die geozentrische Breite so:

`beta_geo = atan2(z_geo, sqrt(x_geo^2 + y_geo^2))`

##### Wann ein Planet als retrograd gilt

Die App verwendet eine endliche Differenz über einen Tag nach vorne und hinten:

`motion(date) ≈ signed(lambda_geo(date + 1 d) - lambda_geo(date - 1 d)) / 2`

Interpretation:

- `motion > 0` bedeutet direkte scheinbare Bewegung
- `motion < 0` bedeutet retrograde scheinbare Bewegung
- Vorzeichenwechsel markieren Stationsnähe

Das ist bewusst eine gut lesbare numerische Näherung und keine hochpräzise Ephemeridenrechnung.

##### Warum die Schleifenform sichtbar wird

Würde nur die geozentrische Länge `lambda_geo` gegen die Zeit aufgetragen, sähe man nur Vorwärts- und Rückwärtslaufen auf einer Linie.

Die Kachel nimmt stattdessen:

- `lambda_geo` als horizontale Achse
- `beta_geo` als vertikale Achse

und sampelt ein Zeitfenster von ungefähr `±90` Tagen. Dadurch erscheint die bekannte Schleife oder S-Kurve, die bei äußerem bzw. innerem Planeten unterschiedlich ausfallen kann.

### Merkur- und Venus-Phasen

Die Kachel zeigt für die beiden inneren Planeten die beleuchtete Phase, Elongation und grobe Morgen-/Abenderscheinung für das gewählte Datum.

#### Code-Stellen zur Phasen-Berechnung

- `js/models/inner-planets-model.js` und `js/cards/inner-planets.js`\
  `phaseDiscPath(illumination, evening)` liefert den Terminator; `renderDisc(illumination, evening, color)` füllt das SVG-Template der stilisierten Phasenscheibe.
- `js/cards/inner-planets.js`\
  `render(context)` rendert die Karten für Merkur und Venus.
- `js/models/inner-planets-model.js`\
  `planetIlluminationData(key, date)` berechnet Beleuchtung, Phasenwinkel, Elongation, Morgen-/Abendstatus und Distanz.

#### Wie die Formel hier funktioniert

Zunächst werden heliozentrische Positionen von Erde und Planet bestimmt. Daraus entstehen:

- die geozentrische Richtung zum Planeten
- die Sonne-Planet-Erde-Geometrie

Für den Phasenwinkel wird das Skalarprodukt zwischen Sonnenrichtung und Erdrichtung am Planeten benutzt. In der Implementierung wird dafür eine Kosinus-Beziehung verwendet:

`cos(phaseAngle) = (r_body · r_geo) / (|r_body| * |r_geo|)`

Daraus folgt der Phasenwinkel:

`phaseAngle = arccos(cosPhase)`

Die beleuchtete Fraktion wird dann genähert mit:

`illumination = (1 + cosPhase) / 2`

Die Elongation entscheidet zusätzlich, ob die Erscheinung eher morgens oder abends liegt:

- `elongation > 0` → Abendhimmel
- `elongation < 0` → Morgenhimmel

#### Mathematischer Appendix

##### Warum zeigen nur Merkur und Venus starke Phasen?

Merkur und Venus laufen innerhalb der Erdbahn. Dadurch sehen wir sie ähnlich wie den Mond mal stärker, mal schwächer beleuchtet, je nach Winkel zur Sonne.

Äußere Planeten zeigen aus irdischer Sicht ebenfalls Phasen, aber viel schwächer. Für eine kompakte anschauliche Kachel sind deshalb Merkur und Venus die sinnvollsten Kandidaten.

##### Warum ist Venus manchmal schmale Sichel und trotzdem auffällig hell?

Die sichtbare Phase kann klein sein, während Venus gleichzeitig relativ erdnah ist. Große scheinbare Scheibe und hohe Reflexion können deshalb trotz schmaler Sichel eine starke Helligkeit ergeben. Die Kachel zeigt davon die Geometrie, nicht die exakte scheinbare Magnitude.

### Satelliten und Polarlicht

- Die Satellitenkarte ist schematisch und kein TLE-Live-Tracker.
- Die Polarlicht-Kachel verwendet Live-Space-Weather-Daten für heute und ist bewusst nicht an das gewählte Datum gekoppelt.

## Planetenkonjunktionen: engste Begegnungen aus Erdperspektive

Die Kachel sucht für Merkur, Venus, Mars, Jupiter und Saturn den kleinsten räumlichen Winkelabstand am Himmel aus Sicht der Erde. Die vorhandenen [JPL-Näherungsbahnen](https://ssd.jpl.nasa.gov/planets/approx_pos.html) liefern heliozentrische Positionen. Zunächst wird die Erdposition abgezogen: **r_A = R_A − R_E**, **r_B = R_B − R_E**. Erst diese geozentrischen Richtungsvektoren entsprechen derselben Beobachtungsperspektive wie die Horizontkachel.

Der vollständige Winkelabstand ist **Δ = arccos(clamp((r_A · r_B) / (|r_A| |r_B|), −1, 1))**. Das Skalarprodukt enthält x, y und z und damit auch den Breitenunterschied. Die Begrenzung schützt vor Gleitkommawerten knapp außerhalb des Definitionsbereichs. Ein gemeinsamer Wechsel des Koordinatensystems, etwa die Präzession zur Epoche des Datums, verändert diesen Winkel nicht.

Der Controller `js/cards/conjunctions.js` zeichnet die Ereignisse; das unveränderte Rechenmodell bleibt in `js/models/conjunction-model.js`. Dort lokalisieren tägliche Stichproben lokale Minima. Eine Suche mit dem Goldenen Schnitt verfeinert die Kandidaten zwischen den Nachbartagen auf ein Suchintervall unter einer Minute. Das ist numerische Verfeinerung, keine Zusage minutengenauer Ephemeriden. Die Kachel zeigt nur Minima bis 4,5° innerhalb von ±60 verstrichenen Tagen. Stützvektoren werden zwischen Planetenpaaren geteilt, um wiederholte Bahnberechnungen zu vermeiden.

Der Reiter **Berechnung** zeigt für dieselben Ereignisse die heliozentrischen J2000-Positionen der Erde und beider Planeten in AE, daraus gebildete geozentrische Vektoren und den eingesetzten Kosinuswert. Er verwendet dieselben Ereignisse und Positionsfunktionen wie die Zeitachse; es gibt keine zweite Begegnungssuche oder zusätzliche Paarauswahl. Die Blickgrafik ist schematisch und vergrößert den Winkel.

Gemeint sind **engste Begegnungen**, nicht zwingend Konjunktionen im strengen Sinn gleicher ekliptischer Länge oder Rektaszension. Die Entfernungen sind geometrisch, ohne Lichtzeitkorrektur, Aberration und lokale Parallaxe. Auch ungünstig zur Sonne stehende oder unter dem Horizont liegende Begegnungen können erscheinen; die Zeitachse ist kein Sichtbarkeitsfilter. Datumsmarken und Ereignisse werden auf derselben echten Zeitachse platziert. Die Zusammenfassung nennt eine Begegnung am gewählten Tag oder das nächste Minimum danach. Maßgeblich ist die Zeitzone des Beobachtungsorts.

Alle Ereignispunkte haben denselben Radius; die Größe codiert keinen Winkelabstand. Der Abstand steht als lokalisierte Gradzahl mit dem gemeinsamen Finger-/Daumen-/Handvergleich aus altitudeThumbEstimate direkt am Ereignis und in der Zusammenfassung. Unter 1° lautet die Ergänzung „weniger als 1 Fingerbreit“. Die Vergleiche gelten bei ausgestrecktem Arm und sind grobe Anschauungswerte.

Kontrollfall: Am 26. Oktober 2026 beträgt der Mars-Jupiter-Abstand im Modell rund 7,9°. Die engste Begegnung um den 16. November wird mit rund 1,2° gefunden. Ein bloßer Längenvergleich würde den verbleibenden Breitenabstand unterschlagen.

## Planeten über dem Horizont und Lichtreise

Der Himmel über der Horizontlinie wird passend zu Tag, Morgen-/Abenddämmerung oder Nacht eingefärbt. Ein kompaktes Zeitband zeigt den tatsächlichen lokalen Kalendertag, einen Zeiger für die erkundete Uhrzeit sowie Sonnenauf- und -untergang. Bürgerliche, nautische und astronomische Dämmerung werden anhand der Sonnenhöhe bei −6°, −12° und −18° unterschieden; Auf- und Untergang verwenden konventionell −0,8333° für das Sonnenzentrum. Die Sonnenhöhe folgt demselben Koordinatenmodell wie die Planeten. Ein dunkler Hintergrund bedeutet dunklen Himmel, keine garantierte Sichtbarkeit bei jedem Wetter.

Die Tagesgrenzen werden in der IANA-Zeitzone des Ortes bestimmt und berücksichtigen auch Tage mit 23 oder 25 Stunden. Polartag und Polarnacht zeigen keine erfundenen Auf-/Untergangszeiten; bei Polarnacht kann dennoch Dämmerung vorkommen.

Definitionen: [US Naval Observatory: Aufgang, Untergang und Dämmerung](https://aa.usno.navy.mil/faq/RST_defs).

Die Horizontrechnung wandelt geozentrische J2000-Vektoren zunächst in Äquatorkoordinaten um, präzediert sie mit IAU-1976-Winkeln auf das Datum und verwendet die vorhandene lokale Sternzeit-/Horizonttransformation. Atmosphärische Brechung, Nutation, Aberration und Lichtzeitkorrektur der beobachteten Planetenpositionen sind nicht enthalten. Die Darstellung zeigt geometrische Positionen, keine garantierte Beobachtbarkeit. Wetter, Gelände und Tageslicht bleiben entscheidend. Die verwendeten JPL-Bahnelemente gelten für 1800–2050; außerhalb dieses Bereichs erscheint ein Hinweis auf die Extrapolation.

### Gemeinsame Zeit- und Koordinatenhelfer

Die in `js/models/astronomy-coordinates.js` ausgelagerten Formeln bleiben gegenüber dem bisherigen Hauptskript unverändert. Das Julianische Datum ist `JD = Unixzeit in Millisekunden / 86400000 + 2440587,5`; für J2000, 1. Januar 2000 um 12 Uhr UTC, ergibt sich 2451545,0. Mit `T = (JD − 2451545,0) / 36525` wird die mittlere Ekliptikschiefe als `ε = 23,439291° − 0,0130042° · T` angenähert. Die mittlere Sternzeit verwendet den bisherigen Polynomansatz in `localSiderealAngleDegrees`; die östliche geografische Länge wird addiert.

Aus Rektaszension und lokaler Sternzeit ergibt sich der Stundenwinkel. Breite, Stundenwinkel und Deklination liefern über sphärische Trigonometrie Höhe und Azimut; der Azimut zählt von Norden über Osten. Die Ekliptik-Umrechnung in diesem Modul ist die bestehende vereinfachte Umrechnung mit mittlerer Schiefe. Das separate Modell `js/models/astronomy-explorer-model.js` präzediert hingegen J2000-Vektoren auf das Datum; die beiden Berechnungswege bleiben bewusst getrennt.

### Milchstraßenband am Himmel

`js/models/milky-way-sky-model.js` tastet die galaktische Ebene bei `b = 0°` in 0,5°-Schritten der galaktischen Länge `l` ab. Die ICRS-Richtungen werden aus der Gaia-DR3-Transformation gewonnen. Für einen Punkt der Ebene gilt `r_Gal = (cos l, sin l, 0)` und `r_ICRS = A_G · r_Gal`; verwendet werden die ersten beiden Spalten der in der [ESA-Gaia-Dokumentation zur Koordinatentransformation](https://gea.esac.esa.int/archive/documentation/GDR3/Data_processing/chap_cu3ast/sec_cu3ast_intro/ssec_cu3ast_intro_tansforms.html) angegebenen inversen Rotationsmatrix. Die festen Sternkoordinaten werden mit den IAU-1976-Winkeln auf das mittlere Äquatorsystem des gewählten Datums präzediert.

Aus Rektaszension `α` und Deklination `δ` folgen für den Ort und Zeitpunkt der Kachel der lokale Stundenwinkel und die geometrische Höhe:

`H = GMST + λ − α`

`sin h = sin φ · sin δ + cos φ · cos δ · cos H`

Hier sind `λ` die östliche geografische Länge und `φ` die geografische Breite. Die Höhe und der Azimut werden mit `js/models/astronomy-coordinates.js` berechnet; das Modell entspricht der üblichen [USNO-Horizonttransformation](https://aa.usno.navy.mil/faq/alt_az). Die Grafik bildet den Himmel als runde Kuppel ab: der Außenkreis ist der Horizont (`h = 0°`), die Mitte der Zenit (`h = 90°`), und die Himmelsrichtungen liegen am Rand. Gezeichnet werden nur Punkte mit `h ≥ 0°`. Für die Polardarstellung mit Azimut `A` gilt `r = R · (90° − h) / 90°`, `x = cx + r · sin A` und `y = cy − r · cos A`. Im SVG sind `R = 128`, `cx = 260` und `cy = 180`.

Die Sonnenhöhe wird mit derselben Horizonttransformation aus der vorhandenen Sonnenkoordinate der App bestimmt. Oberhalb von `−0,8333°` wird Tageslicht angenommen, zwischen `−0,8333°` und `−18°` Dämmerung, darunter astronomische Nacht. Das steuert die Tönung des festen Himmelshintergrunds und die Helligkeit der berechneten Linie. Der kupferfarbene Verlauf aus „Pale Blue Dot“ richtet sich nach der Hauptrichtung der sichtbaren Kurve. Seine hellste Zone liegt auf einem Punkt der Kurve nahe ihrer sichtbaren Mitte. Mondlicht, Wolken, Gelände, atmosphärische Refraktion und die ungleichmäßige Helligkeit der Milchstraße werden nicht simuliert. Daher ist die Grafik eine zeit- und ortsabhängige Orientierungshilfe, keine fotografische Vorhersage der Sichtbarkeit.

### Lichtlaufzeit und Fortschritt

Die Lichtreise verwendet 149.597.870,7 km pro AE und 299.792,458 km/s. Sie misst den Abstand zur Planetenposition am ausgewählten Zeitpunkt; die Planetenbewegung während des Lichtflugs wird nicht nachgeführt.

Sonnenabstand und Lichtlaufzeit der Planeten verwenden die vorhandenen Kepler-Bahnen, nicht bloß mittlere Bahnradien.

Für Voyager 1 nutzt `voyagerLightTravel(date)` zwei Sonnenabstände aus [NASA Eyes](https://eyes.nasa.gov/assets/dynamic/dynamo/sc_voyager_1/now.json), lokal in `js/data/voyager-data.js` mit UTC-Stützzeiten und Abrufdatum gespeichert. Das ist die Datenquelle des [offiziellen NASA-Entfernungszählers](https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/). Näherung: **r(t) = r₀ + (r₁ − r₀) × (t − t₀)/(t₁ − t₀)**, danach **t_Licht = r(t) / c**. Die Differenz der Sonnenabstände bestimmt die radiale Entfernungsänderung; die Raumgeschwindigkeit wird nicht mit der Radialgeschwindigkeit gleichgesetzt.

Zwischen den Stützzeitpunkten wird interpoliert, außerhalb linear fortgeschrieben. Die App begrenzt dies auf ±5 Julianische Jahre um den jüngsten Stützzeitpunkt. Das ist eine bewusst begrenzte Näherung ohne zugesicherte Ephemeridengenauigkeit, keine vollständige Flugbahn und keine Live-Telemetrie. Außerhalb dieses Bereichs zeigt die Kachel keine erfundene Entfernung und deaktiviert die Lichtreise. Daten können mit `node scripts/update-voyager-data.js` bewusst erneuert werden; der Browser fragt NASA nicht automatisch ab.

Die Reise startet auch für Voyager 1 an der Sonne. Der [NASA-Meilenstein am 18. November 2026](https://science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/) gilt dagegen für einen Lichttag Abstand zur Erde (25.902.068.356,2 km). Voyager 1 ist das erste menschengemachte Objekt an dieser Marke; für Voyager 2 nennt NASA November 2035. Der Unterschied zwischen Sonnen- und Erdabstand beträgt höchstens ungefähr eine AE, entsprechend etwa acht Minuten Lichtlaufzeit. Es wird deshalb weder eine konstante 24-Stunden-Reise noch das Datum der Erd-Marke als Sonnen-Marke verwendet.

Fortschritt: p = min(1, p₀ + Δt / t), mit gewähltem Startanteil p₀, tatsächlich verstrichener Zeit Δt und Lichtlaufzeit t = r / c.

Der Fortschritt wird beim manuellen Verschieben neu angesetzt. Während der Reise läuft die Zeit im Verhältnis 1:1; verzögerte Aktualisierungen im Hintergrund werden anhand der tatsächlich verstrichenen Zeit nachgeholt.

Quellen: [JPL-Bahnelemente](https://ssd.jpl.nasa.gov/planets/approx_pos.html), [JPL-Konstanten](https://ssd.jpl.nasa.gov/astro_par.html), [IAU-1976-Präzessionswinkel / ERFA](https://github.com/liberfa/erfa/blob/master/src/prec76.c).

## Raumfahrtmissionen

Der globale Zeitregler und der globale Button **Heute** setzen die datierten Missionsansichten auf die Dashboard-Zeit. Jeder Missionsreiter lässt sich mit eigenem Regler und Wiedergabe erkunden. Bei fehlender Abdeckung weisen die Horizons-Ansichten auf die Datenlücke hin und behalten ihre zuletzt gewählte Position. Dragonfly verwendet diskrete Landephasen.

### Bahndaten und Zeitabdeckung

Für die Reiseansichten werden geometrische J2000-Ekliptikvektoren relativ zur Sonne in AE gespeichert. Nahansichten verwenden geometrische Vektoren relativ zum jeweiligen Ziel in Kilometern. Die MPO-Bahn stammt von ESA SPICE, die übrigen Reihen der folgenden Tabelle von [NASA/JPL Horizons](https://ssd-api.jpl.nasa.gov/doc/horizons.html). Alle Zeitstempel der Anzeige beziehen sich auf UTC. Die Datenquelle und ihre Revision stehen an der jeweiligen Grafik.

Die folgenden Grenzen stammen aus dem mitgelieferten Datensatz und sind als UTC-Tage angegeben. Die Zeitleiste kann geplante Ereignisse außerhalb dieser Abdeckung enthalten.

| Ansicht | Objekt-ID | Zentrum | Abdeckung | Stützpunktabstand |
| --- | ---: | --- | --- | --- |
| BepiColombo-Reise | −121 | Sonne | 21.10.2018 bis 05.04.2027 | 2 Tage |
| MPO am Merkur | −121 | Merkur | 21.11.2026, 18:24 bis 16.12.2026, 23:54 | 10 Minuten |
| Hera-Reise | −91 | Sonne | 08.10.2024 bis 23.11.2026 | 1 Tag |
| Didymos-Sonnenbahn | 65803 | Sonne | 08.10.2024 bis 23.11.2026 | 1 Tag |
| Hera bei Didymos | −91 | Didymos | 05.11. bis 12.11.2026 | 10 Minuten |
| Europa-Clipper-Reise | −159 | Sonne | 15.10.2024 bis 11.04.2030 | 2 Tage |
| Europa Clipper bei der Erde | −159 | Erde | 02.12. bis 05.12.2026 | 5 Minuten |
| Juice-Reise | −28 | Sonne | 15.04.2023 bis 20.07.2031 | 2 Tage |
| Psyche-Reise | −255 | Sonne | 14.10.2023 bis 24.02.2029 | 2 Tage |
| Psyche am Mars | −255 | Mars | 14.05. bis 17.05.2026 | 5 Minuten |

### Interpolation und Projektion

Zwischen zwei gespeicherten Vektoren `r₀` und `r₁` mit den UTC-Zeitstempeln `t₀` und `t₁` wird jede der drei Komponenten linear interpoliert:

`u = (t − t₀) / (t₁ − t₀); r(t) = (1 − u) r₀ + u r₁`

Die Interpolation ist auf `0 ≤ u ≤ 1` begrenzt. Die Gesamtbahn dient als dezente Orientierung. Die kräftige Spur endet am gewählten Zeitpunkt. Bei Horizons-Lösungen mit ausgewiesener Trackinggrenze markiert der Wechsel zur gestrichelten Linie den Beginn des folgenden UTC-Tages. Mios vollständige Spur ist vorausberechnet. Bestätigte Missionsereignisse stammen aus separaten Meldungen und stehen in der Zeitleiste.

In den Reiseansichten sowie den Nahansichten bei Didymos, Erde und Mars gilt `U = X` und `V = Y` in der J2000-Ekliptik. Näherungspositionen der Referenzplaneten kommen aus dem bestehenden Planetenmodell. Die Merkur-Draufsicht verwendet eine eigene Zeichenebene.

Für die Reise- und Nahansichten gilt nach der Projektion in die Zeichenebene:

`xSVG = 300 + s U; ySVG = 185 − s V; s = 145 / ρₘₐₓ`

`U` und `V` sind die Koordinaten in der Zeichenebene. `ρₘₐₓ` ist das Maximum aus den Abständen der projizierten Bahnstützpunkte vom Bezugspunkt und den berücksichtigten Referenzradien. Der Maßstab `s` gilt für die gesamte jeweilige Ansicht und bleibt beim Verschieben des Reglers konstant.

### IDEFIX und MMX

Die Reise verwendet geometrische heliozentrische Vektoren der JAXA-Vorstartplanung aus [JPL Horizons](https://ssd-api.jpl.nasa.gov/doc/horizons.html), Objekt −239, nicht eine selbst konstruierte Transferellipse. Der gespeicherte Stand ist eine Vorhersage vom 7. Oktober 2026 und keine Live-Telemetrie.

#### Interpolation innerhalb der Datenabdeckung

Gespeicherte Reihen enthalten UTC-Zeitstempel und die drei Positionskomponenten X, Y, Z in AE im Rahmen „Ecliptic of J2000.0 / ICRF“. IDEFIX verwendet die oben beschriebene Interpolation. Die zeitliche Abtastung ist für die heliozentrische Übersicht ausgelegt. Der Datensatz beginnt erst nach dem Start. Für die Zeit vor dem ersten Stützpunkt und für lokale Positionen am Mars oder Phobos liegen in dieser Reihe keine Daten vor.

#### Projektion und Pixelspur

`xSVG = 310 + 94 X`

`ySVG = 180 − 94 Y`

Die Konstanten definieren Sonnenmittelpunkt und AE-Maßstab im SVG. Die Ansicht zeigt die Ekliptikebene von oben; Z wird nicht dargestellt. Für Sonne, Erde und Mars werden die vorhandenen JPL-Kepler-Näherungen der App verwendet; die gerenderte MMX-Bahn stammt separat aus Horizons. Beide verwenden heliocentrische J2000-Ekliptikkoordinaten, aber nicht dieselbe numerische Genauigkeit. Körper und Markierungen sind zur Lesbarkeit vergrößert.

Jeder zeitlich bereits erreichte gespeicherte Vektor erzeugt einen kleinen Pixel. Die gestrichelte Linie zeigt die gesamte gespeicherte Planbahn. Die aktuelle Markierung folgt dem interpolierten Vektor, auch wenn dieser zum heutigen Zeitpunkt nur eine Vorhersage ist.

#### Phobos im vergrößerten Detail

Nach dem [NASA Mars Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html?level=1) beträgt die mittlere siderische Umlaufzeit von Phobos etwa T = 0,31891 Tage, rund 7 Stunden und 39 Minuten. Für die Skizze gilt:

`φ = 2π frac((t − t₀) / T)`

`x = 100 + 60 cos(φ); y = 92 − 60 sin(φ)`

t und t₀ werden in derselben Zeiteinheit eingesetzt. frac bezeichnet den auf [0, 1) normalisierten gebrochenen Anteil. t₀ = J2000 ist ein frei gewählter grafischer Phasenursprung. Kreisbahn, Orientierung, Abstände und Körpergrößen sind schematisch: Es wird keine reale Phobos-Länge oder Landestelle behauptet.

#### Belegte Ereignisse und zukünftige Phasen

Die bestätigte Startmeldung wird mit eigenem Prüfdatum aus der [CNES-Chronik](https://cnes.fr/en/projects/mmx) dargestellt. Die JAXA-Startzeit entspricht dem 19. Oktober 2026, 19:41:03 UTC, beziehungsweise dem 20. Oktober in Japan. [ESA](https://www.esa.int/Science_Exploration/Space_Science/Mars_moon_lander_set_to_launch_on_19_October) und [DLR](https://www.dlr.de/de/aktuelles/nachrichten/2026/auf-zu-den-marsmonden-mission-mmx-und-rover-idefix-bereit-zum-start) beschreiben Marsankunft 2027 und Roverabsetzen Ende 2028/Anfang 2029 als Planung.

Die Tagesgrenzen der Zeitleistenabschnitte und Sprungdaten sind illustrative Einordnungen, keine offiziell bestätigten Manövertermine. Nach Ende der Horizons-Abdeckung markiert ein hohles Symbol lediglich den geplanten Zielbereich bei Phobos. Ob Landung und Betrieb tatsächlich erfolgen, muss durch neue Meldungen bestätigt werden. IDEFIX soll auf Phobos verbleiben; die für 2031 geplante Rückkehr betrifft das Probenmaterial.

### BepiColombo · Merkur

Reiseübersicht und Merkur-Nahansicht verwenden die operative ESA-MPO-Bahnlösung vom 25. November 2026. Die Nahansicht beginnt am 21. November um 18:24 UTC, als die Triebwerke für den Orbit-Einschuss zündeten. Ein Softwarefehler verkürzte das Manöver. Der erste Umlauf dauerte rund 75 Stunden, geplant waren 58 Stunden. [ESA-Bericht](https://www.esa.int/articles/about-us/directorates/operations/bepicolombo-safely-in-mercury-orbit-despite-unexpected-challenge) · [ESA-SPICE-Metakernel](https://spiftp.esac.esa.int/data/SPICE/BEPICOLOMBO/kernels/mk/bc_ops_v434_20261128_002.tm)

Der ESA-Kernel nennt keine genaue Trackinggrenze. Die App kennzeichnet die Bahn bis einschließlich 24. November als Rekonstruktion und ab dem Ausgabetag der Bahnlösung als Vorausberechnung. Der Stichtag ist eine Anzeigekonvention. Für den Import benötigt `python scripts/update-bepicolombo-trajectories.py` SpiceyPy und die drei lokalen Kerne aus dem Metakernel als Argumente in der Reihenfolge MPO-SPK `bc_mpo_fcp_00245_20181020_20270411_v01.bsp`, Planeten-SPK `de432s.bsp` und Schaltsekundenkernel `naif0012.tls`. SPICE liefert die Positionen im Rahmen ECLIPJ2000. Der Import rechnet die heliozentrischen Kilometerwerte in AE um.

Für die Draufsicht bestimmt die App die Normale `n` der mittleren MPO-Bahnebene aus den Merkur-zentrierten Stützpunkten:

`n ∝ Σ (rᵢ × rᵢ₊₁)`

Aus der normierten Normalen werden zwei orthogonale Achsen `e₁` und `e₂` der Zeichenebene gebildet. Für beide Sonden gilt `U = r · e₁` und `V = r · e₂`. Die gemeinsame Projektion und der gemeinsame Maßstab erhalten den räumlichen Bezug zum Merkur. Der konfigurierte Referenzradius für die Merkurscheibe beträgt 2.440 km.

Mio (SPICE-ID −68) erscheint ab dem 9. Dezember 2026, 22:48:51 UTC, dem ersten gespeicherten Stützpunkt nach der modellierten Trennung. Die ESA-SPK-Datei vom Typ 13 enthält die Planlösung vom 27. Mai 2026. Die App übernimmt Originalstützstellen im Abstand von rund zehn Minuten. Beim Import werden die äquatorialen J2000-Koordinaten mit der Schiefe der Ekliptik `ε = 84381,448″` um die X-Achse in die J2000-Ekliptik gedreht. Dabei gilt `Y = y cos ε + z sin ε` und `Z = z cos ε − y sin ε`. Für diesen Ausschnitt werden die TDB-Zeitstempel mit der Näherung `UTC ≈ TDB − 69,184 s` auf ganze Sekunden gerundet. [ESA-Metakernel](https://spiftp.esac.esa.int/data/SPICE/BEPICOLOMBO/kernels/mk/bc_map_v434_20261123_001.tm) · [NAIF-SPK-Format](https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/req/spk.html)

### Hera · Didymos

Die Reiseansicht zeichnet Heras heliozentrische Horizons-Bahn mit Erde und Mars als Referenzen. Didymos erhält eine eigene gepunktete Sonnenbahn aus der Horizons-Lösung JPL#240 vom 1. März 2026. Der Didymos-Marker verwendet täglich gespeicherte Vektoren im selben J2000-Ekliptikrahmen und dieselbe Interpolation wie Hera. Beide Marker folgen dem gewählten Zeitpunkt. [NASA/JPL Horizons](https://ssd.jpl.nasa.gov/horizons/)

Die Nahansicht wechselt zum Zentrum von Didymos. Die dortigen X/Y-Vektoren zeigen Heras projizierte Bewegung relativ zum Asteroiden, mit Stützpunkten alle zehn Minuten. Der in der Skala berücksichtigte Didymos-Referenzradius beträgt 0,39 km. Die Darstellung enthält einen Didymos-Marker und die Sondenbahn. [ESA-Mission](https://www.esa.int/et/missions/about-us/directorates/operations/space-safety/hera)

Die Horizons-Lösung vom 3. November 2026 basiert bis einschließlich 1. November auf Trackingdaten. Der Nahansichts-Ausschnitt vom 5. bis 12. November zeigt entsprechend eine Prognose. Heras bestätigte Ankunft und spätere Bildveröffentlichungen gehören zur separaten Missionszeitleiste.

Die Nahansicht zeigt eine vergrößerte, schematische Silhouette mit dem für Didymos typischen Äquatorgrat. Der eingeblendete Abstand bezieht sich auf den Mittelpunkt und wird aus dem interpolierten 3D-Vektor in Kilometern berechnet: `d = √(X² + Y² + Z²)`. Die 2D-Grafik verwendet nur X und Y. Die späteren Nahbeobachtungen und Landungshinweise stehen als eigene Einträge in der Zeitleiste. [NASA zur Form von Didymos](https://science.nasa.gov/solar-system/asteroids/didymos/) · [ESA zu Heras Flugplan](https://www.esa.int/articles/about-us/directorates/operations/space-safety/finding-hera-s-way-flight-dynamics-team-in-action) · [ESA zum Missionsende](https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera-operations)

### Europa Clipper · Erdvorbeiflug und Reise zu Jupiter

Die heliozentrische Ansicht zeichnet den Reiseverlauf mit Erde, Mars und Jupiter als Referenzplaneten. Für den Erdvorbeiflug nutzt die App eine eigene geozentrische Reihe vom 2. bis 5. Dezember 2026 in Fünf-Minuten-Schritten. Der Erdmittelpunkt liegt im Zentrum der Grafik. Der konfigurierte Referenzradius beträgt 6.378 km. Die 2D-Position folgt der Projektion der geozentrischen Vektoren. [NASA-Mission](https://science.nasa.gov/mission/europa-clipper/)

Die Lösung vom 20. November 2026 weist den 18. November als Trackinggrenze aus. Der Dezember-Vorbeiflug erscheint daher gestrichelt. Die Reisebahn reicht bis 11. April 2030. Die Europa-Vorbeiflüge ab 2031 bleiben Meilensteine in der Zeitleiste.

### Juice · Reise zu Jupiter

Die Reiseansicht verwendet die heliozentrische Horizons-Lösung vom 3. November 2026 mit Zwei-Tages-Stützpunkten. Die Referenzbahnen sind Venus, Erde und Jupiter. Die Grafik zeigt den Verlauf der Route über die Schwungmanöver in der J2000-Ekliptik. Die interpolierten Positionen zwischen den Stützpunkten dienen dem Reiseüberblick. [ESA-Mission und Schwungmanöver](https://www.esa.int/articles/about-us/directorates/science/juice/where-is-juice-now)

Der Übergang zur gestrichelten Spur beginnt nach der ausgewiesenen Trackinggrenze am 22. Oktober 2026. Damit liegen der weitere Erdvorbeiflug und der Reiseabschnitt Richtung Jupiter im Vorhersagebereich. Der gespeicherte Ausschnitt endet am 20. Juli 2031.

### Psyche · Marsvorbeiflug und Reise zum Asteroiden

Die heliozentrische Ansicht zeigt die Reise mit Erde und Mars als Referenz. Für den Marsvorbeiflug wechselt die Darstellung auf Mars-zentrierte Vektoren in Kilometern. Die Stützpunkte vom 14. bis 17. Mai 2026 liegen fünf Minuten auseinander. Der konfigurierte Marsradius von 3.390 km ist Teil der Skalierung der Nahansicht. Damit lässt sich der Richtungswechsel vor und nach dem Vorbeiflug in der Projektion erkennen. [NASA-Mission](https://science.nasa.gov/mission/psyche/)

Die Lösung vom 3. November 2026 basiert bis einschließlich 27. Oktober auf Trackingdaten. Der Marsvorbeiflug liegt in diesem Abschnitt. Die gespeicherte Reisebahn endet am 24. Februar 2029. Die geplante Ankunft im August 2029 steht in der Zeitleiste.

### ESCAPADE · Zwei Sonden auf dem Weg zum Mars

Blue (Horizons-ID −9) und Gold (−10) teilen sich einen UTC-Zeitregler. Pro Sonde interpoliert die Reiseansicht die heliozentrischen J2000-Ekliptikvektoren in AE zwischen Stützpunkten im Abstand von sechs Stunden. Beim Erdvorbeiflug verwendet sie geozentrische Vektoren in Kilometern vom 7. bis 10. November 2026 im Abstand von fünf Minuten. Die Sprungpunkte liegen bei 10:00 UTC am 7. November (Blue) und 11:00 UTC am 9. November (Gold), den nächstgelegenen gespeicherten Stützpunkten zur maximalen Annäherung. [NASA zu den Erdvorbeiflügen](https://science.nasa.gov/science-research/heliophysics/nasas-escapade-completes-powered-earth-flybys-now-en-route-to-mars/)

Die Bahnlösungen vom 20. November 2026 verwenden Trackingdaten bis einschließlich 18. November. Spätere Abschnitte jeder Spur erscheinen gestrichelt. Die gespeicherten Reisebahnen beginnen am 13. November 2025 um 22:00 UTC und enden für Gold am 9. September und für Blue am 11. September 2027, jeweils um 22:00 UTC. Nach dem letzten Stützpunkt blendet die Ansicht die jeweilige Sonde aus. Der Import lässt sich mit `node scripts/update-space-mission-trajectories.js --escapade` wiederholen.

Die Ansicht „Am Mars“ verwendet marszentrierte J2000-Ekliptikvektoren in Kilometern mit Fünf-Minuten-Stützpunkten. Sie reicht vom 7. September 2027 um 00:00 UTC bis zum 10. September für Gold und zum 12. September für Blue, jeweils um 00:00 UTC. Die geplanten ersten Annäherungen liegen im Datensatz jeweils bei 00:30 UTC, am 7. September für Gold und am 9. September für Blue. Der Referenzmaßstab von 70.000 km hält die ersten weiten Marsumlaufbahnen im Bild. Den Anflug aus größerer Entfernung zeigt die Reiseansicht. [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/)

### Dragonfly · Landephasen auf Titan

Die Animation verwendet fünf feste Zeichenpunkte für Atmosphäreneintritt, Fallschirmabstieg, Abwurf des Hitzeschilds, Rotorflug und Aufsetzen. Der Regler wählt einen dieser Punkte. Bei der Wiedergabe bewegt sich der Marker zwischen den benachbarten Punkten `Pₖ` und `Pₖ₊₁`:

`P(u) = (1 − u) Pₖ + u Pₖ₊₁`

Der Fortschritt `u` läuft pro Abschnitt von 0 bis 1. Für die Zeichnung gilt `xSVG = 300 + 94 X` und `ySVG = 305 − 94 Y`, wobei `X` und `Y` freie Schema-Koordinaten sind. Die programmierte Wiedergabedauer von neun Sekunden legt die Bewegung im Diagramm fest. Zeiten, Abstände und Höhen im realen Landeablauf lassen sich daraus nicht ableiten. [NASA / Johns Hopkins APL](https://science.nasa.gov/mission/dragonfly/multimedia/)


## Himmelswissen: statische Lehrgrafiken

Die SVG-Szenen in `js/data/sky-knowledge-graphics-config.js` verwenden feste Zeichenkoordinaten (360 × 158). Es werden dafür keine Ephemeriden oder tagesabhängigen Himmelspositionen berechnet. Beschriftungen und sichtbare Bildunterschriften erläutern Aussage und Vereinfachung in Deutsch, Englisch und Französisch.

Die zwei Physik-Einträge zu Gravitation und Gewicht (Quellenprüfung 12.12.2026) unterscheiden ausdrücklich die universelle Konstante G und die örtliche Schwerebeschleunigung g:

- `F = G · m₁ · m₂ / r²` mit `G ≈ 6,67430 · 10⁻¹¹ N·m²/kg²` (CODATA 2022). r ist der Abstand der Massenmittelpunkte. Die Skizze zeigt gleich starke entgegengesetzte Kräfte. Sie modelliert Punktmassen beziehungsweise die äußeren Felder kugelsymmetrischer Körper; sie ist keine relativistische Rechnung.
- Der Gewichtsvergleich verwendet konstant `m = 70 kg`, `F = m · g` und die Anzeige einer fiktiven erdgeeichten Vergleichswaage `Anzeige = F / 9,82 m/s²`. Die Anzeige in kg ist keine Änderung der Körpermasse. Verwendete gerundete Werte in m/s²: Erde 9,82; Mond 1,62; Mars 3,73; Jupiter 25,92; Sonne 274. Referenzen sind die NASA-Factsheets: Erde/Mars mittlere Oberflächengravitation, Mond Oberflächengravitation, Jupiter mittlerer Schwerewert am 1-bar-Niveau ohne Rotationskorrektur, Sonne an der sichtbaren Photosphäre. Deshalb unterscheidet sich Jupiter hier von Vergleichen mit Äquatorwerten. Kein fester Boden wird für Jupiter oder Sonne angenommen.
- Die Grafik hat keine Balken- oder Körpergrößenskala. Sie zeigt fünf lokale Körper-Symbole, die Waagenanzeigen mit einer Dezimalstelle (70,0 / 11,5 / 26,6 / 184,8 / 1.953,2 kg) und die auf ganze Newton gerundeten Kräfte (687 / 113 / 261 / 1.814 / 19.180 N). Die strukturierten Eingabewerte stehen beim Eintrag unter `comparison`; der Test gleicht alle Sprachfassungen der Grafik gegen diese Rechnungen ab. Latitude, tatsächliche Bezugshöhe und Rotation werden nicht als Live-Modell berechnet.

Die acht Kosmologie-Einträge (Quellenprüfung 12.12.2026) verwenden ebenfalls statische Beispiele, keine Live-Schätzung kosmologischer Parameter:

- Hubble: `v = H₀ · d` für die gemittelte heutige Expansion. `H₀ = 70 km/s/Mpc` ist ein Beispielwert; `d = 10 Mpc` ergibt `700 km/s`. Im gedehnten Band verdoppeln sich alle drei Abstände zum gewählten Bezugspunkt. Eigenbewegungen werden nicht modelliert; der Bezugspunkt ist kein Zentrum des Universums.
- Hubble-Spannung: gemeinsame Skala 60–80 km/s/Mpc zwischen x = 180 und x = 330, also 7,5 Zeicheneinheiten pro km/s/Mpc. Der Hintergrundstrahlungs-Marker bei x = 236,25 steht für 67,5 als Mitte des gerundeten Bereichs 67–68; x = 277,5 steht für 73. Beide beziehen sich auf heutiges H₀. Keine Darstellung von Fehlerbalken oder statistischer Signifikanz. Quelle: [NIST](https://www.nist.gov/measuring-cosmos/how-fast-universe-expanding).
- Rotverschiebung: `z = λ_beobachtet / λ_ausgesandt − 1`. Das Beispiel 400 → 800 nm ergibt z = 1 und eine Verdopplung der kosmischen Längenskala seit Aussendung. Auf demselben gezeichneten Weg stehen acht Halbwellen oben vier Halbwellen unten gegenüber. 800 nm ist nicht sichtbar rot, sondern nahes Infrarot. Keine allgemeine Umrechnung großer Rotverschiebungen über `v = c · z`.
- Weltalter: etwa 13,8 Milliarden Jahre im kosmologischen Standardmodell. `1/H₀` liefert für 70 km/s/Mpc ungefähr 14 Milliarden Jahre als Hubble-Zeit, keine vollständige Rechnung des Alters. Die Expansion änderte sich; die Texte unterscheiden die heutige Rate von der Expansionsgeschichte.
- Geschichte: sechs illustrierte Stationen in einer 360 × 1270 großen Hochformatgrafik, mit 210 Zeicheneinheiten Abstand zwischen den Phasen. Gleichmäßige Abstände sind ausdrücklich nicht zeitproportional. Der heiße Anfang enthält weiterhin die Bildung leichter Atomkerne nach wenigen Minuten; neutrale Atome und frei reisendes Licht folgen nach rund 380.000 Jahren. Erste Sterne werden grob nach einigen hundert Millionen Jahren eingeordnet; Galaxien wachsen im ersten Milliardenjahr und weiter. Diese Phasen überlappen sich. Das Sonnensystem entsteht rund 4,6 Milliarden Jahre vor heute. Das Glühen illustriert heißes frühes Material, keinen Explosionsmittelpunkt in einem Außenraum. Die Gaswolken stehen für Wasserstoff und Helium, nicht für frühe Staubnebel. Sternpunkte, Spiralgalaxien und das heutige Netz sind symbolisch, keine Rekonstruktion beobachteter Objekte. Farben, Körpergrößen und Abstände sind nicht physikalisch maßstäblich.
- Dunkle Materie: qualitative Rotationskurven ohne Messskala; keine bestimmten Galaxiendaten. Dunkle Energie: qualitative Skizze der späten Beschleunigung mit einer geraden Vergleichslinie; nicht als Modell der gesamten kosmischen Geschichte zu lesen.
- Gravitationslinsen: zwei symmetrische, schematisch gebogene Lichtwege verbinden dieselbe Quelle mit demselben Beobachter um eine Vordergrundmasse. Keine Lösung einer Linsengleichung, keine maßstäblichen Ablenkwinkel. Ein vollständiger Einsteinring erfordert eine passende Ausrichtung.

Die sechs Einträge zur Suche nach Leben (Quellenprüfung 12.12.2026) unterscheiden offene Forschungsfragen, Beispielannahmen und Science-Fiction:

- Drake: `N = R★ · fₚ · nₑ · fₗ · fᵢ · f꜀ · L`. Das statische Beispiel `2/Jahr · 0,5 · 2 · 0,1 · 0,1 · 0,1 · 10.000 Jahre` ergibt `N = 20`; mit `L = 100 Jahre` wäre der Erwartungswert `0,2`. Die Beispielwerte sind frei gewählt und liefern keine belastbare Schätzung. Jeder Faktor wird direkt beim Eintrag erläutert.
- Dunkler Wald: reine Spekulation. Das Lichtlaufzeit-Beispiel setzt ruhende Partner in 100 Lichtjahren Entfernung, Lichtgeschwindigkeit im Vakuum und sofortige Antwort voraus: 100 Jahre einfache Laufzeit, frühestens 200 Jahre bis zur Antwort am Ausgangsort. Die Grafik stellt keine bekannten außerirdischen Zivilisationen dar.
- Radiosignale: `r = c · t`, für das feste Beispiel `t = 100 Jahre` also `r = 100 Lichtjahre`. Die Nahansicht ist separat vergrößert. Die Galaxisscheibe hat Radius 65 Zeicheneinheiten und modelliert 100.000 Lichtjahre Durchmesser; der Signalradius darin beträgt daher `65 · 100 / 50.000 = 0,13` Zeicheneinheiten. Der gestrichelte Ring mit Radius 7 ist nur eine Suchhilfe. Ankunft bedeutet keine Nachweisbarkeit; Leistung, Bündelung, Frequenz und Empfangstechnik sind nicht modelliert.
- Wow!: Die sechs historischen Messklassen `6EQUJ5` entsprechen den Intervallen `[6,7)`, `[14,15)`, `[26,27)`, `[30,31)`, `[19,20)`, `[5,6)` des damaligen Signal-Rausch-Verhältnisses. Die Balken verwenden die unteren Grenzen mit `Höhe = Klassengrenze · 2,5` und Grundlinie `y = 120`. Ein Messzyklus umfasste etwa 10 Sekunden Integration plus 2 Sekunden Verarbeitung. Sechs Zyklen ergeben rund 72 Sekunden Beobachtungszeit; damit ist die gesamte Sendedauer nicht bestimmt. Quellen: [Jerry Ehman / Big Ear](https://www.bigear.org/wow20th.htm), [Archiv-Neuanalyse 2025, Preprint](https://arxiv.org/abs/2508.10657).
- Fermi und SETI: qualitative Lehrskizzen ohne Häufigkeits-, Frequenz- oder Sensitivitätsskala. Symbolische Sterne zählen keine bewohnten Welten; ein Spektralpeak zeigt nur das Prinzip einer Kandidatensuche. Inhaltliche Quellen sind beim jeweiligen Eintrag verlinkt.

Die sechs Einträge zur Suche nach Leben (Quellenprüfung 12.12.2026) unterscheiden offene Forschungsfragen, Beispielannahmen und Science-Fiction:

- Drake: `N = R★ · fₚ · nₑ · fₗ · fᵢ · f꜀ · L`. Das statische Beispiel `2/Jahr · 0,5 · 2 · 0,1 · 0,1 · 0,1 · 10.000 Jahre` ergibt `N = 20`; mit `L = 100 Jahre` wäre der Erwartungswert `0,2`. Die Beispielwerte sind frei gewählt und liefern keine belastbare Schätzung. Jeder Faktor wird direkt beim Eintrag erläutert.
- Dunkler Wald: reine Spekulation. Das Lichtlaufzeit-Beispiel setzt ruhende Partner in 100 Lichtjahren Entfernung, Lichtgeschwindigkeit im Vakuum und sofortige Antwort voraus: 100 Jahre einfache Laufzeit, frühestens 200 Jahre bis zur Antwort am Ausgangsort. Die Grafik stellt keine bekannten außerirdischen Zivilisationen dar.
- Radiosignale: `r = c · t`, für das feste Beispiel `t = 100 Jahre` also `r = 100 Lichtjahre`. Die Nahansicht ist separat vergrößert. Die Galaxisscheibe hat Radius 65 Zeicheneinheiten und modelliert 100.000 Lichtjahre Durchmesser; der Signalradius darin beträgt daher `65 · 100 / 50.000 = 0,13` Zeicheneinheiten. Der gestrichelte Ring mit Radius 7 ist nur eine Suchhilfe. Ankunft bedeutet keine Nachweisbarkeit; Leistung, Bündelung, Frequenz und Empfangstechnik sind nicht modelliert.
- Wow!: Die sechs historischen Messklassen `6EQUJ5` entsprechen den Intervallen `[6,7)`, `[14,15)`, `[26,27)`, `[30,31)`, `[19,20)`, `[5,6)` des damaligen Signal-Rausch-Verhältnisses. Die Balken verwenden die unteren Grenzen mit `Höhe = Klassengrenze · 2,5` und Grundlinie `y = 120`. Ein Messzyklus umfasste etwa 10 Sekunden Integration plus 2 Sekunden Verarbeitung. Sechs Zyklen ergeben rund 72 Sekunden Beobachtungszeit; damit ist die gesamte Sendedauer nicht bestimmt. Quellen: [Jerry Ehman / Big Ear](https://www.bigear.org/wow20th.htm), [Archiv-Neuanalyse 2025, Preprint](https://arxiv.org/abs/2508.10657).
- Fermi und SETI: qualitative Lehrskizzen ohne Häufigkeits-, Frequenz- oder Sensitivitätsskala. Symbolische Sterne zählen keine bewohnten Welten; ein Spektralpeak zeigt nur das Prinzip einer Kandidatensuche. Inhaltliche Quellen sind beim jeweiligen Eintrag verlinkt.

Die vier Szenen zu extremen Objekten zeigen die geneigten Strahlen eines Pulsars, die Akkretionsscheibe um einen Ereignishorizont, den Auswurf einer Kernkollaps-Supernova und die abwechselnde Dehnung und Stauchung bei einer Gravitationswelle. Größen, Farben und Verformungen sind schematisch.

- Planeten- und Mondfolgen geben die Reihenfolge wieder, keine maßstäblichen Entfernungen. Die galileischen Monde stehen nach wachsendem Bahnradius; ihre momentane Stellung wird nicht berechnet.
- Beim Jupiter-Erde-Vergleich gilt für die gezeichneten Kreisradien `44 / 4 = 11`, also auch für die Durchmesser ungefähr 11 : 1. Der Abstand ist frei gewählt. Der Vergleich Beteigeuze/Sonne und der Vergleich Weißer Zwerg/Erde sind ausdrücklich schematisch; daraus darf kein genauer Radius abgelesen werden.
- Die Venus-Balken verwenden für beide Rotations- bzw. Umlaufzeiten `Breite = Erdentage × 1 SVG-Einheit`: 243 und 225 Tage. Die Rotation ist siderisch, kein Sonnentag. Beim Temperaturvergleich gilt `Breite = Temperatur in °C × 0,6`, Ausgangspunkt 0 °C. Merkurs Tagesmaximum von etwa 430 °C wird mit etwa 467 °C an der Venusoberfläche verglichen; es sind keine zwei Mitteltemperaturen. Quellen: [NASA Merkur](https://science.nasa.gov/mercury/facts/) und [NASA Venus](https://science.nasa.gov/venus/venus-facts/).
- Die Uranusachse zeigt etwa 98° gegenüber der Senkrechten zur Bahnebene. Der Winkelbogen beginnt an dieser Senkrechten. Die Lage im Orbit ist frei gewählt. Die Saturn-Skizze vergleicht symbolische Massepunkte bei gleichem Volumen; Punktzahlen sind keine Messwerte oder Teilchenzahlen.
- Spektralklassen O–B–A–F–G–K–M und Blau/Rot zeigen die Reihenfolge der Oberflächentemperaturen. Farben sind illustrative Annäherungen; Gesamtleuchtkraft und weitere Spektralklassen werden daraus nicht abgeleitet.
- Mondbilder und p/d-Hilfslinien beziehen sich auf die im Eintrag erläuterten nördlichen Breiten. Sie stellen keine aktuelle Mondphase oder tatsächliche Orientierung am gewählten Ort dar.
- Sternbildlinien und der Bogen zu Arktur/Spica sind vereinfachte Merkskizzen, keine maßstäblichen Sternkarten oder Helligkeitsskalen. IAU-Karten sind bei Sirius, Regulus und Beteigeuze verlinkt. Polaris steht im Bild leicht neben dem Zentrum der symbolischen Sternspuren, da der Stern nur nahe am Himmelsnordpol liegt.
- Lichtjahr, Proxima-Lichtweg und Sonnenlicht zeigen die jeweils im Eintrag genannten gerundeten Größen, keine räumlichen Maßstäbe. Die Sonnen-Zeitleiste endet beim heutigen Alter von rund 4,6 Milliarden Jahren und behauptet keine gesamte Lebensdauer. Die Fusion zeigt lediglich den stark vereinfachten Nettoschritt von vier Wasserstoffkernen zu einem Heliumkern mit Energiefreisetzung; Zwischenreaktionen und weitere Teilchen sind ausgelassen.
- Asteroidenpunkte, Balken der Kirkwood-Lücke und die gezeichnete Heliopause sind schematisch. Die Balken visualisieren eine Verteilung nach Bahngröße. Das Verhältnis 3:1 bezeichnet Umlaufzeiten. Die Voyager-Entfernungen beziehen sich auf die beobachteten Grenzübertritte und sind auf ganze astronomische Einheiten gerundet. [NASA/JPL · Asteroidengürtel](https://ssd.jpl.nasa.gov/diagrams/mb_hist.html) · [Voyager-Messungen](https://www.nature.com/articles/s41550-019-0920-y)
- Die beiden Mondansichten überzeichnen die Libration. Die angegebenen 59 Prozent sind die über längere Zeit sichtbare Fläche. Bei der Mondfinsternis zeigen rote Strahlen den Weg des Lichts durch die Erdatmosphäre in den Kernschatten. [NASA · Libration](https://science.nasa.gov/moon/viewing-tips/) · [NASA · Mondfinsternisse](https://science.nasa.gov/moon/eclipses/)
- Die Mars-Schleife und die zwei Kometenpositionen sind Lehrskizzen. Protuberanzen, Filamente, Absorptionslinien und die Ansichten mit und ohne Koronograf verwenden gezeichnete Beispiele ohne Abbildungsmaßstab oder Messdaten.

## Tagesübersicht: Auswahl und Beobachtungstipps

Die Übersicht verwendet bestehende astronomische Modelle. Der lokale Kalendertag kommt aus localDayBounds mit der IANA-Zone des gewählten Ortes und kann bei Zeitumstellungen 23 oder 25 Stunden dauern. Die Tagesmitte liefert das Referenzdatum für Mondphase und Begegnungssuche; sie ist kein neuer astronomischer Ereigniszeitpunkt. Kalendereinträge ohne Uhrzeit bleiben ihrem konfigurierten Datum zugeordnet. Relative Tagesabstände werden aus YYYY-MM-DD-Schlüsseln in UTC berechnet, nicht durch Division lokaler Mitternachtsabstände durch 24 Stunden.

Für Planetentipps werden die geozentrischen J2000-Vektoren wie in der Horizontkachel präzediert und in Höhen/Azimute umgerechnet. Die Sonne muss höchstens −6°, der Planet mindestens 10° hoch stehen. Stichproben alle 20 Minuten suchen die höchste geeignete Position des lokalen Tages; mindestens zwei geeignete Stichproben sind erforderlich. Ausgewählte Zeit und Winkel sind Näherungen. Der Winkel erhält den vorhandenen Finger-/Handvergleich. Wetter, Gelände und tatsächliche Helligkeitserkennbarkeit werden nicht modelliert.

Das korrigierte Konjunktionsmodell liefert engste Begegnungen bis 30 Tage voraus. Meteoraktivität folgt den konfigurierten MM-DD-Fenstern, einschließlich Jahreswechsel. Jährliche Maxima sind Richtdaten; datierte Kalendereinträge haben im Umkreis von zwei Tagen Vorrang. Bei mindestens 70 % Mondbeleuchtung ergänzt die Übersicht einen Hinweis auf störendes Mondlicht, ohne einen aktiven Strom auszublenden oder eine aktuelle Mondhöhe/Radiantensichtbarkeit zu behaupten. Aktivitätsanfang und -ende sind inklusive. Mindestens ein Platz ist für den bestbewerteten aktiven Strom reserviert; bei mehreren aktiven Strömen entscheidet die Nähe zum Maximum. Am Maximum gilt die höchste Meteorpriorität. Datierte Kalender-Maxima werden in den Stream-Hinweis integriert, sodass keine doppelten Einträge entstehen. Hinweise rund um Neu-/Vollmond gelten bei höchstens 0,035 Phasenzyklen Abstand und heißen deshalb ausdrücklich „rund um“ die Phase.

Die Auswahl nutzt die Gewichte und Themengrenzen in daily-highlights-config.js. Sie ist deterministisch und zeigt höchstens fünf Hinweise ohne künstliche Mindestzahl. Kalenderereignisse enthalten die vorhandenen Regionalangaben; bei Finsternissen wird die vorhandene örtliche Einordnung ergänzt. Datierte Planetenereignisse und passende berechnete Minima im Abstand von höchstens zwei Tagen werden zu einem Hinweis zusammengeführt, wobei das Datum des engsten Abstands ausdrücklich erhalten bleibt. Außerhalb des Planetenmodells 1800–2050 werden Planetenempfehlungen und Begegnungsprognosen nicht ausgewählt.

Im Sonnensystem wird die schematische Nachtseite der gemeinsamen Erdgrafik ausgeblendet. Für die Richtung gilt `β = atan2(y, x) · 180 / π`; `x` und `y` sind die bereits berechneten heliozentrischen Ekliptik-Koordinaten der Erde. Die Kontinente dienen der Illustration, nicht der Bestimmung des Subsolarpunkts. Der Mond wird im Sonnensystem nicht angezeigt. Die schematische Position ist `x_Bild = Mitte + Breite · r_Konfiguration · cos(β)` und `y_Bild = Mitte + Breite · r_Konfiguration · sin(β)`. Die festen Radien aus `js/data/solar-system-config.js` entzerren die inneren Planeten; sie kodieren keine Entfernungen.

### Meteor-Jahreskreis und Radianten

`js/cards/meteor-streams.js` enthält die bisherige Kalenderkreis- und Radiantendarstellung als eigenen Controller. Start, Ende und Maximum werden mit denselben lokalen Jahrestag-Helfern auf den Jahreskreis abgebildet. Aktivitätsfenster schließen beide Grenzen ein und dürfen den Jahreswechsel überqueren. Der nächste jährliche Gipfel wird anhand des bisherigen Tagesabstands gewählt. Die Kreisposition ist ein Kalenderdatum, keine Himmelsrichtung; die Radianten daneben bleiben schematische Richtungsangaben aus der Konfiguration. Eine aktiv markierte Periode ist keine Vorhersage beobachtbarer Meteorenzahlen. Die separate Auswahl und Maximum-Priorität in „Heute faszinierend“ bleiben im bereits getrennten Tagesübersichtsmodell. Die Auslagerung verändert diese Regeln oder ihre Genauigkeitsgrenzen nicht.

### Baryzentrum des Sonnensystems

`js/models/barycenter-model.js` erhält die J2000-Positionen aus `js/models/planet-model.js` und die bisherigen ungefähren Massenverhältnisse aus `js/data/barycenter-config.js`. Die Sonnenmasse ist dabei die Einheit 1. Für die im Vergleichsmodus ausgewählten Planeten mit Massenverhältnis μᵢ und heliozentrischem Ortsvektor rᵢ gilt:

`r_B = Σ(μᵢ · rᵢ) / (1 + Σ μᵢ)`

`solarBarycenter(date,mode)` berechnet diesen Vektor relativ zum Sonnenmittelpunkt in drei Dimensionen. `sunOffsetFromBarycenter(date,mode)` negiert ihn: Im Bezugssystem des Baryzentrums befindet sich der Sonnenmittelpunkt bei `−r_B`. Die dreidimensionale Länge wird in der Zusammenfassung durch den bisherigen Sonnenradius `0.00465047 AU` geteilt; die Grafik zeigt die x-/y-Draufsicht.

Die Modi berücksichtigen Jupiter, Jupiter und Saturn oder alle acht Planeten. Auch der Nenner enthält jeweils nur die ausgewählten Planeten plus die Sonne. Die Rangfolge der Hauptverursacher verwendet wie bisher `μᵢ · |rᵢ|`; sie ist keine Prozentaufteilung des resultierenden, teilweise gegenseitig aufgehobenen Vektors.

`barycenterTrail(date,9125,30,mode)` berechnet die Sonnenversatz-Spur über jeweils 9125 Tage vor und nach dem gewählten Zeitpunkt in 30-Tage-Schritten. Das sind 609 Stützpunkte über ungefähr 50 Jahre. `js/cards/barycenter.js` zeichnet diese Punkte, den Sonnenradius und das feste Baryzentrum. Der gemeinsame Zeitpunkt wird global vorgegeben, der Einflussmodus bleibt lokal.

Die Näherung nutzt dieselben vereinfachten Bahnelemente und konstanten Massenverhältnisse wie zuvor. Sie enthält keine gegenseitigen gravitativen Störungen, Monde oder relativistischen Korrekturen und ist eine didaktische Darstellung, keine präzise Ephemeride.

### Lagrange-Punkte: schematische Sonne-Erde-Geometrie

`js/models/lagrange-model.js` enthält `calculateScene(date)`. Die Draufsicht vom ekliptischen Nordpol zeigt die Erdbahn gegen den Uhrzeigersinn. Der SVG-Helfer zählt im Uhrzeigersinn, deshalb lautet der Anteil für die Erdposition `f = (1.5 − λ_Sonne / 360°) mod 1`. Auf einem Kreis mit Radius 128 Zeicheneinheiten liegt L4 in Umlaufrichtung 60° vor der Erde und L5 60° dahinter. Sonne, Erde und L4 beziehungsweise L5 bilden damit gleichseitige Dreiecke. L3 liegt der Erde gegenüber.

L1 und L2 liegen auf der Sonne-Erde-Linie jeweils 18 Zeicheneinheiten zur Sonne hin und von ihr weg. Der Abstand ist für die Lesbarkeit vergrößert. `js/cards/lagrange.js` zeichnet den Umlaufpfeil, den 60°-Bogen zwischen Erde und L4 am Sonnenmittelpunkt und die Marker für JWST und die beiden Erd-Trojaner.

Die Marker für (706765) Ushas (2010 TK₇) und 2020 XL₅ sind schematisch am L4-Punkt verankert. Ihr Abstand dient der Lesbarkeit. Die tatsächlichen Asteroiden bewegen sich auf eigenen Sonnenumlaufbahnen und pendeln relativ zur Erde um L4. [Studie zu 2010 TK₇](https://www.nature.com/articles/nature10233) · [Studie zu 2020 XL₅](https://www.nature.com/articles/s41467-022-27988-4) · [IAU-Namensbulletin, S. 11](https://wgsbn-iau.org/files/Bulletins/V006/WGSBNBull_V006_019.pdf#page=11)

### Analemma: Jahresabtastung vorhandener Sonnenformeln

`js/models/analemma-model.js` enthält `sampleYear(date,location)`. Für jeden Kalendertag des gewählten Jahres werden Zeitversatz und Sonnenhöhe mit den bereits vorhandenen Näherungen aus `js/models/solar-visibility-model.js` berechnet. Das Jahr besitzt 365 oder 366 Stützwerte; die bisherige lokale Tageszählung bleibt unverändert. `js/cards/analemma.js` zeichnet Zeitversatz auf der horizontalen und Sonnenhöhe auf der vertikalen Achse und hebt den ausgewählten Tag hervor.

Für den bisherigen lokalen Tagesindex n und die Jahreslänge N gilt:

`δ ≈ 23.44° · sin(2π · (n − 80) / N)`

`B = 2π · (n − 81) / 364`

`E ≈ 9.87 · sin(2B) − 7.53 · cos(B) − 1.5 · sin(B)`

E ist die verwendete Zeitgleichungsnäherung in Minuten. Aus geografischer Länge λ wird der bisherige vereinfachte Standardmeridian `λ₀ = round(λ / 15°) · 15°` gebildet. Der horizontale Anzeigewert ist `Δt = E + 4 · (λ − λ₀)` in Minuten. Das Modell ersetzt damit keine genaue gesetzliche Zeitzonen-/Sommerzeitumrechnung des Beobachtungsorts.

Mit geografischer Breite φ und dem Stundenwinkel `H = Δt / 4` in Grad berechnet die vorhandene Höhenfunktion:

`h = asin(sin φ · sin δ + cos φ · cos δ · cos H)`

Die Winkelfunktionen verwenden im Code Bogenmaß, die Ausgabe erfolgt in Grad. Im ?-Popup zeigt der Meridianschnitt den wahren Sonnenmittag mit `H = 0` und `h = 90° − |φ − δ|`. Die Kachel zeigt die Höhe um 12:00 der Modelluhr. Auf der Zeitleiste stehen die wahre Mittagzeit bei `12:00 − Δt` und die mittlere Mittagzeit bei `12:00 − 4 · (λ − λ₀)`. Beide Angaben beziehen sich auf dieselbe vereinfachte Modelluhr.

Das Schattendreieck verwendet die Höhe `h` um 12:00 der Modelluhr. Für einen senkrechten Stab von 1 m auf ebenem Boden gilt `Schattenlänge = 1 m / tan(h)`. Im Zenit beträgt die Schattenlänge 0 m. Am oder unter dem Horizont gibt das Modell keine Schattenlänge an. Bei sehr flachem Licht zeigt die Grafik nur den Anfang des Schattens und nennt die volle berechnete Länge.

### Exoplaneten: Kepler-Näherung und eigene Systemmaßstäbe

`js/models/exoplanets-model.js` enthält die unveränderte Periodennäherung `T = 365.25 · sqrt(a³ / M)` in Tagen, mit Halbachse a in AU und Sternmasse M in Sonnenmassen. Ungültige beziehungsweise nicht positive Werte verwenden wie bisher `a = 0.01` und `M = 1`. Für die schematische Phase gilt:

`θ = normalizeDeg((JD − 2451545) / T · 360° + 31° · Systemindex + 57° · Planetenindex)`

Die Indexanteile verteilen die Marker für eine lesbare Darstellung. Sie sind keine gemessenen Bahnphasen. Die Zeichnung verwendet je System den bisherigen Radius `r = 16 + (a / a_max) · (78 − 16)` und den Mittelpunkt `(110,110)`. Eine ungültige äußere Referenzbahn verwendet wie bisher `a_max = 1`. `js/cards/exoplanets.js` zeichnet daraus Kreise, Marker und Namen. Verschiedene Systemfelder besitzen eigene Maßstäbe; die Darstellung ist keine präzise Exoplaneten-Ephemeride.

### Satelliten: mittlere Perioden und schematische Ellipsen

`js/models/satellites-model.js` verwendet die konfigurierten Epochen, mittleren Umlaufzeiten P in Minuten und Startphasen p₀ aus `js/data/phenomena-config.js`. Mit der Zeitdifferenz Δt in Minuten gilt `p = ((p₀ + Δt / P) mod 1 + 1) mod 1` und `θ = 2πp`. Die doppelte Modulo-Normalisierung erhält auch vor der Epoche eine Phase von 0 bis unter 1.

Die Ellipsenradien sind weiterhin Zeichnungswerte. Bei Standardlayout gilt `r = 34 + 28 + 18 · Index`, `r_x = min(165,r)` und `r_y = max(20, |r · max(0.2,cos i)|)` mit konfigurierter Inklination i. Die Höhe in Kilometern wird in den Details ausgegeben; sie bestimmt hier nicht den Zeichenradius. Der Ellipsenpunkt `(r_x cos θ, r_y sin θ)` wird mit dem konfigurierten RAAN-Winkel gedreht und auf den Mittelpunkt `(210,210)` verschoben.

`js/cards/satellites.js` zeichnet diese Punkte und die bisherigen Details. Die Positionen sind schematische mittlere Umläufe, keine aus aktuellen TLE-Daten propagierten Bahnen und keine Vorhersage sichtbarer Überflüge. Die Auslagerung verändert weder Konfiguration noch Formeln.

### Sichtbarkeit der Sternbilder

`js/data/constellation-visibility-config.js` enthält die Monatsbereiche aus der bereitgestellten Mitteleuropa-Übersicht. Diese Zeitfenster werden unverändert als Monatsliste und Jahresmatrix dargestellt; sie sind keine ortsgenaue Sichtbarkeitsprognose. Die geografische Blickrichtung wird separat für den gewählten Ort berechnet.

Jedes Sternbild erhält einen ungefähren Mittelpunkt aus den Mittelpunkten seiner Rektaszensions- und Deklinationsausdehnung. Diese Werte sind als J2000-Koordinaten abgelegt. `js/models/constellation-visibility-model.js` präzediert sie mit der üblichen Näherung für die mittlere Äquinoktiallage des Datums. Für die ausgewählte Ortszeit wird die Sternzeit und daraus der Stundenwinkel bestimmt:

`H = LST − α`

Mit geografischer Breite `φ` und Deklination `δ` ergibt sich die geometrische Höhe:

`sin(h) = sin(φ) · sin(δ) + cos(φ) · cos(δ) · cos(H)`

Azimut und Höhe werden anschließend mit der gemeinsamen Horizonttransformation in `js/models/astronomy-coordinates.js` bestimmt. Die Referenzzeit ist 22:00 in der Standardzeit des gewählten Orts und 23:00 während dessen Sommerzeit; der globale Uhrzeitregler wird dafür nicht verwendet. Die App erkennt die Standardzeit über die kleinste der im Januar und Juli gefundenen UTC-Abweichungen.

Positive Höhen werden zusätzlich mit `PLANETENUHR_OBSERVATION_FORMAT.altitudeThumbEstimate` als Daumen-, Finger-, Faust-, Handspannen- oder Ellenhöhe beschrieben. Die Gradzahl bleibt der berechnete Wert; der Vergleich ist eine leicht verständliche Schätzung.

Die Tabellenmittelpunkte sind Näherungen, nicht die Lage jedes Sterns oder die genaue geometrische Mitte der IAU-Fläche. Refraktion, Dämmerungshelligkeit, Sternhelligkeit, Wetter, Gelände und Gebäude bleiben unberücksichtigt. Die Linienfiguren aller 49 Sternbilder werden aus den Stellarium-Modern-Linien und den HIP-Koordinaten des HYG-Katalogs erzeugt. Für die Darstellung wird eine gnomonische Projektion auf den Mittelpunkt der jeweiligen Figur verwendet; Norden liegt oben, Osten links. Die Projektion ändert nicht die berechnete Blickrichtung zum ungefähren Mittelpunkt.

### Planetentänze: heliozentrische und relative Bewegung

`js/models/planet-model.js` berechnet für jeden Zeitpunkt die heliozentrischen ekliptikalen Positionen aus den JPL-Näherungselementen. Für ein ausgewähltes Paar A und B zeichnet `js/cards/planetary-dances.js` diese Positionen in einer komprimierten Draufsicht. Die zweite Ansicht verwendet den Differenzvektor:

`Δr(t) = r_B(t) − r_A(t)`

Die Komponente B wird dabei aus Sicht von A dargestellt und alle zwei Tage abgetastet. Der Regler beginnt am gemeinsamen Dashboard-Datum und reicht für alle Planetenpaare bis zum letzten Zweitages-Schritt des Jahres 2500; das Ende wird passend zum gewählten Startzeitpunkt berechnet. Im heliozentrischen Bild werden historische Verbindungslinien zunächst im Abstand von 15 Tagen gesetzt. Von den jüngsten 200 Linien bleibt dieser Abstand erhalten; davor wird die Auswahl nichtlinear ausgedünnt, bis höchstens 600 Linien gezeichnet werden. Die Ausdünnung reduziert die Dichte mit zunehmendem Alter und erhält auch bei langen Zeitfenstern einen Überblick über den ganzen Verlauf. Bei einem Zeitsprung werden die historischen Linien bis zum neuen Zeitpunkt passend ausgewählt. Die relative Spur zeigt gleitend 16 synodische Perioden rückwärts vom aktuellen Stichprobenpunkt, bei Paaren mit Jupiter oder Saturn 32 Perioden; ältere Umläufe werden nicht weiter angesammelt. Bis zum aktuellen Punkt werden höchstens 3000 Pfadpunkte gerendert; bei langen Fenstern wird gröber abgetastet. Größen und Entfernungen der Planeten sind nicht maßstäblich. Die Relativspur ist weder eine physische Bahn noch eine gravitative Wechselwirkung.

Die Venusblume entsteht aus einer anderen Darstellung: Man verbindet die Richtungen aufeinanderfolgender unterer Konjunktionen von Erde und Venus. Sie ist daher nicht mit der allgemeinen Relativspur in der Kachel gleichzusetzen.

Die vergrößerte Ansicht öffnet die beiden Planetentanz-Grafiken nebeneinander. Sie bleibt live: Der zusätzliche Regler und die Abspielen-Schaltfläche sind mit der Kachel synchronisiert. Auf schmalen Displays werden die Grafiken untereinander angeordnet.

### Dreikörperproblem: geordnete und empfindliche Bahnen

`js/models/three-body-model.js` integriert drei oder vier Körper mit paarweiser Newtonscher Gravitation und dem Velocity-Verlet-Verfahren. Für jedes Körperpaar wird die Beschleunigung aus der relativen Position und der jeweils anderen Masse berechnet:

`a_i = G · Σ(j ≠ i) m_j · (r_j − r_i) / (|r_j − r_i|² + ε²)^(3/2)`

`G` ist im dimensionslosen Modell auf 1 gesetzt. Das kleine `ε` glättet die Kraft nur bei extrem nahen Begegnungen, damit die numerische Beschleunigung endlich bleibt. Deshalb ist die Grafik in Kollisionsnähe qualitativ und nicht als präzise Kollisionsvorhersage zu lesen. Der Positionsursprung liegt im anfänglichen Schwerpunkt; die Geschwindigkeiten werden unverändert übernommen, sodass der Schwerpunkt wandern kann. Zeitpunkt und Massen sind relative Modelleinheiten.

Das Bedienelement „Gesamtimpuls auf null“ ist eine bewusste Aktion. Es zieht die massengewichtete mittlere Geschwindigkeit von allen Körpern ab und hält dadurch den Schwerpunkt an seinem Ausgangspunkt. Beim Ändern eines einzelnen Vektors bleiben die Startgeschwindigkeiten aller übrigen Körper unverändert.

Der Integrator passt den internen Zeitschritt in allen Szenarien automatisch an. Er nimmt höchstens `0,02` der kürzesten geschätzten Paar-Zeitskala aus freiem Fall `√(rᵢⱼ / |aⱼ − aᵢ|)` und Vorbeiflug `rᵢⱼ / |vⱼ − vᵢ|`; zusätzlich ist der Schritt durch das regelmäßige Intervall der gespeicherten Animationsbilder begrenzt. Enge oder schnelle Begegnungen erhalten so mehr Integrationsschritte, während Animation und Slider gleichmäßige Zeitabstände behalten. Die Genauigkeit ist intern festgelegt und wird nicht als Benutzereinstellung angeboten.

`js/cards/three-body-card.js` stellt sechs feste Beispiele dar: die periodische Achterbahn dreier gleicher Massen, das pythagoreische 3:4:5-Problem, ein hierarchisches System mit schwerem Zentralkörper, eine nahe Begegnung, zwei Läufe mit einer um 0,01 geänderten relativen Anfangsgeschwindigkeit sowie Trisolaris. Alle Szenarien außer Trisolaris integrieren drei wechselwirkende Körper. Trisolaris integriert vier Körper vollständig: drei Sterne und einen leichten Planeten. Die Sternkonfiguration beginnt als enges Paar mit einem entfernten dritten Stern; dessen Annäherung stört die anfänglich geordnete Bewegung. Das ist eine für die Illustration gewählte Konfiguration und keine Rekonstruktion des fiktiven Systems oder Zeitablaufs aus Liu Cixins Roman.

Alle Bahnen werden beim Szenariowechsel numerisch vorab berechnet und danach nur bis zur Reglerposition gezeichnet. Die Darstellung begrenzt die gezeichneten Spurpunkte, während die Positionen aller Integrationsschritte für Regler und Animation erhalten bleiben. Körpergrößen, Farben und Abstände sind nicht maßstäblich.

Der sichtbare Ausschnitt richtet seinen Zoom nach der größten aktuellen Koordinate der Körper aus. Entfernen sie sich, zoomt die Ansicht heraus, damit sie sichtbar bleiben. Die Kamera behandelt einen Körper erst dann als entkommen, wenn er mindestens um den Faktor 8 weiter als die übrige Gruppe entfernt ist, mehr als das Dreifache des Grundradius erreicht und bis zum Ende der vorberechneten Bahn getrennt bleibt. Dann zentriert sich der Ausschnitt weich auf den massengewichteten Schwerpunkt der verbleibenden Körper und zoomt auf deren Ausdehnung. Ein vorübergehender Vorbeiflug reicht nicht. Ältere Spurabschnitte außerhalb des neuen Ausschnitts werden abgeschnitten. Bei Vergleichsläufen wird nur dann gemeinsam fokussiert, wenn beide Läufe denselben entkommenen Körper zeigen.

Die vergrößerte Ansicht bleibt ebenfalls live und zeigt die aktuell sichtbaren Bahnen nebeneinander. Beim empfindlichen Start erscheinen der ursprüngliche und der leicht veränderte Lauf gemeinsam. Der vergrößerte Regler und die Wiedergabe bleiben mit der Kachel synchron.

Jedes Szenario kann um bis zu drei frei wählbare Störkörper ergänzt werden: Mond (Modellmasse 0,08), Erde (0,45) und Jupiter (1,6). Diese Namen stehen für illustrative Massenklassen, keine realen Größenverhältnisse. „Zufällig hinzufügen“ wählt eine Startposition im sichtbaren Modellbereich und setzt den Körper zunächst auf eine tangentiale Anfangsgeschwindigkeit. Die Körper lassen sich in der Grafik per Maus oder Touch verschieben; beim Loslassen wird die Bahn mit den geänderten Anfangsbedingungen neu integriert. Die Änderungen bleiben beim Wechsel zwischen Szenarien in der laufenden Sitzung erhalten. „Störkörper entfernen“ setzt das gewählte Szenario auf seine ursprünglichen Körper zurück. Das Modell nimmt bis zu acht Körper auf.
