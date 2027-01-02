# Vedras Reiche – Roh-Grafik-Archiv (`asset_labor`, Option 1)

Dieses Repository ist seit der **P4b-/Option-1-Konsolidierung** das schlanke, reine **Roh-PNG- & Katalog-Archiv** von *Vedras Reiche*.

## Licht und Verkehrswege ab Studio 0.55.0

Nach dem Aktualisieren beider Repositories das Studio neu starten und den WebP-Export abwarten. Die [Schattenprüfung](http://127.0.0.1:8780/studio.html?probe=schatten) liegt unter **Kartenprobe → Szenarien**. Grenzfeste 3 und Zentrum 2 bei Mittag und Abend vergleichen. Der Haken für Bodenschatten schaltet die Projektion ab. Für Fassaden gibt es weiterhin den [Editor für Eigenschatten](#eigenschatten-im-asset-labor).

- [Grundflächen](assets/shadows/ground_footprints.json) beschreiben 468 Teile von 59 Gebäudebildern und 397 Teile von 58 Ortsbildern. Die Werte beziehen sich auf das beschnittene Bild. `base` enthält abwechselnd x und y in Prozent der Bildbreite und -höhe. `rise` ist die Traufhöhe in Prozent der Bildhöhe. `ridge` enthält bei Bedarf Tripel aus x, y am Boden und Firsthöhe. `clearance` hebt die Unterkante an, etwa bei einer Durchfahrt. Offene Höfe brauchen mehrere konvexe Teile. Den Bildhash `art` und das Seitenverhältnis `aspect` erst nach einer Prüfung am neuen Motiv ändern. Der Export ignoriert veraltete Grundflächen.
- Unter [harbor-modules/light](assets/harbor-modules/light) liegen die freigestellten Schatten auf den Kais für beide Sonnenstände. Die Holzhäfen nutzen mittags weiter die ursprünglichen Deckmasken. Die Steinkais haben zusätzlich eine Grundfassung ohne Schatten der Aufbauten. `sources.json` bindet diese Dateien an die beim Erzeugen geprüften Originale aus `receivers.json`. So bleibt die Zuordnung auch beim Austausch einzelner Rohbilder eindeutig.
- Die sechs Torböden in `assets/walls/{stone,palisade}/gates/v1` gehören jeweils zu einer Wegachse mit zwei Blickrichtungen. Die Dateien `sill_axis*.webp` sind Bodenauflagen und werden vor dem Schatten der Mauer gezeichnet. Die vorhandenen Torbilder bleiben erhalten.
- Im Naturkatalog 37 verwenden die 42 Bergmotive eine gemeinsame Ausgangsstärke von 54 %. In den Studien für Speicherhof 5e und 5f gibt `castCoverage` die bereits enthaltene Deckung von 34 % an.

[Bilder, Export und Prüfungen im Spielrepo](https://github.com/markusjungblut/browsergame/blob/main/docs/graphics/schatten/README.md)

## Figuren am Bauernhof

Ab Studio 0.52.0 zeigt [Werkzeuge → Figuren](http://127.0.0.1:8780/studio.html?probe=figuren) einen Größenvergleich mit Bauernhof, Ritter, Truppe und Gegnern. Die PNGs sind für Vedras generierte Illustrationen.

- [Drei Truppenarten](assets/adventures/formation/figures.png) in Leserichtung. Die vierte Skizze ist verworfen. Für den [Ritter](assets/adventures/formation/knight.png) gilt das Einzelbild mit einer Schnalle und freiem Schild. Das Schildzeichen entsteht erst in der Probe.
- [Harpyie im Kampf](assets/adventures/portraits/M29-M32.png) und [auf der Karte](assets/adventures/figures/M29-M32.png) stehen jeweils links oben. Die anderen drei Höhenjäger bleiben erhalten.
- Der Totengräber M27 behält Figur, Porträt und Fund. Der gleichnamige Bezug zum Heldenblut-Charakter entfällt.

In `browsergame` die Studiofiguren mit `npm run assets:formation` und die Abenteuerbilder mit `npm run assets:adventures` exportieren. Die bebilderte Maßprobe sowie die getrennt gezeichneten Standbewegungen bleiben im Labor. Der Spieleatlas lädt dafür keine zusätzlichen Seiten.

## Landschaft und Farbabgleich im Asset-Studio 0.51.1

`browsergame` und `asset_labor` gemeinsam aktualisieren. [START_WINDOWS.bat](START_WINDOWS.bat) und [START_MAC_LINUX.sh](START_MAC_LINUX.sh) öffnen das reguläre Studio in `browsergame/tools/asset-studio`. Die Version steht links oben. Bei einem älteren Schnellstartpaket einmal **WebP-Atlanten bauen** wählen.

- **Werkzeuge → Landschaft** öffnet die Gruppen für Küsten, Tundra, Bewuchs und Bodenformen. **Finden** zeigt eine echte Fundstelle. Im laufenden Studio auf dem Standardport führt [dieser Link](http://127.0.0.1:8780/studio.html?probe=landschaft) direkt dorthin.
- **Werkzeuge → Farbabgleich** stimmt Bodenmotive, Gestein und Bewuchs für alle Biome oder das Biom in der Kartenmitte ab. **Katalog speichern** sichert alle Änderungen am [Naturkatalog](assets/nature/nature_catalog.json). Danach für die Spielkarte **WebP-Atlanten bauen** wählen.
- Im [Grafikbestand](http://127.0.0.1:8780/u3a/) unter **Natur** führt die Detailansicht zum Sprite-Katalog. Dort ein Motiv auswählen und **Auf der Karte finden** wählen. Die vier alten Steine `boulder_41` bis `boulder_44` bleiben im **Archiv**. Die aktiven Bilder der Höfe, Stadtzentren und Tiere stammen aus den aktuellen Gebäude- und Figurenordnern.

[Bedienung mit Bildschirmbildern](docs/Asset-Studio-Landschaft.webp) · [Fünf Kartenausschnitte vor und nach der Anpassung](docs/Kuesten-und-Farbabgleich.webp)

## Abenteuer und Weltfiguren

**[Werkzeuge → Abenteuerprobe](http://127.0.0.1:8780/adventures/)** im zugehörigen Browsergame-Studio ab 0.50.0 öffnen. Die mitgelieferte Probe braucht keine Installation über npm. Unter **Geländeprobe** lassen sich die 32 Gegner auf vier Böden vergleichen. Ein Klick führt zum Porträt und zum Probekampf. Für die spätere Verwendung im Questlabor **Grafikbedarf → Bildarchiv → Bestand → Abenteuer** wählen. Einzelmotive und Bildbögen sind dort nach Namen durchsuchbar.

Die vier [Dungeonfamilien](assets/sites/) verwenden je sechs Kartenmotive. Die bisherigen Titelbilder liegen separat in [adventures/entrances](assets/adventures/entrances/). Die Wachturmruine bleibt ein eigener Fundort. Die fünf [wandernden Rollen](assets/actors/world/) behalten ihre bisherige Zuordnung. Auf der Karte trägt ein wanderndes Monster ein allgemeines Motiv, bis das Spiel eine konkrete Art kennt.

Die [Abenteuerbilder](assets/adventures/) dienen dem Folianten und der lokalen Begegnungsprobe in `browsergame`. Die PNGs sind Originalillustrationen für Vedras, mit Bildgenerierung erstellt. Beschriftung, Rahmen, Status, Kartenlicht und Schatten erzeugt das Spiel.

| Verzeichnis | Reihenfolge |
| --- | --- |
| [portraits](assets/adventures/portraits/) und [figures](assets/adventures/figures/) | Je Vierergruppe von M01 bis M32 oben links, oben rechts, unten links, unten rechts. Zwei normale Gegner, Elite und Boss. Freigestellte Figuren für den erkundeten Weg, Porträts für Kampf und Bestiarium. |
| portraits/welt und portraits/begegnungen | Monster, Banditen, Wanderhändler, Reisender. Danach Weltfigur, Fährmann, Archivarin und Mühlenbauerin. Zu den drei Begegnungen gehören einzelne Figuren. |
| [intents](assets/adventures/intents/) | Zwei Bögen mit je 4 × 4 Gegneraktionen in Leserichtung. `angriff` reicht von Hieb bis Dornenwall, `wirkung` von Wundschluss bis Nachtgriff. Die zweite Vorlage hat eine höhere letzte Reihe. Die Zuordnung zu den Groß- und Kleinbuchstaben des Kampfkatalogs steht in `browsergame/components/s6-icons.ts`. |
| [scenes](assets/adventures/scenes/) | Je drei Panoramen von oben nach unten. Aufbruch mit Expedition, Dungeon und Allianz. Räume mit Abzweig, Händler und Rast. Entdeckungen mit Ereignis, Schatz und Reise. Heimkehr mit Sieg, Niederlage und Rückkehr. Begegnungen mit Fähre, Archiv und Pass. |

Die beiden Repositories nebeneinander ablegen. In `browsergame` erzeugt `npm run assets:adventures` die WebP-Fassungen für die Oberfläche. `npm run s6:probe` baut die spielbare Offline-Datei aus diesen WebPs. Die drei Szenarien bleiben Entwürfe. [Einbau und Prüfung](https://github.com/markusjungblut/browsergame/blob/main/docs/graphics/S6_ABENTEUER.md)

## Pferdefuhrwerke und Zeitraffer

[Fuhrwerk in Bewegung](docs/Fuhrwerk.webp) · [Reichweite](docs/Reichweite.webp) · [Entwurf mit Wegpunkt](docs/Reiseentwurf.webp) · [Laufende Reise](docs/Reiseplanung.webp) · [Zeitraffer auf der Karte](docs/Reiseanimation.webp) · [Im Labor öffnen](http://127.0.0.1:8780/studio.html?probe=fuhrwerk)

![Vergleich auf einer gepflasterten Straße. Von links Holz, Proviant, Stein und Eisen.](docs/Fuhrwerk-Ladungen.webp)

Zuerst `browsergame` mit Studio 0.52.2 oder neuer holen, dann dieses Archiv. Labor neu starten und beim Schnellstart mit einem älteren Paket einmal **WebP-Atlanten bauen** wählen. Der [Rohbogen](assets/actors/wagon.png) enthält 864 Posen für Wagen, Kutscher und Ladung sowie 432 für das angespannt laufende oder ruhende Pferd. Er entsteht in `browsergame/tools/asset-studio/art/caravan/wagon.cpp`.

Unter **Straße → Transportprobe** während der Fahrt die Ladung wechseln oder **60 Minuten · Langfahrt** wählen. **Fahrt ansehen** zeigt den gewählten Transport einmal beschleunigt. Der türkise Punkt folgt der echten Position. **Zur Echtzeit** beendet die Vorschau. Im [Bootsbeispiel](http://127.0.0.1:8780/studio.html?probe=fischerei) erst **Ausfahrt vorführen**, dann **Letzte Fahrt ansehen** wählen.

Im Spiel **Kartenebenen → Reisezeit** öffnen. Bei Händler oder Versorgung ein erreichbares Ziel anklicken oder eine **laufende Reise** auswählen. Für einen konkreten Entwurf in der Händler- oder Bootsplanung **Route auf der Karte ansehen** wählen. **Zurück** führt zu den Eingaben. Die Vorschaubilder stammen von der Spielkarte mit kontrollierten Testdaten.

## Händler und Packpferd

[Beladene Fahrt und leerer Rückweg](docs/Handelsweg.webp) · [Handelsweg im Labor](http://127.0.0.1:8780/studio.html?probe=handelsweg)

Zuerst `browsergame` mit Studio 0.51.0 oder neuer holen, dann dieses Archiv. Im Schnellstart die WebP-Atlanten einmal neu bauen. Unter **Straße** einen eigenen Weg zeichnen und **Beladen los** oder **Leer zurück** wählen.

`assets/actors/caravan.png` enthält den Händler und beide Ausstattungen des Pferdes in sechs Richtungen mit Übergängen. Den Bogen im Schwesterprojekt unter `tools/asset-studio/art/caravan` erzeugen. Das Spiel lädt nur die gepackten Bilder.

## Fischerboot und Küste

[Ausfahrt auf der Karte](docs/Fischerei.webp) · [Netz und Riemen vergrößert](docs/Fischerboot.webp) · [Vorher und nachher](docs/Fischerei-Vergleich.webp)

Im direkten Vergleich steht links die ältere Darstellung mit Spielmarken und rechts das Bootsbild. Der nächtliche Lichtfleck auf dem Steg gehört zur älteren Fassung. [Alle fünf Hafenlichter am Tag und bei Nacht](docs/Fischerei-Hafenlicht.webp) und [beide Liegeplätze in allen sechs Stegrichtungen](docs/Fischerei-Stegrichtungen.webp) zeigen die Passung zu den vorhandenen Kaimauern.

Am Hafen liegen zwei leere Boote. Vor der Küste holt der Fischer sein Netz ein. Der zweite Fischer pausiert. Am Abend sieht man die Laternen am Bug der besetzten Boote und an den fünf Hafenstufen.

1. Zuerst `browsergame` mit **Studio 0.50.0** oder neuer holen, dann dieses Roharchiv. Das Labor neu starten und den normalen Export abwarten. Bei einem älteren Paket im Schnellstart einmal **WebP-Atlanten bauen**.
2. [Küste mit Fischerbooten](http://127.0.0.1:8780/studio.html?probe=fischerei) öffnen und **Ausfahrt vorführen** wählen. Eigene Szenen lassen sich unter **Werkzeuge → Fischerboote** setzen. Im Grafikbestand nach „Fischerboot“ suchen, um die Quelle und den verwendeten Ausschnitt zu prüfen.
3. [Bildbogen](assets/actors/fishing_boat.png) und [Bewegungsprofil](assets/actors/fishing_boat.boat.json) zusammen ändern. Reihenfolge und Wasserlinie müssen für die 258 Ansichten und ihre 258 Wasserbilder übereinstimmen. Die Filme und Vergleichstafeln unter `docs/` dienen der Prüfung. Das Spiel lädt sie nicht.

## Menschen an Gebäuden

[Bei der Arbeit und auf Wache](docs/Gebaeudealltag.webp) · [Alle 13 Bewegungen vergrößert](docs/Figuren.webp)

Am Holzwerk holt der Arbeiter mit der Axt aus, am Hafen setzt der Fassbinder den Schlägel an. Die Torwache wendet mit kleinen Schritten. Der Ausguck bleibt hinter der Brüstung. Nachts bleiben nur die Wachen. Die Figuren sind rein dekorativ.

1. Zuerst `browsergame` mit **Studio 0.49.0** oder neuer aktualisieren, dann dieses Roharchiv. Das Labor neu starten und den normalen Export abwarten. Im Schnellstart einmal **WebP-Atlanten bauen** wählen.
2. Unter **Werkzeuge → Gebäude** den Schalter **Menschen an Gebäuden** und die drei Szenen ausprobieren. [Arbeit & Wachen](http://127.0.0.1:8780/studio.html?probe=alltag), [Markt & Stadt](http://127.0.0.1:8780/studio.html?probe=markt) und [Am Kai](http://127.0.0.1:8780/studio.html?probe=kai) öffnen jeweils eine eigene Karte.
3. [Bildbogen](assets/actors/village.png) und [Bewegungsprofil](assets/actors/village.motion.json) immer zusammen austauschen. Ein Bildindex im Profil bezieht sich auf den gesamten Bogen. [Figuren und Bewegungen erzeugen](https://github.com/markusjungblut/browsergame/tree/main/tools/asset-studio/art/people)

## Tiere auf der Weide

[Auf der Karte ansehen](docs/Tiergruppen.webp) · [Wenden im Originaltempo](docs/Tierwende.webp) · [Stand und Schritt vorher und nachher](docs/Tiervergleich.webp) · [Fellfarben und Posen](docs/Tierstudien.webp)

Auf der Wiese am Bauernhof V laufen Wildpferde, Hirsche, Stiere, Milchkühe, Schafe, Wildschweine und Hühner. Die Tiere gehen nach dem Fressen oft erst einmal weiter. Beim Wenden setzen sie die Füße nacheinander um. Pferde, Stiere, Milchkühe und Schafe haben kräftigere Beine. Die Stiere haben freiliegende Hörner und tragen kein Geschirr. Ein Hahn und sieben Hennen machen das Hühnerfeld auch neben den großen Tieren erkennbar. Aus der Zahl der gezeichneten Tiere lässt sich kein Jagdertrag ablesen.

1. Zuerst `browsergame` mit **Studio 0.48.1** oder neuer aktualisieren, anschließend dieses Roharchiv. Im normalen Start den Export abwarten. Im Schnellstart einmal **WebP-Atlanten bauen** wählen. Die Tierauswahl aktualisiert sich automatisch.
2. **Werkzeuge → Tiere → Alle sieben am Bauernhof** öffnet die [Vergleichswiese](http://127.0.0.1:8780/studio.html?probe=tiere). Zum freien Platzieren eine Art wählen und auf ein Landhex klicken. Die Art lässt sich für jedes Feld einzeln wechseln.
3. **Beschriftung und Marker** ausblenden, um die Tiere im Gras zu sehen. Für ein Standbild **Welt & Optik → Schatten → Wind, Wasser, Tiere und Menschen animieren** ausschalten.

Unter [assets/actors/fauna](assets/actors/fauna/) bilden PNG und gleichnamige `.fauna.json` ein Paar. Die 50 Spalten von `herd-v2` zeigen Ruhe, Fressen, Umsehen, Schritt, Wende und die Übergänge zum Stand. Die beiden Richtungen teilen sich die Vorderansicht. Damit hat eine Wende 32 Winkelschritte. Zu jedem der 15 Motive gehören zwei beleuchtete Laufrichtungen. Fußpunkt und Schrittweite stehen im Profil. Beim Austausch immer das Profil zusammen mit dem Bild übernehmen. [Modelle und Anleitung zur Erzeugung](https://github.com/markusjungblut/browsergame/tree/main/tools/asset-studio/art/fauna)

## M22 und Questorte

**Werkzeuge → Fundort → Sommer oder Schnee** zeigt ab Studio 0.53.0 dieselben Zugänge, neun Wachturmruinen und die [fünf Holzwerke](assets/buildings/tier1/) im direkten Vergleich. Beide Repositories aktualisieren und die WebP-Atlanten neu bauen. [Varianten und Schneeauflagen](assets/site-snow/README.md) · [Gemeinschaftsbauten, Domänen und Wunder](assets/mehrhex/README.md)

[40 Orte in 56 Einzelbildern](assets/questorte/README.md) für das Asset-Studio und das Questlabor. Im passenden Studio unter **Werkzeuge → Fundort → M22 & Questorte vergleichen** öffnen. Die Entwürfe dieser separaten Questprobe sind unabhängig von der Auswahl unter **Sommer** und **Schnee**.

## Eigenschatten im Asset-Labor

56 Gebäudestufen und acht Zentrumsbilder haben ein eigenes Lichtprofil. Die fünf Stufen der regulären Allianzhalle sind enthalten. Das separate Allianzdepot bleibt außen vor. Keine PNG-Datei muss dafür neu gemalt werden.

1. Beide Repositories aktualisieren und das Asset-Labor starten. Unter **Gebäude · A/B** ein Motiv und seine Bildstufe auswählen.
2. **Eigenschatten bearbeiten** öffnen. Links bleibt das Rohbild sichtbar. Rechts lassen sich die Schattenseiten einzelner Fassaden, Überstände und geschützte Flächen ändern. **In B ansehen** prüft den Entwurf auf der Karte.
3. **Profil speichern** schreibt den Abschnitt `selfLight` der zugehörigen `.building.json` in diesen Arbeitsordner. **WebP-Atlanten bauen** und neu laden, um die Änderungen überall zu sehen. Für ein gemeinsames Update die geänderte Profildatei einchecken.

Bei Bildtausch oder neuem Zuschnitt die Flächen am neuen Motiv prüfen. Der Export vergleicht Bildhash und Ausschnitt und lässt ein veraltetes Profil aus. **Ohne Korrektur** und anschließend **Profil speichern** entfernt nur den Abschnitt für das Licht. [Bearbeitung und Beispiele im browsergame-Repository](https://github.com/markusjungblut/browsergame/blob/main/docs/graphics/schatten/EIGENSCHATTEN.md)

## Schnee auf 51 Gebäudebildern und acht Ortsbildern

Für jede Grafik liegt daneben eine transparente `_Schnee.png` im Originalformat. Eine Winterfassung des jeweiligen Motivs diente als Vorlage. Nur die extrahierte Auflage kommt auf die Karte. Das Hauptbild bestimmt weiterhin Größe, Anker und Schatten. Zentrum und Hauptstadt teilen sich pro Ranggruppe eine Grafik.

- [Bauernhof, Holzwerk, Eisenmine und Steinbruch](docs/Schnee-Wirtschaft.webp)
- [Akademie, Allianzhalle, Handelskontor und Verwaltungssitz](docs/Schnee-Bauten.webp)
- [Festung und Wachturm](docs/Schnee-Wehr.webp)
- [Außenposten, Siedlung, restauriertes Wohnhaus, Stadt und Großstadt](docs/Schnee-Orte.webp)
- [Kartenprobe](docs/Schneeprobe.webp)

Zuerst [browsergame #398](https://github.com/markusjungblut/browsergame/pull/398) übernehmen und beide Repositories aktualisieren. Im Labor **WebP-Atlanten bauen** und neu laden. Unter **Gebäude** das Motiv auf einem Schneefeld oder gefrorener Tundra platzieren. Auf Grasland bleibt das Dach frei. Über **Schnee bearbeiten** lassen sich Original, Auflage und Zusammensetzung vergleichen.

Die Dachflächen schließen Gauben und Anbauten ein. Beim Handelskontor I bildet die Stoffbahn das Dach. Ab II bleiben die Markisen frei. Beim offenen Wachturm I liegt der Schnee auf der Plattform, beim Steinbruch auch auf Felsvorsprüngen. Bei Änderungen zuerst auf dunklem Hintergrund nach losen Schneeresten suchen und anschließend am Original die Übergänge an Firsten, Kaminen, Fenstern und Werkzeugen prüfen. Die Konturprüfung allein erkennt keine schwebenden Striche innerhalb des Bildes.

Technische Probe mit Studio `6973f6e7` und WebP-Paket `0f3537e031c1a876` (19,53 MB). Alle 59 Auflagen bestanden die Konturprüfung und wurden in Chromium auf Schneefeldern mit eigener Textur geprüft. Bauernhof V, Zentrum und Hauptstadt wechselten zusätzlich zwischen Schneefeld, gefrorener Tundra und Grasland. Der Exporter schätzt 388,5 MB Grafikspeicher am Desktop und 197,6 MB mobil, jeweils rund 39 MB mehr als mit den zwei Pilotauflagen. Eine Messung auf mobiler Hardware steht aus.

Sämtlicher ausführbarer Code — **WebGL2 Asset-Studio**, **Geografie-Labor**, **WebP-Export-Pipeline** und **ChatGPT-Inbox-Importer** — lebt ab sofort zentral im Haupt-Repository **`browsergame/tools/asset-studio/`**, damit es nur noch **ein** Entwicklungs-Repo ohne Doppel-PRs gibt und `browsergame/.git` dauerhaft bei ~21 MB bleibt.

## Zentren und Hauptstädte

Für die [acht Ortsbilder](assets/buildings/centers/) bis 350 WE zuerst das Studio und danach die Profile aktualisieren. Die Fenster benötigen den Exporter und den Renderer aus [browsergame #397](https://github.com/markusjungblut/browsergame/pull/397). Vor dem Merge im Spiel `fix/zentren-lichter` und hier `fix/zentren-fenster` verwenden. Nach Aktualisierung das Studio über `START_WINDOWS.bat` oder `START_MAC_LINUX.sh` neu starten. Im bereits geöffneten Labor **WebP-Atlanten bauen** und neu laden. Unter **Gebäude → Geladene Gebäudedaten** müssen **8/8 Zentrumsbilder mit Profil und Schatten** sowie **8/8 Zentren mit Reichsflagge** stehen.

**Gebäude → Zentrum** oder **Hauptstadt** wählen, ein Bild anklicken und auf ein freies Landhex ohne angrenzende Mauer setzen. Für **Ganze Reihe setzen** das fünfte von acht freien Feldern von links anklicken. Ein gesetztes Zentrum erneut anklicken, Rang 1–40 wählen und **Übernehmen** drücken.

| Ort | Lokales Level 1–5 | Lokales Level 6–10 |
| --- | --- | --- |
| Außenposten | [Rang 1–5](assets/buildings/centers/outpost.png) | [6–10](assets/buildings/centers/outpost_2.png) |
| Siedlung | [11–15](assets/buildings/centers/settlement.png) | [16–20](assets/buildings/centers/settlement_2.png) |
| Stadt | [21–25](assets/buildings/centers/city.png) | [26–30](assets/buildings/centers/city_2.png) |
| Großstadt | [31–35](assets/buildings/centers/metropolis.png) | [36–40](assets/buildings/centers/metropolis_2.png) |

Zu jeder freigestellten PNG gehört das gleichnamige `.building.json` für Breite, Anker und automatischen Schatten. Die Häuser rücken nach hinten zusammen. Vorn bleibt der Kartenboden in den Gassen sichtbar. Keine Bodenplatte oder gesonderte Hauptstadtgrafik hinterlegen. Die acht Bilder wurden für Vedras mit Bildgenerierung erstellt. Der erste Außenposten stammt aus der [Referenzstudie](https://github.com/markusjungblut/browsergame/blob/7c6ad2f28dbe23b207525c0d02ba4dc630b84c1f/docs/graphics/u3b/settlement.md), die übrigen sieben Motive ergänzen die Reihe. Das Blockhaus von Außenposten II hat wie das erste vier Balkenlagen beiderseits der Tür. Jedes Profil setzt genau eine `realmFlag` auf das Dach oder die Turmspitze. Auf der Detailkarte übernimmt die Fahne das Reichszeichen und weht nach links. Beim Bearbeiten **Wappen** aktivieren. Die Miniatur und die PNG zeigen das Gebäude ohne Anbauteile. Eigene Lichtpunkte und Schneeauflagen bleiben offen.

## Licht und Anbauteile für Gebäudestufen

Die 51 bisherigen Gebäudeprofile `*.building.json` enthalten unter `parts` die Anker der Leuchten, Fenster, Deko und Textilien. Die Hauptbilder, Maße, Anker, Freiflächen und Schattenprofile bleiben erhalten. Die leere Liste am Steinbruch I lässt den offenen Fels dunkel. In allen fünf Stufen der Allianzhalle sind zwei Dachflaggen vorgesehen. Die Farben und Motive gehören zum sichtbaren Gebäude bzw. zur lokalen Laborprobe.

Auf den Stufen IV und V von neun Familien bezeichnet `fabric` den Bereich des gemalten Stoffs. X und Y sind die Mitte im zugeschnittenen Bild. Breite und Höhe beziehen sich beide auf die Bildbreite. `tone` setzt den Weißpunkt für die hellen Falten. Die 18 Bereiche verwenden die Reichsfarbe. Für andersfarbige neue Vorlagen mit wenig Kontrast zum Hintergrund eine separate neutrale Farbmaske vorsehen.

Die [Festung IV](assets/buildings/Festung/Stufe-4.building.json) und [Festung V](assets/buildings/Festung/Stufe-5.building.json) tragen jeweils eine Reichsflagge (`realmFlag`) auf dem großen hinteren Turm. Die Flagge weht nach links und übernimmt die Reichsfarbe des Torwimpels. Im Studio unter **Licht & Anbauteile** im ersten Auswahlfeld unter dem Bild **4 · Reichsflagge** wählen. **3 · Stoff im Bild** bleibt der Torwimpel. Die Stufen I bis III bleiben ohne Flagge.

Die Dachflaggen der Allianzhalle wehen nach links. IV und V übernehmen über `facade` ein Fenster derselben Fassade anstelle des unteren Wimpels. Im Original bleibt er sichtbar. Nach einem Bildwechsel die Anker, den blauen Quellrahmen und den goldenen Zielrahmen im Labor neu prüfen. Am Steinbruch II und IV sitzt das Bodenlicht dichter am Unterstand.

Beide Repositories aktualisieren und das Studio neu starten. Unter **Gebäude → Lichtprobe · drei Gebäude V** die Mitte dreier freier Landhexe wählen. Ein gesetztes Gebäude anklicken und **Licht & Anbauteile** aufklappen. Der [Leitfaden](https://github.com/markusjungblut/browsergame/blob/main/tools/asset-studio/README.md#licht-und-anbauteile) beschreibt Vorschau, Speicherung und Profilübernahme. Reichsfarben, Laternen und Werkzeugvarianten brauchen keine weiteren Hauptbilder.

## Inhalt dieses Archivs

- **`assets/`** — aktive Roh-PNGs und Kataloge:
  - `assets/terrain/` + `terrain_catalog.json` (31 Terrain-Typen)
  - `assets/nature/` + `nature_catalog.json` (Bäume, Büsche, Felsen, Berge, Boden-Decals)
  - `assets/shadows/` + `sprite_shadow_profiles.json` (278 Schattenprofile inkl. 155 handgemalter Polygone)
  - `assets/walls/` (Palisade v5, Steinmauern v7, Stein- & Palisadentore v1)
  - `assets/bridges/`, `assets/buildings/`, `assets/sites/`, `assets/actors/`, `assets/clouds/`, `assets/shorelines/`
  - `assets/icons/` (721 Roh-Icon-PNGs für M26 & Basis-UI)
  - `assets/_inbox/` (Ablageordner für neue ChatGPT-/RigForge-PNGs)
- **`plans/`** — Art-Planungs-JSONs (`terrain_asset_plan.json`, `sprite_catalog_plan.json` usw.)
- **`docs/ICON_INVENTAR.md` & `docs/ICON_KATALOG.csv`** — Roh-Icon-Bestandsliste

## Gebäude im gemeinsamen Kartenatlas

[Gebäudebestand](assets/buildings/) für [Spiel und Studio](https://github.com/markusjungblut/browsergame/tree/main/tools/asset-studio) mit 51 Gebäudebildern und acht Ortsbildern. Holzwerk, Bauernhof, Steinbruch, Eisenmine, Verwaltungssitz, Akademie, Handelskontor, Wachturm, Festung und die geschlossene Allianzhalle haben je fünf Bildstufen. Das restaurierte Wohnhaus hat ein Motiv. Die separate Hafenstudie folgt unten. Die zehn früheren Platzhalter bleiben nur in der Git-Historie.

Für Zentrum und Hauptstadt gelten vorerst dieselben Profilbreiten. Außenposten I und II verwenden 170 und 152 WE, Siedlung I und II 168 und 190 WE, Stadt I und II jeweils 250 WE und Großstadt I und II 300 und 350 WE. Für Großstadt II wird [browsergame #393](https://github.com/markusjungblut/browsergame/pull/393) benötigt. Gespeicherte eigene Breiten im Labor können die Profilwerte überlagern.

Bei den 73 Fenstern der acht Zentren bezeichnen `size` und `height` die sichtbare Breite und Höhe des Glases, beide relativ zur Breite des zugeschnittenen Bildes. Die Mitte liegt bei `x` und `y`. `slope` gibt den Versatz nach unten je Einheit nach rechts an. Die Seiten bleiben senkrecht. 22 Fenster tragen mit `arch` einen Rundbogen. Die Marktlaterne von Stadt I sitzt am rechten Pfosten unterhalb der Markise. Gebäudemaße, Fahnen, Schatten und die übrigen 51 Gebäudeprofile bleiben unverändert.

In den acht Ortsprofilen sitzen insgesamt 73 Fensterlichter und 17 Laternen. Im Labor ein Zentrum oder eine Hauptstadt öffnen und unter **Licht & Anbauteile** zwischen **Tag**, **Nacht** und **02 Uhr** wechseln. Die Laternen bleiben nachts an Türen und Durchgängen sichtbar. Wie viele Fenster nach Mitternacht hell bleiben, hängt vom Standort ab.

Die fünf Holzwerkstufen liegen in `tier1` bis `tier5` als `lumber_camp.png`. Auf I–III wächst die Holzhütte zur offenen Werkstatt. Die späteren Stufen behalten die Architektur der [ersten Reihe](https://github.com/markusjungblut/asset_labor/pull/207) und haben einen kleineren Hackklotz. Der frühere Uploadname Holzfällerlager bleibt gültig. Die übrigen Bilder behalten die Namen aus den Familienordnern. Jedes Motiv hat genau eine aktive Quelle. Die 51 gewöhnlichen Motive haben ein gleichnamiges Profil für Bildbreite, Bodenanker und Freihaltung. Bei 256 Welteinheiten Hexbreite bleiben mindestens 10 % je Seite frei. Holzwerk, Bauernhof und Steinbruch nutzen in Stufe V die maximalen 204,8 Einheiten. Die [Eisenmine](assets/buildings/eisenmine/) ist auf jeder Bildstufe um rund 10 % verkleinert. Die Breiten betragen 73,8, 107,1, 111,6, 168,3 und 184,3 WE. Die Freihaltung folgt der neuen Breite. Die vergessenen M22-Minen erhalten ihren Maßstab im Kartenrenderer. Die anderen sieben Reihen orientieren sich an der Personentür des Bauernhofs V. Das Spielrepo erzeugt die Bodenschatten automatisch aus den vorhandenen PNGs.

Beide Repositories aktualisieren und das Studio starten. Bei bereits geöffnetem Studio die WebP-Atlanten neu bauen. Links **Gebäude** auswählen, eine Stufe anklicken und auf der Karte platzieren. Für den direkten Vergleich **Ganze Reihe setzen** aktivieren und auf das mittlere der fünf freien Landhexe klicken. Ein gesetztes Gebäude direkt anklicken, Stufe oder Maße anpassen und **Übernehmen** wählen. Für Entwürfe steht **Neue Probe · A/B** bereit.

## Benutzung (gewohnter Doppelklick funktioniert weiter!)

Voraussetzung: `browsergame` und `asset_labor` liegen nebeneinander im selben Oberordner:

```text
<projektordner>/
├── browsergame/     <-- Haupt-Repo (Spiel, WebGL2-Engine, Asset-Studio & Skripte)
└── asset_labor/     <-- Dieses Roh-Grafik-Archiv (assets/)
```

- **WebGL2 Asset-Studio starten:** Doppelklick auf `START_WINDOWS.bat` (oder `browsergame\tools\asset-studio\START_STUDIO_WINDOWS.bat` bzw. `npm run studio` in `browsergame/`).
  Der Windows-Starter sucht den Geschwisterordner `browsergame`. Bei einem anderen Speicherort die Umgebungsvariable `VEDRAS_BROWSERGAME_DIR` auf dessen absoluten Pfad setzen. Der Starter meldet getrennt, ob der Ordner oder die Startdatei fehlt. Das Roharchiv stammt aus dem aufgerufenen Labor, sofern `VEDRAS_RAW_ASSETS_DIR` nicht bereits gesetzt ist.
- **Neue ChatGPT-PNGs importieren:** Bilder in `assets\_inbox\...` ablegen → Doppelklick auf `IMPORT_CHATGPT_INBOX.bat` (baut die WebP-Atlanten direkt nach `browsergame\public\game-assets\`).

### Hafen I–V · Arbeitsprobe zu [browsergame #399](https://github.com/markusjungblut/browsergame/pull/399)

**Aktueller Stand.** [Hafen IV](assets/buildings/harbor/Hafen_4.png) und [Hafen V](assets/buildings/harbor/Hafen_5.png) entstehen aus [gemalten Einzelmotiven und zwei Layouts](assets/harbor-modules/README.md). Die fertigen PNGs samt Profilen und Dachschnee liegen im normalen Importpfad. Nach dem Aktualisieren beider Zweige die WebP-Atlanten neu bauen. [Vergleich und Prüfprotokoll](https://github.com/markusjungblut/browsergame/blob/fix/u3b-hafen-anleitung/docs/graphics/u3b/hafen/Module/README.md).

I–III nutzen weiterhin den vorherigen Aufbau mit Schatten beim Export. Die Einzelprüfungen im Spielrepo zeigen auch frühere Bildstände.

Nur der Weg zum Land ist separat. Unter `access/` teilen gegenüberliegende Richtungen die gemalte Perspektive, mit eigener Lage je Richtung. `accessRect` beschreibt links, oben, Breite und Höhe des zugeschnittenen Bildes relativ zum Hexzentrum in Welteinheiten. Die diagonalen Profile liefern zusätzlich die gemessene Quersteigung `plankSlope` nach Einpassung in `accessRect` (+0,730 für NO und SW, −0,965 für SO und NW). Der Renderer richtet die Bohlen damit parallel zur zugehörigen Hexkante aus. O und W bleiben unverändert. Voraussetzung ist der neue Exporter aus #399. Keine weiteren Gebäudestufen, kein SVG-Baukasten. Bilder und Anschlüsse stehen zur visuellen Prüfung.

**Bildstudie Hexkai.** I–III wachsen von der Fischerhütte über den erweiterten offenen Unterstand zur Lagerhütte mit Handkran. IV erhält eine massive Kaimauer und V einen gepflasterten Kai. Die Bildbreiten betragen 94, 122, 165, 176 und 176 Welteinheiten. Anker am zugeschnittenen Bild messen. Bei III verschiebt der rechts überstehende Ausleger die Deckmitte auf 44,627 % der Bildbreite. Die diagonalen Deckkanten folgen der Rastersteigung 0,85 ÷ √3. Die kleinen Stoffbanner sitzen an der Wand. Die vorherige [Reihe mit Pfahlkreuz](https://github.com/markusjungblut/asset_labor/tree/0913f2a/assets/buildings/harbor) bleibt im Verlauf erhalten. Für die neuen Profile beide Entwürfe zusammen verwenden. Die Laufachsen der breiten Stege reichen vom Radius 32 bis 148 durch die jeweilige Kantenmitte bei 128. Der größere Kai verdeckt den inneren Abschnitt.

[Vier-Hex-Allianzdepot · editierbare Laborprobe 0243](assets/depot-modules/README.md)
