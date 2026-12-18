# HypeGame – Projekt-Hintergrund

## Die Idee
HypeGame (hypega.me) ist ein schöner Ort für kleine, lustige Browser-Spiele. Hier landet, was Spaß macht: schnell gebaut, sofort spielbar, liebevoll gestaltet.

Drei Arten von Spielen haben hier Platz:
- **Klassiker mit neuem Spin:** bekannte Spielprinzipien mit eigener Idee und eigener Optik (Beispiel: `2217th`, ein Schiebe-und-Verschmelz-Puzzle als Evolutionsgeschichte).
- **Komplett neu Erfundenes:** eigene, auch experimentelle Mechaniken.
- **Kommentare zum Zeitgeschehen (vielleicht in Zukunft wieder):** kleine Spiele zu viralen Momenten. So hat das Projekt angefangen; die Gameplay-Experimente im Repo stammen aus dieser Phase (siehe „Aktueller Stand“). Es ist heute eine Möglichkeit unter dreien, nicht mehr der Kern.

## Was die Spiele ausmacht
- **Klein, schnell, spaßig.** Der Spaß steht vorne, ein Anlass aus den Nachrichten ist nicht nötig.
- **Mechaniken:** bekannte, einfache Genres (z. B. Endless-Jumper, Match-3, Jump'n'Run, Visual Novel / Dialogspiel, Wimmelbild-Suche, Schiebepuzzle, Clicker, Quiz) **oder** komplett neue, experimentelle Mechaniken.
  - Genres und Mechaniken übernehmen ist ok – aber **keine Nachbauten konkreter Spiele** (Namen, Figuren, Grafik, Musik, Level oder Look). Immer eigene Optik und eigener Twist.
- **Jedes Spiel darf seinen eigenen Look haben** (eigene Schrift, eigene Farben). Die gemeinsame Basis `hype.js` ist ein Angebot, keine Pflicht.
- **Geräte-Features erlaubt:** z. B. Gyrosensor/Neigung, Touch-Gesten, Vibration, Mikrofon.
- **Pflicht:** spielbar auf **Mobile und Desktop** (Touch + Maus/Tastatur, responsive, kein horizontales Scrollen).
- Sofort spielbar: keine Installation, kein Login, kurze Ladezeit. Runden dürfen kurz sein (30 s bis 3 min) oder zum Dranbleiben einladen (Puzzle, Clicker). Share-freundlich, wo es Runden mit Ergebnis gibt.

## Ton & Leitplanken
- Freundlich, verspielt, mit Humor.
- Nur für Spiele zum Zeitgeschehen gilt zusätzlich:
  - Satire und Überzeichnung von **öffentlichen Personen und Ereignissen** – erkennbar als Spiel/Parodie.
  - Fakten des Anlasses vorher prüfen; keine erfundenen Skandale über reale Personen als Tatsache darstellen.
  - Keine Tragödien (Tote, Katastrophen, Gewalt) als Spielmaterial; private Personen nicht vorführen.

## Aktueller Stand
Im Hauptmenü stehen genau drei Spiele (Stand 18.12.2026, maßgeblich ist `HYPE_GAMES` in `shared/games.js`):
- `2217th` – Schiebe-und-Verschmelz-Puzzle als Evolutionsgeschichte (Klassiker mit neuem Spin).
- `compute-clicker` – Idle-Clicker vom Taschenrechner bis zum Universum.
- `borderline-genius` – Geografie-Quiz mit Flaggen, Hauptstädten, Umrissen und Nachbarländern.

Nicht im Menü: `security-training` und `pattinson-jobs` („He Takes Every Job“), archiviert am 18.12.2026. Ihre Einträge stehen in `shared/games.js` unter `HYPE_ARCHIVE`; zurück nach `HYPE_GAMES` verschieben, dann sind sie wieder im Menü.

**Die Seite und alle Spiele sind englisch.** Diese Datei bleibt deutsch.

**Gameplay-Experimente im Repo:** Unter `games/` liegen außerdem viele Gameplay-Experimente: die elf Prototypen vom 26.11.2026 und die beiden archivierten Spiele. Sie haben vor allem dazu gedient zu erkunden, wie man Zeitgeschehen mit Spielen darstellen kann. Vielleicht werden einzelne irgendwann zu vollständigen Spielen ausgebaut, vielleicht auch nicht. Sie sind keine fertigen Spiele und kein Maßstab für neue. Die Prototypen stehen nicht im Katalog (Katalogeinträge: Git-Historie von `shared/games.js`), sind aber über ihre direkte Adresse erreichbar, weil der Ordner mit hochgeladen wird.

