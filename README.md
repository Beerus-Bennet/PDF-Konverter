# Uni-Kon.net

Progressive Web App zum Erstellen, Bearbeiten, Umwandeln und Scannen von PDFs – mit Texterkennung (OCR) –
und zum Umwandeln von Videos und Audiodateien (MP3, M4A, WAV, MP4, MOV, WebM, MKV).
Alles läuft lokal im Browser: **kein Upload, kein Konto, keine Cookies, keine Verbindungen zu fremden
Servern** und nach dem ersten Öffnen **vollständig offline** nutzbar (einschließlich Texterkennung).

## Vor dem gewerblichen Einsatz

1. **Impressum ausfüllen:** In `config.js` Name, Anschrift und E-Mail eintragen (Pflicht nach § 5 DDG),
   optional Telefon, Registereintrag und USt-IdNr. Solange die Angaben fehlen, zeigt die App im
   Impressum einen Hinweis.
2. **Datenschutzerklärung prüfen:** Der Text in der App (Info → Datenschutzerklärung) beschreibt die
   tatsächliche Verarbeitung. Bitte rechtlich prüfen lassen und bei einem anderen Hosting-Anbieter
   `hosting` in `config.js` anpassen.
3. **Lizenzen:** Alle verwendeten Bibliotheken und Schriften sind Open Source mit gewerblich nutzbaren
   Lizenzen (MIT, Apache-2.0, BSD, SIL OFL, MPL-2.0). Die MP3- und AAC-Encoder des Video-Konverters enthalten
   LAME bzw. FFmpeg (LGPL); sie liegen als eigene, austauschbare Dateien in `vendor/mediabunny/`. Die Lizenztexte
   liegen in `vendor/` und sind in der App unter Info → Open-Source-Lizenzen verlinkt – bitte nicht entfernen.

## Dateien

| Datei / Ordner | Zweck |
|---|---|
| `index.html` | die App |
| `config.js` | Anbieterangaben für Impressum und Datenschutzerklärung |
| `sw.js` | Service Worker: Offline-Speicher und Updates |
| `manifest.json` | Name, Farben, Symbole und Verknüpfungen der installierten App |
| `icons/` | App-Symbole (Favicon, 192/512 px, Android „maskable“, iPhone-Homescreen) |
| `icons/varianten/` | wählbare App-Symbole (Lichtring, Monogramm, Hell, Koralle, Schwarz-Weiß) je mit Favicon, iPhone-, 192/512- und „maskable“-Symbol; dazu `manifest-<name>.json` im Hauptordner |
| `start/` | Startbildschirm: `start.js`, `start.css` und Vorschaubilder der Bereiche (`shots/`, hell und dunkel) |
| `vendor/` | lokal eingebundene Bibliotheken und Schriften inkl. Lizenzen (PDF.js, pdf-lib, Tesseract.js, SheetJS, Mammoth, JSZip, Mediabunny, three.js, Inter, Space Grotesk) |
| `.nojekyll` | sorgt dafür, dass GitHub Pages alle Dateien unverändert ausliefert |

## Hosten auf GitHub Pages

1. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
2. Nach ein bis zwei Minuten läuft die App unter `https://<username>.github.io/<repo>/`.

## Updates veröffentlichen

1. Änderungen hochladen.
2. Bei jeder neuen Version die Versionsnummer **an beiden Stellen** erhöhen:
   `APP_VERSION` in `index.html` und in `sw.js` (z. B. `2.0.0` → `2.0.1`).
3. Geöffnete Apps zeigen dann den Hinweis „Eine neue Version ist verfügbar – Neu laden“.

Nur wenn sich Dateien in `vendor/` ändern, zusätzlich `LIB_CACHE` bzw. `OCR_CACHE` in `sw.js` erhöhen –
sonst werden die großen Bibliotheken nicht bei jedem Update neu geladen.

## Offline-Betrieb

- Beim ersten Öffnen speichert der Service Worker App, Bibliotheken und Schriften (ca. 9 MB inkl. Video-Konverter).
- Die Texterkennung (ca. 5 MB) wird danach im Hintergrund geladen.
- Den Stand zeigt die App unter „Über die App“ (Link unten auf jeder Seite oder in den Einstellungen):
  „Offline-Betrieb“ und „Texterkennung offline“.

## Funktionen

