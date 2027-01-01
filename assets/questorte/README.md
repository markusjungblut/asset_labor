# M22 und Questorte

**Bildstudie vom 01.01.2027** · 56 freigestellte PNGs für 40 verschiedene Orte. Die [Ortskartei](orte.json) gruppiert die Bilder nach ihrem Motiv. Vier Orte haben drei Zustände, acht haben zwei und 28 haben ein Einzelbild.

| Ruine | Im Bau | Bewohnt |
| --- | --- | --- |
| ![Hausruine](abandoned_house_06.png) | ![Dachstuhl](kraeuterhaus_bau.png) | ![Kräuterhaus](kraeuterhaus.png) |
| ![Verlassene Hütte](abandoned_house_07.png) | ![Dach wird gedeckt](jaegerhuette_bau.png) | ![Jägerhütte](jaegerhuette.png) |

Die sechs Bilder oben sind für den Detailvergleich vergrößert. Die Kartenbreiten stehen im Katalog.

## Anschauen

1. Beide Repositories aktualisieren. Im zugehörigen `browsergame` das Asset-Studio starten und **Fundort → M22 & Questorte vergleichen** öffnen. Bei Standardport führt [dieser Link](http://127.0.0.1:8780/studio.html?probe=questorte) direkt zur Bauprobe.
2. **Vergleich** zeigt die Motivtafeln. Die letzte Reihe enthält bestehende Kartenobjekte. **Einzelprobe** erlaubt den Bildwechsel am selben Hex. Auf ein freies passendes Feld in der Nähe klicken, um das einzelne Motiv zu versetzen. Das große Bild rechts öffnet die PNG-Datei.
3. Im Questlabor unter **Ablauf und Dateien → Grafikbedarf → Bestand → Questorte** suchen. `M22-Entwurf` findet die zwölf neuen Varianten. **Verwandte Varianten** verbindet etwa das Kräuterhaus mit Ruine und Baustelle. Die hinterlegten Ideen dienen der Suche und dem Entwurf. Keine automatische Zuteilung an eine laufende Quest.

## Bildfamilien

- Haus, Scheune, Wachturm und vergessene Eisenmine bekommen je zwei Entwürfe mit den Endungen `06` und `07`. Für Steinkreis, Obelisk, Wasserstelle und Oase gibt es je eine `06`. Diese zwölf Bilder liegen nur hier. Die fünf Varianten unter [sites](../sites/) bleiben erhalten.
- Kräuterhaus, Jägerhütte, Holzwerk und Dorfbrunnen zeigen jeweils Verfall, Arbeiten und Abschluss. Signalwarte, Rundwarte, Leuchtfeuer und roter Planwagen haben je zwei Fassungen.
- Höhle, Siegelhaus, Krypta und Sonnentempel zeigen je einen geschlossenen und einen offenen Zugang. Für den verschwundenen Kartographen gibt es unter anderem das Fischerhaus, Ivens Lager, die Fundkiefer und einen Nebeneingang.
- Die weiteren Einzelmotive umfassen Dorfhandwerk, Reisestationen, Lager, Inseln und Landmarken. Das sichtbare Bild legt keine Spielregel, Platzierung oder Belohnung fest.

## Kartei und Maßstab

Ein Ort hat `name`, `idee` und eine geordnete Liste `bilder`. Die folgende Tabelle beschreibt die Felder je Bild.

| Feld | Bedeutung |
| --- | --- |
| `id`, `phase` | Dateiname ohne Endung und kurze Bezeichnung des Bildzustands. |
| `we` | Breite in Welteinheiten im Vergleich, bei 256 WE je Hexbreite. Die Höhe folgt proportional. |
| `anker` | Relatives x und y des Bodenankers ab linker oberer Ecke des Alpha-Zuschnitts. |
| `tuer` | Falls vermessen, x der Türmitte, y am Sturz und y der Schwelle, in Pixeln desselben Zuschnitts. |
| `m22` | Nur für die zwölf Kandidaten. Bestehende Familie für Suche und Schattenerzeugung. |
| `profil` | Falls angegeben, Schattenprofil aus dem regulären Exporter. |

Für den Alpha-Zuschnitt zählen Pixel mit Alpha über 12. Jede PNG hat zusätzlich vier transparente Pixel Außenrand. Bei Größen- oder Motivänderungen Anker und Schwellen prüfen. Die simulierten Bauzustände ersetzen keine Gebäudeprofile.

## Herkunft und Export

Die Illustrationen wurden für Vedras mit der Bildgenerierung von OpenAI und den vorhandenen Projektmotiven als Gestaltungsreferenz erzeugt. Grundlage waren die acht Fundortfamilien und Gebäudebilder aus `asset_labor` bei `a7d5bf1`, unter anderem restauriertes Wohnhaus, Bauernhof, Holzwerk, Wachturm und Handelskontor. Aus 14 Vierergruppen wurde jedes Motiv freigestellt und einzeln als RGBA-PNG abgelegt. Die Einzelbilder bilden die Quelle. Die Gestaltungsabnahme steht aus.

[probe](probe/) enthält einen gesonderten Laboratlas mit 56 Bildern und 56 getrennten Bodenschatten. Die Seite wird nur im Vergleich benötigt. Bei nebeneinander liegenden Repositories erzeugen und prüfen diese Befehle im Verzeichnis `browsergame` den Atlas nach Änderungen.

```sh
python3 tools/asset-studio/scripts/questorte_atlas.py ../asset_labor
node tools/asset-studio/tests/questorte-assets.mjs
```

Der Export braucht Pillow mit WebP-Unterstützung. Die Schatten verwenden die bestehende [Sonnenkonfiguration](../shadows/sprite_shadow_profiles.json). `probe.json` enthält den Katalogprüfwert, die Abmessungen, Ausschnitte, UV-Koordinaten und den Prüfwert der WebP-Seite. Nach einer Neuerzeugung die Seite im Browser neu laden. Die reguläre WebP-Erzeugung des Spiels übernimmt diese Entwürfe nicht.
