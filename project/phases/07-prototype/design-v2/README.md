# Design v2 · Statische Screens der Startseite

Stand 11. Dezember 2026 · Grundlage: D-023 (Neustart), D-018 (Richtung „Seide und Glas“), Texte aus Phase 3, Rückmeldungen vom 11.12.2026.

## Warum neu

Der interaktive Prototyp (`07-Website/`) ist abgelehnt: zu groß, Objekte billig, Hintergründe leer, Bewegung nicht flüssig. Dieses Design fängt beim Bild an, nicht beim Code. Es ist **kleiner, dichter, feiner**, und es nimmt das, was an der Live-Seite gefällt (Creme-Grundton, Film im Titel, glänzende Objekte, warme dunkle Kapitel), ohne ihr Layout oder ihre Texte zu kopieren.

Was sich gegenüber dem Prototyp ändert:

| | Prototyp (abgelehnt) | Design v2 |
|---|---|---|
| Headline Titel | 18 vw, ein Wort pro Zeile | 7,4 vw, zwei Zeilen, „gestern.“ kursiv in Pink |
| Dichte | ein Satz pro Bildschirm | Headline, Zeile, Text und ein konkretes Element (Foto, Liste, Website, Formular) |
| Hintergründe | Ink-Fläche, CSS-Lichtflecken | Film-Stills und Fotos aus eigenen Drehs, farbiges Licht, Körnung |
| 3D-Objekte | prozeduraler Stiletto, Seidenband, Glaskarten | Medaillon (Tripo), glänzende Begleiter in Rosé, Website in echtem Browser-Rahmen; **Stiletto gestrichen** |
| Portfolio | fünf Bilder, Websites fehlten | zehn Beweisstücke in der Reihenfolge aus Phase 3, Websites echt und klickbar |
| Ton | Ink-Grundton | Creme-Grundton; Ink für Film-Kapitel (Titel, Schaustück, Beweisstücke, Das Haus, Drei Fragen); Pink einmal (Kontakt) |

## Die Screens

Desktop 1440 × 900, Handy 390 × 844, je als JPG in `screens/`. Quelle sind HTML-Kompositionen in `src/` (kein Website-Code; Playwright rendert sie mit `node src/shots.js`).

| Nr. | Bildschirm | Ton | Was man sieht | Bewegung (im Bau) | Freigabe |
|---|---|---|---|---|---|
| 01 | Titel | Ink, Film | Set-Still vom eigenen Dreh, „Brav war gestern.“, Rockerin-Zeile, Medaillon aus Glas, zwei CTAs | Film läuft leise; Headline steigt zeilenweise; Medaillon dreht sich ein, Linien leuchten nacheinander, folgt dem Zeiger; beim Scrollen kippt das Kapitel weg | [ ] |
| 02 | Leistungen | Creme | Einleitung, vier Leistungen als Liste mit Nummer, Farbe und Gräfin-Zeile, Preise laut D-014, Set-Foto schwarzweiß | Begleiter schweben, weichen dem Zeiger aus; Hover auf eine Leistung färbt die Linie und das Foto in ihrer Farbe | [ ] |
| 03 | Schaustück „Die Bar“ | Farbe je Cocktail | Welt „Chai“ in Gold, Name als Band, Coupe groß, nächste Welt schon am rechten Rand | Kiwiously: ganze Seite färbt sich in 0,9 s um, Name läuft weiter, Zutaten fliegen schräg herein und bleiben schwebend; Pfeil, Wischen, Taste | [ ] |
| 04 | Beweisstücke | Ink | Bogen aus fünf Karten, Mitte: Website im Browser-Rahmen (Be Free), Index aller zehn Beweisstücke | Sculpture Gallery: Karten rücken im Bogen, Mitte wächst; Website wird nach Klick bedienbar, Escape gibt sie frei; Desktop/Mobil/Vollbild | [ ] |
| 05 | Haltung | Creme | Manifest zeilenweise, Motto kursiv in Pink, Banditin-Linie, Seidenband | Zeilen erscheinen im Takt des Scrollens; die Linie zeichnet sich; Band läuft ins nächste Kapitel | [ ] |
| 06 | Das Haus | Ink | Porträt schwarzweiß mit Pink als Licht, Zitat „die Banditin“, vier Köpfe des Kollektivs | Porträt wird bei Hover farbig; Licht wandert mit dem Zeiger | [ ] |
| 07 | Der erste Tag | Creme | 800 Euro groß, drei Schritte, Foto vor Ort | Schritte erscheinen nacheinander; Begleiter schwebt | [ ] |
| 08 | Drei Fragen | Ink | drei Felder, Chips, Glaswand rechts mit „Deine Marke“ hinter Glas | Tippen: Name erscheint in Bodoni hinter Glas, gebrochen, in Pink beleuchtet | [ ] |
| 09 | Kontakt | Pink | E-Mail als Text mit Kopieren, Formular, Fußzeile | Explosion in Pink beim Erreichen; Funken schweben | [ ] |
| 00 | System | Creme | Schriftskala, Farben, Knöpfe, Begleiter, Bewegungssprache (`screens/system.jpg`) | | [ ] |

Übersichten: `screens/uebersicht-desktop.jpg`, `screens/uebersicht-mobile.jpg`.

## Material, ehrlich gekennzeichnet

- **Fotos und Stills:** eigene Drehs und Set-Fotos aus `public/editorial`, `public/about`, `public/portfolio`. Keine Stockfotos.
- **Cocktails (Schaustück):** KI-generiert (`public/cocktails`), als Schaustück ohne Kunden gekennzeichnet. Die Zutaten-Kugeln sind Platzhalter.
- **Begleiter in Rosé** (`src/objects/*.png`): Renders aus Grundformen mit Glanzmaterial, Platzhalter für Echtzeit-3D. Sie zeigen Material und Licht, nicht die finale Form. Tripo-Modelle von Pia-Alice (F-026) ersetzen sie.
- **Medaillon:** Tripo-Relief Fassung 2, als Glas (dunkle Kapitel) und Porzellan (helle) gerendert.
- **Banditin-Linie:** die Illustration aus dem Brand Guide, vom Papier freigestellt.
- **Website im Beweisstück:** Screenshot der ausgelieferten Be-Free-Seite; im Bau ist es die echte Seite im Rahmen (Formulare deaktiviert).
- **Texte:** Phase 3, freigegeben (D-016). Zwei Textstellen sind neu und brauchen Freigabe: die drei Schritte im Kapitel „Der erste Tag“ (aus dem Leistungstext „Marke“ abgeleitet) und der Teaser „Gold, Zimt, warmes Licht“ im Schaustück.
- Kundennamen in den Beweisstücken wie auf bandita.agency; Nennungsrecht je Kunde offen (F-003).

## Wie es weitergeht

1. Pia-Alice sieht die Screens durch und sagt je Bildschirm: passt, ändern (was), weg.
2. Änderungen werden in den Screens gemacht, nicht im Code. Zwei bis drei Runden sind eingeplant.
3. Erst nach Freigabe aller Bildschirme wird aus den Screens wieder ein interaktiver Prototyp, Kapitel für Kapitel, jedes einzeln abgenommen, bevor das nächste gebaut wird.
4. Parallel: Tripo-Objekte von Pia-Alice (Cocktailglas, Filmklappe, Zutaten) als GLB, unter 1 MB, Ursprung in der Mitte.
