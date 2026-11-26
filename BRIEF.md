# Brief für Spiel-Prototypen (gilt für alle Spiele)

Lies zuerst `CLAUDE.md` (Projektidee) und `shared/hype.js` (API-Doku oben in der Datei) sowie `games/_template/index.html` (Minimalbeispiel).

## Technik
- Ein Spiel = **eine Datei** `games/<slug>/index.html` mit inline CSS/JS. Kein Build, keine npm-Pakete, keine externen Bilder/Sounds. Grafik per Canvas, SVG, CSS oder Emoji; Sound über `Hype.sfx`/`Hype.tone`.
- Einbinden: `<link rel="stylesheet" href="../../shared/hype.css">` und `<script src="../../shared/hype.js"></script>`.
- `Hype.init({...})` für Start-Overlay (Titel, Datum, 1–2 Sätze News, 2–4 Howto-Zeilen), `Hype.end({...})` am Rundenende. „Nochmal“ ruft `onStart` erneut auf → `onStart` muss den Zustand komplett zurücksetzen (alte Loops/Timer stoppen, keine doppelten Listener).
- **Dateien in `shared/` NICHT ändern**, auch nicht `shared/games.js` oder `index.html`. Fehlt dir etwas, bau es im Spiel selbst.
- Muss auf **Handy (Touch, Hochformat ~375×700) und Desktop (Maus/Tastatur)** funktionieren. Pointer Events verwenden. Kein Scrollen/Zoomen während des Spiels. Bedienelemente ≥ 44 px. Text mindestens 14 px.
- Wenn Gyro genutzt wird: `Hype.init({gyro:true})`, dann `Hype.tilt.x/y` lesen (Fallback Pfeiltasten/Maus ist eingebaut). Zusätzlich Touch-Fallback anbieten (z. B. linke/rechte Bildschirmhälfte halten).
- Rundenlänge ca. 30 s – 3 min. Schwierigkeit steigt. Klare Rückmeldung (Sound, kurzes Wackeln/Blitzen, `Hype.vibrate`).
- Syntax prüfen: Script-Inhalt in eine Datei im Scratchpad kopieren und `node --check` laufen lassen. Den Browser **nicht** benutzen (andere bauen parallel; ich teste danach selbst).

## Inhalt & Ton
- Alle Texte auf **Deutsch**, locker, pointiert, Internet-Humor. Lieber wenige richtig gute Gags als viele mittelmäßige. Das Ende-Fazit (`verdict`) je nach Leistung unterschiedlich und witzig.
- Satire über öffentliche Personen und berichtete Ereignisse. Reale Personen nur als einfache, gutmütige Karikatur (z. B. Silhouette + Erkennungsmerkmal wie Lederjacke, rote Krawatte), keine Fotos, keine sexualisierten Darstellungen, nichts Entwürdigendes. Keine unbelegten Behauptungen als Tatsache.
- Genre-Mechaniken (Endless-Jumper, Match-3, Wimmelbild, Swipe …) sind ok, aber **keine Nachbauten konkreter existierender Spiele** (Namen, Figuren, Look, Level). Eigene Optik, eigener Twist.
- Optik: eigenständig und poppig, nicht generisch. Dunkle Basis aus hype.css ist ok, jedes Spiel darf aber seine eigene Farbwelt haben. Kleine Animationen und „Juice“ (Partikel, Screenshake, Popups) machen viel aus.

## Rückgabe
Am Ende berichte kurz pro Spiel: Slug, was gebaut wurde, Steuerung, bekannte Schwächen. Und gib einen Katalogeintrag als JS-Objekt zurück:
`{ slug, title, topic, date, sort:'2026-11-23', headline, teaser, genre, emoji, bg:'linear-gradient(...)', chips:['Touch','Gyro',...] }`
(`topic`: 1–2 Wörter wie „Nvidia“, `headline`: Tickerzeile in Großbuchstaben-Newsstil, `teaser`: 1 Satz, `sort`: ISO-Datum des Ereignisses.)
