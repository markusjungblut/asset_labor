# Vedras Reiche – Roh-Grafik-Archiv (`asset_labor`, Option 1)

Dieses Repository ist seit der **P4b-/Option-1-Konsolidierung** das schlanke, reine **Roh-PNG- & Katalog-Archiv** von *Vedras Reiche*.

Sämtlicher ausführbarer Code — **WebGL2 Asset-Studio**, **Geografie-Labor**, **WebP-Export-Pipeline** und **ChatGPT-Inbox-Importer** — lebt ab sofort zentral im Haupt-Repository **`browsergame/tools/asset-studio/`**, damit es nur noch **ein** Entwicklungs-Repo ohne Doppel-PRs gibt und `browsergame/.git` dauerhaft bei ~21 MB bleibt.

## Licht und Anbauteile für Gebäudestufen

Die 51 Dateien `*.building.json` enthalten unter `parts` die Anker der Leuchten, Fenster, Deko und Textilien. Die Hauptbilder, Maße, Anker, Freiflächen und Schattenprofile bleiben erhalten. Die leere Liste am Steinbruch I lässt den offenen Fels dunkel. In allen fünf Stufen der Allianzhalle sind zwei Dachflaggen vorgesehen. Die Farben und Motive gehören zum sichtbaren Gebäude bzw. zur lokalen Laborprobe.

Auf den Stufen IV und V von neun Familien bezeichnet `fabric` den Bereich des gemalten Stoffs. X und Y sind die Mitte im zugeschnittenen Bild. Breite und Höhe beziehen sich beide auf die Bildbreite. `tone` setzt den Weißpunkt für die hellen Falten. Die 18 Bereiche verwenden die Reichsfarbe. Für andersfarbige neue Vorlagen mit wenig Kontrast zum Hintergrund eine separate neutrale Farbmaske vorsehen.

Die [Festung IV](assets/buildings/Festung/Stufe-4.building.json) und [Festung V](assets/buildings/Festung/Stufe-5.building.json) tragen jeweils eine Reichsflagge (`realmFlag`) auf dem großen hinteren Turm. Die Flagge weht nach links und übernimmt die Reichsfarbe des Torwimpels. Im Studio unter **Licht & Anbauteile** im ersten Auswahlfeld unter dem Bild **4 · Reichsflagge** wählen. **3 · Stoff im Bild** bleibt der Torwimpel. Die Stufen I bis III bleiben ohne Flagge.

Die Dachflaggen der Allianzhalle wehen nach links. IV und V übernehmen über `facade` ein Fenster derselben Fassade anstelle des unteren Wimpels. Im Original bleibt er sichtbar. Nach einem Bildwechsel die Anker, den blauen Quellrahmen und den goldenen Zielrahmen im Labor neu prüfen. Am Steinbruch II und IV sitzt das Bodenlicht dichter am Unterstand.

