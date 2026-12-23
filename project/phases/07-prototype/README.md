# Phase 7 · Design-Prototyp

## Ziel

Der Prototyp der Startseite als interaktive, lokal laufende Website: echte Typografie, echte Inhalte, echtes 3D, Scroll-Choreografie, Interaktion, Handy- und Barrierefreiheits-Fallbacks. Bildschirm für Bildschirm zur Freigabe; erst nach Freigabe folgen die weiteren Seiten.

## Ergebnisse

| Ergebnis | Ort |
|---|---|
| Interaktiver Prototyp der Startseite (Next.js, React, TypeScript, React Three Fiber, Drei, GSAP ScrollTrigger, Tailwind mit Markentokens) | `07-Website/` (eigenes, isoliertes Projekt; Anleitung in `07-Website/README.md`) |
| Screenshots Desktop (1440 × 900) und Handy (390 × 844), je Kapitel und Scroll-Stand | `screenshots/` (`uebersicht-desktop.jpg`, `uebersicht-mobile.jpg`, Einzelbilder) |
| Freigabebildschirme | dieses Dokument, Abschnitt „Freigabe je Bildschirm“ |

## Lokale Vorschau

```
cd 07-Website
npm install
npm run dev        # http://localhost:3007/
```

## Geschützte Vorschau bei Vercel (D-022)

Eigenes Vercel-Projekt `bandita-v2-prototyp` (Team „bandita“, Root `07-Website`, baut aus Branch `v2`). Alle URLs sind mit Vercel Authentication geschützt; sichtbar nur nach Login ins Team. Nicht öffentlich.

- Branch-URL (stabil, zeigt immer den letzten erfolgreichen Build von `v2`): https://bandita-v2-prototyp-git-v2-bandita.vercel.app
- Stand 11.12.2026: erster Build fertig (Commit f58fb8b). Jeder Push auf `v2` baut neu. Hinweis: Der Free-Plan erlaubt 100 Deployments pro Tag im ganzen Team; ist das Limit erreicht, bleibt der letzte Build stehen.
- Die Schriften sind seit diesem Build selbst gehostet (`07-Website/public/fonts`, SIL Open Font License), weil Vercels Build-Maschinen Bodoni Moda nicht von Google laden konnten.
- Die Vercel-Vorschau des Live-Projekts (`bandita-git-v2-bandita.vercel.app`) zeigt weiterhin die ältere Erkundung, nicht diesen Prototyp.

## Was der Prototyp zeigt (Reihenfolge der Umsetzung aus dem Briefing)