**Fertige Dateien:** Am Computer werden Ergebnisse direkt heruntergeladen. Auf Handy und Tablet erscheint ein
„Fertig“-Blatt mit „Teilen oder sichern“: Das öffnet das Teilen-Menü des Geräts (Web Share API) mit der Datei selbst –
richtiger Dateiname, „In Dateien sichern“, „Bild sichern“, Nachrichten, WhatsApp usw., ohne blob:-Link auf die Webseite.
Mehrere Bilder aus einer PDF werden dort einzeln geteilt (statt ZIP), damit sie direkt in die Fotos gesichert werden können.

**Startbildschirm:** „Willkommen“ in einem Lichtring aus Partikeln (three.js/WebGL). Nach dem Wischen kippt der Ring
zur Bühne, über der die fünf Bereiche als Bildschirmseiten schweben; Antippen oder „Öffnen“ vergrößert die Seite und
wechselt in den Bereich. Am Laptop links Text und Bereichsliste, rechts das Karussell (Klick, Pfeiltasten, Mausrad).
Über das Logo oben links kommt man jederzeit zurück; in den Einstellungen lässt sich die Begrüßung abschalten.
Die Vorschaubilder in `start/shots/` stammen aus der App – nach größeren Änderungen an einem Bereich neu aufnehmen.

**Umwandeln:** Bilder (JPG, PNG, WEBP, GIF, BMP), TXT, Markdown (formatiert), CSV/JSON, DOCX, XLSX und PDFs
zu einer PDF oder zu einzelnen PDFs (ZIP). Dateien per Auswahl oder Drag & Drop. Fotos wahlweise auf A4 mit
weißem Rand (Breite 0–30 mm per Schieberegler) oder als Vollbild (Seite so groß wie das Foto);
Handyfotos werden automatisch aufgerichtet.

**Bearbeiten – Inhalt**
- *Text bearbeiten:* Absatz, Zeile oder neuen Text antippen und ändern, mit Live-Vorschau, Schrift,
  Größe, Farbe, Fett/Kursiv, Rückgängig. Gescannte Seiten zuerst per Texterkennung lesen. Der alte Text
  wird abgedeckt, bleibt aber unsichtbar in der Datei.
- *Exportieren:* Word, Excel, CSV, Text, Markdown, Bilder (JPG/PNG) und durchsuchbare PDF. Seiten werden mit
  PDF.js 6 farbverwaltet gerendert (ICC-Profile über qcms, echtes CMYK-Profil), damit Bilder und Vorschau dieselben
  Farben zeigen wie Acrobat oder die Vorschau-App.

**Bearbeiten – Seiten:** Zusammenfügen, Trennen, Entfernen, Drehen.

**Markdown:** Editor mit Formatierungsleiste und Vorschau. Jeder Text wird bei jeder Eingabe auf dem Gerät gespeichert
(localStorage und IndexedDB) und übersteht Schließen, Neustart und App-Updates. „Neuer Entwurf“ und „Datei öffnen“
legen einen weiteren Entwurf an, statt zu überschreiben; unter „Entwürfe“ lassen sich alle öffnen oder löschen.
- Markdown → PDF (anklickbare Links, Lesezeichen, Seitenzahlen, Helvetica oder Times), Word (.docx mit
  Formatvorlagen, echten Listen und Tabellen), Webseite (.html, mit Dunkelmodus) oder .md.
- PDF, Word und HTML → Markdown: Überschriften, Absätze, Listen und Tabellen werden erkannt, gescannte
  PDFs per Texterkennung gelesen.
- Unterstützt: Überschriften, fett/kursiv/durchgestrichen, Links, Listen (verschachtelt), Aufgabenlisten,
  Zitate, Code, Tabellen mit Ausrichtung, Trennlinien. Grenzen: In der PDF entfallen Emojis und seltene
  Schriftzeichen erscheinen als „?“ (Word/HTML übernehmen alles); Bilder werden als Platzhalter gesetzt.

