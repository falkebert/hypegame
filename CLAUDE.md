# Hypegames – Projekt-Hintergrund

## Die Idee
Eine Website, die aktuelles Tagesgeschehen – besonders **virale Momente** – in kleine Spiele verwandelt und das Zeitgeschehen dadurch **kommentiert und begleitet**.

**Ausgangspunkt / Inspiration:** Als der CEO einer Firma (Astronomer) mit seiner HR-Chefin auf einem Coldplay-Konzert von der Kiss-Cam erwischt wurde, hat jemand sehr schnell ein kleines Browser-Spiel daraus gemacht, in dem man die beiden im Konzertpublikum suchen muss. Kein starker Kommentar, sondern einfach eine Fun-Experience – lustig vor allem, weil es so zeitnah rauskam.

**Ziel:** So etwas in Serie produzieren. Immer wenn große Momente passieren – vor allem solche, die im Internet viral gehen und in der KI-Community und der Meme-Kultur aufschlagen – soll zeitnah ein kleines Spiel erscheinen.

## Was die Spiele ausmacht
- **Klein, schnell, spaßig.** Entweder reiner Fun oder ein lustiger Kommentar zum Ereignis, den viele Menschen gerade fühlen.
- **Mechaniken:** bekannte, einfache Genres (z. B. Endless-Jumper, Match-3, Jump'n'Run, Visual Novel / Dialogspiel, Wimmelbild-Suche) **oder** komplett neue, experimentelle Mechaniken.
  - Genres und Mechaniken übernehmen ist ok – aber **keine Nachbauten konkreter Spiele** (Namen, Figuren, Grafik, Musik, Level oder Look). Immer eigene Optik und eigener Twist.
- **Geräte-Features erlaubt:** z. B. Gyrosensor/Neigung, Touch-Gesten, Vibration, Mikrofon.
- **Pflicht:** spielbar auf **Mobile und Desktop** (Touch + Maus/Tastatur, responsive, kein horizontales Scrollen).
- Sofort spielbar: keine Installation, kein Login, kurze Ladezeit, Runden von ca. 30 s bis 3 min, Share-freundlich (Score/Ergebnis teilbar).

## Ton & Leitplanken
- Satire und Überzeichnung von **öffentlichen Personen und Ereignissen** – erkennbar als Spiel/Parodie.
- Fakten des Anlasses vorher prüfen; keine erfundenen Skandale über reale Personen als Tatsache darstellen.
- Keine Tragödien (Tote, Katastrophen, Gewalt) als Spielmaterial; private Personen nicht vorführen.

## Aktueller Stand: Proof of Concept
13 Prototypen zu recherchierten viralen Momenten (Stand 26.11.2026) plus Hauptmenü. **Die Seite und alle Spiele sind englisch.** Diese Datei bleibt deutsch.

## Technik & Aufbau
- Statische HTML/CSS/JS-Dateien ohne Build-Schritt.
- `index.html` – Hauptmenü: minimalistischer 3D-Cover-Flow aus Spielehüllen (reines CSS-3D, keine Bilddateien). Liest den Katalog aus `shared/games.js` (mit Cache-Buster).
  - Bedienung: Wischen/Ziehen mit Trägheit und Einrasten, Mausrad, Pfeiltasten, Tippen auf eine seitliche Hülle wählt sie aus. Der Stapel ist ein Ring (läuft endlos durch).
  - Tippen auf die mittlere Hülle (oder Enter): Deckel schwenkt um den Rücken auf, links das „Booklet“ (Topic, Tagline, Chips), rechts Disc und „Play“. Schließen: daneben tippen oder Escape.
  - Unter der Auswahl: Titel, Datum / Topic / Genre und der News-Button „wait, what? ↗“ (Google-News-Suche mit `newsQuery`, neuer Tab).
  - `index.html#<slug>` wählt ein Spiel vor; der Zurück-Link der Spiele nutzt das.
  - Stellschrauben (Winkel, Abstände, Ausblenden) stehen als Konstanten oben im Script. Fallstricke stehen als Kommentare im CSS (kein `opacity` und kein `z-index` innerhalb der 3D-Flächen, `pointer-events` der leeren Box-Ebenen).
- `shared/games.js` – Katalog. Felder: `slug, title, topic, date, sort, tagline, genre, emoji, colors[3], newsQuery, chips[]`. `title` muss exakt dem Titel in `Hype.init` entsprechen, `sort` = ISO-Datum des Ereignisses (neueste zuerst).
- `shared/hype.js` + `shared/hype.css` – gemeinsame Basis (Start-/Ende-Overlay, Bestwert, Teilen, Sounds, Vibration, Gyro mit Fallback, Canvas-Skalierung). API-Doku steht oben in `hype.js`.
- `games/<slug>/index.html` – ein Spiel = eine Datei. `games/_template/` ist das Minimalbeispiel.
- Lokale Vorschau: `python -m http.server 8765` im Projektordner (oder `.claude/launch.json` → „hypegames“), dann `http://localhost:8765`.

