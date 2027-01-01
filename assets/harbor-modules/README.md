# Hafenmodule IV und V

Die beiden Layouts platzieren gemalte Einzelmotive. Die Spielkarte verwendet die fertig gebauten PNGs in [buildings/harbor](../buildings/harbor). Der Steg bleibt ein eigenes Teilbild.

- `quay4.webp` und `quay5.webp` sind die gemalten Oberflächen der leeren Kais. Die Geometrie liegt im Spielrepo in `tools/asset-studio/scripts/harbor-deck.mjs`.
- Jede Zeile in `objects` enthält den Modulnamen ohne Endung, die linke Bildkante relativ zur Deckmitte, die untere Bildkante relativ zur Deckmitte und die Breite. Alle Maße in Welteinheiten, Y nach unten. Die Reihenfolge läuft von hinten nach vorne.
- Bei neuem Speicher die Positionen von Wandstoff und Lampe sowie die Dachflächen für Schnee prüfen. Bei neuen Kaibildern auch die Anschlüsse zwischen Pflaster und Wasserfront einmessen.
- Einzelne Motivdateien samt Bildrand ersetzen. Der Modulbau berechnet die Schatten aus dem jeweiligen Alphakanal. Der äußere Wasserschatten entsteht beim Atlasexport.

Im benachbarten browsergame-Checkout mit installierten Projektabhängigkeiten ausführen. Der Atlasexport benötigt zusätzlich Python 3 mit Pillow.

```sh
node tools/asset-studio/scripts/harbor-deck.mjs ../asset_labor/assets
npm run assets:sync -- --assets ../asset_labor/assets --out public/game-assets
```

Der erste Befehl erzeugt für beide Stufen Hauptbild und Profil neu. Für eine getrennte Probe ein vorhandenes Ausgabeverzeichnis als zweites Argument angeben. Beim normalen Laden der fertigen Grafiken genügt der Atlasexport.

Beide Kais sind 176 WE breit mit 19 WE Mauerhöhe. Die neuen Kräne stehen auf Rahmen mit flacherer Ansicht. Unter den Dachauslegern bleiben die Ladeluken offen. Die Fußlinien für die Projektion liegen in `harbor-projection.mjs` im Spielrepo. Bei Motivwechsel auch diese Linien neu einmessen. Mit `HARBOR_PROOF` als Pfad zu einem bestehenden Ordner schreibt der Modulbau die beiden Deckschatten zusätzlich als separate PNGs.

## Holzkais I–III

Die Originalbilder bleiben erhalten. Die drei Dateien `Hafen_N.deck.webp` neben den PNGs sind Graustufenmasken für den Schatten auf den Bohlen. Sie haben dieselbe Bildgröße wie das jeweilige unbeschnittene Motiv. Der Spiel-Exporter schneidet beide mit denselben Grenzen zu. Der Wasserschatten bleibt getrennt.

Bei einem Motivwechsel zuerst die Flächen und Höhen in `tools/asset-studio/scripts/harbor-timber.mjs` im Spielrepo nachmessen. Referenzbreite 480 Pixel. Dann aus dem Spielrepo `node tools/asset-studio/scripts/harbor-timber.mjs ../asset_labor/assets` ausführen und die Atlanten neu bauen. Diese Masken enthalten weder Farbe noch Beleuchtung der Gebäudewände.

## Schnee auf Hafen I–V

Alle fünf `Hafen_N.snow.png` liegen neben dem passenden Original. Im Studio unter **Gebäude → Schnee bearbeiten** lässt sich jede Stufe separat prüfen und ändern. Der normale Modulbau und der WebP-Export lassen diese PNGs unangetastet.

Die Speicher IV und V sind einschließlich Bildrand 86 und 106 WE breit. Die bildbasierten Schneeauflagen folgen dem fertigen Hafenbild. Bei geänderten Motiven Dächer, Ladeluken und Kaikanten neu prüfen. Im Spielrepo gleicht `node tools/asset-studio/scripts/harbor-snow.mjs ../asset_labor/assets` alle fünf Auflagen mit Größe und Silhouette ab. Ein optionaler Zielordner erhält Kopien der geprüften Auflagen. Die Originale bleiben auch bei einem erneuten Lauf unverändert.

## Gemeinsame Sonne

Die aktualisierten Compiler in browsergame verwenden auf dem Deck dieselbe Richtung wie beim Gebäudeschatten. Stufen I bis III liefern eigene Deckmasken, Stufen IV und V bereits zusammengesetzte PNGs. Die Schatten auf dem Wasser entstehen weiterhin separat.

`receivers.json` enthält die SHA-256-Werte der fünf Originale und drei Deckmasken. Das Labor baut beim Export einer abweichenden Sonne nur passende Originale in einem temporären Verzeichnis neu. Geänderte Zeichnungen bleiben erhalten. Bei einer neuen Fassung nach der Sichtprüfung die Prüfsummen der freigegebenen Motive aktualisieren. Die Schneeauflagen und die Position der Anbauteile bleiben unverändert.