## Technik & Aufbau
- **Name und Adresse:** Die Seite heißt sichtbar überall „HypeGame“ (Balken auf den Hüllen, Zurück-Pill, Seitentitel) und läuft über GitHub Pages unter `hypega.me` (`CNAME`, `.nojekyll`, `404.html` im Wurzelordner; `og:`-Angaben in `index.html` nennen die Domain). Alle Pfade sind relativ. Der Projektordner und diese Datei heißen weiter Hypegames.
- **Impressum:** überall derselbe kleine Link „Imprint: Falk Ebert“ auf `https://falkebert.de/` (Vorbild: Fußzeile von `borderline-genius`). Hauptmenü: `.imprint` unten mittig in Menü-Typografie. Spiele mit `hype.js`: in der Satire-Zeile des Startbildschirms. `2217th`: Startbildschirm und Fußzeile. `compute-clicker`: `.hype-imprint` unten rechts. Neue Spiele ohne `hype.js` brauchen ihn auch.
- Statische HTML/CSS/JS-Dateien ohne Build-Schritt.
- `index.html` – Hauptmenü: minimalistischer 3D-Cover-Flow aus Spielehüllen (reines CSS-3D). Hüllen vor `shared/menu-bg.webp` (stark weichgezeichnetes Serverraum-Foto, nur Tiefe und Licht bleiben erkennbar, Unschärfe ist in die Datei eingerechnet, wird bewusst auf jedes Fensterformat gestreckt), darunter nur der große Titel (Gruppo, per CSS kleingeschrieben) – sonst steht nichts auf der Seite. Liest den Katalog aus `shared/games.js` (mit Cache-Buster).
  - Bedienung: Wischen/Ziehen mit Trägheit und Einrasten, Mausrad, Pfeiltasten, Tippen auf eine seitliche Hülle wählt sie aus. Der Stapel ist ein Regal mit zwei Enden (kein Ring): Jedes Spiel steht genau einmal darin, alle bleiben links und rechts sichtbar, damit man die Anzahl erfasst. Das neueste startet in der Mitte, die übrigen abwechselnd rechts und links.
  - Tippen auf die mittlere Hülle (oder Enter): Deckel schwenkt um den Rücken auf, links das „Booklet“ (Topic, Tagline, Chips – oder ein Bild), rechts die drehende Disc, auf der „Play“ mitrotiert (Klickfläche ist die ganze rechte Seite). Schließen: daneben tippen oder Escape.
  - Cover: schwarzer Balken mit „HypeGame“ (Play, Regular) und rechts dem Logo (`shared/logo.svg`) im weißen Quadratrahmen, darunter die Bildfläche, beides randlos ohne Plastikrahmen; der Balken läuft über Rücken und Kante weiter. Innen klemmt das Booklet unter vier schwarzen Haltern. Das Innere ist bei geschlossener Hülle per `visibility` ausgeblendet, sonst blitzt es an den Kanten durch. **Coverbilder sind Hochformat 4:5 (z. B. 1200 × 1500 px)**, vorne (`cover`) und innen links (`inside`); `coverTitle` / `insideTitle: true` legt den Titel als Text darüber. Ohne Bild: Farbverlauf + Emoji + Titel. `genre` steht nur im Katalog und wird nicht angezeigt. Fertige Cover liegen in `shared/covers/`. Die Disc ist silbern mit kaum sichtbarem Schwarz-Weiß-Aufdruck des Covers ohne Text (`disc`, 640 × 640 px, muss je Cover eigens erzeugt werden). Der Hüllenrücken nutzt die Schrift des Covertitels (`font`), keine Emojis. `.core` ist eine Füllfläche hinter dem Cover gegen durchscheinende Haarlinien an den Kanten: nicht entfernen. Das Verhältnis hängt an `CASE_RATIO` und der Balkenhöhe im CSS.
  - `layout()` rückt die seitlichen Hüllen so eng zusammen, dass auch die äußerste ins Fenster passt.
  - **Hauptmenü-Typografie: Gruppo Regular 400, alles kleingeschrieben** (CSS-Variable `--menu`). Gilt für jeden Text im Menü: großer Titel, Booklet, Play-Button, Thema auf dem Rücken und alles, was neu dazukommt. Kleine Größen bekommen eine hauchdünne Kontur (`-webkit-text-stroke`), weil es nur einen sehr dünnen Schnitt gibt. Ausnahmen: „HypeGame“ im schwarzen Balken (Play) und der Spieltitel auf Cover und Rücken (Schrift des jeweiligen Spiels).
  - `index.html#<slug>` wählt ein Spiel vor; der Zurück-Link der Spiele nutzt das.
  - Stellschrauben (Winkel, Abstände, Ausblenden) stehen als Konstanten oben im Script. Fallstricke stehen als Kommentare im CSS (`opacity` nur auf den flachen `.face`-Flächen, nie auf `.case`/`.lid`; kein `z-index` innerhalb der Flächen, `pointer-events` der leeren Box-Ebenen).
