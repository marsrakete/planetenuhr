# Planetenuhr

Planetenuhr ist ein statisches Astronomie-Dashboard. Ein Webserver liefert die Anwendung ohne Build-Schritt aus. Sie kombiniert Zeit, Sonnensystem, Mond, Sichtbarkeit, Kalender und mehrere erklärende Himmelskarten auf einer Seite.

## Weitere Dokumentation

- [TECHNIK.md](TECHNIK.md): Projektstruktur, Architektur, Code-Stil, Start, Build, Kalenderpflege und Konfiguration.
- [BERECHNUNGEN.md](BERECHNUNGEN.md): Formeln, Rechenmodelle, mathematische Erläuterungen und fachliche Quellen.
- [Archivierter Modularisierungsplan](Archiv/MODULARISIERUNGSPLAN.md): abgeschlossener schrittweiser Umbau mit Zuständigkeiten und Prüfungen.

## Neue Astronomie-Kacheln

**Erde & Mond** zeigt eine Erdkugel mit vereinfachten Kontinenten und einen weißgrauen Mond mit dezenten Kratern. Die beschleunigte Umlaufskizze ist eine Seitenansicht: Das Sonnenlicht kommt von links, daher bleibt in dieser Ansicht die linke Mondhälfte beleuchtet. Eine Oberflächenmarkierung dreht sich einmal pro Umlauf und bleibt zur Erde gerichtet; so wird die gebundene Rotation des Mondes sichtbar. Die größere Mondphasenansicht darunter folgt weiterhin dem gewählten Datum. Größen und Umlauf sind schematisch.

**Meteorströme** beschriftet die Aktivitätsbögen im Jahreskreis mit den Namen der Ströme. Farbige Verbindungslinien führen zu den jeweiligen Maximum-Markierungen; die Namen folgen der gewählten Sprache und bleiben auch auf kleinen Bildschirmen lesbar.

**Planeten über dem Horizont** zeigt die sieben anderen Planeten in einem Panorama von Norden über Osten, Süden und Westen zurück nach Norden. Negative Höhen liegen im schattierten Bereich unter dem Horizont. Alle Markierungen tragen direkt den lokalisierten Planetennamen, auch unter dem Horizont. Bei engen Gruppen werden die Namen versetzt, ohne Verbindungslinien; der ausgewählte Planet bleibt hervorgehoben. Der Zeitregler erkundet ±12 Stunden relativ zum ausgewählten Dashboard-Zeitpunkt und verändert nur diese Kachel. Datum und Uhrzeit werden in der Zeitzone des gewählten Ortes angezeigt. „Ausgewählte Zeit“ setzt den lokalen Versatz zurück.

Im Reiter **Berechnung** zeigen zwei Skizzen die Höhe des ausgewählten Planeten und der Sonne. Die Formel setzt die Werte für den gewählten Standort und die angezeigte Beobachtungszeit ein.

Der Himmel über der Horizontlinie wird passend zu Tag, Morgen-/Abenddämmerung oder Nacht eingefärbt. Ein Zeitband zeigt den lokalen Kalendertag, die erkundete Uhrzeit sowie Sonnenauf- und -untergang. Auch Zeitumstellungen, Polartag und Polarnacht werden berücksichtigt. Bei Polarnacht kann dennoch Dämmerung vorkommen. Ein dunkler Hintergrund bedeutet dunklen Himmel, keine garantierte Sichtbarkeit bei jedem Wetter.

**Heute faszinierend** steht als erste Kachel über die gesamte Breite. Sie folgt Datum und Ort der globalen Steuerung und nennt das ausgewählte Datum ausdrücklich. Bis zu fünf Hinweise bündeln Kalenderereignisse, beobachtbare Planeten, enge Begegnungen, Meteorströme und die Mondphase. Seltene Ereignisse haben Vorrang; an ruhigen Tagen gibt es weniger Hinweise. Kleine SVG-Miniaturen machen die Themen erkennbar; die Mondminiatur folgt der Phase am ausgewählten Datum. Planeten-, Erd- und Mondgrafiken sind zentrale SVG-Komponenten. „Sonnensystem“ zeigt ausschließlich die acht Planeten, mit entzerrten schematischen Bahnabständen und datumsabhängigen Richtungen; „Erde & Mond“ und die Tagesübersicht verwenden zusätzlich den detaillierten Mond. Jeder Eintrag führt ohne Neuladen zur passenden Detailkachel. Alle Zeiten beziehen sich auf den gewählten Ort und den gesamten lokalen Kalendertag. Sonnenauf- und -untergang stehen darunter.

#### Auswahlregeln und Genauigkeit

Die Auswahl ist auf höchstens fünf Hinweise begrenzt. Kalenderereignisse haben Vorrang vor routinemäßigen Beobachtungstipps; pro Thema gelten zusätzliche Grenzen. Die Kachel zeigt keine künstlich ergänzten Hinweise, wenn an einem Datum weniger passende Ereignisse vorliegen.

Planetentipps werden aus Stichproben im Abstand von 20 Minuten ermittelt. Ein Planet muss dabei mindestens 10° über dem Horizont stehen, während die Sonne höchstens 6° unter dem Horizont steht; mindestens zwei passende Stichproben sind erforderlich. Die höchste passende Position liefert die ungefähre Beobachtungszeit. Wetter, freie Sicht, Gelände und tatsächliche Erkennbarkeit werden nicht modelliert.