## Teilen (in jedem Spiel gleich)
`Hype.end` baut den Text, zeigt ihn als Vorschau („tap to copy“) und teilt ihn (Touch: nativer Teilen-Dialog, sonst Zwischenablage). Kein Werbesatz, nie:
```
<emoji> <Titel>
<shareEmoji>              (eine Wordle-artige Zeile aus dem echten Rundenverlauf, max. ~12 Zeichen)
Score: <Zahl> <Einheit>   (bzw. "High score:" beim Bestwert)
→ <Link zum Spiel>
```

## Neues Spiel hinzufügen
1. Anlass recherchieren und Fakten prüfen (siehe Leitplanken).
2. Spiel nach `BRIEF.md` bauen (Regeln für Technik, Sprache, Sharing, Ton, Mobile/Desktop, Rückgabeformat).
3. Katalogeintrag in `shared/games.js` ergänzen.
4. Im Browser auf Handy-Größe und Desktop durchspielen (Start, Ende, Share-Vorschau, „Play again“).

## Noch ungenutzte, geprüfte Ideen
- Bad Bunnys Super-Bowl-Halbzeitshow mit 380 als Büsche verkleideten Tänzern (08.02.2026).
- Metas Talentkrieg mit Angeboten bis 1,5 Mrd. $ für einzelne KI-Forscher – Idee: Bieterspiel.
- Jimothy, der runde Waschbär aus Seattle (Juli 2026) – nur liebevoll.
- Anthropic-Börsengang (19.11.2026, Ticker ANT, 83 $ Ausgabepreis, Schluss 97,17 $, Tag zwei −9 %).
- KI-Werbebilder eines Weihnachtsmarkts in Cornwall, Realität sah anders aus (Nov. 2026).
- Verworfen, weil nicht belegbar: „Trump repostet KI-Fake-Video von Rachel Maddow“ (keine Quelle gefunden).

## Bekannte Punkte
- Flüssigkeit, Gyro/Bewegungssensor, Multi-Touch und Schwierigkeit wurden nie auf einem echten Handy geprüft, nur im Headless-Browser. Sensoren brauchen HTTPS (iOS zusätzlich eine Freigabe beim Start).
- Hauptmenü: nur in Chromium getestet, nicht in Safari/Firefox.
- `security-training` (Jensen Huang): Spionage-Vorwurf ist unbelegt, er trat zurück (nicht gefeuert). Keine realen Frauen darstellen, nur fiktive Figuren. So lassen.
- `glorified-odometer`: Echtheit des viralen Screenshots ist umstritten; das Start-Overlay sagt das. Nur die zwei belegten Zitate verwenden.
- `ram-altman`: Altmans berichtete Wortwahl war „quite terrible“ (Spiel sagt „inefficient“), die Umbenennung auf X war nur kurz, Musks Meme kam am 01.11. statt 29.10.
- `rm-rf`: die rote Terminal-Kaskade beim Desaster zeigt immer Datenbank und Backups, egal welcher Befehl schuld war (der Brief danach stimmt).
- `pattinson-jobs`: auf 320 px Breite werden vier dreizeilige Jobtitel abgeschnitten.
- `proof-tower`, `escalator`, `wont-leave`: die Share-Zeile beginnt fast immer mit demselben Zeichen (erstes Ereignis ist fest).

---

# OFFENER AUFTRAG (Stand 26.11.2026)
> Die ganzen Spiele haben aktuell sehr viel Text, den man durchlesen muss, bevor es startet. Mach die Spiele selbsterklärender und mit noch besser in das Gameplay eingeflochtenen Tutorials. Niemand möchte sechs Textboxen durchlesen, bevor er losspielt. Auch der Bezug zu den News muss sehr schnell intuitiv erfassbar werden oder höchstens mit einem groß angezeigten Satz auf dem Splashscreen erklärt werden.

- Basis steht: `Hype.init({ hook })` zeigt einen kompakten Splash mit genau einem großen Satz (ohne How-to-Liste), `Hype.hint()` blendet kurze Hinweise im Spiel ein, `Hype.firstRun` erkennt Erstspieler. Regeln dazu stehen in `BRIEF.md` unter „Splash and tutorial“.
- Offen: jedes Spiel von `news` + `howto` auf `hook` umstellen und das Tutorial in die erste Runde einbauen.
