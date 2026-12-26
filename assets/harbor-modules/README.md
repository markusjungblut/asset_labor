# Hafenmodule IV und V

Die beiden Layouts platzieren gemalte Einzelmotive. Die Spielkarte verwendet die fertig gebauten PNGs in [buildings/harbor](../buildings/harbor). Der Steg bleibt ein eigenes Teilbild.

- `quay4.webp` und `quay5.webp` sind die gemalten Oberflächen der leeren Kais. Die Geometrie liegt im Spielrepo in `tools/asset-studio/scripts/harbor-deck.mjs`.
- Jede Zeile in `objects` enthält den Modulnamen ohne Endung, die linke Bildkante relativ zur Deckmitte, die untere Bildkante relativ zur Deckmitte und die Breite. Alle Maße in Welteinheiten, Y nach unten. Die Reihenfolge läuft von hinten nach vorne.
- Bei neuem Speicher die Positionen von Wandstoff und Lampe sowie die Dachflächen für Schnee prüfen. Bei neuen Kaibildern auch die Anschlüsse zwischen Pflaster und Wasserfront einmessen.
- Einzelne Motivdateien samt Bildrand ersetzen. Der Modulbau berechnet die Schatten aus dem jeweiligen Alphakanal. Der äußere Wasserschatten entsteht beim Atlasexport.

Im benachbarten browsergame-Checkout mit installierten Projektabhängigkeiten und Python 3 mit Pillow ausführen.

```sh
node tools/asset-studio/scripts/harbor-deck.mjs ../asset_labor/assets
npm run assets:sync -- --assets ../asset_labor/assets --out public/game-assets
```

Der erste Befehl erzeugt für beide Stufen Hauptbild, Schnee und Profil neu. Für eine getrennte Probe ein vorhandenes Ausgabeverzeichnis als zweites Argument angeben. Beim normalen Laden der fertigen Grafiken genügt der Atlasexport.
