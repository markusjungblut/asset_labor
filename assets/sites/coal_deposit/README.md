# Kohle · natürliche Lagerstätte

Die vier großen Flöze stammen aus dem [Kohleentwurf für Vedras](https://github.com/markusjungblut/browsergame/blob/58511bc2fe6210cabdc04cb0c722c29037d92ff5/docs/graphics/r5-konzept/kohlebrocken.png). Der Fundort-Exporter hat sie anhand ihrer Alphakonturen vereinzelt. 01 bis 04 entsprechen A bis D. Die vier zusätzlichen Bögen entstanden mit Bildgenerierung für Vedras nach dem Kohleentwurf und dem [ersten Eisenbogen](../iron_deposit/iron_cuts_01.png).

| Quelle | Einzelstücke |
| --- | ---: |
| [Flache Bruchplatten](coal_cuts_01.png) | 9 |
| [Geschichtete Blöcke und Keile](coal_cuts_02.png) | 7 |
| [Schmale Splitter](coal_cuts_03.png) | 10 |
| [Kompakte Kohlebrocken](coal_cuts_04.png) | 11 |

Der WebP-Export zerlegt die Bögen in 37 Stücke und erzeugt für jedes einen eigenen Schatten. Die Breite des jeweiligen Ausschnitts fließt in die Skalierung ein. Die Karte wählt je Hex ein bis zwei Flöze sowie vier bis acht kleinere Stücke aus.

Mit [browsergame #400](https://github.com/markusjungblut/browsergame/pull/400) im Asset-Labor **Fundort → Kohle** wählen. **Kohle, Kupfer und Eisen** öffnet die Vergleichsfläche mit Hexraster. Für den lokalen Vergleich beide Repositories aktualisieren und das Studio neu starten. In einem bereits laufenden Studio **WebP-Atlanten bauen**.