1. **Semantische Seitenstruktur.** Zehn Kapitel als `<section>` mit Landmarks, eine `<h1>`, Überschriften-Hierarchie, Skip-Link, Formular mit Labels. Alle Headlines sind echter Text im DOM.
2. **Editoriale Typografie und Layout.** Bodoni Moda (variabel, optische Größe folgt der Schriftgröße) und Inter; eine Schriftskala für helle und dunkle Kapitel (Display 18/12/8/5 vw, Zeile 1,8 vw, Text 17 px, Label 10 px); Zwölfspaltenraster, Rand als `clamp`.
3. **Markenidentität und freigegebene Inhalte.** Farben aus dem Brand Guide als Tokens, Tonwechsel je Kapitel (Ink, Creme, Pink) über `data-tone`; alle Texte aus Phase 3 in `content/de.ts`; Wortmarke, Illustration, Set-Fotos, Teamfotos, Portfolio-Bilder aus dem Projekt.
4. **Asset-Platzierung** nach Asset-Liste Phase 6: Stiletto (A-01, prozedural), Medaillon (A-03, Tripo-Relief), Seidenband (A-04, prozedural), Glaskarten (A-05), Cocktails (A-07, KI, gekennzeichnet), Name hinter Glas (A-11/12), Explosion (A-13), Korn und Vignette (A-22).
5. **Tiefenebenen.** Hintergrund-Drift (Saal-Platzhalter), ein WebGL-Canvas hinter oder vor dem Text je Kapitel, Text, Nav; Korn und Vignette als Ebenen darüber.
6. **Signatur-3D-Szene.** Der Pumps aus rosa Glas geht über „Brav war gestern.“ und tritt die Buchstaben von „Brav“ weg; die Buchstaben sind DOM-Spans, die GSAP auf derselben Scroll-Zeitachse bewegt wie das 3D-Objekt. Das Medaillon hängt rechts und neigt sich zum Zeiger.
7. **Scroll-Choreografie.** Titel (3,2 Bildschirme), Leistungen (4,6 Bildschirme: Band wechselt Farbe, Text blendet, Kinokamera dreht sich zum Besucher), Schaustück „Die Bar“ (4 Bildschirme: ganze Seite wechselt Farbe je Cocktail, Name läuft als Ticker, Glas gleitet), Kontakt (Explosion beim Eintritt). Pinning über `position: sticky`, Fortschritt über ScrollTrigger in einen Store, den die 3D-Szenen pro Frame lesen.
8. **Interaktion.** Zeiger neigt Medaillon und Kamera, lenkt das Licht hinter dem Glas und schiebt Partikel; Glaskarten per Klick, Pfeil, Tastatur, Wischen; Sprungmarken je Leistung und Cocktail; Formular mit Validierung und Erfolgszustand (ohne Versand); E-Mail als Text mit Kopieren-Knopf, nie `mailto:`.
9. **Übergänge.** Maskierte Zeilen-Enthüllung und Fade beim Eintritt, Tonwechsel der Navigation mit dem Kapitel darunter, Farbübergänge über die Editorial-Kurve.
10. **Handy und Barrierefreiheit.** Gerätestufen A/B/C: A volles Glas (Transmission), B Glas ohne Transmission, C (reduzierte Bewegung, Datensparen, kein WebGL, wenig Speicher) ganz ohne Canvas mit statischen Ersatzdarstellungen; Schalter „Weniger Bewegung“ in der Navigation; `prefers-reduced-motion` schaltet Pinning, Crossfades und Partikel ab; Fokusringe, `aria-live`, Formularfehler mit `aria-describedby`.

## Bekannte Grenzen

- **Stiletto** ist die prozedurale Form aus dem Proof of Concept (F-019), keine Couture-Qualität. Blender-Feinmodell nach Freigabe der Form.
- **Medaillon** als Glas-Hologramm gesetzt; Material offen (F-017). Unter dem Software-Renderer der Screenshots wirkt das Glas dunkler und matter als im Browser mit GPU.
- **Seidenband** ist ein deformiertes Plane-Mesh, Farbe je Leistung. Der Faltenwurf ist einfacher als in der Asset-Liste beschrieben.
- **Saal-Hintergrund** (A-06) ist ein CSS-Platzhalter (Lichtflecken, Drift); das Rendering fehlt.
- **Beweisstücke**: Kundennamen wie auf der Live-Seite; Freigabe je Kunde offen (F-003). Je Projekt nur ein Bild.
- **Drei Fragen** sendet nichts; Backend und Datenschutztext folgen in Phase 8.
- **Fußzeile**: Impressum, Datenschutz, EN sind Platzhalter ohne Seiten.
- **Schriften** werden beim Build von Google Fonts geladen (next/font) und dann selbst gehostet; für den Launch Lizenz- und Datenschutzprüfung.
- **Screenshots** entstanden headless mit Software-WebGL (SwiftShader); Glanz, Transmission und Partikel sehen im echten Browser feiner aus. Zeiger-Interaktionen sind in den Bildern nicht zu sehen.
- Keine EN-Fassung, keine Unterseiten, keine Performance-Messung auf echten Geräten (Phase 9).

## Freigabe je Bildschirm

