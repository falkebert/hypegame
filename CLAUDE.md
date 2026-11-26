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
10 Prototypen zu recherchierten viralen Momenten (Stand Nov. 2026), plus Hub-Seite.

## Technik & Aufbau
- Statische HTML/CSS/JS-Dateien ohne Build-Schritt.
- `index.html` – Hub-Seite mit News-Ticker und Spielkarten, liest den Katalog aus `shared/games.js`.
- `shared/hype.js` + `shared/hype.css` – gemeinsame Basis (Start-/Ende-Overlay, Bestwert, Teilen, Sounds, Vibration, Gyro mit Fallback, Canvas-Skalierung). API-Doku steht oben in `hype.js`.
- `games/<slug>/index.html` – ein Spiel = eine Datei. `games/_template/` ist das Minimalbeispiel.
- Lokale Vorschau: `python -m http.server 8765` im Projektordner (oder `.claude/launch.json` → „hypegames“), dann `http://localhost:8765`.

## Neues Spiel hinzufügen
1. Anlass recherchieren und Fakten prüfen (siehe Leitplanken).
2. Spiel nach `BRIEF.md` bauen (Regeln für Technik, Ton, Mobile/Desktop, Rückgabeformat).
3. Katalogeintrag in `shared/games.js` ergänzen (`sort` = ISO-Datum des Ereignisses).
4. Im Browser auf Handy-Größe und Desktop durchspielen.