Kalenderhinweise bleiben unabhängig von den Filtern der Kalenderkachel. Finsternisse übernehmen deren örtliche Sichtbarkeitseinstufung; regionale Näherungen sind gekennzeichnet. Ein passendes berechnetes Begegnungsminimum wird mit einem Kalendereintrag zusammengeführt, wenn beide höchstens zwei Tage auseinanderliegen. Planetenbegegnungen können bis zu 30 Tage voraus erscheinen.

Meteorhinweise verwenden konfigurierte Aktivitätsperioden und jährliche Richtdaten der Maxima. Datierte Kalender-Maxima haben Vorrang; während einer aktiven Periode ist ein Platz für den höchstbewerteten Strom reserviert. Das ist kein Nachweis, dass der Radiant am gewählten Ort sichtbar ist. Helles Mondlicht ergänzt eine Warnung, blendet den Hinweis aber nicht aus. Voll- und Neumondhinweise beruhen auf einer Näherung um die Mitte des lokalen Tages, nicht auf einer exakten Ereigniszeit.

Die Tagesdaten werden nach lokalem Kalendertag, Ort und Sprache zwischengespeichert. Zeitumstellungen sowie Polartag und Polarnacht folgen dem Sonnenmodell der Horizontkachel. Außerhalb des unterstützten Planetenmodellbereichs von 1800 bis 2050 entfallen Planeten-Beobachtungstipps und Begegnungsprognosen.

**Mit dem Licht durchs Sonnensystem** berechnet die einfache Lichtlaufzeit von der Sonne zur Position eines der acht Planeten oder zu Voyager 1 am ausgewählten Datum. Für Voyager 1 wird der Sonnenabstand anhand lokal gespeicherter NASA-Stützwerte linear angenähert; die Kachel kennzeichnet die Näherung. Sie gilt für fünf Jahre vor und nach dem Stützzeitpunkt. Der Regler beginnt bei 0 und lässt sich jederzeit manuell verschieben. Eine laufende Reise geht ab der gewählten Stelle in Echtzeit weiter; vor dem Start bestimmt der Regler die Startposition. „Lichtreise starten“ bewegt ihn in Echtzeit: Eine echte Sekunde entspricht einer Reisesekunde. Verzögerte Updates im Hintergrund werden nachgeholt. „Zurücksetzen“, ein anderes Ziel oder ein anderes Datum setzen die Reise auf 0 zurück.

Die Rechenmodelle, Konstanten und Näherungen stehen in [BERECHNUNGEN.md](BERECHNUNGEN.md).

**Milchstraße** zeigt eine Chandra-Künstlerdarstellung mit gestrichelten Umrissen der aktualisierten Positionen zweier äußerer Spiralarme sowie eine schematische Himmelskuppel. Ihr Außenkreis ist der Horizont, die Mitte der Zenit. Der sichtbare Abschnitt des Milchstraßenbands richtet sich nach dem ausgewählten Zeitpunkt und Ort; die Sonnenhöhe dimmt es bei Tageslicht und Dämmerung. Interaktive Markierungen führen zu Erläuterungen über galaktisches Zentrum, frühere Schätzung und neue Messung. Die ?-Hilfe ordnet die Lage unseres Sonnensystems in der Orion-Spur ein. Die Messungen betreffen eine bestimmte Blickrichtung und sind keine vollständige Neuvermessung der Galaxis. Bildnachweis: NASA/CXC/SAO/M. Weiss; Quellen und Näherungen stehen in der Kachelhilfe und in [BERECHNUNGEN.md](BERECHNUNGEN.md).

**Himmelswissen** zeigt 100 kurze Eselsbrücken, Merksätze und Fakten über das Sonnensystem, Sterne, extreme Objekte, Materialien und die Suche nach Leben im All. Sechs miteinander verknüpfte Einträge erklären Drake-Gleichung, Fermi-Paradoxon, Dunkler Wald, SETI, die Reichweite unserer Radiosignale und das Wow!-Signal. Grafiken, Quellen und sichtbare Hinweise unterscheiden Messwerte, Beispielannahmen und Spekulation. Drake erläutert alle sieben Faktoren; „Weiterlesen“ führt direkt zu verwandten Einträgen. Zwei verknüpfte Grafiken vergleichen den Sonnenabstand im Januar und Juli und zeigen den Effekt der Erdachsenneigung auf die Jahreszeiten. Weitere SVG-Grafiken zeigen Materialstrukturen, Meteorströme, die scheinbare Mondgröße und Sonnenzeiten. Vier weitere Artikel erklären Quasare, Magnetare, Braune Zwerge und vagabundierende Planeten mit eigenen Grafiken und Quellen von NASA, Chandra und der kanadischen Weltraumagentur. Weitere 16 Artikel ergänzen Doppelsterne, Massentransfer, Novae, kompakte Paare, Blazare, Hypergeschwindigkeitssterne sowie Exoplanetensuche, bewohnbare Zonen, Gezeiten, gebundene Mondrotation, Sternentstehung, planetarische Nebel, Sternhaufen, Polarlichter, Planetenringe und Sonnenfinsternisse. Auch sie besitzen eigene Erklärgrafiken und Quellen sowie vollständige deutsche, englische und französische Fassungen. Die gemeinsame Lesereihenfolge für App und Bücher steht in readingOrder in js/data/mnemonics-config.js. Sie führt von Sternschnuppen und Himmelsbeobachtung über Planeten, Mond, Licht und Anziehung zu Sternen, kosmischen Materialien, dem Universum und der Suche nach Leben. Beim Laden beginnt sie mit „Was genau ist eine Sternschnuppe?“. Beide Buttons führen im Kreis durch alle Einträge: „Vorheriger“ springt vom ersten zum letzten, „Nächster“ vom letzten zum ersten. Es gibt keinen automatischen Wechsel. Fremdsprachige Originale bilden eigene Einträge mit übersetztem Untertitel in den anderen App-Sprachen. Erklärungen, Quellen, Bildunterschriften und regionale Hinweise stehen direkt dabei. Acht weitere Einträge behandeln Hubble-Konstante, Hubble-Spannung, Rotverschiebung, Weltalter, kosmische Geschichte, dunkle Materie, dunkle Energie und Gravitationslinsen. Alle 100 Einträge besitzen zwei bis drei passende Weiterlesen-Ziele. Zwei Physik-Einträge erklären die Gravitationskonstante G und vergleichen die Gewichtskraft sowie die theoretische Waagenanzeige für 70 kg Masse auf Erde, Mond, Mars, Jupiter und Sonne.