| Nr. | Bildschirm | Screenshot | Freigabe |
|---|---|---|---|
| 01 | Titel: Stiletto tritt „Brav“ weg, Medaillon | `desktop-01-titel-a/b/c.jpg`, `mobile-01-titel-a/b/c.jpg` | [ ] |
| 01a | Einleitung | `desktop-inhalt.jpg` | [ ] |
| 02 | Leistungen mit Seidenband und Kinokamera | `desktop-leistungen*.jpg`, `mobile-leistungen*.jpg` | [ ] |
| 03 | Schaustück „Die Bar“ | `desktop-schaustueck*.jpg`, `mobile-schaustueck-2.jpg` | [ ] |
| 04 | Haltung (Manifest) | `desktop-manifest.jpg` | [ ] |
| 05 | Beweisstücke, Glaskarten im Bogen | `desktop-beweisstuecke.jpg`, `mobile-beweisstuecke.jpg` | [ ] |
| 05a | Das Haus | `desktop-das-haus.jpg`, `mobile-das-haus.jpg` | [ ] |
| 06 | Der erste Tag | `desktop-der-erste-tag.jpg`, `mobile-der-erste-tag.jpg` | [ ] |
| 07 | Drei Fragen, Name hinter Glas | `desktop-drei-fragen.jpg`, `mobile-drei-fragen.jpg` | [ ] |
| 08 | Kontakt mit Explosion | `desktop-kontakt.jpg`, `mobile-kontakt.jpg` | [ ] |

## Rückmeldung der Kundin, 11.12.2026 (Vercel-Vorschau)

Wortlaut: „die seite gefällt mir gar nicht der schuh ist billig die effekte nicht flüssig“ und „ich finde die alte seite sieht besser aus, hier ist alles so groß und keine guten effekte“.

**Stand: Prototyp nicht freigegeben, kein Bildschirm.** Vergleich mit der Live-Seite (Code von `main`, lokal gebaut, `screenshots/vergleich-live-seite-a/b.jpg`):

| | Live-Seite (main) | Prototyp (07-Website) |
|---|---|---|
| Hero | Film (Cocktail-Dreh) hinter der Headline, Buchstaben steigen einzeln auf, Headline 10,5 vw | Dunkle Fläche, Headline 18 vw, prozeduraler Stiletto, Medaillon |
| Bewegung | Lenis-Smooth-Scroll, ScrollFlight (Kapitel kippen im Raum), Partikel, Lichtschächte, Kaustiken, Post-FX, magnetische Buttons, eigener Cursor | GSAP-Scrub ohne Smooth-Scroll, drei 3D-Szenen mit Scroll-Kopplung, kein Cursor, keine Partikel |
| 3D-Objekte | Rosa Torusknoten, Cocktailgläser, Kinokamera schweben zwischen den Kapiteln (weich, glänzend) | Stiletto (Grundform), Seidenband, Glaskarten, Name hinter Glas, Explosion |
| Typografie | Groß, aber mit Luft; Abschnitte dicht mit Text, Karten, Angeboten | Sehr groß, wenig je Bildschirm, Editorial-Rhythmus |
| Ton | Creme-Grundton, Rosa-Objekte, dunkle Film-Kapitel | Ink-Grundton, Creme- und Pink-Kapitel |

Einschätzung: Das Urteil trifft drei Dinge. (1) Der Stiletto ist die Code-Grundform aus dem PoC (F-019) und wirkt billig; ohne modelliertes Objekt darf er nicht auf die Seite. (2) Die Bewegung ist nicht flüssig, weil Smooth-Scroll fehlt und Glas mit Lichtbrechung je Frame teuer ist. (3) Die Typografie ist zu groß und die Seite zu leer; die Kundin schätzt die dichte, glänzende Welt der Live-Seite (Film, schwebende rosa Objekte, Partikel, weiche Bewegung).

Offen: Richtungsentscheidung (siehe `decisions.md` O-004) vor jedem weiteren Umbau.

**Erste Antwort, 11.12.2026 (Commit db0c776), unabhängig von der Richtungsentscheidung, weil in jeder Variante nötig:**

