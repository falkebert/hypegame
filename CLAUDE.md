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
10 Prototypen zu recherchierten viralen Momenten (Stand Nov. 2026), plus Hub-Seite. **Die Seite und alle Spiele sollen englisch sein** (Umstellung läuft, siehe „Offener Auftrag“ unten). Diese Datei bleibt deutsch.

## Technik & Aufbau
- Statische HTML/CSS/JS-Dateien ohne Build-Schritt.
- `index.html` – Hub-Seite mit News-Ticker und Spielkarten, liest den Katalog aus `shared/games.js`.
- `shared/hype.js` + `shared/hype.css` – gemeinsame Basis (Start-/Ende-Overlay, Bestwert, Teilen, Sounds, Vibration, Gyro mit Fallback, Canvas-Skalierung). API-Doku steht oben in `hype.js`.
- `games/<slug>/index.html` – ein Spiel = eine Datei. `games/_template/` ist das Minimalbeispiel.
- Lokale Vorschau: `python -m http.server 8765` im Projektordner (oder `.claude/launch.json` → „hypegames“), dann `http://localhost:8765`.

## Neues Spiel hinzufügen
1. Anlass recherchieren und Fakten prüfen (siehe Leitplanken).
2. Spiel nach `BRIEF.md` bauen (Regeln für Technik, Sprache, Sharing, Ton, Mobile/Desktop, Rückgabeformat).
3. Katalogeintrag in `shared/games.js` ergänzen (`sort` = ISO-Datum des Ereignisses).
4. Im Browser auf Handy-Größe und Desktop durchspielen.

---

# OFFENER AUFTRAG (Stand 27.11.2026) – hier weitermachen

Der folgende Auftrag wurde begonnen und dann abgebrochen, um in der Cloud weiterzuarbeiten. Erst den Auftrag lesen, dann „Was schon erledigt ist“, dann „Was noch offen ist“.

## Der Auftrag (Wortlaut des Nutzers)
> Ich möchte folgende Änderungen:
>
> * Das Hauptmenü, also die übergeordnete Seite, soll extrem minimalistisch und stylish sein. Das Hauptmenü soll eine 3D-Anwendung sein, bei der man ähnlich dem Cover Flow durch Spieleverpackungen swiped, die dreidimensionale Perspektive stark gestellt werden. Also so ein bisschen das Gefühl, wie wenn man einen Stapel gesammelter Playstation-Spiele zu Hause hat und den durchsieht, und wenn man dann ein Spiel aufmacht, soll man drauf tippen, und es geht auf.
> * Such noch mal zwei, drei News und mach neue Games dazu. Achte besonders auf Spaß und Kreativität.
> * Mach für jedes Game irgendeinen Sharing-Mechanismus rein. Das kann einfach nur ein Teilen-Button sein, der einem dann einen Text gibt, den man auf einer Plattform seiner Wahl teilen kann. Oder es ist so ein Button, auf den man draufklickt, und dann bekommt man den aktuellen Highscore und einen Teilen-Link. Das kann auch noch schön mit Emojis angereichert sein, wie es damals bei Wordle war. Allerdings kein cringe Text, also nicht sowas wie „Probierst du es doch auch mal“ oder sowas. Im Zweifel einfach nur: Spielname, Highscore: dann die Zahl, dann ein Pfeil und dann der Link zum Spiel oder sowas.
> * Für jedes Spiel soll außerdem schon im Hauptmenü ein Button rein, der irgendeinen coolen Text mit wenigen Worten drauf hat. Ich weiß gerade noch nicht, was das wäre, aber wenn ich auf den Knopf drücke, dann kommt eine Google-News-Suche zu dem Thema, um das es gerade geht. Also soll ich irgendwie auschecken können, was dahintersteht.
> * Mach die ganze Seite auf Englisch und alle Spiele auch.

## Was schon erledigt ist
- **Ordner englisch umbenannt** (per `git mv`), Slugs im Katalog und in jedem `Hype.init` angepasst:
  `ceo-schulung → security-training`, `gta-grippe → gta-flu`, `rolltreppe → escalator`, `pinguin-groenland → penguin-greenland`, `er-geht-nicht → wont-leave`, `beweis-turm → proof-tower`, `punch-pluesch → punch-plush`. Unverändert: `rm-rf`, `pattinson-jobs`, `ram-altman`.
- **`shared/hype.js` + `shared/hype.css` sind auf Englisch** (Start-/End-Overlay, Buttons, Disclaimer) und haben das **neue Share-Format**:
  - `Hype.init({ emoji })` neu, `Hype.end({ shareEmoji })` neu. Das alte `shareText` wird ignoriert.
  - Geteilter Text, immer gleich aufgebaut, ohne Werbezeile:
    ```
    <emoji> <Titel>
    <shareEmoji>            (optional, eine Wordle-artige Emoji-Zeile zum Rundenverlauf)
    Score: <Zahl> <Einheit>   (bzw. "High score:" beim Bestwert)
    → <Link zum Spiel>
    ```
  - End-Overlay zeigt den Text als Vorschau („tap to copy“); „Share“ nutzt auf Touch-Geräten den nativen Teilen-Dialog, sonst wird kopiert.
  - Der Zurück-Link führt auf `index.html#<slug>`, damit das neue Hauptmenü beim richtigen Spiel landen kann.