Beide Repositories aktualisieren und das Studio neu starten. Unter **Gebäude → Lichtprobe · drei Gebäude V** die Mitte dreier freier Landhexe wählen. Ein gesetztes Gebäude anklicken und **Licht & Anbauteile** aufklappen. Der [Leitfaden](https://github.com/markusjungblut/browsergame/blob/main/tools/asset-studio/README.md#licht-und-anbauteile) beschreibt Vorschau, Speicherung und Profilübernahme. Reichsfarben, Laternen und Werkzeugvarianten brauchen keine weiteren Hauptbilder.

## Inhalt dieses Archivs

- **`assets/`** — aktive Roh-PNGs und Kataloge:
  - `assets/terrain/` + `terrain_catalog.json` (31 Terrain-Typen)
  - `assets/nature/` + `nature_catalog.json` (Bäume, Büsche, Felsen, Berge, Boden-Decals)
  - `assets/shadows/` + `sprite_shadow_profiles.json` (278 Schattenprofile inkl. 155 handgemalter Polygone)
  - `assets/walls/` (Palisade v5, Steinmauern v7, Stein- & Palisadentore v1)
  - `assets/bridges/`, `assets/buildings/`, `assets/sites/`, `assets/actors/`, `assets/clouds/`, `assets/shorelines/`
  - `assets/icons/` (721 Roh-Icon-PNGs für M26 & Basis-UI)
  - `assets/_inbox/` (Ablageordner für neue ChatGPT-/RigForge-PNGs)
- **`plans/`** — Art-Planungs-JSONs (`terrain_asset_plan.json`, `sprite_catalog_plan.json` usw.)
- **`docs/ICON_INVENTAR.md` & `docs/ICON_KATALOG.csv`** — Roh-Icon-Bestandsliste

## Gebäude im gemeinsamen Kartenatlas

[Gebäudebestand](assets/buildings/) für [Spiel und Studio](https://github.com/markusjungblut/browsergame/tree/main/tools/asset-studio) mit 51 Hauptbildern. Holzwerk, Bauernhof, Steinbruch, Eisenmine, Verwaltungssitz, Akademie, Handelskontor, Wachturm, Festung und die geschlossene Allianzhalle haben je fünf Bildstufen. Das restaurierte Wohnhaus hat ein Motiv. Hafen und Zentren sind ausgenommen. Die zehn früheren Platzhalter bleiben nur in der Git-Historie.

Die [fünf Holzwerkstufen](https://github.com/markusjungblut/asset_labor/pull/207) liegen in `tier1` bis `tier5` als `lumber_camp.png`. Der offizielle Name ist Holzwerk, der frühere Uploadname Holzfällerlager bleibt gültig. Die übrigen Bilder behalten die Namen aus den Familienordnern. Jedes Motiv hat genau eine aktive Quelle. Alle 51 Motive haben ein gleichnamiges Profil für Bildbreite, Bodenanker und Freihaltung. Bei 256 Welteinheiten Hexbreite bleiben mindestens 10 % je Seite frei. Die vier Produktionsreihen nutzen in Stufe V die maximalen 204,8 Einheiten. Die anderen sieben Reihen orientieren sich an der Personentür des Bauernhofs V. Für die früheren Stufen bleibt das Größenverhältnis innerhalb der Familie bestehen. Die [Kartenprobe](https://github.com/markusjungblut/browsergame/blob/main/docs/graphics/u3b/produktion/EINBINDUNG.md) enthält alle Maße. Das Spielrepo erzeugt die Bodenschatten automatisch aus den vorhandenen PNGs.

Beide Repositories aktualisieren und das Studio starten. Bei bereits geöffnetem Studio die WebP-Atlanten neu bauen. Links **Gebäude** auswählen, eine Stufe anklicken und auf der Karte platzieren. Für den direkten Vergleich **Ganze Reihe setzen** aktivieren und auf das mittlere der fünf freien Landhexe klicken. Ein gesetztes Gebäude direkt anklicken, Stufe oder Maße anpassen und **Übernehmen** wählen. Für Entwürfe steht **Neue Probe · A/B** bereit.

## Benutzung (gewohnter Doppelklick funktioniert weiter!)

Voraussetzung: `browsergame` und `asset_labor` liegen nebeneinander im selben Oberordner:

```text
<projektordner>/
├── browsergame/     <-- Haupt-Repo (Spiel, WebGL2-Engine, Asset-Studio & Skripte)
└── asset_labor/     <-- Dieses Roh-Grafik-Archiv (assets/)
```

- **WebGL2 Asset-Studio starten:** Doppelklick auf `START_WINDOWS.bat` (oder `browsergame\tools\asset-studio\START_STUDIO_WINDOWS.bat` bzw. `npm run studio` in `browsergame/`).
- **Neue ChatGPT-PNGs importieren:** Bilder in `assets\_inbox\...` ablegen → Doppelklick auf `IMPORT_CHATGPT_INBOX.bat` (baut die WebP-Atlanten direkt nach `browsergame\public\game-assets\`).