- `shared/games.js` – Katalog (`HYPE_GAMES`) und Archiv (`HYPE_ARCHIVE`). Felder: `slug, title, topic, sort, tagline, genre, emoji, colors[3], chips[]`, optional `cover, coverTitle, inside, insideTitle, disc, font`. `title` muss exakt dem Titel in `Hype.init` entsprechen, `sort` = ISO-Datum (neueste zuerst, wird nirgends angezeigt).
- `shared/hype.js` + `shared/hype.css` – gemeinsame Basis (Start-/Ende-Overlay, Bestwert, Teilen, Sounds, Vibration, Gyro mit Fallback, Canvas-Skalierung). API-Doku steht oben in `hype.js`.
- `games/<slug>/index.html` – ein Spiel = eine Datei. `games/_template/` ist das Minimalbeispiel.
- Lokale Vorschau: `python -m http.server 8765` im Projektordner (oder `.claude/launch.json` → „hypegames“), dann `http://localhost:8765`.

## Übernommene Spiele (eigene Optik, ohne `hype.js`)
- `borderline-genius` – englische Fassung von Grenzgenial (Original: `D:/Code/grenzgenial`, falkebert.de/grenzgenial). Einmalig übersetzte Kopie: Änderungen am Original kommen nicht automatisch an. Ohne Service Worker/PWA, eigene Speicher-Schlüssel (`hype-borderline-*`), dezente synthetische Soundeffekte ohne Musik (Tippen, richtig, falsch, Rundenende; Schalter oben rechts, `SND_VOL` im Script), Share-Text im Hypegames-Format.
- `compute-clicker` – fertiger Build aus `D:/Code/compute`, **kein Quellcode vorhanden** (`assets/app.js` ist minifiziert). Videos auf 512 px und Musik auf 96 kbit/s verkleinert (170 → 21 MB). Kein Share-Text, weil es keine Runden gibt. Speichert den Stand unter `ai-evolution-clicker-save`.

## 2217th (eigene Optik, ohne `hype.js`)
- Schiebe-und-Verschmelz-Puzzle auf 4 × 4 Feldern mit Evolutionskacheln (Einzeller 2 bis Singularität 8192). Kein Anlass aus den Nachrichten. Steuerung: Wischen, Pfeiltasten, WASD. Bei 2048 läuft das Spiel weiter; Ende erst, wenn kein Zug mehr geht.
- Cover: nur ein großer Trilobit über dem Titel auf Creme, keine Unterzeile, keine Kachelflächen.
- Look: Playfair Display (fett fast schwarz, kursiv weinrot) auf Creme, Kachelfarben aus der Vorlage des Users. Kein Soundtrack, nur synthetische Klick- und Holzklänge (Web Audio, Tonhöhe steigt mit der Kachel).
- Kacheln: Icons liegen als Dateien in `games/2217th/tiles/` und zusätzlich als Sprite in der `index.html` (zwischen den `SPRITE`-Markern). Die Zahl sitzt klein unten rechts in einer kreisförmigen Aussparung des Icons (`CUT`, `NUM` oben im Script). Die Maske muss in jeder Kachel selbst stehen, im versteckten Sprite wirkt sie nicht.
- Icons von game-icons.net (CC BY 3.0): Namensnennung in der Fußzeile und in `games/2217th/CREDITS.md` nicht entfernen.
- Speichert unter `hype-2217th-*` (Stand, Bestwert, Ton, Erstspieler-Hinweis). Share-Text im Hypegames-Format.

## He Takes Every Job: Levelprinzip
- Ein Level = ein Leben von 16 bis 100. Mit mindestens einem Job 100 werden = geschafft; letzter Job weg = Game Over, „Play again“ startet dasselbe Level. Höchstens 3 Jobs gleichzeitig; verscheuchen durch Antippen.
- 10 Level, 20 s bis 3 min. Alle Stellschrauben stehen in `LEVELS` oben im Script. Fortschritt in `hype-pattinson-lives`.
- Balance nur mit simulierten Spielern abgestimmt: 1–5 leicht, 6–8 Übungssache, 9–10 hart.

## Teilen (in jedem Spiel gleich)
`Hype.end` baut den Text, zeigt ihn als Vorschau („tap to copy“) und teilt ihn (Touch: nativer Teilen-Dialog, sonst Zwischenablage). Kein Werbesatz, nie:
```
<emoji> <Titel>
<shareEmoji>              (eine Wordle-artige Zeile aus dem echten Rundenverlauf, max. ~12 Zeichen)
Score: <Zahl> <Einheit>   (bzw. "High score:" beim Bestwert)
→ <Link zum Spiel>
```