**Video:** Videos und Audiodateien (MP4, MOV, M4V, WebM, MKV, MP3, M4A, AAC, WAV, Ogg, FLAC) in MP3, M4A, WAV, MP4,
MOV, WebM oder MKV umwandeln, mit Tonqualität bzw. Auflösung (Original, 4K/2160p, 2K/1440p, 1080p, 720p, 480p –
bezogen auf die kurze Seite, also auch für Hochformat-Videos; kleinere Originale werden hochgerechnet). Schon beim
Einfügen zeigt die App je Datei und insgesamt die voraussichtliche Größe der neuen Datei; dieselbe Planung legt die
Bitraten der Umwandlung fest, daher liegt die Schätzung meist nur wenige Prozent daneben. Passen Bild- und Tonformat
schon zum Ziel, wird nur der Container gewechselt (schnell, verlustfrei); sonst kodiert die App mit WebCodecs auf der
Video-Hardware des Geräts neu (Mediabunny). MP3 bzw. AAC kodieren LAME/FFmpeg als WebAssembly, wo der Browser es
nicht selbst kann. MP4/MOV werden immer mit H.264/HEVC und AAC/MP3 erzeugt, damit sie überall laufen. Links von YouTube,
Instagram & Co. werden bewusst nicht unterstützt (Nutzungsbedingungen der Plattformen, App-Store-Richtlinie 5.2.3).

**Scannen:** Fotos aufnehmen oder aus der Galerie wählen, Reihenfolge festlegen, optional optimieren,
A4 mit einstellbarem weißem Rand oder Vollbild wählen, als durchsuchbare PDF speichern. Die Seiten der
Warteschlange bleiben auf dem Gerät gespeichert, bis sie geleert wird – auch nach einem Neustart.

**Einstellungen (Zahnrad oben rechts):** Erscheinungsbild (automatisch wie das Gerät, hell oder dunkel),
Schriftgröße (wie auf dem Gerät oder in vier Stufen), App-Symbol (Original und fünf Varianten), Begrüßung mit Bereichsauswahl an/aus, Startbereich beim Öffnen, Standardwerte (Fotos A4/Vollbild
und Randbreite, Dateien zusammenfügen, Texterkennung beim Scannen, Schrift und Seitenzahlen für Markdown-PDFs),
Markdown-Entwurf löschen und alles zurücksetzen. Gespeichert wird nur auf dem Gerät.

**Schriften beim Bearbeiten:** Schriftart, Fett und Kursiv werden aus der PDF erkannt (bei nichtssagenden Schriftnamen
wird Fettdruck über die Strichstärke geschätzt). Für den neuen Text stehen zehn freie Schriften bereit, die in Form und
Laufweite den verbreiteten Office-Schriften entsprechen – wie Arial/Helvetica, Calibri, Times New Roman, Cambria,
Georgia, Courier New und LaTeX (Computer Modern) sowie Open Sans, Roboto und Montserrat, jeweils normal, fett, kursiv
und fett-kursiv. Sie liegen gekürzt auf lateinische Zeichen unter `vendor/fonts/pdf/` (ca. 2 MB, Lizenzen dort) und
werden beim Speichern mit `@pdf-lib/fontkit` eingebettet.

**Text in PDFs bearbeiten:** Die geöffnete PDF und alle Textänderungen (inklusive Rückgängig-Schritten und erkanntem
Text) werden auf dem Gerät zwischengespeichert und nach Schließen, Neustart oder Update wiederhergestellt, bis man
„Alle verwerfen“ wählt oder eine andere PDF öffnet.

**Bedienung:** Am oberen und unteren Rand federt der Inhalt kurz nach, statt weit über den Rand gezogen zu werden
(eigene Federung, das Gummiband des Browsers ist abgeschaltet). Bei „Bewegung reduzieren“ entfällt die Federung.

**Info & Rechtliches** (Links unten auf jeder Seite und in den Einstellungen): Version, Offline-Status,
App installieren, nach Updates suchen, Impressum, Datenschutzerklärung, Hilfe und Open-Source-Lizenzen.

## App-Symbol wählen

Unter Einstellungen → App-Symbol stehen das Original und fünf Varianten zur Wahl. Die Wahl gilt sofort in der App
(Logo, Favicon) und tauscht `apple-touch-icon` und Manifest aus. Auf den Home-Bildschirm kommt ein anderes Symbol nur
beim (erneuten) Hinzufügen: iOS und Android lassen Web-Apps ihr installiertes Symbol nicht selbst ändern. Aus der
installierten App heraus kopiert man dafür einen Link `index.html?icon=<name>`, entfernt die App und fügt den Link im
Browser neu hinzu. Die Varianten-Manifeste tragen dieselbe `id` und starten mit `?icon=<name>`, damit die neu
installierte App ihr Symbol kennt. In einer späteren Store-Version (z. B. mit Capacitor) ließe sich das über
„alternative App-Symbole“ direkt umschalten.
