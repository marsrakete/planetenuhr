// Shared calendar dates. endDate is inclusive in the app.
const mercuryEvening2027 = Object.freeze({
  date: "2027-05-10",
  endDate: "2027-06-03",
  category: "planet"
});
const mercuryMorning2027 = Object.freeze({
  date: "2027-10-29",
  endDate: "2027-11-19",
  category: "planet"
});
const moonNearSaturnDecember2026 = Object.freeze({
  date: "2026-12-17",
  endDate: "2026-12-18",
  category: "planet"
});
const christmasFullMoon2026 = Object.freeze({
  date: "2026-12-24",
  category: "moon"
});

window.PLANETENUHR_EVENTS = {
  en: [
    {
      date: "2026-01-03",
      category: "planet",
      title: "Earth at perihelion",
      visibility: "No direct visual change; solar disk slightly larger",
      note: "Earth is closest to the Sun on 2026-01-03 (about 17:16 UTC); seasons are still controlled mainly by axial tilt."
    },
    {
      date: "2026-01-04",
      category: "meteor",
      title: "Quadrantids meteor shower maximum",
      visibility: "Good from Europe before dawn, but moonlight may interfere",
      note: "Short, sharp maximum; northern radiant is favorable for Europe."
    },
    {
      date: "2026-01-10",
      category: "planet",
      title: "Jupiter at opposition",
      visibility: "Excellent evening and night visibility",
      note: "Jupiter is bright and high in the winter sky; good telescope target."
    },
    {
      date: "2026-02-19",
      category: "planet",
      title: "Mercury at greatest eastern elongation",
      visibility: "Best 2026 evening apparition from northern Europe",
      note: "Look low in the west after sunset; crescent Moon, Mercury, Venus and Saturn are nearby around Feb 18-20."
    },
    {
      date: "2026-02-24",
      category: "moon",
      title: "Moon at perigee",
      visibility: "Not a visual event by itself",
      note: "Moon closest to Earth; apparent size slightly larger than average."
    },
    {
      date: "2026-03-20",
      category: "season",
      title: "March equinox",
      visibility: "Worldwide",
      note: "Astronomical spring begins in the northern hemisphere."
    },
    {
      date: "2026-04-22",
      category: "meteor",
      title: "Lyrids meteor shower maximum",
      visibility: "Visible from Europe after midnight",
      note: "Moderate spring shower; best from a dark site."
    },
    {
      date: "2026-05-06",
      category: "meteor",
      title: "Eta Aquariids meteor shower maximum",
      visibility: "Low radiant from Europe before dawn",
      note: "Halley-comet meteors; better from southerly latitudes, but some meteors are possible in Europe."
    },
    {
      date: "2026-06-09",
      category: "planet",
      title: "Venus-Jupiter conjunction",
      visibility: "Low in the western evening twilight",
      note: "The two brightest planets appear about 1.6 degrees apart; clear western horizon needed."
    },
    {
      date: "2026-06-17",
      category: "moon",
      title: "Crescent Moon near Venus",
      visibility: "Western twilight",
      note: "Slim Moon and bright Venus form a close evening pairing; wait until after sunset before using optics."
    },
    {
      date: "2026-06-21",
      category: "season",
      title: "June solstice",
      visibility: "Worldwide",
      note: "Longest day of the year in the northern hemisphere."
    },
    {
      date: "2026-07-06",
      category: "planet",
      title: "Earth at aphelion",
      visibility: "No direct visual change; solar disk slightly smaller",
      note: "Earth reaches its farthest point from the Sun on 2026-07-06 (about 17:31 UTC); seasonal weather is still driven mainly by axial tilt."
    },
    {
      date: "2026-07-30",
      category: "meteor",
      title: "Delta Aquariids meteor shower maximum",
      visibility: "Low southern radiant; best from Europe after midnight",
      note: "Peak of a shower active roughly from 2026-07-12 to 2026-08-23; darker skies away from city light help most."
    },
    {
      date: "2026-07-31",
      category: "meteor",
      title: "Alpha Capricornids meteor shower maximum",
      visibility: "Visible from Europe after midnight, low in the south",
      note: "Peak of a shower active roughly from 2026-07-07 to 2026-08-15; slower meteors can produce bright fireballs."
    },
    {
      date: "2026-08-10",
      category: "moon",
      title: "Moon near perigee",
      visibility: "Subtle larger Moon",
      note: "Two days before the European total solar eclipse, the Moon is close enough to appear slightly larger."
    },
    {
      date: "2026-08-12",
      category: "eclipse",
      title: "Total solar eclipse",
      visibility: "Total in Iceland and northern Spain; partial across much of Europe",
      note: "Best European totality path: Iceland and northern Spain/Balearic region."
    },
    {
      date: "2026-08-12",
      category: "meteor",
      title: "Perseids meteor shower maximum",
      visibility: "Good from Europe after midnight",
      note: "Usually one of the best northern meteor showers; dark skies help most."
    },
    {
      date: "2026-08-28",
      category: "eclipse",
      title: "Partial lunar eclipse",
      visibility: "Partly visible from Europe",
      note: "Deep partial eclipse; best views farther west, visible around moonset in parts of Europe."
    },
    {
      date: "2026-09-19",
      category: "planet",
      title: "Venus at peak evening visibility",
      visibility: "Very bright evening star",
      note: "Good evening visibility around this date; Venus is prominent after sunset."
    },
    {
      date: "2026-09-23",
      category: "season",
      title: "September equinox",
      visibility: "Worldwide",
      note: "Astronomical autumn begins in the northern hemisphere."
    },
    {
      date: "2026-10-04",
      category: "planet",
      title: "Saturn at opposition",
      visibility: "Visible all night",
      note: "Saturn is brightest and best placed for observing; rings appear slowly opening again."
    },
    {
      date: "2026-10-21",
      category: "meteor",
      title: "Orionids meteor shower maximum",
      visibility: "Visible from Europe after midnight",
      note: "Fast meteors from debris of Halley comet; best before dawn."
    },
    {
      date: "2026-11-15",
      category: "planet",
      title: "Mars-Jupiter conjunction",
      visibility: "Morning sky",
      note: "Mars and Jupiter appear close together before dawn."
    },
    {
      date: "2026-11-17",
      category: "meteor",
      title: "Leonids meteor shower maximum",
      visibility: "Visible from Europe after midnight",
      note: "Usually modest, but known historically for occasional outbursts."
    },
    {
      date: "2026-11-29",
      category: "planet",
      title: "Venus at peak morning visibility",
      visibility: "Bright morning star",
      note: "Venus becomes a strong pre-dawn object."
    },
    {
      date: "2026-12-14",
      category: "meteor",
      title: "Geminids meteor shower maximum",
      visibility: "Central Europe: night of 13–14 December, especially after midnight",
      note: "The thin waxing crescent sets in the evening, leaving a dark sky. Actual counts depend on sky darkness and clear weather."
    },
    {
      ...moonNearSaturnDecember2026,
      title: "Moon near Saturn",
      visibility: "Central Europe: look after dark on either evening",
      note: "On 18 December the Moon passes about 6.2° from Saturn at its closest. Look for Saturn as a steady yellowish point near the waxing Moon."
    },
    {
      date: "2026-12-21",
      category: "season",
      title: "December solstice",
      visibility: "Worldwide",
      note: "The solstice occurs at 20:50 UTC (21:50 CET). It marks the shortest day of the year in the northern hemisphere. See the daylight panel for the day length at the selected location."
    },
    {
      date: "2026-12-22",
      category: "meteor",
      title: "Ursids meteor shower maximum",
      visibility: "Central Europe: poor conditions due to moonlight",
      note: "The nearly full Moon outshines many of the fainter meteors from this modest northern shower."
    },
    {
      ...christmasFullMoon2026,
      title: "Christmas Eve full Moon near perigee",
      visibility: "Visible with the naked eye under clear skies",
      note: "Full at 01:28 UTC (02:28 CET), about 356,740 km from Earth's centre and 33.5 arcminutes across. The Moon reaches its closest point to Earth around 08:30 UTC (09:30 CET)."
    },
    {
      date: "2027-01-03",
      category: "planet",
      title: "Earth at perihelion",
      visibility: "No direct visual change; solar disk slightly larger",
      note: "Earth is closest to the Sun on 2027-01-03 (about 02:33 UTC); seasons are still controlled mainly by axial tilt."
    },
    {
      date: "2027-01-03",
      category: "meteor",
      title: "Quadrantids meteor shower maximum",
      visibility: "Good from Europe before dawn",
      note: "Short, sharp maximum; northern radiant is favorable for Europe."
    },
    {
      date: "2027-01-03",
      category: "planet",
      title: "Venus at greatest western elongation",
      visibility: "Excellent morning visibility",
      note: "Venus is far from the Sun in the morning sky."
    },
    {
      date: "2027-02-19",
      category: "moon",
      title: "Moon at perigee",
      visibility: "Subtle larger Moon",
      note: "The Moon is close to Earth shortly before the Feb 20 penumbral eclipse."
    },
    {
      date: "2027-02-20",
      category: "eclipse",
      title: "Penumbral lunar eclipse",
      visibility: "Visible from Europe",
      note: "Subtle penumbral dimming; fully visible across much of Europe."
    },
    {
      date: "2027-02-20",
      category: "moon",
      title: "Full Moon near perigee",
      visibility: "Visible from Europe during the penumbral eclipse",
      note: "A larger-looking full Moon; gentle penumbral shading is visible under good conditions."
    },
    {
      date: "2027-03-20",
      category: "season",
      title: "March equinox",
      visibility: "Worldwide",
      note: "Astronomical spring begins in the northern hemisphere."
    },
    {
      date: "2027-04-22",
      category: "meteor",
      title: "Lyrids meteor shower maximum",
      visibility: "Visible from Europe after midnight",
      note: "Moderate spring shower; best from a dark site."
    },
    {
      date: "2027-05-06",
      category: "meteor",
      title: "Eta Aquariids meteor shower maximum",
      visibility: "Low radiant from Europe before dawn",
      note: "Halley-comet meteors; rates are lower in Europe than farther south."
    },
    {
      date: "2027-05-08",
      category: "planet",
      title: "Venus-Saturn conjunction",
      visibility: "Morning/eastern twilight, low",
      note: "Close pairing, but altitude and twilight may make the view challenging."
    },
    {
      ...mercuryEvening2027,
      title: "Mercury in the evening sky",
      visibility: "Low in the west-northwest after sunset in Central Europe.",
      note: "Look for a clear view of the horizon. Mercury reaches its greatest eastern elongation on May 28."
    },
    {
      date: "2027-05-28",
      category: "planet",
      title: "Mercury at greatest eastern elongation",
      visibility: "From about May 10 to early June in Central Europe, low in the west-northwest after sunset.",
      note: "On May 28 Mercury reaches its greatest angular separation east of the Sun, 22° 55′. Look for a clear view of the horizon."
    },
    {
      date: "2027-06-21",
      category: "season",
      title: "June solstice",
      visibility: "Worldwide",
      note: "Longest day of the year in the northern hemisphere."
    },
    {
      date: "2027-07-05",
      category: "planet",
      title: "Earth at aphelion",
      visibility: "No direct visual change; solar disk slightly smaller",
      note: "Earth reaches its farthest point from the Sun on 2027-07-05 (about 05:06 UTC); seasonal weather is still driven mainly by axial tilt."
    },
    {
      date: "2027-07-30",
      category: "meteor",
      title: "Delta Aquariids meteor shower maximum",
      visibility: "Low southern radiant; best from Europe after midnight",
      note: "Peak of a shower active roughly from 2027-07-12 to 2027-08-23; darker skies away from city light help most."
    },
    {
      date: "2027-07-31",
      category: "meteor",
      title: "Alpha Capricornids meteor shower maximum",
      visibility: "Visible from Europe after midnight, low in the south",
      note: "Peak of a shower active roughly from 2027-07-07 to 2027-08-15; slower meteors can produce bright fireballs."
    },
    {
      date: "2027-08-02",
      category: "eclipse",
      title: "Total solar eclipse",
      visibility: "Total in far southern Spain/Gibraltar; partial in most of Europe",
      note: "European totality path touches southern Spain near Cadiz/Malaga and Gibraltar."
    },
    {
      date: "2027-08-12",
      category: "meteor",
      title: "Perseids meteor shower maximum",
      visibility: "Good from Europe after midnight",
      note: "Reliable summer meteor shower; best after the radiant rises high."
    },
    {
      date: "2027-08-25",
      category: "planet",
      title: "Venus-Jupiter conjunction",
      visibility: "Very close to the Sun; difficult or unsafe to observe",
      note: "Geometrically close, but only about 4 degrees from the Sun. Do not search with optical aid near the Sun."
    },
    {
      date: "2027-09-23",
      category: "season",
      title: "September equinox",
      visibility: "Worldwide",
      note: "Astronomical autumn begins in the northern hemisphere."
    },
    {
      date: "2027-10-21",
      category: "meteor",
      title: "Orionids meteor shower maximum",
      visibility: "Visible from Europe after midnight",
      note: "Fast Halley-comet meteors; best before dawn."
    },
    {
      ...mercuryMorning2027,
      title: "Mercury in the morning sky",
      visibility: "Low in the east-southeast before sunrise in Central Europe.",
      note: "The best chances are around November 1–15. Near the edges of the window, Mercury is harder to spot. Greatest western elongation is on November 4."
    },
    {
      date: "2027-11-04",
      category: "planet",
      title: "Mercury at greatest western elongation",
      visibility: "Low in the east-southeast before sunrise in Central Europe.",
      note: "Mercury reaches its greatest angular separation west of the Sun, 18° 46′. Find a spot with a clear horizon."
    },
    {
      date: "2027-11-17",
      category: "meteor",
      title: "Leonids meteor shower maximum",
      visibility: "Visible from Europe after midnight",
      note: "Usually modest outside storm years."
    },
    {
      date: "2027-11-25",
      category: "planet",
      title: "Venus-Mars conjunction",
      visibility: "Morning sky",
      note: "Close bright-planet pairing with Venus much brighter than Mars."
    },
    {
      date: "2027-12-14",
      category: "meteor",
      title: "Geminids meteor shower maximum",
      visibility: "Very good from Europe",
      note: "One of the strongest annual meteor showers, especially from dark locations."
    },
    {
      date: "2027-12-22",
      category: "meteor",
      title: "Ursids meteor shower maximum",
      visibility: "Visible from Europe all night",
      note: "A modest northern shower; best under dark skies."
    },
    {
      date: "2027-12-22",
      category: "season",
      title: "December solstice",
      visibility: "Worldwide",
      note: "Shortest day of the year in the northern hemisphere."
    },
    {
      date: "2028-01-26",
      category: "eclipse",
      title: "Annular solar eclipse",
      visibility: "Annular in parts of Portugal and Spain; partial in western Europe",
      note: "Ring eclipse in Iberia; elsewhere in western Europe only partial."
    }
  ],
  de: [
    {
      date: "2026-01-03",
      category: "planet",
      title: "Erde im Perihel",
      visibility: "Keine direkte sichtbare Veränderung; Sonnenscheibe minimal größer",
      note: "Die Erde ist am 2026-01-03 (ca. 17:16 UTC) der Sonne am nächsten; die Jahreszeiten werden trotzdem vor allem von der Achsneigung bestimmt."
    },
    {
      date: "2026-01-04",
      category: "meteor",
      title: "Maximum der Quadrantiden",
      visibility: "Gut in Europa vor der Dämmerung, aber Mondlicht kann stören",
      note: "Kurzes, scharfes Maximum; der nördliche Radiant ist für Europa günstig."
    },
    {
      date: "2026-01-10",
      category: "planet",
      title: "Jupiter in Opposition",
      visibility: "Sehr gute Abend- und Nachtsichtbarkeit",
      note: "Jupiter ist hell und steht hoch am Winterhimmel; gutes Ziel fürs Teleskop."
    },
    {
      date: "2026-02-19",
      category: "planet",
      title: "Merkur in größter östlicher Elongation",
      visibility: "Beste Merkur-Abendsichtbarkeit 2026 für Nordeuropa",
      note: "Tief im Westen nach Sonnenuntergang suchen; Sichelmond, Merkur, Venus und Saturn stehen um den 18.-20. Februar nahe beieinander."
    },
    {
      date: "2026-02-24",
      category: "moon",
      title: "Mond in Erdnähe",
      visibility: "Kein auffälliges Einzelereignis",
      note: "Der Mond ist der Erde am nächsten; scheinbarer Durchmesser leicht größer als durchschnittlich."
    },
    {
      date: "2026-03-20",
      category: "season",
      title: "März-Tagundnachtgleiche",
      visibility: "Weltweit",
      note: "Astronomischer Frühlingsanfang auf der Nordhalbkugel."
    },
    {
      date: "2026-04-22",
      category: "meteor",
      title: "Maximum der Lyriden",
      visibility: "In Europa nach Mitternacht sichtbar",
      note: "Mäßiger Frühlings-Meteorstrom; am besten an einem dunklen Standort."
    },
    {
      date: "2026-05-06",
      category: "meteor",
      title: "Maximum der Eta-Aquariiden",
      visibility: "Niedriger Radiant in Europa vor der Dämmerung",
      note: "Meteore des Halleyschen Kometen; weiter südlich besser, in Europa aber einzelne Meteore möglich."
    },
    {
      date: "2026-06-09",
      category: "planet",
      title: "Konjunktion Venus-Jupiter",
      visibility: "Tief in der westlichen Abenddämmerung",
      note: "Die beiden hellsten Planeten stehen etwa 1,6 Grad auseinander; freie Westsicht nötig."
    },
    {
      date: "2026-06-17",
      category: "moon",
      title: "Mondsichel bei Venus",
      visibility: "Westliche Abenddämmerung",
      note: "Schmale Mondsichel und helle Venus bilden ein enges Abendpaar; optische Geräte erst nach Sonnenuntergang verwenden."
    },
    {
      date: "2026-06-21",
      category: "season",
      title: "Juni-Sonnenwende",
      visibility: "Weltweit",
      note: "Längster Tag des Jahres auf der Nordhalbkugel."
    },
    {
      date: "2026-07-06",
      category: "planet",
      title: "Erde im Aphel",
      visibility: "Keine direkte sichtbare Veränderung; Sonnenscheibe minimal kleiner",
      note: "Die Erde erreicht am 2026-07-06 (ca. 17:31 UTC) ihren größten Sonnenabstand; das Wetter bleibt vor allem von der Achsneigung bestimmt."
    },
    {
      date: "2026-07-30",
      category: "meteor",
      title: "Maximum der Delta-Aquariiden",
      visibility: "Tiefer südlicher Radiant; in Europa am besten nach Mitternacht",
      note: "Peak eines Stroms, der ungefähr von 2026-07-12 bis 2026-08-23 aktiv ist; dunkler Himmel fern von Stadtlicht hilft deutlich."
    },
    {
      date: "2026-07-31",
      category: "meteor",
      title: "Maximum der Alpha-Capricorniden",
      visibility: "In Europa nach Mitternacht sichtbar, tief im Süden",
      note: "Peak eines Stroms, der ungefähr von 2026-07-07 bis 2026-08-15 aktiv ist; langsamere Meteore können helle Feuerkugeln liefern."
    },
    {
      date: "2026-08-10",
      category: "moon",
      title: "Mond nahe Erdnähe",
      visibility: "Dezent größerer Mond",
      note: "Zwei Tage vor der europäischen totalen Sonnenfinsternis steht der Mond nah genug, um etwas größer zu wirken."
    },
    {
      date: "2026-08-12",
      category: "eclipse",
      title: "Totale Sonnenfinsternis",
      visibility: "Total in Island und Nordspanien; partiell in weiten Teilen Europas",
      note: "Beste europäische Totalitätszone: Island und Nordspanien/Balearen-Region."
    },
    {
      date: "2026-08-12",
      category: "meteor",
      title: "Maximum der Perseiden",
      visibility: "Gut in Europa nach Mitternacht",
      note: "Meist einer der besten nördlichen Meteorströme; dunkler Himmel hilft sehr."
    },
    {
      date: "2026-08-28",
      category: "eclipse",
      title: "Partielle Mondfinsternis",
      visibility: "Teilweise in Europa sichtbar",
      note: "Tiefe partielle Finsternis; beste Sicht weiter westlich, in Teilen Europas um Monduntergang."
    },
    {
      date: "2026-09-19",
      category: "planet",
      title: "Venus mit bester Abendsichtbarkeit",
      visibility: "Sehr heller Abendstern",
      note: "Gute Abendsichtbarkeit um dieses Datum; Venus ist nach Sonnenuntergang auffällig."
    },
    {
      date: "2026-09-23",
      category: "season",
      title: "September-Tagundnachtgleiche",
      visibility: "Weltweit",
      note: "Astronomischer Herbstanfang auf der Nordhalbkugel."
    },
    {
      date: "2026-10-04",
      category: "planet",
      title: "Saturn in Opposition",
      visibility: "Die ganze Nacht sichtbar",
      note: "Saturn ist am hellsten und günstig platziert; die Ringe öffnen sich langsam wieder."
    },
    {
      date: "2026-10-21",
      category: "meteor",
      title: "Maximum der Orioniden",
      visibility: "In Europa nach Mitternacht sichtbar",
      note: "Schnelle Meteore aus Staub des Halleyschen Kometen; am besten vor der Dämmerung."
    },
    {
      date: "2026-11-15",
      category: "planet",
      title: "Konjunktion Mars-Jupiter",
      visibility: "Morgenhimmel",
      note: "Mars und Jupiter erscheinen vor der Morgendämmerung nahe beieinander."
    },
    {
      date: "2026-11-17",
      category: "meteor",
      title: "Maximum der Leoniden",
      visibility: "In Europa nach Mitternacht sichtbar",
      note: "Meist eher moderat, historisch aber für gelegentliche Ausbrüche bekannt."
    },
    {
      date: "2026-11-29",
      category: "planet",
      title: "Venus mit bester Morgensichtbarkeit",
      visibility: "Heller Morgenstern",
      note: "Venus wird zu einem auffälligen Objekt vor Sonnenaufgang."
    },
    {
      date: "2026-12-14",
      category: "meteor",
      title: "Maximum der Geminiden",
      visibility: "Mitteleuropa: Nacht vom 13. auf den 14. Dezember, besonders nach Mitternacht",
      note: "Die schmale zunehmende Mondsichel geht abends unter. Wie viele Sternschnuppen man tatsächlich sieht, hängt von der Dunkelheit und der Bewölkung ab."
    },
    {
      ...moonNearSaturnDecember2026,
      title: "Mond bei Saturn",
      visibility: "In Mitteleuropa an beiden Abenden nach Einbruch der Dunkelheit",
      note: "Am 18. Dezember beträgt der kleinste Winkelabstand rund 6,2°. Saturn erscheint als ruhiger, gelblicher Lichtpunkt neben dem zunehmenden Mond."
    },
    {
      date: "2026-12-21",
      category: "season",
      title: "Dezember-Sonnenwende",
      visibility: "Weltweit",
      note: "Die Sonnenwende findet um 21:50 Uhr MEZ (20:50 UTC) statt. Auf der Nordhalbkugel ist es der kürzeste Tag des Jahres. Die Tageslichtanzeige zeigt die Tageslänge für den gewählten Ort."
    },
    {
      date: "2026-12-22",
      category: "meteor",
      title: "Maximum der Ursiden",
      visibility: "In Mitteleuropa durch Mondlicht erschwert",
      note: "Der fast volle Mond überstrahlt viele schwächere Sternschnuppen dieses eher mäßigen nördlichen Meteorstroms."
    },
    {
      ...christmasFullMoon2026,
      title: "Weihnachtsvollmond nahe Erdnähe",
      visibility: "Bei freiem Himmel mit bloßem Auge sichtbar",
      note: "Um 02:28 Uhr MEZ (01:28 UTC) ist der Mond voll. Er ist dann rund 356.740 km vom Erdmittelpunkt entfernt und erscheint 33,5 Bogenminuten groß. Die größte Erdnähe erreicht er gegen 09:30 Uhr MEZ (08:30 UTC)."
    },
    {
      date: "2027-01-03",
      category: "planet",
      title: "Erde im Perihel",
      visibility: "Keine direkte sichtbare Veränderung; Sonnenscheibe minimal größer",
      note: "Die Erde ist am 2027-01-03 (ca. 02:33 UTC) der Sonne am nächsten; die Jahreszeiten werden trotzdem vor allem von der Achsneigung bestimmt."
    },
    {
      date: "2027-01-03",
      category: "meteor",
      title: "Maximum der Quadrantiden",
      visibility: "Gut in Europa vor der Dämmerung",
      note: "Kurzes, scharfes Maximum; der nördliche Radiant ist für Europa günstig."
    },
    {
      date: "2027-01-03",
      category: "planet",
      title: "Venus in größter westlicher Elongation",
      visibility: "Sehr gute Morgensichtbarkeit",
      note: "Venus steht am Morgenhimmel weit von der Sonne entfernt."
    },
    {
      date: "2027-02-19",
      category: "moon",
      title: "Mond in Erdnähe",
      visibility: "Dezent größerer Mond",
      note: "Der Mond ist kurz vor der Halbschattenfinsternis vom 20. Februar nahe an der Erde."
    },
    {
      date: "2027-02-20",
      category: "eclipse",
      title: "Halbschatten-Mondfinsternis",
      visibility: "In Europa sichtbar",
      note: "Dezente Halbschatten-Abdunklung; in weiten Teilen Europas vollständig sichtbar."
    },
    {
      date: "2027-02-20",
      category: "moon",
      title: "Vollmond nahe Erdnähe",
      visibility: "In Europa während der Halbschattenfinsternis sichtbar",
      note: "Größer wirkender Vollmond; die schwache Halbschatten-Abdunklung ist bei guten Bedingungen erkennbar."
    },
    {
      date: "2027-03-20",
      category: "season",
      title: "März-Tagundnachtgleiche",
      visibility: "Weltweit",
      note: "Astronomischer Frühlingsanfang auf der Nordhalbkugel."
    },
    {
      date: "2027-04-22",
      category: "meteor",
      title: "Maximum der Lyriden",
      visibility: "In Europa nach Mitternacht sichtbar",
      note: "Mäßiger Frühlings-Meteorstrom; am besten an einem dunklen Standort."
    },
    {
      date: "2027-05-06",
      category: "meteor",
      title: "Maximum der Eta-Aquariiden",
      visibility: "Niedriger Radiant in Europa vor der Dämmerung",
      note: "Meteore des Halleyschen Kometen; die Raten sind in Europa niedriger als weiter südlich."
    },
    {
      date: "2027-05-08",
      category: "planet",
      title: "Konjunktion Venus-Saturn",
      visibility: "Morgen-/Ostdämmerung, niedrig",
      note: "Enge Begegnung, aber geringe Höhe und Dämmerung können die Beobachtung erschweren."
    },
    {
      ...mercuryEvening2027,
      title: "Merkur am Abendhimmel",
      visibility: "In Mitteleuropa nach Sonnenuntergang tief im Westnordwesten.",
      note: "Ein freier Blick zum Horizont hilft. Am 28. Mai erreicht Merkur seine größte östliche Elongation."
    },
    {
      date: "2027-05-28",
      category: "planet",
      title: "Merkur in größter östlicher Elongation",
      visibility: "In Mitteleuropa etwa vom 10. Mai bis Anfang Juni nach Sonnenuntergang tief im Westnordwesten.",
      note: "Am 28. Mai erreicht Merkur mit 22° 55′ seinen größten östlichen Winkelabstand zur Sonne. Ein freier Blick zum Horizont hilft."
    },
    {
      date: "2027-06-21",
      category: "season",
      title: "Juni-Sonnenwende",
      visibility: "Weltweit",
      note: "Längster Tag des Jahres auf der Nordhalbkugel."
    },
    {
      date: "2027-07-05",
      category: "planet",
      title: "Erde im Aphel",
      visibility: "Keine direkte sichtbare Veränderung; Sonnenscheibe minimal kleiner",
      note: "Die Erde erreicht am 2027-07-05 (ca. 05:06 UTC) ihren größten Sonnenabstand; das Wetter bleibt vor allem von der Achsneigung bestimmt."
    },
    {
      date: "2027-07-30",
      category: "meteor",
      title: "Maximum der Delta-Aquariiden",
      visibility: "Tiefer südlicher Radiant; in Europa am besten nach Mitternacht",
      note: "Peak eines Stroms, der ungefähr von 2027-07-12 bis 2027-08-23 aktiv ist; dunkler Himmel fern von Stadtlicht hilft deutlich."
    },
    {
      date: "2027-07-31",
      category: "meteor",
      title: "Maximum der Alpha-Capricorniden",
      visibility: "In Europa nach Mitternacht sichtbar, tief im Süden",
      note: "Peak eines Stroms, der ungefähr von 2027-07-07 bis 2027-08-15 aktiv ist; langsamere Meteore können helle Feuerkugeln liefern."
    },
    {
      date: "2027-08-02",
      category: "eclipse",
      title: "Totale Sonnenfinsternis",
      visibility: "Total im äußersten Süden Spaniens/Gibraltar; partiell in fast ganz Europa",
      note: "Die europäische Totalitätszone berührt Südspanien bei Cadiz/Malaga und Gibraltar."
    },
    {
      date: "2027-08-12",
      category: "meteor",
      title: "Maximum der Perseiden",
      visibility: "Gut in Europa nach Mitternacht",
      note: "Zuverlässiger Sommer-Meteorstrom; am besten, wenn der Radiant höher steht."
    },
    {
      date: "2027-08-25",
      category: "planet",
      title: "Konjunktion Venus-Jupiter",
      visibility: "Sehr sonnennah; schwierig oder unsicher zu beobachten",
      note: "Geometrisch eng, aber nur etwa 4 Grad von der Sonne entfernt. Nicht mit Optik in Sonnennähe suchen."
    },
    {
      date: "2027-09-23",
      category: "season",
      title: "September-Tagundnachtgleiche",
      visibility: "Weltweit",
      note: "Astronomischer Herbstanfang auf der Nordhalbkugel."
    },
    {
      date: "2027-10-21",
      category: "meteor",
      title: "Maximum der Orioniden",
      visibility: "In Europa nach Mitternacht sichtbar",
      note: "Schnelle Meteore des Halleyschen Kometen; am besten vor der Dämmerung."
    },
    {
      ...mercuryMorning2027,
      title: "Merkur am Morgenhimmel",
      visibility: "In Mitteleuropa vor Sonnenaufgang tief im Ostsüdosten.",
      note: "Die besten Chancen liegen etwa zwischen dem 1. und 15. November. An den Randtagen ist Merkur schwieriger zu sehen. Am 4. November erreicht er seine größte westliche Elongation."
    },
    {
      date: "2027-11-04",
      category: "planet",
      title: "Merkur in größter westlicher Elongation",
      visibility: "In Mitteleuropa vor Sonnenaufgang tief im Ostsüdosten.",
      note: "Merkur erreicht mit 18° 46′ seinen größten westlichen Winkelabstand zur Sonne. Ein freier Blick zum Horizont hilft."
    },
    {
      date: "2027-11-17",
      category: "meteor",
      title: "Maximum der Leoniden",
      visibility: "In Europa nach Mitternacht sichtbar",
      note: "Außerhalb von Sturmjahren meist eher moderat."
    },
    {
      date: "2027-11-25",
      category: "planet",
      title: "Konjunktion Venus-Mars",
      visibility: "Morgenhimmel",
      note: "Enges Planetenpaar; Venus ist deutlich heller als Mars."
    },
    {
      date: "2027-12-14",
      category: "meteor",
      title: "Maximum der Geminiden",
      visibility: "Sehr gut in Europa sichtbar",
      note: "Einer der stärksten jährlichen Meteorströme, besonders an dunklen Standorten."
    },
    {
      date: "2027-12-22",
      category: "meteor",
      title: "Maximum der Ursiden",
      visibility: "In Europa die ganze Nacht sichtbar",
      note: "Ein eher mäßiger nördlicher Meteorstrom; am besten bei dunklem Himmel."
    },
    {
      date: "2027-12-22",
      category: "season",
      title: "Dezember-Sonnenwende",
      visibility: "Weltweit",
      note: "Kürzester Tag des Jahres auf der Nordhalbkugel."
    },
    {
      date: "2028-01-26",
      category: "eclipse",
      title: "Ringförmige Sonnenfinsternis",
      visibility: "Ringförmig in Teilen Portugals und Spaniens; partiell in Westeuropa",
      note: "Ringfinsternis auf der Iberischen Halbinsel; sonst in Westeuropa partiell."
    }
  ],
  fr: [
    {
      date: "2026-01-03",
      category: "planet",
      title: "Terre au périhélie",
      visibility: "Pas de changement visuel direct; disque solaire légèrement plus grand",
      note: "La Terre est au plus près du Soleil le 2026-01-03 (vers 17:16 UTC); les saisons restent surtout dues à l'inclinaison de l'axe."
    },
    {
      date: "2026-01-04",
      category: "meteor",
      title: "Maximum des Quadrantides",
      visibility: "Bon depuis l'Europe avant l'aube, mais la Lune peut gêner",
      note: "Maximum court et intense; le radiant nord est favorable pour l'Europe."
    },
    {
      date: "2026-01-10",
      category: "planet",
      title: "Jupiter en opposition",
      visibility: "Excellente visibilité le soir et la nuit",
      note: "Jupiter est brillante et haute dans le ciel hivernal; bonne cible au télescope."
    },
    {
      date: "2026-02-19",
      category: "planet",
      title: "Mercure à sa plus grande élongation est",
      visibility: "Meilleure apparition du soir de Mercure en 2026 pour l'Europe du Nord",
      note: "Chercher bas à l’ouest après le coucher du Soleil; croissant lunaire, Mercure, Vénus et Saturne sont proches autour du 18-20 février."
    },
    {
      date: "2026-02-24",
      category: "moon",
      title: "Lune au périgée",
      visibility: "Pas un événement visuel marqué",
      note: "La Lune est au plus près de la Terre; diamètre apparent légèrement supérieur à la moyenne."
    },
    {
      date: "2026-03-20",
      category: "season",
      title: "Équinoxe de mars",
      visibility: "Monde entier",
      note: "Début du printemps astronomique dans l'hémisphère nord."
    },
    {
      date: "2026-04-22",
      category: "meteor",
      title: "Maximum des Lyrides",
      visibility: "Visible depuis l'Europe après minuit",
      note: "Pluie de météores printanière modérée; meilleure sous un ciel sombre."
    },
    {
      date: "2026-05-06",
      category: "meteor",
      title: "Maximum des Êta aquarides",
      visibility: "Radiant bas depuis l'Europe avant l'aube",
      note: "Météores de la comète de Halley; mieux visibles plus au sud, mais quelques météores sont possibles en Europe."
    },
    {
      date: "2026-06-09",
      category: "planet",
      title: "Conjonction Vénus-Jupiter",
      visibility: "Basse dans le crépuscule occidental",
      note: "Les deux planètes les plus brillantes apparaissent séparées d’environ 1,6 degré; horizon ouest dégagé nécessaire."
    },
    {
      date: "2026-06-17",
      category: "moon",
      title: "Croissant de Lune près de Vénus",
      visibility: "Crépuscule occidental",
      note: "La fine Lune et Vénus brillante forment un joli duo du soir; attendre le coucher du Soleil avant toute optique."
    },
    {
      date: "2026-06-21",
      category: "season",
      title: "Solstice de juin",
      visibility: "Monde entier",
      note: "Jour le plus long de l'année dans l'hémisphère nord."
    },
    {
      date: "2026-07-06",
      category: "planet",
      title: "Terre à l'aphélie",
      visibility: "Pas de changement visuel direct; disque solaire légèrement plus petit",
      note: "La Terre atteint sa distance maximale au Soleil le 2026-07-06 (vers 17:31 UTC); les saisons restent surtout dues à l'inclinaison de l'axe."
    },
    {
      date: "2026-07-30",
      category: "meteor",
      title: "Maximum des Delta-Aquarides",
      visibility: "Radiant sud bas; depuis l'Europe, au mieux après minuit",
      note: "Pic d'un essaim actif environ du 2026-07-12 au 2026-08-23; un ciel sombre loin des lumières urbaines aide nettement."
    },
    {
      date: "2026-07-31",
      category: "meteor",
      title: "Maximum des Alpha-Capricornides",
      visibility: "Visible depuis l'Europe après minuit, bas au sud",
      note: "Pic d'un essaim actif environ du 2026-07-07 au 2026-08-15; des météores plus lents peuvent produire de belles boules de feu."
    },
    {
      date: "2026-08-10",
      category: "moon",
      title: "Lune proche du périgée",
      visibility: "Lune subtilement plus grande",
      note: "Deux jours avant l'éclipse solaire totale européenne, la Lune est assez proche pour sembler légèrement plus grande."
    },
    {
      date: "2026-08-12",
      category: "eclipse",
      title: "Éclipse solaire totale",
      visibility: "Totale en Islande et dans le nord de l'Espagne; partielle dans une grande partie de l'Europe",
      note: "Meilleure bande de totalité européenne: Islande et nord de l'Espagne/région des Baléares."
    },
    {
      date: "2026-08-12",
      category: "meteor",
      title: "Maximum des Perséides",
      visibility: "Bon depuis l'Europe après minuit",
      note: "Souvent une des meilleures pluies de météores du nord; un ciel sombre aide beaucoup."
    },
    {
      date: "2026-08-28",
      category: "eclipse",
      title: "Éclipse lunaire partielle",
      visibility: "Partiellement visible depuis l'Europe",
      note: "Éclipse partielle profonde; meilleures vues plus à l'ouest, visible autour du coucher de la Lune dans certaines régions d'Europe."
    },
    {
      date: "2026-09-19",
      category: "planet",
      title: "Vénus à sa meilleure visibilité du soir",
      visibility: "Étoile du soir très brillante",
      note: "Bonne visibilité du soir autour de cette date; Vénus est remarquable après le coucher du Soleil."
    },
    {
      date: "2026-09-23",
      category: "season",
      title: "Équinoxe de septembre",
      visibility: "Monde entier",
      note: "Début de l'automne astronomique dans l'hémisphère nord."
    },
    {
      date: "2026-10-04",
      category: "planet",
      title: "Saturne en opposition",
      visibility: "Visible toute la nuit",
      note: "Saturne est la plus brillante et bien placée; ses anneaux recommencent lentement à s’ouvrir."
    },
    {
      date: "2026-10-21",
      category: "meteor",
      title: "Maximum des Orionides",
      visibility: "Visible depuis l'Europe après minuit",
      note: "Météores rapides issus des débris de la comète de Halley; meilleurs avant l'aube."
    },
    {
      date: "2026-11-15",
      category: "planet",
      title: "Conjonction Mars-Jupiter",
      visibility: "Ciel du matin",
      note: "Mars et Jupiter apparaissent proches avant l’aube."
    },
    {
      date: "2026-11-17",
      category: "meteor",
      title: "Maximum des Léonides",
      visibility: "Visible depuis l'Europe après minuit",
      note: "Généralement modeste, mais connue historiquement pour des sursauts occasionnels."
    },
    {
      date: "2026-11-29",
      category: "planet",
      title: "Vénus à sa meilleure visibilité du matin",
      visibility: "Étoile du matin brillante",
      note: "Vénus devient un objet très visible avant le lever du Soleil."
    },
    {
      date: "2026-12-14",
      category: "meteor",
      title: "Maximum des Géminides",
      visibility: "Europe centrale : nuit du 13 au 14 décembre, surtout après minuit",
      note: "Le fin croissant de Lune se couche en soirée. Le nombre de météores visibles dépend de l’obscurité du ciel et de la couverture nuageuse."
    },
    {
      ...moonNearSaturnDecember2026,
      title: "La Lune près de Saturne",
      visibility: "En Europe centrale, les deux soirs après la tombée de la nuit",
      note: "Le 18 décembre, la Lune passe à environ 6,2° de Saturne au plus près. Saturne apparaît comme un point jaunâtre et stable près de la Lune croissante."
    },
    {
      date: "2026-12-21",
      category: "season",
      title: "Solstice de décembre",
      visibility: "Monde entier",
      note: "Le solstice a lieu à 20 h 50 UTC (21 h 50 en France métropolitaine). C’est le jour le plus court de l’année dans l’hémisphère Nord. Le panneau de lumière du jour indique la durée du jour pour le lieu choisi."
    },
    {
      date: "2026-12-22",
      category: "meteor",
      title: "Maximum des Ursides",
      visibility: "Observation difficile en Europe centrale à cause de la Lune",
      note: "La Lune presque pleine masque de nombreux météores peu lumineux de ce modeste essaim du ciel boréal."
    },
    {
      ...christmasFullMoon2026,
      title: "Pleine lune de Noël proche du périgée",
      visibility: "Visible à l’œil nu par ciel dégagé",
      note: "La Lune est pleine à 1 h 28 UTC (2 h 28 en France métropolitaine), à environ 356 740 km du centre de la Terre. Son diamètre apparent est de 33,5 minutes d’arc. Elle atteint le périgée vers 8 h 30 UTC (9 h 30 en France métropolitaine)."
    },
    {
      date: "2027-01-03",
      category: "planet",
      title: "Terre au périhélie",
      visibility: "Pas de changement visuel direct; disque solaire légèrement plus grand",
      note: "La Terre est au plus près du Soleil le 2027-01-03 (vers 02:33 UTC); les saisons restent surtout dues à l'inclinaison de l'axe."
    },
    {
      date: "2027-01-03",
      category: "meteor",
      title: "Maximum des Quadrantides",
      visibility: "Bon depuis l'Europe avant l'aube",
      note: "Maximum court et intense; le radiant nord est favorable pour l'Europe."
    },
    {
      date: "2027-01-03",
      category: "planet",
      title: "Vénus à sa plus grande élongation ouest",
      visibility: "Excellente visibilité matinale",
      note: "Vénus est loin du Soleil dans le ciel du matin."
    },
    {
      date: "2027-02-19",
      category: "moon",
      title: "Lune au périgée",
      visibility: "Lune subtilement plus grande",
      note: "La Lune est proche de la Terre peu avant l'éclipse pénombrale du 20 février."
    },
    {
      date: "2027-02-20",
      category: "eclipse",
      title: "Éclipse lunaire pénombrale",
      visibility: "Visible depuis l'Europe",
      note: "Assombrissement pénombral subtil; entièrement visible dans une grande partie de l'Europe."
    },
    {
      date: "2027-02-20",
      category: "moon",
      title: "Pleine Lune proche du périgée",
      visibility: "Visible depuis l'Europe pendant l'éclipse pénombrale",
      note: "Pleine Lune plus grande; faible assombrissement pénombral visible sous de bonnes conditions."
    },
    {
      date: "2027-03-20",
      category: "season",
      title: "Équinoxe de mars",
      visibility: "Monde entier",
      note: "Début du printemps astronomique dans l'hémisphère nord."
    },
    {
      date: "2027-04-22",
      category: "meteor",
      title: "Maximum des Lyrides",
      visibility: "Visible depuis l'Europe après minuit",
      note: "Pluie de météores printanière modérée; meilleure sous un ciel sombre."
    },
    {
      date: "2027-05-06",
      category: "meteor",
      title: "Maximum des Êta aquarides",
      visibility: "Radiant bas depuis l'Europe avant l'aube",
      note: "Météores de la comète de Halley; les taux sont plus faibles en Europe que plus au sud."
    },
    {
      date: "2027-05-08",
      category: "planet",
      title: "Conjonction Vénus-Saturne",
      visibility: "Aube orientale, basse",
      note: "Rapprochement serré, mais faible hauteur et crépuscule peuvent compliquer l’observation."
    },
    {
      ...mercuryEvening2027,
      title: "Mercure dans le ciel du soir",
      visibility: "En Europe centrale, bas à l’ouest-nord-ouest après le coucher du Soleil.",
      note: "Un horizon dégagé facilite l’observation. Le 28 mai, Mercure atteint sa plus grande élongation est."
    },
    {
      date: "2027-05-28",
      category: "planet",
      title: "Mercure à sa plus grande élongation est",
      visibility: "En Europe centrale, du 10 mai environ au début juin, bas à l’ouest-nord-ouest après le coucher du Soleil.",
      note: "Le 28 mai, Mercure atteint sa séparation angulaire maximale à l’est du Soleil, soit 22° 55′. Un horizon dégagé facilite l’observation."
    },
    {
      date: "2027-06-21",
      category: "season",
      title: "Solstice de juin",
      visibility: "Monde entier",
      note: "Jour le plus long de l'année dans l'hémisphère nord."
    },
    {
      date: "2027-07-05",
      category: "planet",
      title: "Terre à l'aphélie",
      visibility: "Pas de changement visuel direct; disque solaire légèrement plus petit",
      note: "La Terre atteint sa distance maximale au Soleil le 2027-07-05 (vers 05:06 UTC); les saisons restent surtout dues à l'inclinaison de l'axe."
    },
    {
      date: "2027-07-30",
      category: "meteor",
      title: "Maximum des Delta-Aquarides",
      visibility: "Radiant sud bas; depuis l'Europe, au mieux après minuit",
      note: "Pic d'un essaim actif environ du 2027-07-12 au 2027-08-23; un ciel sombre loin des lumières urbaines aide nettement."
    },
    {
      date: "2027-07-31",
      category: "meteor",
      title: "Maximum des Alpha-Capricornides",
      visibility: "Visible depuis l'Europe après minuit, bas au sud",
      note: "Pic d'un essaim actif environ du 2027-07-07 au 2027-08-15; des météores plus lents peuvent produire de belles boules de feu."
    },
    {
      date: "2027-08-02",
      category: "eclipse",
      title: "Éclipse solaire totale",
      visibility: "Totale dans l'extrême sud de l'Espagne/Gibraltar; partielle dans la majeure partie de l'Europe",
      note: "La bande de totalité européenne touche le sud de l'Espagne près de Cadix/Malaga et Gibraltar."
    },
    {
      date: "2027-08-12",
      category: "meteor",
      title: "Maximum des Perséides",
      visibility: "Bon depuis l'Europe après minuit",
      note: "Pluie estivale fiable; meilleure lorsque le radiant est plus haut."
    },
    {
      date: "2027-08-25",
      category: "planet",
      title: "Conjonction Vénus-Jupiter",
      visibility: "Très proche du Soleil; difficile ou dangereuse à observer",
      note: "Rapprochement géométrique, mais à environ 4 degrés du Soleil. Ne pas chercher avec optique près du Soleil."
    },
    {
      date: "2027-09-23",
      category: "season",
      title: "Équinoxe de septembre",
      visibility: "Monde entier",
      note: "Début de l'automne astronomique dans l'hémisphère nord."
    },
    {
      date: "2027-10-21",
      category: "meteor",
      title: "Maximum des Orionides",
      visibility: "Visible depuis l'Europe après minuit",
      note: "Météores rapides de la comète de Halley; meilleurs avant l'aube."
    },
    {
      ...mercuryMorning2027,
      title: "Mercure dans le ciel du matin",
      visibility: "En Europe centrale, bas à l’est-sud-est avant le lever du Soleil.",
      note: "Les meilleures chances d’observation se situent vers le 1er au 15 novembre. Mercure est plus difficile à voir en début et en fin de période. Sa plus grande élongation ouest a lieu le 4 novembre."
    },
    {
      date: "2027-11-04",
      category: "planet",
      title: "Mercure à sa plus grande élongation ouest",
      visibility: "En Europe centrale, bas à l’est-sud-est avant le lever du Soleil.",
      note: "Mercure atteint sa séparation angulaire maximale à l’ouest du Soleil, soit 18° 46′. Un horizon dégagé facilite l’observation."
    },
    {
      date: "2027-11-17",
      category: "meteor",
      title: "Maximum des Léonides",
      visibility: "Visible depuis l'Europe après minuit",
      note: "Généralement modeste en dehors des années de tempête."
    },
    {
      date: "2027-11-25",
      category: "planet",
      title: "Conjonction Vénus-Mars",
      visibility: "Ciel du matin",
      note: "Rapprochement planétaire; Vénus est beaucoup plus brillante que Mars."
    },
    {
      date: "2027-12-14",
      category: "meteor",
      title: "Maximum des Géminides",
      visibility: "Très bon depuis l'Europe",
      note: "Une des plus fortes pluies de météores annuelles, surtout sous un ciel sombre."
    },
    {
      date: "2027-12-22",
      category: "meteor",
      title: "Maximum des Ursides",
      visibility: "Visible depuis l'Europe toute la nuit",
      note: "Pluie de météores nordique modeste; meilleure sous un ciel sombre."
    },
    {
      date: "2027-12-22",
      category: "season",
      title: "Solstice de décembre",
      visibility: "Monde entier",
      note: "Jour le plus court de l'année dans l'hémisphère nord."
    },
    {
      date: "2028-01-26",
      category: "eclipse",
      title: "Éclipse solaire annulaire",
      visibility: "Annulaire dans certaines parties du Portugal et de l'Espagne; partielle en Europe occidentale",
      note: "Éclipse annulaire dans la péninsule Ibérique; ailleurs en Europe occidentale, seulement partielle."
    }
  ]
};
