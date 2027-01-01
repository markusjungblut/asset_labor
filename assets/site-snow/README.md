# Schnee auf Vorkommen, Fundorten und Dungeonzugängen

Die 122 transparenten PNGs liegen jeweils im Bildrahmen des gleichnamigen Originals unter [sites](../sites/). Acht Lagerstättenfamilien verwenden je vier Hauptmotive und vier Bögen mit zusammen 37 Einzelstücken. 58 Einzelbilder kommen für Ruinen und Zugänge hinzu. Das ergibt 386 Wintermotive im Atlas. Oasen und Wasserstellen bleiben frei.

| Kartenfamilie | 01–03 | 04–06 |
| --- | --- | --- |
| `dungeon_cave` | Höhle | Stollentor |
| `dungeon_crypt` | Krypta | Hügelgrab |
| `dungeon_fortress_ruin` | Festungsruine | Ruinengrabung |
| `dungeon_temple` | Tempel | Versunkenes Heiligtum |

Die neuen Kartenmotive wurden für Vedras bildgeneriert und anhand der Gebäudeperspektive ausgewählt. Die Motivnamen ändern keine Dungeonregel. Die alten vier Illustrationen bleiben in [adventures/entrances](../adventures/entrances/) für die Abenteueransicht erhalten. Zur Wachturmruine gehören 01–05 und 08–11. Die Nummern 06 und 07 bleiben für das separate [Questlabor](../questorte/README.md) reserviert. Verlassenes Haus, Scheune, vergessene Eisenmine, Obelisk und Steinkreis haben je fünf Auflagen.

Der Export im Repository browsergame übernimmt Zuschnitt, Alphakontur und Schatten vom Original. Die Schneeauflagen deshalb weder verschieben noch separat beschneiden. Beim Austausch eines Motivs die Auflage mitprüfen. `tools/asset-studio/scripts/deposit-snow.mjs` prüft und kopiert die 32 bildbasierten Hauptauflagen. Nur die kleinen Streuteile der Vorkommen entstehen über ihre aufwärts gerichteten Alphakanten. Die fertigen PNGs reichen für den WebP-Export aus.

Im Asset-Labor das Gelände unter dem Fundort zwischen Grasland und Schneefeld oder gefrorener Tundra wechseln. Die Anordnung der Stücke bleibt gleich.
