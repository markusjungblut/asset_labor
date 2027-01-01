# Gemeinschaftsbauten, Domänen und Weltwunder im Asset-Labor

Im [zugehörigen Spielrepo](https://github.com/markusjungblut/browsergame) das Studio mit diesem Roharchiv öffnen und **Mehrhex-Anlagen** wählen. Unter **Gebäude · A/B → Weltwunder · 9 Hexe** öffnet sich die Große Bibliothek. Mit **Zwei Anlagen vergleichen** stehen vier oder neun Hexe pro Seite zur Wahl. [Der Speicherhof](../depot-modules/README.md) hat eigene belegbare Lager. Alle Ansichten sind Laborproben.

## Bestand

`katalog.json` enthält die S5-Schlüssel und Namen. Die vier Gemeinschaftsbauten und acht Domänen besitzen je fünf Bildstufen. Alle sieben Weltwunder haben je ein neutrales Fundament und die fünf Bauphasen I–V. Der [Bildvergleich](https://github.com/markusjungblut/browsergame/blob/main/docs/graphics/u3b/WELTWUNDER.md) zeigt sie im Spielmaßstab.

| Gruppe          | Verzeichnisse                                                             |
| --------------- | ------------------------------------------------------------------------- |
| Gemeinschaft    | `monument`, `academy`, `trade_center`, `supply_store`                     |
| Ressourcen      | `granary`, `forest`, `quarry`, `iron`                                     |
| Weitere Domänen | `archive`, `trade`, `sanctuary`, `fortress`                               |
| Weltwunder      | `library`, `colossus`, `gardens`, `lighthouse`, `oracle`, `hall`, `forge` |

## Rohmaterial und Registrierung

Die 70 PNG-Quellen unter `quellen/` wurden per Bildgenerierung für Vedras ausgearbeitet. Die Module verwenden außerdem die vorhandenen Bäume und Büsche aus `nature`, `buildings/tier5/lumber_camp.png`, `sites/iron_deposit/iron_cuts_02.png`, das vorhandene Pflaster aus `depot-modules/hof-c` sowie die Textur `terrain/badlands_02.png` für Arbeitsflächen. Die verschneite Eiche gehört nur zur Probe. Die Naturregistrierung und das Gelände des Spiels bleiben unverändert.

- Die MJS-Datei zum Schlüssel benennt die Quellbögen und deren Prüfsummen, Eigenverschattung, Zuschnitte, Fassaden, Dachflächen, Lichtquellen und Aufstellung. Mehrere Motive teilen beispielsweise Hecken, Marktstände oder Lagergerät.
- `register.mjs` beschreibt die Fußpunkte in Bildpixeln und die Übertragung in projizierte Welteinheiten. `at` führt zuerst die aufrechte Raute und dann die beiden schrägen Lagen. Eine Gegenrichtung ändert den Anker. Sie dreht oder spiegelt kein Bild. Die Sonne bleibt rechts.
- `zufahrten.mjs` führt unbefestigte Wege von der jeweiligen Einfahrt zu aktiven Bauteilen. Die Position eines Tores ist damit auch bei geändertem Grundriss das Ziel. `natur.mjs` registriert Sommer- und Winterbäume an derselben Wurzel.
- Die Eisenmine hat einen eigenen Förderturm mit offener Leiterseite. Auf IV und V steht das offene Erzlager neben der Sortierbank. Die Große Schmiede verwendet ab IV das Beschlaglager aus `beschlag.png`. Von `hammerwerk.png` bleiben Antrieb, Kohlelager und Meisterhaus im Atlas. Das frühere offene Hammergebäude entfällt in beiden Jahreszeiten.
- Handelszentrum, Versorgungslager und Handelsmetropole verwenden denselben Kistenstapel aus `fracht.png`. Die neue Holzwarte gehört zum Königlichen Forst. Beim Austausch des Holzwerks V auch den Hackklotz, Sägebock und die übrigen wiederverwendeten Ausschnitte prüfen.

## Schnee und Wasser

Die 206 festen, anhand der tatsächlichen Bildausschnitte ausgearbeiteten PNGs unter [winter](winter/) bedienen auch mehrfach verwendete Teile. Der Dateiname besteht aus Quellname, linker und oberer Schnittkante in Bildpixeln. Bei abgedeckten Bauzuständen kommt die Bauteil-ID dazu. Die Auflage hat vor dem Beschnitt dieselbe Größe wie der Sommerausschnitt. Der Export verwirft leere Auflagen und Schnee außerhalb seiner Alphakontur. Winterpflanzen behalten ihre eigenen Bilder und Fußpunkte.

Die Eigenschaft `water` begrenzt die bewegte Wasseroberfläche auf einen Ausschnitt der sichtbaren Grafik. Die vier Werte sind linke, obere, rechte und untere Kante zwischen 0 und 1 nach Beschnitt. Besonders kleine Flächen wie den Ziehbrunnen nach jedem Motivwechsel im Labor prüfen. Schnee, Schatten und die Erinnerung an einen früheren Sichtstand erhalten keinen eigenen Welleneffekt.

## Neun Hexe

- `grundstein.mjs` registriert sechs Zeichen, drei Fundamentformen und wiederverwendetes Baugerät des Leuchtturms. Dessen ursprüngliche Windrose bleibt das siebte Zeichen. Auf dem neutralen Fundament stehen weder Gerüst noch Flagge. Die sechs neuen Werke behalten ein kleines Zeichen am Bauplatz bis III. Ab IV wechselt der Flaggenanker von der Baustelle zur Anlage.
- Die Lage ändert die Verteilung der Nebengebäude, die Lichtseite der einzeln gezeichneten Flügel bleibt erhalten. In `gusswinkel.png` folgt der First der Gießhalle der Längsseite der Werkstatt. Vom früheren Bogen `giesshof.png` werden der Erzstapel und die Wanne weiterverwendet.
- `boden/hof-3` enthält den abgetretenen Rand des Fundaments sowie die drei Grundrisse für Baustellenwege, Pflaster und Raster. Für die Vollendung liegen je drei auf die Tore und Hofgebäude abgestimmte Zufahrten mit den Schatten im selben WebP. Die Tests im Spielrepo prüfen auch die gemeinsamen Böden auf Überstand. Die Statuen, Tore und Wege haben keine Wirkung auf Begehbarkeit, Sicht oder Besitz.
- Die Bibliothek belegt die beiden Wandelgänge in jeder Lage. Bei seitlicher Schreibstube führt eine zusätzliche Arkade zum nächsten Turm. Ein `null` für eine Lage in `at(...)` spart die dort entbehrliche Wiederholung aus. Der Anschluss wird in der Laborprüfung an beiden Enden über die tatsächliche Silhouette kontrolliert. Bei der Halle des Ruhms folgt die Pflasterung der linken Säulenreihe. Eine Verschiebung dieser Reihe erfordert deshalb auch den Neuaufbau der Schattenseite.
- Änderungen an gemeinsamen Vorlagen betreffen mehrere Exporte. Nach Änderungen an den Bauteilen des Leuchtturms auch die über `grundstein.mjs` zugreifenden Werke prüfen. Für neue Wege müssen die aktiven Bauteilnamen in `zufahrten.mjs` auf allen drei Grundrissen passen.

## Export

Im Spielrepo nach Installation der Studio-Werkzeuge ausführen. Für die Betrachtung muss nichts neu gebaut werden.

```sh
node tools/asset-studio/scripts/mehrhex.mjs ../asset_labor/assets
node tools/asset-studio/tests/mehrhex.mjs ../asset_labor/assets
```

Nach dem Pfad können einzelne Schlüssel folgen. `boden` baut die beiden gemeinsamen Bodenseiten neu. `--layout` ist für reine Positions- und Lichtänderungen ohne neue Bildteile vorgesehen. Bei einem verschobenen Weganker das gesamte betroffene Motiv einschließlich Zufahrten neu bauen. Eine neue Quelle mit geänderter Prüfsumme braucht eine neue Kontrolle der Lichtflächen.

Die WebGL-Probe lädt pro Anlage die passende Bodenseite aus `boden/`, die lokalen Seiten `artwork.webp`, `shadows.webp` und bei Bedarf `winter.webp`. `layout.json` beschreibt alle Phasen des Motivs einschließlich vom Vordergrund verdeckter Lichter. Weder PNG-Quellen noch Modulskripte gelangen in die normale Spielwelt. Die Ausschnitte, Pflaster und Arbeitsflächen haben keine Auswirkungen auf Wegkosten oder Befestigungsrechte.
