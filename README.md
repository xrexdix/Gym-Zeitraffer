# Gym-Zeitraffer

Web-App für Fortschrittsfotos im Sport. Läuft auf iPhone und Android im Browser und lässt sich auf den Startbildschirm legen.

- drei Posen aufnehmen: Rücken, Vorne, Seite
- drei Fotos auf einmal aus der Galerie übernehmen, sortiert nach Aufnahmezeit (praktisch mit Selfie-Stick-Auslöser)
- jedes Foto wird automatisch am letzten Bild ausgerichtet (Kopf und Körper liegen übereinander), Nachjustieren per Finger
- die Helligkeit des Hintergrunds wird über alle Posen und Tage angeglichen (abschaltbar)
- die drei Posen werden zu einem Bild (1920 × 1080) zusammengesetzt und in der Galerie gesichert
- ab zwei Bildern: Zeitraffer abspielen und als Video sichern, auf Wunsch nur ein Zeitraum (von/bis)
- einzelne Bilder im Zeitraffer ausblenden oder ganz löschen

**Aktuelle Version: 1.4** (steht in der App unter dem Titel)

## App öffnen

https://xrexdix.github.io/Gym-Zeitraffer/

Dafür muss GitHub Pages einmal eingeschaltet sein: *Settings → Pages → Deploy from a branch → main, / (root) → Save*.

- **iPhone:** in Safari öffnen, Teilen, „Zum Home-Bildschirm“
- **Android:** in Chrome öffnen, Menü, „App installieren“ oder „Zum Startbildschirm hinzufügen“

## Privatsphäre

Fotos und Videos bleiben auf dem Gerät. Die App lädt nichts hoch. Dieses Repository ist öffentlich: Lege hier keine eigenen Fotos ab.

## Testbilder

In `testbilder/` liegen gezeichnete Figuren für drei Tage mit je drei Posen. Abstand, Position, Neigung und Helligkeit sind absichtlich verschieden, damit man die Ausrichtung prüfen kann.

## Neue Version

`VERSION` in `index.html`, `C` in `sw.js` und die Nummer oben erhöhen. Geöffnete Apps zeigen dann einen Knopf zum Laden der neuen Version.
