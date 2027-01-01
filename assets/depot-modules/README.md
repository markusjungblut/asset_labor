# Vier-Hex-Allianzdepot · Labor 0243

## Aktuelle Bildreihe des Speicherhofs

[Studio und Prüfbericht im Spielrepo](https://github.com/markusjungblut/browsergame/pull/405) mit diesem Roharchiv verwenden. Im Studio **Speicherhof I–V** oder `studio.html?probe=depot&art=reihe&fresh` öffnen. **Zwei Anlagen vergleichen** legt die bisherige Ansicht und den weiter ausgebauten Hof auf dieselbe Karte. [Weitere Anlagen](../mehrhex/README.md).

Nach Beschluss 0245 ist die schon gezeigte Variante `5j` das Bild für **IV**. Die beiden bisherigen Tagesatlanten und die ursprüngliche Registrierung bleiben dort liegen. Ihre frühere Versuchsnummer ist kein Spiellevel. Die Reihe ordnet sie beim Laden IV zu. Die ältere Ansicht `&art=steinhof` bleibt ein Vergleich mit der damals als V bezeichneten Einzelprobe.

| Bild | Fertiger Level | Verzeichnis | Entwicklung |
| --- | ---: | --- | --- |
| I | 1 | `1k` | Gemeinsames Schleppdach, offenes Eisenlager und Dreibein |
| II | 5 | `2k` | Zweiter Kornboden, breiterer Schuppen und Handwinde |
| III | 10 | `3k` | Gedeckter Flügel, Arkaden und geteilte Steinbuchten |
| IV | 20 | `5j` | Flaggenturm, Tretradkran, Werkzeug und Handkarren |
| V | 30 | `5k` | Querflügel hinter dem Eisenmagazin, Kranhaus und Werkbank |

Die sechs transparenten PNG-Bögen unter `reihe/` sind für Vedras erarbeitete Bildgenerierungen. `anbau-1` bis `anbau-3` tragen die früheren Speicher, `eisen-12` und `eisen-3` die Eisenlager, `werkhof` die Erweiterungen. `ausbau.mjs` und `registration.mjs` registrieren Ausschnitte, Auflager, Verdeckungen, Ladung und Eigenverschattung. Das frühere Material aus `ladehof`, `speicherhof`, `steinhof` und das Pflaster aus `hof-c` bleiben gemeinsame Quellen. Auch diese Verzeichnisse beim Neubau vorhalten.

Jede Bildstufe hat `layout.json`, `common.webp` und `artwork.webp`. `reihe/auflagen.mjs` beschreibt die Leuchten. Die 23 bildbasierten Schneeauflagen in [reihe/winter](reihe/winter/) folgen dem jeweiligen Zuschnitt. Der Export teilt sie mit den vorhandenen Vordergrundmasken. So überdecken Waren den Schnee am Boden, während Schnee an vorderen Dachkanten und Pfosten sichtbar bleibt. Die Laufzeit liest `reihe/details-1.json` bis `details-5.json` und holt `winter-1.webp` bis `winter-5.webp` nur bei Schnee. Füllstände schalten vorhandene Teile zu. Die Flagge stammt aus der Bauteilseite des Studios.

Die Befehle im Spielrepo benötigen Node mit Sharp sowie Python mit Pillow.

```sh
node tools/asset-studio/scripts/speicherhof.mjs ../asset_labor/assets --reihe
node tools/asset-studio/tests/speicherreihe.mjs ../asset_labor/assets
```

Zur reinen Ansicht genügt der fertige Export. Keine Eintragung als Standardgebäude, keine Änderung von Spielwerten oder Spielerbeständen. Die folgenden Einzelentwürfe und ihre damaligen Stufenbezeichnungen sind archiviert.

Diese Probe gehört zum Asset-Studio des Spielrepos. Keine Registrierung im Standardatlas. Die zehn Konzeptbögen in browsergame unter docs/graphics/u3b/allianzdepot sind Stil- und Bauvorlage. Die Modelle a bis c bleiben als technische Vergleichsreihe erhalten.

## Speicherhof V · Steinbuchten · 5j

Mit [browsergame #405](https://github.com/markusjungblut/browsergame/pull/405) im Asset-Studio **Gebäude · A/B → Speicherhof · Stand 5j** wählen. Die Probe öffnet `?probe=depot&art=steinhof&fresh` leer mit Nachbarn und Hexraster. Die Schaltflächen **Nahrung & Holz** und **Stein & Eisen** zeigen je zwei Waren in der höchsten Klasse bei voller gemeinsamer Kapazität. Über **Vergleich mit Podest** ist die frühere Fassung erreichbar. Zum Betrachten genügen `5j/layout.json`, `5j/artwork.webp` und `5j/common.webp`.

### Quellen und Montage

Drei freigestellte, für Vedras bildgenerierte 2D-Bögen in `steinhof/`, jeweils 1536 × 1024 Pixel. Für Turm, Mauern und Stapel wurden Konstruktionsvorlagen mit den beiden Fluchtrichtungen der bestehenden Flügel verwendet. Die Lichtrichtung bleibt rechts oben.

- `turm.png` liefert den Turm mit Schieferdach sowie die beiden Mauerzüge. Die bewegliche Flagge kommt aus den Bauteilen des Labors. Ihr Mast sitzt am Dachknauf bei (362, 29) im Quellbild.
- `geraet.png` liefert ausschließlich Karren und Werkzeugkiste rechts. Der frontale Turm links wurde wegen seiner abweichenden Perspektive verworfen. Die Registrierung schließt ihn aus.
- `werke.png` enthält fünf Steinmotive und einen Außenstapel Barren auf Kanthölzern. Weitere Quader sowie die Waren der übrigen Flügel stammen aus den früheren Bögen.
- `registration.mjs` übernimmt die Flügel, die Winde und die Waren aus `speicherhof/registration.mjs`. Zwei getrennte Schnitte aus `speicherhof/magazin.png` erhalten das Eisenmagazin und nur den Kran mit seinem eigenen Fuß. Für das ebene Pflaster bleibt `hof-c/paving.png` die Quelle. Die gerenderten Buchten haben keine Mauerkanten im Spiel.
- Von der Warenklasse hängen 24 einzeln registrierte Gruppen ab. Einige Klassen blenden mehrere Gruppen ein. Die beiden WebP-Seiten reichen für alle Kombinationen. Turm, Karren und Werkzeug haben jeweils einen eigenen schaltbaren Schatten.

### Reproduktion im Spielrepo

```sh
node tools/asset-studio/scripts/speicherhof.mjs ../asset_labor/assets --steinhof
node tools/asset-studio/tests/ladehof-registration.mjs ../asset_labor/assets --steinhof
# Bei laufendem Asset-Studio und eingerichtetem Playwright
node tools/asset-studio/tests/depot-court.mjs .tmp/steinhof --steinhof
```

Der getrennte Gegenexport ergab für beide Studien identische Dateien zu den jeweiligen abgelegten Fassungen. Die frühere Registrierung und ihre Quellen bleiben unverändert. Nur Laborstufe V. Weitere Kranstufen und die Einbindung ins Spiel warten auf die visuelle Freigabe.

## Speicherhof V · 5i

Für die Sichtprüfung [browsergame #405](https://github.com/markusjungblut/browsergame/pull/405) und diesen Stand von `asset_labor` zusammen verwenden. Im laufenden Asset-Studio **Speicherhof V** und dann **Vergleich mit Podest** wählen. Das Studio lädt aus `5i` nur `layout.json` sowie die verlustfreien Seiten `artwork.webp` und `common.webp`. **Leer** und **Gemischt** verändern nur die Waren. Der vorherige Ladehof bleibt unter **Ladehof I–V** erreichbar.

### Herkunft und Bezugspunkte

Die sechs freigestellten 2D-Quellen in `speicherhof/` wurden per Bildgenerierung für Vedras erarbeitet. Vorlagen waren die räumliche Studie Speicherhof V, eine flachere Parallelprojektion beider Flügel, die vorhandenen Vedras-Gebäude und Stellproben der Waren. Alle sechs Quellbilder messen 1536 × 1024 Pixel. Für das Pflaster kommt die vorhandene Textur `hof-c/paving.png` hinzu.

- `speicher.png` vereint die Holzhalle und den Kornspeicher. Die beiden durchgehenden Firste gehören zu den offenen Doppelgiebeln. Die Holzhalle knickt links zum Hof hin ab.
- `magazin.png` vereint das ebenerdige Eisenmagazin mit dem Steinplatz. Dort liegen der Tretradkran und die einzige Auffahrt. `winde.png` überbrückt die südwestliche Zufahrt.
- `waren.png`, `faecher.png` und `holz.png` liefern die ausgeschnittenen Vorräte. Für das längere Bauholz verwendet der Export Spalten mit 768 Pixeln und ergänzt die 512 Pixel hohen Zellen oben und unten transparent. Der Maßstab bleibt in beiden Achsen gleich.
- `registration.mjs` hält je Baukörper Ursprung und Maßstab in projizierten Welteinheiten (WE) relativ zur gemeinsamen Hofmitte. Die Messpunkte für Standflächen, Durchfahrt, Kran, Vorderkanten, Vorräte und Eigenschatten beziehen sich auf die jeweilige Quellplatte. Die Stellplätze sind nach Füllklasse sortiert. Die Geschosshöhe des oberen Kornbodens und die Höhe des Steinplatzes sind eigene Versätze. Bei einem Bildtausch Lichtflächen und Verdeckungen nachmessen, erst dann den SHA-256-Wert des Motivs aktualisieren.

### Reproduktion

Aus dem Spielrepo mit den Abhängigkeiten des Asset-Studios inklusive Python und Pillow ausführen. Für die reine Ansicht genügt der vorhandene Export.

```sh
node tools/asset-studio/scripts/speicherhof.mjs ../asset_labor/assets
node tools/asset-studio/tests/ladehof-registration.mjs ../asset_labor/assets --speicherhof
# Bei laufendem Studio mit Chromium und Playwright
node tools/asset-studio/tests/depot-court.mjs .tmp/speicherhof --speicherhof
```

Der Export wendet die Lichtprofile mit dem Gebäudeexporter auf die Quellauflösung an. Bodenschatten und Kranschatten auf der Steinplatte verwenden die Projektion des Hafens. Die Waren tragen eigene Kontaktschatten. Die [Aufnahmen und Prüfergebnisse](https://github.com/markusjungblut/browsergame/pull/405) betreffen nur die Stufe V im Labor. Visuelle Freigabe und Spielanbindung stehen aus.

## Ladehof I–V · 1h bis 5h

Im [Spielrepo, PR #405](https://github.com/markusjungblut/browsergame/pull/405) mit `npm run studio` **Ladehof I–V** öffnen. Das Studio liest je Bildstufe nur `layout.json`, `artwork.webp` und `common.webp` aus dem jeweiligen Ordner. Der Bestand bleibt eine lokale Sichtprobe.

- Die fünf transparenten Quellbögen `ladehof/1.png` bis `5.png` und der Warenbogen `stock.png` wurden mit Bildgenerierung für Vedras erarbeitet. Grundlage waren die Ladehof-Studien I–V und die Vedras-Vergleichsgebäude. Jede Platte enthält vier leere, eigenständige Motive. Oben links steht der Kornspeicher, rechts Holz, darunter Stein und Eisen. Die Anordnung auf der Karte folgt den Ankern des Spielrepos.
- `ladehof/registration.mjs` beschreibt pro Motiv den Maßstab, vier Bodenkontakte, gegebenenfalls den Rampenfuß, Vordergrundmasken und fünf Stellplätze. Alle Koordinaten beziehen sich auf die vollständige 1536 × 1024 Pixel große Quelle. Die Warenplätze nutzen Mitte unten, Breite und Höhe. Für die Barren dient das vorhandene `5d/cargo.png`, für den Hof `hof-c/paving.png`.
- Den Export aus dem Spielrepo mit `node tools/asset-studio/scripts/ladehof.mjs ../asset_labor/assets` erneuern. Der Export baut die beiden verlustfreien WebP-Seiten je Bildstufe samt Schatten, Boden und Raster. Danach `node tools/asset-studio/tests/ladehof-registration.mjs ../asset_labor/assets` und bei laufendem Studio `node tools/asset-studio/tests/depot-court.mjs .tmp/ladehof --yard` ausführen. Die älteren Reihen bleiben erhalten.

Die Bildfreigabe steht aus. Die vier Gebäude haben feste Eigenverschattung. Der separat schaltbare Bodenschatten ist für die Beleuchtung von rechts vorab berechnet. Schneeauflagen, Nachtbeleuchtung und produktive Einbindung sind offen.

## Speichergasse V · 5g

Im Asset-Studio **Speichergasse V** wählen. Nur für die Sichtprobe der leeren Anlage E mit offenem Hof. Vier Lager und die überbaute Durchfahrt entstehen gemeinsam in Blender 4.3.2 aus `speichergasse/model.py`. Das Modell speichert die Illustration als `speichergasse.png` und die projizierten Maße der Baukörper als `construction.json`. Alle Flügel teilen Kamera, Licht und Materialpalette. Türhöhe 19,5 WE und Geschosshöhe 28 WE beziehen sich auf die Projektion.

Neubau aus dem Spielrepo mit einem benachbarten Checkout von `asset_labor` und der vorhandenen Textur `hof-c/paving.png`:

```sh
src="$PWD/../asset_labor/assets/depot-modules/speichergasse"
blender -t 4 -b -noaudio -P "$src/model.py" -- "$src" 3 48
node tools/asset-studio/scripts/depot-street.mjs ../asset_labor/assets
```

Zum Ansehen genügen die fertigen Dateien in `5g`. `artwork.webp` enthält die gemeinsame leere Architektur mit Eigenverschattung. `common.webp` enthält den Hofboden und den getrennt schaltbaren Bodenschatten. `layout.json` registriert beide Ebenen und ihre Maße. Waren, Vordergrundmasken und Winterauflagen sind offen. Keine weiteren Stufen oder Änderungen am Spielatlas.

## Hof C · leere Bildstufe V

Die technische Probe öffnet sich im Studio über **Hof C · Vergleich**. Unter **Grundriss** wechselt die Darstellung zwischen dem nachträglich geteilten Gesamtbild (5e) und den auf denselben Grundriss gesetzten Einzelteilen (5f). **5d** bleibt als früherer Platzhalter verfügbar. Die Einträge sind Laborbilder. Das Spielmanifest erhält keine neuen Sprites.

Die Quellen unter `hof-c` sind für Vedras erstellte KI-Illustrationen. Die Vorlagen stammen aus dem räumlichen Modell des Spielrepos und der dortigen Studie Hof C. Das Gesamtmotiv `gesamt.png` gibt die Materialfamilie für `sides.png`, `ends.png` und `core.png` vor. Die Tafeln zeigen getrennte Baukörper und die vier eigenen Gangmotive. Die Illustrationen enthalten weder Waren noch Flaggen. `paving.png` liefert die Pflastertextur unter der Verteilung von Laufwegen, Fahrspuren und Ladehöfen.

- `rig.mjs` verzeichnet Bildausschnitte, Position in projizierten Welteinheiten, Faktor WE je Texel und Sortiertiefe. Alle Maskenpunkte und Warenfüße beziehen sich auf das gesamte Quellbild. Werte für Türen und Geschosse sind von Hand abgelesene Bildspalten mit Ober- und Unterkante.
- Unter `5e` und `5f` beschreibt jeweils `layout.json` die beiden verlustfreien Seiten. `artwork.webp` enthält Architektur und herausgelöste Vordergründe, `common.webp` Hofboden, Schlagschatten, Dachschnee und die 20 einzeln anwählbaren Warenplätze aus den neun Motiven von `5d/cargo.png`. Die Flagge bezieht das Studio aus dem bestehenden Gebäudeatlas.
- Nach einer Änderung des Grundrisses alle Zieltüren, Buchten, Gänge und Dachmasken neu abgleichen. Nur der Baukörper in der räumlichen Vorlage ist geometrisch konstruiert. Die Illustrationen sind von Hand auf die Anker abgestimmt.

Im Spielrepo nach `npm ci` die Konstruktion und den Export ausführen. Die fertigen Seiten sind hier enthalten. Ein Neubau ist für die Ansicht nicht erforderlich.

```sh
node tools/asset-studio/scripts/depot-frame.mjs
node tools/asset-studio/scripts/depot-court.mjs ../asset_labor/assets
node tools/asset-studio/tests/depot-registration.mjs ../asset_labor/assets
```

## Platzhalter · 5d

Im Asset-Labor **Depot V · 5d** wählen. Diese frühere Fassung verzichtet auf die äußere Einfassung und nutzt die zusätzliche Breite der Flügel. Die fünf freigestellten KI-Illustrationen in `5d` wurden einzeln für Vedras erzeugt. `hall.png` zeigt die Waage, `north.png` den Speicher, `west.png` das Holzlager, `east.png` den Steinflügel und `south.png` das Eisenmagazin. `passages.png` liefert die zwei Grundmotive für vier gedeckte Verbindungen. `cargo.png` enthält neun Warenmotive für 20 schaltbare Gruppen. Die Flagge stammt aus dem vorhandenen Gebäudeatlas.

Die Datei `anchors.json` legt Position, Maßstab und Tiefensortierung in `at` fest. Die ersten beiden Werte sind die linke obere Ecke in Welteinheiten relativ zur Hofmitte. Der dritte Wert ist die Zahl der Welteinheiten je Quellpixel. Die Listen für Bodenkante, Dachflächen, Warenplätze und Fahnenfuß verwenden lokale Bildpixel. Beim Tausch eines Flügels dessen Anker mitprüfen. Die axialen Gänge verwenden für Dach und Fuß die verlängerte Bildhöhe.

Nach Änderungen im Spielrepo mit installiertem Lockfile ausführen.

```sh
node tools/asset-studio/scripts/depot-painted.mjs ../asset_labor/assets
```

Das erzeugt nur unter `5d` die beiden verlustfreien Seiten `artwork.webp` für Baukörper und Schnee sowie `common.webp` für Schlagschatten und Lagergut. `layout.json` verzeichnet Ausschnitte und Anker. Im Studio bleiben die Teile einzeln sortierbar. Der Export der älteren Studien bleibt unabhängig davon.

## Technische Modelle a bis c

- `modules.mjs` legt Halle, Wege, Flügel, Fassade, Lagerbuchten, Ware, Einfriedung, Anschlüsse und Flagge je Bildstufe fest. Alle Positionen sind in projizierten Welteinheiten relativ zur Kantenmitte angegeben. a ist die Grundstudie, b die weitere und c die enge Fassung von IV und V.
- `joinery.mjs` beschreibt wiederkehrende Bauteile wie Bögen, Pfosten und Dächer. `paint.mjs` berechnet Textur, Verdeckung, Eigenlicht, Schnee- und Bodenschattenmasken. Licht kommt von rechts oben.
- Die Ordner 1a bis 5c enthalten die erzeugten Dateien. Die PNGs zeigen freigestellte Teile vor der Montage. b teilt die gleichen Einzelmotive mit a und speichert abweichende Übergänge separat. Maßgeblich sind die parametrierten Quellen. Nach Änderungen neu bauen, statt die exportierte layout.json von Hand zu ändern.
- Je Layout bilden A.webp die zusammengefassten und B.webp die einzeln platzierbaren hinteren Teile ab. common.webp enthält die abtrennbaren Fronten, Waren, Stoff, Schnee- und Schattenmasken. Die Version 1 legt Zuschnitte, Anker, Decks und Sortierung in layout.json ab. Koordinaten im Bildrechteck sind Texel, Stellmaße WE. Keine eigene Bilddatei pro Warenkombination.

Beide Repos nebeneinander auschecken, die verknüpfte Änderung in browsergame verwenden und **im Spielrepo** ausführen.

```sh
npm ci
node tools/asset-studio/scripts/depot.mjs ../asset_labor/assets
node tools/asset-studio/tests/depot-layout.mjs ../asset_labor/assets
npm run engine:bundle
VEDRAS_RAW_ASSETS_DIR=../asset_labor/assets npm run studio
```

Der vollständige Export ist nur nach Quellenänderungen erforderlich. Beispiel für eine einzelne Variante ist der zusätzliche Parameter `5 c` hinter dem Asset-Pfad. Im Studio oben **Depot I–V** öffnen. Prüfanleitung und Messwerte stehen in browsergame unter docs/graphics/u3b/allianzdepot/PRUEFUNG.md.