- **`BRIEF.md` ist neu auf Englisch** und beschreibt Sprach-, Share- und Katalog-Regeln (inkl. neuer Katalogfelder `tagline`, `colors`, `newsQuery`).
- **`games/_template/index.html`** ist auf Englisch und zeigt `emoji` + `shareEmoji`.

## Was noch offen ist
1. **Die 10 Spiele auf Englisch übersetzen.** Alle Spieltexte in `games/*/index.html` sind noch deutsch (nur die Overlays aus `hype.js` sind englisch). Natürliches, pointiertes Englisch, nicht wörtlich übersetzt. `<html lang="en">`, Datumsformat `Nov 19, 2026`.
2. **Share pro Spiel fertig machen:** in jedem Spiel `emoji` an `Hype.init` übergeben, `shareEmoji` an `Hype.end` (aus dem echten Rundenverlauf erzeugt, max. ~12 Zeichen), `unit` kurz und englisch, altes `shareText` entfernen.
3. **Katalog `shared/games.js` auf Englisch** umstellen und um `tagline`, `colors` (3 Cover-Farben), `newsQuery` ergänzen. Die Felder `headline`/`teaser`/`bg` sind noch deutsch bzw. alt.
4. **Neues Hauptmenü `index.html`** (aktuell noch das alte deutsche Karten-Raster):
   - Extrem minimalistisch, dunkel, englisch. 3D-Cover-Flow aus Spielehüllen (CSS-3D: Front, Rücken, Hüllendicke), starke Perspektive, seitliche Hüllen stark gedreht wie ein durchgeblätterter Stapel.
   - Bedienung: Wischen/Ziehen mit Trägheit und Einrasten, Mausrad, Pfeiltasten, Tippen auf seitliche Hülle wählt sie aus.
   - Tippen auf die mittlere Hülle: Hülle klappt auf (Deckel schwenkt um den Rücken), innen Disc, Kurztext, „Play“-Button. Schließen per Tippen daneben/Escape.
   - Cover ohne Bilddateien: Typografie + Emoji + Farbverlauf aus `colors`.
   - Unter der Auswahl: Titel, Datum/Thema und **der News-Button** mit kurzem Text (Vorschlag: „wait, what? ↗“), der `https://news.google.com/search?q=<newsQuery>&hl=en-US&gl=US&ceid=US:en` in neuem Tab öffnet.
   - Beim Laden `location.hash` (`#<slug>`) auswerten und dieses Spiel vorauswählen.
   - Katalog weiterhin mit Cache-Buster laden (`shared/games.js?v=…`).
5. **2–3 neue Spiele** zu neuen viralen News, mit Fokus auf Spaß und Kreativität (gern ungewöhnliche Mechaniken/Sensoren). Die Recherche dazu wurde abgebrochen und muss neu gemacht werden (v. a. Mitte/Ende November 2026). Noch ungenutzte, bereits geprüfte Kandidaten aus der ersten Recherche:
   - Bad Bunnys Super-Bowl-Halbzeitshow mit 380 als Büsche verkleideten Tänzern (08.02.2026) – Idee: „Sei ein Busch“, stillhalten, wenn die Kamera schaut (Bewegungssensor).
   - Metas Talentkrieg mit Angeboten bis 1,5 Mrd. $ für einzelne KI-Forscher – Idee: Transfermarkt/Bieterspiel.
   - Trump repostet ein KI-generiertes Fake-Video von Rachel Maddow (23.11.2026) – Idee: „echt oder KI-Slop?“.
   - Jimothy, der runde Waschbär aus Seattle (Juli 2026) – nur liebevoll, nicht über seinen Körper lustig machen.
   Fakten vor dem Bauen erneut prüfen. Neue Spiele nach `BRIEF.md` bauen und in den Katalog eintragen.
6. **Testen:** jedes Spiel einmal durchspielen (Start, Ende, Share-Vorschau, „Play again“), Hauptmenü auf Handy-Breite und Desktop. Bisher wurde nach dem Umbau nichts im Browser getestet.

## Bekannte Punkte aus dem ersten Durchgang
- Flüssigkeit, Gyro und Schwierigkeit wurden nie auf einem echten Handy geprüft (die Vorschau-Umgebung lief nur mit 2–4 FPS). Gyro braucht auf iOS HTTPS.
- `rm-rf`: der Entschuldigungsbrief spricht teils von der Datenbank, auch wenn ein anderer Befehl schuld war.
- `gta-flu`: auf sehr kleinen Handys überlappt die Sprechblase den Fernseher.
- Jensen-Huang-Spiel (`security-training`): Spionage-Vorwurf ist unbelegt, er trat zurück (nicht gefeuert). Keine realen Frauen darstellen, nur fiktive Figuren. So lassen.
