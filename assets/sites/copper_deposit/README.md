# Kupfererz · natürliche Lagerstätte

Die vier großen Hauptformen stammen aus dem [Kupferbogen für Vedras](https://github.com/markusjungblut/browsergame/blob/58511bc2fe6210cabdc04cb0c722c29037d92ff5/docs/graphics/r5-konzept/kupfererz.png). Der Fundort-Exporter hat sie anhand ihrer Alphakonturen vereinzelt. Die Nummern 01 bis 04 entsprechen A bis D. Die vier zusätzlichen Bögen wurden mit Bildgenerierung speziell für Vedras anhand des Kupferbogens und des [ersten Eisenbogens](../iron_deposit/iron_cuts_01.png) erstellt.

| Quelle | Einzelstücke |
| --- | ---: |
| [Bruchstücke und Platten](copper_cuts_01.png) | 9 |
| [Große Brocken und Keile](copper_cuts_02.png) | 7 |
| [Schmale Splitter](copper_cuts_03.png) | 10 |
| [Knollen und Geröll](copper_cuts_04.png) | 11 |

Die ursprünglichen Breiten der Stücke steuern ihre Grundgröße. Der reguläre WebP-Export zerlegt die Bögen, erhält diese Maße und erzeugt die Schatten. Die Karte verteilt je Hex eine Auswahl aus den 37 Einzelstücken um eine oder zwei Hauptformen.

Mit [browsergame #400](https://github.com/markusjungblut/browsergame/pull/400) im Asset-Labor **Fundort → Kupfererz** oder **Kupfer und Eisen vergleichen** wählen. Das Studio liest diesen Ordner aus dem lokal ausgecheckten Roharchiv. Beim ersten Start nach dem Wechsel aktualisiert es den Atlas. In einem bereits laufenden Studio **WebP-Atlanten bauen**.