Das A5-Buch gibt es auf der [Downloadseite mit Leseproben](https://marsrakete.github.io/planetenuhr/books/) auf [Deutsch](https://marsrakete.github.io/planetenuhr/books/himmelswissen-de.pdf), [Englisch](https://marsrakete.github.io/planetenuhr/books/himmelswissen-en.pdf) und [Französisch](https://marsrakete.github.io/planetenuhr/books/himmelswissen-fr.pdf) abrufbar. Die Beiträge folgen der Reihenfolge in der App. Inhaltsverzeichnis, Seitenverweise und Quellen sind anklickbar.

Die neun Mondthemen im Himmelswissen verwenden die gemeinsame geografische Grundlage in js/data/lunar-knowledge-config.js. Die Texte stehen in js/data/lunar-knowledge-texts.js, Projektion und Registrierung in js/shared/lunar-knowledge.js. Karten zeigen Norden oben und Mondosten rechts, ohne Libration. Positionen folgen NASA/LRO. Die Vorderseite verwendet den vorhandenen SVG-Mond aus templates/celestial-bodies.html mit dem gemeinsamen Body-Renderer. Auch die Rückseite nutzt eine eigene SVG-Vorlage mit 420 geografisch verorteten Kratern. Ränder und Schattierung sind stilisiert; Markierungen sind vergrößert. Die Legenden sind als zweispaltige Auswahlkarten gestaltet, die Prozesse für Wasser, Sauerstoff und Helium-3 als illustrierte Abläufe. Die App erlaubt Ortsauswahl per Touch und Tastatur. Alle Legenden bleiben im PDF sichtbar.

Copyright-Inhaber, E-Mail-Adresse, Website und Ko-Fi-Link für die drei PDFs und die Downloadseite stehen in `config/impressum.json`. Der Buch-Build ergänzt das Jahr automatisch und erzeugt den QR-Code aus der Website-Adresse.

Der Buch-Build benötigt Poppler mit `pdftoppm` im Suchpfad. Für einen lokalen Buch-Build nach `npm ci` zuerst `npx playwright install chromium --only-shell` und dann `npm run build:book` ausführen. Die PDFs, die dreisprachige Downloadseite, die Vorschauen aus den PDFs und das eigene OG-Bild entstehen unter `books/` und werden nicht eingecheckt. Der Pages-Workflow erzeugt sie vor jeder Veröffentlichung neu.

**Sichtbarkeit der Sternbilder** zeigt die Monatsbereiche der bereitgestellten Mitteleuropa-Übersicht als Monatsliste oder Jahresmatrix. In der Monatsliste ergänzen Kompass und Höhe die Richtung des ungefähren Sternbildmittelpunkts am gewählten Ort um 22 Uhr Normalzeit beziehungsweise 23 Uhr Sommerzeit. Alle 49 Sternbilder haben eine Miniatur und eine größere Linienzeichnung nach Stellarium Modern; ein Klick öffnet die Details.

**Sichtbarkeit der Sternbilder** zeigt die Monatsbereiche der bereitgestellten Mitteleuropa-Übersicht als Monatsliste oder Jahresmatrix. In der Monatsliste ergänzen Kompass und Höhe die Richtung des ungefähren Sternbildmittelpunkts am gewählten Ort um 22 Uhr Normalzeit beziehungsweise 23 Uhr Sommerzeit. Ein Klick öffnet eine größere Linienzeichnung, sofern sie bereits in der App hinterlegt ist.

**Raumfahrtmissionen** vereint IDEFIX / MMX, BepiColombo, Hera, Europa Clipper, Juice, Psyche, ESCAPADE und Dragonfly. Die Missionsreiter zeigen bestätigte und geplante Etappen mit offiziellen Missionsseiten und verfügbaren externen Trackern. Die Bahnansicht für IDEFIX zeigt Sonne, Erde, Mars und die Reise von MMX mit dem Rover als Pixelspur. Phobos ist separat vergrößert dargestellt. Regler und Tages-, Monats- und Jahresschritte erkunden den Missionsplan bis 2031. Die Markierung verwendet eine JAXA/JPL-Bahnvorhersage bis Ende 2028. Spätere Zielmarkierungen sind als Planung gekennzeichnet. Der URL-Parameter `?card=idefix` führt direkt zur Missionskachel.

Alle Reiter haben einen eigenen Zeitregler mit Wiedergabe. Missionen mit Bahndaten übernehmen Änderungen am globalen Datum und springen über den globalen Button „Heute“ zurück auf heute. Bei fehlender Abdeckung zeigt die Ansicht einen Hinweis. Dragonfly bleibt beim Regler für die Landephasen. BepiColombo verwendet die operative MPO-Bahnlösung von ESA SPICE. Die Reiseansichten von Hera, Europa Clipper, Juice und Psyche verwenden gespeicherte NASA/JPL-Horizons-Vektoren. Die gesamte Route ist dezent sichtbar. Die hervorgehobene Spur reicht bis zum gewählten Zeitpunkt, wobei vorausberechnete Abschnitte gestrichelt sind. Zielnahe Ansichten verwenden dichter abgetastete Daten. Mio erscheint ab der geplanten Trennung mit einer eigenen ESA-SPICE-Bahn. Die Ansichten nennen Quelle, Abdeckung, zeitlichen Abstand der Stützpunkte und Stand der Bahnlösung. Zwischen Stützpunkten werden Positionen linear interpoliert. Der Dragonfly-Regler zeigt die geplanten Landephasen anhand eines Schemas nach NASA / Johns Hopkins APL. Die Horizons- und Mio-Daten lassen sich mit `node scripts/update-space-mission-trajectories.js` aktualisieren. Den MPO-Import beschreibt die Datendokumentation.

Die Nahansichten zeigen MPO und Mio in Draufsicht um Merkur, Hera bei Didymos, Europa Clipper beim Erdvorbeiflug und Psyche beim Marsvorbeiflug und ESCAPADE bei beiden Erdvorbeiflügen und den ersten Marsumläufen. Blue und Gold teilen sich einen Zeitregler. [Berechnungen und Datenabdeckung](BERECHNUNGEN.md#raumfahrtmissionen)

Im Reiter **„Äußeres Sonnensystem“** sind Voyager 1 und 2, Pioneer 10 und 11 sowie New Horizons auswählbar. Nahansichten in 2D und 3D zeigen die Planetenbegegnungen von Voyager und Pioneer sowie die Vorbeiflüge von New Horizons an Pluto und Arrokoth. Beim Vorbeiflug wird die Wiedergabe langsamer. Die Bahndaten stammen aus lokal gespeicherten JPL-Horizons-Vektoren. Das ?-Popup zeigt die Pioneer-Plakette und die Arrokoth-Aufnahme. [NASA Ames · Pioneer-Plakette](https://science.nasa.gov/resource/pioneer-plaque/) · [IAU · Arrokoth-Aufnahme](https://commons.wikimedia.org/wiki/File:Composite_Image_of_Arrokoth_(ann19067a).jpg)

**Raketenstarts** zeigt die gemeldeten Starts der kommenden sieben Tage auf einer Weltkarte mit verknüpfter Startleiste. Der Countdown läuft nach der aktuellen Zeit. Wenn Angaben zur Erststufe vorliegen, zeigt die ausgewählte Mission deren Flugnummer und geplantes Landeziel. Die Detailkarte verwendet veröffentlichte Koordinaten fester Landeorte. Landeschiffe werden mit Namen angezeigt, wenn dieser vorliegt. Der [GitHub-Actions-Workflow „Publish Planetenuhr“](.github/workflows/planetenuhr-pages.yml) ruft die Startdaten täglich um 06:07, 14:07 und 22:07 Uhr Berliner Zeit ab und veröffentlicht den Wochen-Feed bei GitHub Pages. Die Kachel lädt den Feed vom selben Server und zeigt den Zeitpunkt des letzten erfolgreichen Abrufs an. [Launch Library 2 · The Space Devs](https://thespacedevs.com/llapi) · [Natural Earth](https://www.naturalearthdata.com/)

**Fiktive Raumfahrtmissionen** erzählt vier Reisen mit eigenen SVG-Animationen. „Schritte auf dem Mond“ führt vom Erdstart über die Mondlandung, Fußspuren und den Mondpanzer zurück zur Erde. „2001: Odyssee im Weltraum“ beginnt an der Raumstation V, führt zur Mondlandung auf der Clavius-Basis und folgt der Discovery One zum Jupiter. „Interstellar“ führt von Millers Planet und den beiden Uhren über Manns Eisplaneten und Gargantua zur Cooper Station und zu Brands Lager. „Project Hail Mary“ zeigt die Begegnung mit Rocky, den Atmosphärenflug bei Adrian und die Umkehr nach der Trennung. Jede Mission hat einen eigenen Zeitregler und anklickbare Missionsschritte. Die Datumsangaben sind für die Kachel festgelegt, die Flugbahnen sind schematisch. Die Werkquellen stehen im ?-Popup.

**Planetentänze** lässt Planetenpaare auf ihren heliozentrischen Bahnen laufen und zeichnet zusätzlich die Relativspur der zweiten Welt aus Sicht der ersten. Der Zeitregler folgt einer Zweitages-Auflösung; die Venusblume wird im ?-Popup als verwandte, aber eigenständige Konstruktion erklärt.

## Zentrale Bedienung

Das Dashboard startet mit **Alle Kacheln**, damit beim ersten Besuch die ganze Sammlung sichtbar ist. Die Themenleiste gruppiert Kacheln unter Übersicht, Himmel, Sonnensystem, Raumfahrt und Kalender. Auf großen Bildschirmen sind die Themen in die oben fixierte Zeit-Leiste integriert. Auf dem Handy stehen sie als horizontal wischbare Leiste direkt darunter. Das aktive Thema ist blau hervorgehoben und wird bei der Auswahl horizontal ins Sichtfeld gerückt. Die mobile Themenleiste scrollt mit der Seite nach oben aus dem Bild; die Zeitsteuerung bleibt erreichbar.

Der Datumsbereich bleibt bestehen; sein bisheriger „Zeitraffer“ heißt jetzt **„Tag-Zeitraffer“**. Direkt darunter steuert ein kompakter 24-Stunden-Regler die Ortszeit des gewählten Standorts. **„Jetzt“** setzt nur die Uhrzeit auf die aktuelle volle Ortsstunde und behält das Datum bei. Der Stunden-Zeitraffer läuft mit einer Stunde pro Sekunde und schiebt das Datum bei Mitternacht weiter. Tag- und Stunden-Zeitraffer können nicht gleichzeitig laufen: Beim Start des einen stoppt der andere.

Die App startet mit Version **1.0**. Im Einstellungsmenü der Datumsleiste steht die laufende Version mit „Nach Updates suchen“. Die App prüft außerdem beim Start und bei Rückkehr zur Seite auf eine neue Version. Wenn eine andere Serverversion bereitsteht, erscheint im Einstellungsmenü direkt neben „Nach Updates suchen“ der Button „Jetzt aktualisieren“ mit einem Versionshinweis. Auf schmalen Displays darf er darunter umbrechen. Erst dieser Klick lädt die neue Version; Datum, Ort, Sprache und Kachel-Link bleiben erhalten. Eine fehlgeschlagene automatische Prüfung unterbricht die App nicht.

- Die Datums- und Ortssteuerung sitzt als Overlay oben auf der Seite.
- Das gewählte Datum steuert mehrere Kacheln gleichzeitig, unter anderem:
  - Sonnensystem
  - Kleinkörper
  - Mondknoten & Finsternis-Saison
  - Planetenkonjunktionen
  - Sternbild des Monats
  - Jahresuhr der Sternbilder
  - Sichtbarkeit der Sternbilder
  - Jahreszeiten
  - Retrograd-Phasen
  - Merkur- und Venus-Phasen
  - Satelliten
  - Erde & Mond
  - Himmelskalender
- Die Ortsauswahl beeinflusst vor allem Licht-, Sichtbarkeits- und Nachtkarten.
- Viele Kacheln besitzen ein `?`-Popup mit kurzer Erklärung, Formeln und Quellenlinks.

## URL-Parameter

Die Seite unterstützt Deep-Links für Datum, Ort, Sprache und eine direkte Ziel-Kachel:

```text
?date=20260812&place=Madrid&lang=de&card=moon_nodes
```

- `date` akzeptiert `YYYYMMDD`, `YYYY-MM-DD` oder `YYYY.MM.DD`
- `place` akzeptiert den Städtenamen oder den internen Orts-Schlüssel
- `lang` unterstützt aktuell `de`, `en` und `fr`
- `topic` öffnet ein Thema (`sky`, `solar_system`, `spaceflight`, `calendar`) oder alle Kacheln (`all`)
- `card` springt direkt zu einer Kachel über ihren internen Schlüssel, zum Beispiel:
  - `solar_system`
  - `moon_nodes`
  - `sky_calendar`
  - `earth_moon`
  - `small_bodies`

Kachel-Links blenden ihre Zielkachel bei Bedarf über das passende Thema ein.

## Kacheln im Überblick

### Zeit & Steuerung

- `Datum & Ort`\
  zentrale Datumsnavigation mit Slider, Sprungschritten und Stadtwahl
- `Aktuelle Zeit`\
  Uhrzeit, Datum, Stoppuhr, Countdown und Anzeigeeinstellungen

### Sonnensystem & Himmelsmechanik

- `Sonnensystem`\
  heliozentrische Übersicht der Planetenpositionen, radial komprimiert
- `Kleinkörper`\
  Kometenbahnen sowie schematischer Asteroiden- und Kuipergürtel
- `Raumsonden`\
  stilisierte heliozentrische Positionen wichtiger Missionen
- `Planetenkonjunktionen`\
  Zeitachse enger planetarer Begegnungen aus Erdperspektive (vollständiger Winkelabstand bis 4,5°; ±60 Tage)
- `Retrograd-Phasen`\
  scheinbare Bewegungsbahnen mit Schleife/S-Kurve, Stationen und Bewegungsrichtung
- `Merkur- & Venus-Phasen`\
  Beleuchtung, Elongation und Morgen-/Abenderscheinung
- `ISS & helle Satelliten`\
  schematische niedrige Erdorbits ausgewählter Raumfahrzeuge
- `Polarlicht-Chance Deutschland`\
  Live-Einschätzung für heute auf Basis externer Space-Weather-Daten

### Meteorströme, Sternbilder, Jahreslauf

- `Meteorströme`\
  Jahresring für Aktivitätsfenster wichtiger Ströme
- `Radianten`\
  scheinbare Ursprungsrichtungen aktiver oder kommender Meteorströme
- `Sternbild des Monats`\
  saisonal passendes Sternbild mit Linienfigur und Sternnamen
- `Jahresuhr der Sternbilder`\
  Monatskreis mit vergrößerten Sternbild-Minis und Jahresmarker
- `Sichtbarkeit der Sternbilder`\
  Monatsliste und Jahresmatrix mit Richtungs- und Höhenangabe für den gewählten Ort
- `Sichtbarkeit der Sternbilder`\
  Monatsliste und Jahresmatrix mit Richtungs- und Höhenangabe für den gewählten Ort
- `Jahreszeiten`\
  Draufsicht auf die Erdbahn plus Seitenansicht für Achsneigung und Sonnenstand

### Mond, Erde, Planetenmonde

- `Mondknoten & Finsternis-Saison`\
  erklärt Knotenlage, Saisonfenster und aktuelle Finsternis-Geometrie
- `Jupiters Monde`\
  schematische Darstellung ausgewählter Jupitermonde
- `Planetensysteme`\
  ausgewählte Monde von Mars, Saturn, Uranus und Neptun
- `Erde & Mond`\
  Mondphase, nächster Vollmond, Finsternis-Geometrie sowie Tageslichtdaten für den gewählten Ort

### Sichtbarkeit & Kalender

- `Sichtbarkeit heute`\
  grobe Planeten-Sichtbarkeit aus Elongation und Nachtfenster
- `Himmelskalender`\
  filterbare Ereignisliste für Finsternisse, Meteorströme, Mond-, Planeten- und Jahreszeiten-Ereignisse
- `Bluesky-Feed`\
  neuester Bildbeitrag konfigurierbarer Accounts nach Freigabe

## Sprachen

Unterstützt werden aktuell:

- Englisch `en`
- Deutsch `de`
- Französisch `fr`

Die Sprache wird aus `navigator.language` abgeleitet. Nicht unterstützte Sprachen fallen auf Englisch zurück.

Bei Grafiken mit kleinen Beschriftungen öffnet **„Grafik vergrößern“** eine lesbare Detailansicht. Darin kannst du seitlich sowie nach oben und unten verschieben. Die Ansicht zeigt ein Standbild der aktuellen Grafik.

## Grenzen und Genauigkeit

Planetenuhr ist ein anschauliches Astronomie-Dashboard mit vereinfachten numerischen Modellen. Die Stärke der App liegt in der Verbindung aus Übersicht, Anschaulichkeit und sofort nutzbarer Himmelsmechanik auf einer Seite.

### Was die App näherungsweise zeigt

- relative Planetenstellungen im Sonnensystem
- geozentrische Effekte wie Elongation, Phasen und retrograde Schleifen
- Tageslicht- und Dämmerungszeiten für den gewählten Ort
- Mondphase, Mondknoten, Finsternis-Saisons und Jahreszeiten

### Was vereinfacht oder schematisch bleibt

- Kleinkörperbahnen, Raumsondenpfade und einige Mondsysteme sind stilisiert.
- Sichtbarkeits-Einschätzungen sind heuristisch und berücksichtigen Horizont, Atmosphäre und Wetter nicht vollständig.
- Die Horizontkarte zeigt geometrische Planetenpositionen; Tageslicht und Gelände können die Beobachtung verhindern.
- Die verwendeten JPL-Bahnelemente gelten für 1800–2050; außerhalb dieses Bereichs werden sie extrapoliert und mit einem Hinweis versehen.
- Die Lichtreise hält das Ziel an seiner berechneten Position fest; die Bewegung während des Lichtflugs wird nicht nachgeführt.
- Finsternis- und Kalenderdarstellungen dienen als kuratierte oder angenäherte Orientierung. Kalenderdaten müssen regelmäßig gepflegt werden.
- Satellitenpositionen werden nicht live aus TLEs berechnet. Die Polarlicht-Kachel ist eine kompakte Überblicksansicht.

### Für genaue Beobachtungsplanung

Für Teleskop-Ausrichtung oder exakte Ereigniszeiten sollten zusätzlich spezialisierte Ephemeriden und Quellen wie NASA / JPL (insbesondere JPL Horizons), IMCCE, In-The-Sky.org, timeanddate.com oder Planetariumsprogramme genutzt werden.

Die einzelnen Rechenwege und ihre Einschränkungen erläutert [BERECHNUNGEN.md](BERECHNUNGEN.md).

## Quellen fuer Himmelskalender und Finsternis-Logik

Dieser Abschnitt beschreibt den aktuellen Stand der Datenquellen fuer den Himmelskalender und fuer die Finsternis-Kacheln.

### Dateien und Aufgaben

- `js/data/calendar-events.js`\
  handgepflegte Basis-Eintraege, vor allem fuer 2026 und 2027. Bei Zeiträumen ist `date` der erste Tag und `endDate` der letzte eingeschlossene Tag.
- `js/data/eclipse-calendar-config.js`\
  gemeinsame Finsternis-Datenbasis und lokalisierte Kalender-Erweiterung bis Dezember 2040
- `js/data/extended-calendar-config.js`\
  wiederkehrende Kalender-Ereignisse bis Dezember 2040 fuer Meteorstroeme, Mond, Planeten und Jahreszeiten
- `js/data/eclipse-visibility-config.js`\
  kuratierte Stadt-Zuordnungen fuer wichtige Finsternisse
- `js/data/locations-config.js`\
  Ortsliste fuer die ortsabhaengige Stufe-1-Logik

### Quellen fuer den Himmelskalender

- Finsternisse allgemein\
  NASA Eclipse Web Site\
  https://eclipse.gsfc.nasa.gov/eclipse.html

- Verwendete NASA-Tabellen fuer die Erweiterung bis 2040\
  Solar Eclipses 2021-2030\
  https://eclipse.gsfc.nasa.gov/SEdecade/SEdecade2021.html\
  Solar Eclipses 2031-2040\
  https://eclipse.gsfc.nasa.gov/SEdecade/SEdecade2031.html\
  Lunar Eclipses 2021-2030\
  https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html\
  Lunar Eclipses 2031-2040\
  https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2031.html

- Meteorstroeme\
  International Meteor Organization\
  https://www.imo.net/calendar/

- Jahreszeitenpunkte\
  timeanddate.com\
  https://www.timeanddate.com/calendar/seasons.html

- Planetenereignisse, Konjunktionen, Oppositionen, Elongationen\
  In-The-Sky.org\
  https://in-the-sky.org/newscal.php

- Mondnähe, Mondferne, Supermond-Hinweise\
  timeanddate.com\
  https://www.timeanddate.com/

Die App-Texte fassen diese Quellen beobachtungsorientiert zusammen und bewerten grob für Europa beziehungsweise Deutschland.

### Wie der Himmelskalender daraus aufgebaut wird

Der Himmelskalender besteht aus zwei Schichten:

1. `js/data/calendar-events.js` mit kuratierten Einzelereignissen
2. generatorbasierten Erweiterungen aus `js/data/eclipse-calendar-config.js` und `js/data/extended-calendar-config.js`

Ab dem Zeitraum 2028 bis 2040 werden insbesondere diese wiederkehrenden Kategorien generatorbasiert gepflegt:

- `eclipse`
- `meteor`
- `planet`
- `moon`
- `season`

Dabei gilt:

- Finsternisse werden aus den NASA-decade-tables uebernommen und lokalisiert.
- Meteorstroeme werden aus `js/data/phenomena-config.js` pro Jahr zum Peak-Datum erzeugt.
- Jahreszeiten werden als wiederkehrende Kalendertermine gepflegt.
- Erde im `Perihel` und `Aphel` werden als wiederkehrende Planeten-Termine gepflegt.
- Mondtermine fuer `Perigaeum` und `Apogaeum` werden als repraesentative Quartalstermine aus einem angenaeherten anomalistischen Zyklus erzeugt.

### Quellen und Logik fuer die Finsternis-Kacheln

Die App verwendet fuer Finsternisse zwei unterschiedliche Ebenen:

- `didaktische Geometrie` in den Kacheln `Mondknoten & Finsternis-Saison` und `Finsternis-Geometrie`
- `kalender- und ortsbezogene Ereignislogik` fuer Datum und Standort

#### 1. Didaktische Finsternis-Geometrie

Diese Kacheln nutzen keine vollstaendige NASA- oder JPL-Ephemeride, sondern erklaerende Naeherungen aus den internen Berechnungen in `index.html`:

- synodischer Monat fuer die Mondphase
- drakonitischer Monat fuer Knotennaehe
- angenaeherter Finsternis-Saison-Zyklus von rund `173.31 d`

Diese Logik erklaert:

- warum Finsternisse nur nahe Mondknoten moeglich sind
- warum sie saisonal gehaeuft auftreten
- ob am gewaehlten Datum eher Sonnen- oder Mondfinsternis-Geometrie vorliegt

#### 2. Ortsabhaengige Finsternis-Logik Stufe 1

Die ortsabhaengige Logik ist bewusst einfach gehalten und noch keine exakte lokale Sichtbarkeitsrechnung.

Quellenbasis:

- kuratierte Stadt-Zuordnungen in `js/data/eclipse-visibility-config.js`
- NASA-Sichtbarkeitsregionen aus den decade tables in `js/data/eclipse-calendar-config.js`

Vorgehen:

1. Wenn fuer ein Finsternisdatum eine Stadt direkt hinterlegt ist, nutzt die App diese kuratierte Aussage.
2. Wenn keine Stadt direkt hinterlegt ist, prueft die App grobe Weltregionen wie `Europe`, `Asia`, `Africa`, `Americas`, `Australia`, `Pacific` oder `Mid East`.
3. Daraus entsteht eine vereinfachte Aussage wie `total sichtbar`, `partiell sichtbar`, `nur Halbschatten` oder `nicht sichtbar`.

Wichtig:

- Diese Stufe 1 beruecksichtigt keine exakten lokalen Kontaktzeiten.
- Sie berechnet keine Bedeckungsgrade, keine Mondhoehe und keine Zentralstreifen-Geometrie pro Ort.
- Die Kachel bleibt deshalb als `globale Skizze plus grobe Ortsaussage` dokumentiert.

Die zentrale Pflege- und Prüfliste liegt in `calendar-sources.json`. Den Ablauf und die Prüfkommandos beschreibt [TECHNIK.md](TECHNIK.md#empfohlener-kalender-ablauf).

## Kontakt

E-Mail: millux@marsrakete.de
bsky: https://bsky.app/profile/marsrakete.de


## Entwicklung und Regressionstests

- `npm ci` installiert den im Lockfile festgehaltenen Stand.
- `npm test` führt alle Unit- und Modulvertragstests in `scripts/*.test.js` aus.
- `npm run build:og-image` erzeugt `assets/images/planetenuhr-og.svg` und `image_og.jpg` aus `templates/planetenuhr-og.svg` und den gemeinsamen Planeten in `templates/celestial-bodies.html` (1200 × 630 Pixel). Schriftdateien und JPG-Qualität stehen in `config/og-image.config.json`; der Export verwendet das Verfahren aus Threadline mit Resvg und Sharp.
- `TZ=Europe/Berlin npm run validate:repo` erzeugt das OG-Bild und prüft Encoding, Dateien, Kalenderartefakte und Versionskonsistenz. Die Kalenderartefakte verwenden die Berliner Kalenderzeitzone; GitHub Actions setzt sie ausdrücklich.
- Für Browsertests lokal und in der CI dieselbe Playwright-Version mit `npm ci` installieren. Anschließend `npx playwright install chromium webkit` und `npm run test:browser` ausführen.
- Mit `PLANETENUHR_TEST_BROWSERS=chromium,webkit` werden beide Engines geprüft. Für vorhandene lokale Installationen unterstützen die Tests `PLANETENUHR_PLAYWRIGHT` und `PLANETENUHR_CHROMIUM_EXECUTABLE`.

Bei Monats- und Jahressprüngen gilt der Kalender des gewählten Beobachtungsorts. Fehlt der Tag im Zielmonat, wählt die App dessen letzten Tag.

Auf `main` ruft „Publish Planetenuhr“ die „Build Validation“ als wiederverwendbaren Workflow auf. Erst wenn die Validierung und die Vorbereitung einschließlich der Buchtests erfolgreich waren, veröffentlicht GitHub Pages die Website. Das gilt auch für manuelle und zeitgesteuerte Läufe. Andere Branches, Tags und Pull Requests starten die Validierung separat.

Das Pages-Paket enthält die App, ihre Laufzeitvorlagen, Kalender, Bilder, Symbole, Lizenz, Versionsdatei und die generierten Bücher. Entwicklungsskripte, Tests und Screenshots bleiben im Repository.

GitHub Actions führt die Build-Prüfung, alle Unit-Tests und die Browserregressionen aus. Die Browsertests prüfen den tatsächlichen Dashboardstart und sammeln JavaScript-Fehler. Sie testen Deutsch, Englisch und Französisch, Ortswechsel zwischen Berlin, New York und Sydney sowie Browserzeitzonen, die von der gewählten Ortszeitzone abweichen. Externe Datenquellen bleiben für reproduzierbare Tests blockiert.

Uhrzeitanzeigen wie Sonnenaufgang und Sonnenuntergang folgen der Zeitzone des gewählten Ortes. Finsternisdatensätze ohne eigenen Titel erhalten in der Mondknoten-Kachel den lokalisierten Namen aus Art und Typ.


### Gemeinsame Beobachtungslogik

`PLANETENUHR_MOON_MODEL.createObserver` enthält die bisherige vereinfachte Mondrichtung sowie die Auswahl naher Finsternisphasen und ihrer Referenzzeit. Astronomie-, Datums- und Sichtbarkeitsabhängigkeiten werden ausdrücklich übergeben. `PLANETENUHR_OBSERVATION_FORMAT.createMoonDirection` ergänzt die gemeinsamen lokalisierten Richtungstexte. Erde-Mond- und Mondknoten-Kachel verwenden dieselbe Schnittstelle; keine Kachel stellt mehr Rechenhilfen für eine andere bereit. Das Näherungsmodell wurde dabei nicht geändert.

Kompassbeschriftungen und Handbreitenvergleiche werden in `js/data/translations.js` gepflegt. Auch die Milchstraßen-Kachel erhält Konfiguration, Übersetzungen, Browserzugriff und Himmelsmodell als Abhängigkeiten. Regressionstests sichern 45 vor der Auslagerung erfasste Mondfälle sowie die tatsächliche Browserintegration ab.

Die Mondinhalte samt Projektion, Beschriftungen, Tastaturbedienung und mobilen Ansichten lassen sich mit `npm run test:lunar` prüfen. Der Test läuft mit Chromium und WebKit und sammelt Initialisierungsfehler in allen drei Sprachen.

`npm run check:knowledge-sources` ergänzt den Linkbericht um die heute fälligen und überfälligen Artikel sowie eine Vorschau auf die nächsten 31 Tage. Maßgeblich ist der Kalendertag in Berlin. Nach 6, 12, 36 oder 60 Monaten endet die Frist am gleichen Monatstag oder am letzten Tag eines kürzeren Monats. Fälligkeiten sind redaktionelle Hinweise. Ungültige, zukünftige oder widersprüchliche Prüfdaten und nicht unterstützte Intervalle lassen die Prüfung fehlschlagen. Das Katalogdatum entspricht dem ältesten Prüfdatum unter allen Artikeln.

`npm run check:knowledge-sources` prüft die Erreichbarkeit der Quellen aller Karten einschließlich der Mondthemen. Die GitHub Action „Himmelswissen-Quellen“ läuft am ersten Tag jedes Monats um 06:17 UTC und kann manuell gestartet werden. Nach einem zweiten Versuch führen HTTP 404, 410 und HTML statt einer PDF-Datei zum Fehlschlag. Andere Abrufprobleme erscheinen mit Karten-ID und URL als Hinweise in der Zusammenfassung. Die fachliche Prüfung der Inhalte erfolgt weiterhin redaktionell.

Die Mondrückseite liegt als moonFarSideGlobeTemplate in templates/celestial-bodies.html und wird über denselben Body-Renderer wie die Vorderseite eingebunden. Die gespeicherten USGS-Koordinaten und Quellen stehen in js/data/moon-farside-features.json. Mit `node scripts/build-moon-farside.cjs` wird die Vorlage offline reproduzierbar neu erzeugt. Die Ansicht ist auf 0° Breite und 180° Länge zentriert. Großformen folgen NASA/Clementine; Kraterränder und Schattierung sind eine stilisierte Darstellung, keine topografische Karte.
