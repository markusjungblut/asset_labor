# Vier-Hex-Allianzdepot · Labor 0243

Diese Probe gehört zum Asset-Studio des Spielrepos. Keine Registrierung im Standardatlas. Die zehn Konzeptbögen in browsergame unter docs/graphics/u3b/allianzdepot sind Stil- und Bauvorlage. Die Modelle a bis c bleiben als technische Vergleichsreihe erhalten.

## Offene Stufe V · 5d

Im Asset-Labor **Depot V · offen** wählen. Nur diese neue Fassung verzichtet auf die äußere Einfassung und nutzt die zusätzliche Breite der Flügel. Die fünf freigestellten KI-Illustrationen in `5d` wurden einzeln für Vedras erzeugt. `hall.png` zeigt die Waage, `north.png` den Speicher, `west.png` das Holzlager, `east.png` den Steinflügel und `south.png` das Eisenmagazin. `passages.png` liefert die zwei Grundmotive für vier gedeckte Verbindungen. `cargo.png` enthält neun Warenmotive für 20 schaltbare Gruppen. Die Flagge stammt aus dem vorhandenen Gebäudeatlas.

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
