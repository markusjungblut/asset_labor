# Marmor · natürliche Lagerstätte

Die vier großen Schollen stammen aus dem [Marmorentwurf für Vedras](https://github.com/markusjungblut/browsergame/blob/58511bc2fe6210cabdc04cb0c722c29037d92ff5/docs/graphics/r5-konzept/marmor.png). Der Fundort-Exporter hat sie anhand ihrer Alphakonturen vereinzelt. 01 bis 04 entsprechen A bis D. Die vier zusätzlichen Bögen entstanden mit Bildgenerierung für Vedras nach dem Marmorentwurf und dem [ersten Eisenbogen](../iron_deposit/iron_cuts_01.png).

| Quelle | Einzelstücke |
| --- | ---: |
| [Bruchplatten](marble_cuts_01.png) | 9 |
| [Größere Brocken und Keile](marble_cuts_02.png) | 7 |
| [Schmale Splitter](marble_cuts_03.png) | 10 |
| [Kompakte Bruchstücke](marble_cuts_04.png) | 11 |

Die grauen Adern verlaufen über die Bruchflächen. Die Bögen enthalten weder Kartenboden noch Bodenschatten. Der WebP-Export zerlegt sie in 37 Stücke und erzeugt für jedes einen eigenen Schatten. Die Karte wählt je Hex eine oder zwei Schollen und vier bis acht kleinere Stücke aus. Die Quellbreite geht in die Skalierung ein.

Mit [browsergame #400](https://github.com/markusjungblut/browsergame/pull/400) im Asset-Labor **Fundort → Marmor** wählen. **Marmor im Vergleich** öffnet die vier Reihen mit Hexraster. Beide Repositories aktualisieren und das Studio neu starten. In einem bereits laufenden Studio **WebP-Atlanten bauen**.
