# Gemeinschaftsbauten, Domänen und Weltwunder im Asset-Labor

Im [zugehörigen Spielrepo](https://github.com/markusjungblut/browsergame/pull/405) das Studio mit diesem Roharchiv öffnen und **Mehrhex-Anlagen** wählen. Unter **Gebäude · A/B → Weltwunder · 9 Hexe** öffnet sich die Große Bibliothek. Mit **Zwei Anlagen vergleichen** stehen vier oder neun Hexe pro Seite zur Wahl. [Der Speicherhof](../depot-modules/README.md) hat eigene belegbare Lager. Alle Ansichten sind Laborproben.

## Bestand

`katalog.json` enthält die S5-Schlüssel und Namen. Die vier Gemeinschaftsbauten und acht Domänen besitzen je fünf Bildstufen. Alle sieben Weltwunder haben je ein neutrales Fundament und die fünf Bauphasen I–V. Der [Bildvergleich](https://github.com/markusjungblut/browsergame/blob/fix/u3b-speichergasse-v/docs/graphics/u3b/WELTWUNDER.md) zeigt sie im Spielmaßstab.

| Gruppe          | Verzeichnisse                                                             |
| --------------- | ------------------------------------------------------------------------- |
| Gemeinschaft    | `monument`, `academy`, `trade_center`, `supply_store`                     |
| Ressourcen      | `granary`, `forest`, `quarry`, `iron`                                     |
| Weitere Domänen | `archive`, `trade`, `sanctuary`, `fortress`                               |
| Weltwunder      | `library`, `colossus`, `gardens`, `lighthouse`, `oracle`, `hall`, `forge` |

## Rohmaterial und Registrierung

Die 62 PNG-Quellen unter `quellen/` wurden per Bildgenerierung für Vedras ausgearbeitet. Die 32 neuen Bögen ergänzen die sechs neuen Wunder, die Bauformen und den Hof des Leuchtturms. Die Module verwenden außerdem die vorhandenen Bäume und Büsche aus `nature`, `buildings/tier5/lumber_camp.png`, `sites/iron_deposit/iron_cuts_02.png`, das vorhandene Pflaster aus `depot-modules/hof-c` sowie die Textur `terrain/badlands_02.png` für Arbeitsflächen. Die verschneite Eiche gehört nur zur Probe. Die Naturregistrierung und das Gelände des Spiels bleiben unverändert.

- Die MJS-Datei zum Schlüssel benennt die Quellbögen und deren Prüfsummen, Eigenverschattung, Zuschnitte, Fassaden, Dachflächen, Lichtquellen und Aufstellung. Mehrere Motive teilen beispielsweise Hecken, Marktstände oder Lagergerät.
- `register.mjs` beschreibt die Fußpunkte in Bildpixeln und die Übertragung in projizierte Welteinheiten. `at` führt zuerst die aufrechte Raute und dann die beiden schrägen Lagen. Eine Gegenrichtung ändert den Anker. Sie dreht oder spiegelt kein Bild. Die Sonne bleibt rechts.
- `zufahrten.mjs` führt unbefestigte Wege von der jeweiligen Einfahrt zu aktiven Bauteilen. Die Position eines Tores ist damit auch bei geändertem Grundriss das Ziel. `natur.mjs` registriert Sommer- und Winterbäume an derselben Wurzel.
- Auf IV und V der Eisenmine ersetzt das Pochwerk die zweite offene Sortierbank. Der Quellbogen `pochwerk.png` hält die beiden Achsen des Stollens ein. Auflager, Eigenverschattung und Schnee auf den Holzschindeln sind in `iron.mjs` registriert.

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