## Neues Spiel hinzufügen
1. Idee festlegen: Klassiker mit neuem Spin, etwas Neues oder ein Kommentar zum Zeitgeschehen. Nur beim Zeitgeschehen: Anlass recherchieren und Fakten prüfen (siehe Leitplanken).
2. Spiel nach `BRIEF.md` bauen (Regeln für Technik, Sprache, Sharing, Ton, Mobile/Desktop, Rückgabeformat).
3. Katalogeintrag in `shared/games.js` ergänzen.
4. Im Browser auf Handy-Größe und Desktop durchspielen (Start, Ende, Share-Vorschau, „Play again“).

## Ideen für Spiele zum Zeitgeschehen (geprüft, ungenutzt, inzwischen älter)
- Bad Bunnys Super-Bowl-Halbzeitshow mit 380 als Büsche verkleideten Tänzern (08.02.2026).
- Metas Talentkrieg mit Angeboten bis 1,5 Mrd. $ für einzelne KI-Forscher – Idee: Bieterspiel.
- Jimothy, der runde Waschbär aus Seattle (Juli 2026) – nur liebevoll.
- Anthropic-Börsengang (19.11.2026, Ticker ANT, 83 $ Ausgabepreis, Schluss 97,17 $, Tag zwei −9 %).
- KI-Werbebilder eines Weihnachtsmarkts in Cornwall, Realität sah anders aus (Nov. 2026).
- Verworfen, weil nicht belegbar: „Trump repostet KI-Fake-Video von Rachel Maddow“ (keine Quelle gefunden).

## Splash und Tutorial (in jedem Spiel gleich)
- Der Splash zeigt nur Titel, **einen großen Satz**, der Lust auf das Spiel macht (`hook` in `Hype.init`, max. ~90 Zeichen), und den Startknopf. Keine Regel-Textboxen.
- Achtung: Der Splash von `hype.js` stammt aus der News-Phase und zeigt fest ein „Breaking“-Etikett, ein Datum und die Zeile „Satire. A game about the news …“. Für ein Spiel ohne Nachrichtenanlass passt das nicht: dann entweder `hype.js` anpassen oder das Spiel ohne `hype.js` bauen. `BRIEF.md` ist ebenfalls noch auf News-Spiele ausgerichtet.
- Die Steuerung lernt man in der ersten Runde: die ersten Sekunden sind gefahrlos und haben genau eine Aktion, jede weitere Mechanik kommt einzeln dazu (Geisterfinger, pulsierendes Ziel, 2–4 Wörter per `Hype.hint`). Nur für Erstspieler (`Hype.firstRun`).
- Was sich so nicht erklären lässt, wird vereinfacht oder gestrichen. Regeln dazu: `BRIEF.md`, Abschnitt „Splash and tutorial“.

## Bekannte Punkte
- **Nichts wurde auf einem echten Handy geprüft**, nur im Headless-Chromium: Flüssigkeit, Gyro/Bewegungssensor, Multi-Touch, Vibration, Ton, Schwierigkeit, Gefühl der Tutorials. Sensoren brauchen HTTPS (iOS zusätzlich eine Freigabe beim Start).
- Hauptmenü: nur in Chromium getestet, nicht in Safari/Firefox.
- `into-the-bushes`: Schwellen des Bewegungssensors (`MOTION_DEADZONE`, `MOTION_FULL`) sind geschätzt. Alle Stellschrauben stehen oben im Script.
- `glorified-odometer`: Wischkurve und Mausrad-Verstärkung sind gegen synthetische Eingaben abgestimmt. Echtheit des viralen Screenshots ist umstritten; der Splash sagt das. Nur die zwei belegten Zitate verwenden.
- `rope-duty`: vier Finger gleichzeitig gehen auf dem Handy vermutlich nur liegend; System-Gesten (iPad, manche Android-Oberflächen) lassen sich nicht abfangen.
- `security-training` (Jensen Huang): Spionage-Vorwurf ist unbelegt, er trat zurück (nicht gefeuert). Keine realen Frauen darstellen, nur fiktive Figuren. So lassen.
- `ram-altman`: Altmans berichtete Wortwahl war „quite terrible“, die Umbenennung auf X war nur kurz, Musks Meme kam am 01.11. Die Brief-Mechanik wurde gestrichen (funktionierte nur über Lesen).
- `rm-rf`: der Entschuldigungsbrief nach der Runde ist weiterhin mehrere Absätze lang; die rote Terminal-Kaskade zeigt immer Datenbank und Backups, egal welcher Befehl schuld war.
- `punch-plush`: Level 1 ist für unachtsames Spielen knapp (3 Plüschtiere in 18 Zügen), nicht neu ausbalanciert.
- `pattinson-jobs`: auf 320 px Breite können dreizeilige Jobtitel abgeschnitten werden.
- Wer in einer geführten ersten Runde gar nichts tut, bleibt in einigen Spielen (`escalator`, `pattinson-jobs`, `proof-tower`) im Tutorial stehen; die Runde endet dort nicht von selbst.