- Schaustück „Die Bar“ nach dem Kiwiously-Vorbild neu gebaut: Wechsel per Klick, Pfeil, Pfeiltaste oder Wischen (und von selbst alle 5 s, bis jemand eingreift). Die Welt des nächsten Cocktails schiebt sich schräg herein, der Name läuft seitlich weiter, das Glas schwingt aus und ein, glänzende Objekte in der Farbe des Cocktails fliegen durch die Buchstaben und bleiben schwebend (Zeiger-Parallaxe). Je Cocktail eine eigene Welt aus Farbfeldern und Lichtschacht. Screenshots: `screenshots/schaustueck-v2-desktop.jpg`, `schaustueck-v2-mobile.jpg`.
- Weiches Scrollen (Lenis) für die ganze Seite; ScrollTrigger und die gepinnten Kapitel laufen unverändert, reduzierte Bewegung und Stufe C bleiben nativ.
- Die fliegenden Objekte sind Platzhalter aus Grundformen (Kugel, Knoten, Ring, Tropfen) in Glanzmaterial. Die Kundin hat angeboten, Zutaten-Modelle mit Tripo zu erzeugen (F-026); dafür ist ein Slot je Cocktail vorgesehen (GLB, Draco-komprimiert, unter 1 MB, Y-up, Ursprung in der Mitte).

## Zweite Rückmeldung und Neustart, 11.12.2026 (D-023)

Wortlaut: „es gefällt mir noch immer nicht … und vor allem du hast die ganzen Websites beim Portfolio vergessen“ und „nein nein nein weil mir gefällt die ganze Seite nicht“. Auf die Rückfrage mit drei Varianten: **„Prototyp komplett neu denken“**; Störfaktoren: Größe und Typografie, 3D-Objekte, Farben und Hintergründe, Bewegung und Effekte (alle vier).

Konsequenz:

- `07-Website/` ist **eingefroren**. Kein Weiterbau, keine Gestaltungsänderung; die Vercel-Vorschau bleibt als Referenz stehen. Die unfertige Portfolio-Erweiterung (Websites in den Beweisstücken) wurde zurückgesetzt, bevor sie committet war; die dafür kopierten Portfolio-Dateien wurden wieder entfernt (Originale liegen in `public/portfolio/`) und werden erst mit dem neuen Bau gebraucht.
- Das neue Design entsteht zuerst als **statische Screens**: `design-v2/README.md`, Screens in `design-v2/screens/`, Quellen in `design-v2/src/`. Neun Bildschirme Desktop und Handy plus ein Systemblatt. Freigabe je Bildschirm in der Tabelle dort.
- Die Freigabetabelle oben (Prototyp) ist damit hinfällig; sie bleibt als Protokoll stehen.

## Offene Fragen

- F-025 erledigt durch D-023.
- F-026 Stiletto: **gestrichen** im Design v2 (kein modelliertes Objekt, keine Couture-Qualität erreichbar ohne Modell). Signatur-Objekt ist das Medaillon; Begleiter in Rosé. Tripo-Objekte von Pia-Alice (Cocktailglas, Filmklappe, Zutaten) werden eingeplant.
- F-027 Freigabe der Screens in `design-v2/` Bildschirm für Bildschirm; zwei neue Textstellen (drei Schritte „Der erste Tag“, Teaser im Schaustück) brauchen Freigabe.
- F-028 Name der Inhaberin (D-024, 23.12.2026): Im Live-Impressum steht jetzt „Pia-Alice Sekulic“. Offen ist, ob der Name auch sonst geändert wird: Datenschutzerklärung und JSON-LD der Live-Seite, Teamnennung in den Live-Wörterbüchern, Phase-3-Texte, Screen 06 „Das Haus“ und 07 „Der erste Tag“ im Design v2. Bis zur Antwort bleibt überall „Pia-Alice Stelzl“.
- F-023 Freigabe der Startseite Bildschirm für Bildschirm (Tabelle oben). Stand 11.12.: nicht freigegeben.
- F-024 Reihenfolge der weiteren Seiten nach Freigabe: Leistungen, Beweisstücke, Das Haus, Der erste Tag, Drei Fragen, Impressum, Datenschutz, EN.
- F-019 Stiletto-Form (Proof of Concept) bestätigen oder Blender-Feinmodell beauftragen.
- F-017 Material des Medaillons: Glas-Hologramm (wie im Prototyp) oder Porzellan.

## Freigabe

- [ ] alle Bildschirme geprüft (Tabelle oben)
- [ ] Freigabe für die weiteren Seiten

Freigegeben von: ______ am ______ · Eintrag in `decisions.md`: ______
