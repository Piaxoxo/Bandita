# Phase 4 · Kreativdirektion · Drei Konzepte

Entwurf 1 · 10. Dezember 2026 · Grundlage: `brand-strategy.md`, `content-de.md`, Markenanalyse Phase 1. Universum: Luxury Fashion Editorial × Immersive 3D × Digital Couture.

**Markenkonstanten in allen drei Konzepten** (nicht verhandelbar): Original-Logo und Wortmarke · Bodoni Moda (Display) · Inter (Text) · die Linien-Illustration · exakte Farbwerte:

| Name | Wert | Herkunft |
|---|---|---|
| Creme | `#FCF6EC` | Brand Guide, über das Repo übernommen |
| Pink | `#FB003F` | Brand Guide |
| Ink | `#1A1216` | Brand Guide |
| Koralle | `#FF8A5B` | Brand Guide |
| Gelb | `#FFC23D` | Brand Guide |
| Teal | `#5FC9BC` | Brand Guide |
| Rosé | `#FF5C9E` | Brand Guide |
| Dunkelrosé | `#9E3050` | Logo-Untertitel |

Hinweis: Der Brand Guide liegt mir weiterhin nicht als Datei vor (F-001). Die Werte sind die, die beim ersten Bau der Seite aus dem Guide übernommen wurden. Keine Näherungen, keine Abweichungen.

**Gemeinsame Verbote** (aus deinem Briefing): kein Start-up-Look, keine abgerundeten Kartengitter, kein Glassmorphism-UI, keine schwebenden Blobs, keine generischen Verläufe, kein Cyberpunk, keine Agentur-Vorlage, keine Stockfotos.

**Gemeinsame Signatur-Momente** (Strategie S-041): Die Banditin zeichnet sich (Startseite), Dein Name in Bodoni (Drei Fragen). Jedes Konzept interpretiert beide auf seine Art.

Vorschau-Bilder: `previews/A-desktop.png`, `previews/A-mobile.png` usw. Es sind statische Kompositionen, gebaut aus den echten Markenfarben, Schriften und euren eigenen Fotos; 3D ist darin als Fläche angedeutet, nicht gerendert.

---

## Konzept A · Sculptural Couture

**Ein Satz.** Die Seite ist eine Skulptur aus Stoff, Licht und Schrift, aufgestellt in einem weißen Raum, und man geht beim Scrollen um sie herum.

### Moodboard-Richtung
Haute-Couture-Ateliers, nicht Laufstege. Ein einzelnes Kleid auf einer Büste im leeren Raum. Fotografien von Stoff im Wind, in Schwarzweiß, mit einem Objekt in Pink. Marmor, polierter Beton, Seide, Papier. Skulpturengärten, Museumsarchitektur, lange Schatten. Keine Models, keine Gesichter im ersten Bildschirm: das Objekt ist der Star.

### Typografie-System
- **Display:** Bodoni Moda, optische Größe 96, Gewicht 400 bis 500, aufrecht. Überschriften 12 bis 18 vw, oft über zwei Zeilen gebrochen, Zeilenabstand 0,82. Negative Laufweite minus 0,03 em. Ein Wort darf aus dem Bildschirm laufen.
- **Zweite Zeile (Rockerin):** Bodoni Moda kursiv, 2 bis 3 vw, in Pink.
- **Text:** Inter 400, 16 bis 18 px, Zeilenabstand 1,6, maximal 60 Zeichen pro Zeile.
- **Beschriftung:** Inter 500, 10 bis 11 px, Versalien, Sperrung 0,3 em, in Ink 60 %.
- **Nummern:** Bodoni Moda als Kapitelnummern, Dunkelrosé.

### Farbverteilung
Creme 70 % · Ink 20 % · Pink 8 % · Rest 2 %. Pink ist nie Fläche, sondern immer Material: die Skulptur, eine Linie, ein Wort. Koralle, Gelb, Teal, Rosé tauchen nur als Lichtreflexe auf der Skulptur auf, nie als Flächen. Dunkle Kapitel (Beweisstücke) kehren das Verhältnis um: Ink 70 %, Creme 20 %, Pink 10 %.

### Raster und Layout
12 Spalten, 24 px Bund, Außenrand 40 px (Desktop) / 20 px (Handy). Asymmetrie als Regel: Text beginnt in Spalte 1 oder 7, nie zentriert. Jeder Bildschirm hat eine Leerfläche von mindestens 40 %, in der nur die Skulptur steht. Hairlines in Ink 15 % trennen Kapitel; keine Rahmen, keine Karten, keine Schatten unter Flächen. Bilder sind Fenster: harte Kanten, kein Radius.

### Material und Licht
- **Die Skulptur:** eine mehrere Meter lange Seidenbahn in Pink `#FB003F`, Sheen in Rosé `#FF5C9E`, Clearcoat, die sich zu einer Figur faltet, mal Kleid, mal Welle, mal Buchstabe. Echtzeit-3D (R3F), physikalisches Material, Seide, nicht Glas.
- **Der Raum:** Creme-Boden mit weichem Kontaktschatten, keine Wände, Studio-Licht aus drei Panels (warm von oben, kühl von rechts, Rosé als Kante von links).
- **Polierte Flächen:** die Nummern und die Wortmarke in Kapitelüberschriften als poliertes Ink-Metall, nur in dunklen Kapiteln.

### Fotografie-Richtung
Schwarzweiß, hoher Kontrast, Korn. Ein einziges Objekt pro Bild, viel Luft. Menschen von der Seite oder von hinten, nie frontal lächelnd. Set-Fotos (Kamera, Rig) als Stillleben inszeniert. Das Porträt von Pia-Alice in Schwarzweiß, nur das Plakat hinter ihr bleibt pink (Colour-Key auf `#FB003F`). Neue Produktion nötig: eine Stoffstrecke (Seide, Wind, Studio), sechs bis acht Bilder.

### 3D-Artdirektion
- Ein Objekt, die Seidenskulptur, die ganze Seite lang. Sie ist Hero, Trenner, Cursor-Reaktion und Übergang zugleich.
- Form-Wechsel per Scroll: Welle (Start) → Kleid (Marke) → Band (Web) → Vorhang (Film & Bild) → Schleife (Social) → aufgelöst in Partikel (Drei Fragen).
- Die Banditin zeichnet sich: Die Linien-Illustration wird als Linie aus Seide gezogen, dreidimensional, dann flach.
- Dein Name in Bodoni: der getippte Name wird als Relief in die Seidenfläche geprägt.
- Handy: dieselbe Skulptur, halbe Auflösung, ohne Clearcoat, ohne Backside; alte Geräte: vorgerenderte Bildsequenz der sechs Formen.

### Bewegungsprinzipien
- Kamera-Choreografie: eine langsame Umrundung der Skulptur über die ganze Seite, 180 Grad, scrollgetrieben. Kapitel sind Standpunkte der Umrundung.
- Easing: lang, teuer. Nichts unter 800 ms. Expo-out für Erscheinen, Power-2 für Kamera.
- Schrift erscheint durch Maske (von unten), nie durch Fade allein.
- Übergänge: die Skulptur falten sich um, die Seite folgt. Kein Schnitt, kein Weißblitz.
- Hover: Seide reagiert auf den Zeiger wie Stoff auf Luft (Verformung, kein Leuchten).
- Reduced motion: statische Renderings der sechs Formen, Schrift ohne Maske.

### Desktop-Startseite (Komposition)
Oben links Masthead klein (Wortmarke 2,5 vw). Rechts die Skulptur, dreiviertel des Bildschirms hoch, über den rechten Rand hinaus. Links unten „Brav war gestern." in 14 vw, zwei Zeilen, das „gestern." läuft unter die Skulptur. Darunter die Rockerin-Zeile in Pink kursiv und der Link „Drei Fragen →". Kapitelzeile oben rechts: „01 Titel" in Dunkelrosé. Leerfläche: die Mitte.

### Handy-Interpretation
Skulptur oben, Vollbreite, 55 % der Höhe. Headline darunter in 20 vw, drei Zeilen. Rockerin-Zeile, dann der Link. Die Umrundung wird zu einem Kippen (Gyroskop) plus Scroll-Form-Wechsel. Negativraum bleibt: zwischen Skulptur und Text eine ganze Daumenlänge Luft.

---

## Konzept B · The Art of Desire

**Ein Satz.** Die Seite ist eine dunkle Galerie um Mitternacht, in der ein einziges Objekt aus rosa Glas im Licht steht, und alles, was man will, ist näher heranzugehen.

### Moodboard-Richtung
Verlangen als Nähe: Makroaufnahmen von Glas, Kondenswasser, Lippen, Seide, Kristall. Eure Cocktail-Poster als Ton. Museen bei Nacht, ein Spot auf einem Exponat. Parfümkampagnen der neunziger Jahre, ohne Kitsch. Schwarz, das nicht schwarz ist, sondern tiefes Ink mit warmem Rand. Kerzenlicht, Blattgold, Rauch.

### Typografie-System
- **Display:** Bodoni Moda kursiv, Gewicht 500, optische Größe 96. Überschriften 10 bis 16 vw, meist eine Zeile, zentriert oder leicht rechts der Mitte. Zeilenabstand 0,9.
- **Zweite Zeile:** Bodoni Moda aufrecht, 1,8 vw, Creme 80 %.
- **Text:** Inter 300, 17 px, Creme 70 % auf Ink, Zeilenabstand 1,7, maximal 55 Zeichen.
- **Beschriftung:** Inter 500, 10 px, Versalien, Sperrung 0,42 em, Creme 50 %.
- **Zahlen und Preise:** Bodoni Moda aufrecht, Rosé.

### Farbverteilung
Ink 75 % · Creme 12 % (Schrift) · Pink 10 % (Glas, Licht) · Rosé 3 % (Kanten). Die Sekundärfarben sind Lichtfarben: Koralle als Kerzenlicht, Gelb als Blattgold-Reflex, Teal nur als Kontrast in einem einzigen Kapitel (Beweisstücke-Hover). Keine hellen Kapitel; die Seite bleibt dunkel bis zum Kontakt, der in Pink `#FB003F` explodiert.

### Raster und Layout
Ein Zentrum. Kompositionen wie Altäre: Objekt in der Mitte, Schrift darüber oder darunter, Beschriftung an den Rändern. 8-Spalten-Raster für Textseiten, Außenrand 64 px (Desktop) / 24 px (Handy). Negativraum ist Dunkelheit: mindestens 50 % jedes Bildschirms bleibt schwarz. Keine Linien, keine Rahmen; Trennung nur durch Licht. Bilder stehen frei auf Ink, nie in Kästen.

### Material und Licht
- **Das Glas:** ein Objekt aus rosa Glas, Farbe `#FB003F` mit Transmission, Dicke, Dispersion (Farbsäume), IOR 1,45, auf Ink. Es bricht, was hinter ihm liegt: Schrift, Film, Licht. Wechselt die Form pro Kapitel (Kugel → Buchstabe → Fläche → Scherbe).
- **Licht:** ein Spot, warm, von oben links; ein Rim in Rosé von hinten; ein Kerzenflackern (Koralle) am unteren Rand in ruhigen Kapiteln. Körnung über allem, 6 %.
- **Polierte Flächen:** der Boden als dunkler Spiegel (nur Desktop), in dem das Glas sich spiegelt.

### Fotografie-Richtung
Farbe, warm, dunkel. Makro und Nähe. Cocktails, Gläser, Hände, Stoff, Haut, Licht auf Metall. Food und Räume wie in euren Postern. Menschen im Halbschatten, ein Auge im Licht. Das Porträt von Pia-Alice in Farbe, mit dem Pink des Plakats als einzigem gesättigten Ton. Neue Produktion: eine Makro-Strecke Glas und Licht, zehn Bilder; Film 16:9 1080p mit langsamer Fahrt auf ein Objekt.

### 3D-Artdirektion
- Das Glasobjekt als einziges 3D-Element, eine Transmissions-Pass pro Frame, Auflösung 1024 (Desktop), 512 (Handy).
- Die Banditin zeichnet sich: die Linie der Illustration wird als Lichtspur gezogen, die sich im Glas bricht.
- Dein Name in Bodoni: der Name steht hinter dem Glas und wird beim Tippen durch es hindurch gebrochen und verzerrt, bis man die Maus bewegt und er klar wird.
- Handy: Glas ohne Transmission (lackiertes Rosé mit Clearcoat), Spiegelboden entfällt; alte Geräte: Film des Glases (Loop) als Hintergrund.

### Bewegungsprinzipien
- Kamera: eine Annäherung. Die Seite beginnt weit weg und kommt über die Kapitel immer näher an das Glas heran, bis das Glas im letzten Kapitel das Bild füllt und pink wird: Kontakt.
- Easing: sehr langsam, Cinema. Dolly in 1,5 bis 3 Sekunden, Scroll-Scrub mit 1 Sekunde Nachlauf.
- Licht bewegt sich, nicht Objekte: Hover ist ein Lichtwechsel.
- Übergänge: Dunkelheit. Ein Kapitel wird schwarz, das nächste leuchtet auf. Kein Scrollen über Kanten.
- Reduced motion: Glas als Standbild, Licht statisch, Körnung bleibt.

### Desktop-Startseite (Komposition)
Schwarz. Mitte: das Glasobjekt als Kugel, 40 % der Höhe, auf dem Spiegelboden. Dahinter, in 12 vw kursiv, „Brav war gestern.", die Mitte des Satzes bricht sich im Glas. Oben Masthead klein, Creme 60 %. Unten links die Rockerin-Zeile in Creme, unten rechts „Drei Fragen →" in Rosé. Kerzenlicht in Koralle am unteren Bildrand.

### Handy-Interpretation
Glas kleiner, oberes Drittel. Headline darunter, 18 vw kursiv, zwei Zeilen, das zweite Wort hinter dem Glas. Lichtwechsel per Gyroskop statt Maus. Spiegelboden weg. Die Annäherung bleibt, aber in drei Stufen statt stufenlos.

---

## Konzept C · The Living Magazine

**Ein Satz.** Die Seite ist eine Ausgabe eines Modemagazins, das lebt: Die Seiten blättern sich beim Scrollen, Bilder atmen, Überschriften setzen sich vor deinen Augen, und die Figur auf dem Cover zeichnet sich selbst.

### Moodboard-Richtung
Unabhängige Modemagazine, nicht Vogue selbst: große Ränder, riesige Serifen, Fotos, die über den Falz laufen, Bildunterschriften in Versalien, Seitenzahlen. Papier als Material: Creme, Korn, Druckkante. Schwarzweißstrecken neben einer einzigen Farbstrecke in Pink. Das Cover als Ereignis.

### Typografie-System
- **Masthead:** die Wortmarke BANDITA, 8 bis 10 vw, Creme-Hintergrund, Hairlines darüber und darunter wie ein Impressum.
- **Display:** Bodoni Moda 500 aufrecht für Titel, kursiv für Zwischenzeilen. Titel 9 bis 13 vw, zwei bis drei Zeilen, linksbündig, Zeilenabstand 0,88.
- **Text:** Inter 400, 16 px, zweispaltig ab 1024 px, Zeilenabstand 1,65, Initial in Bodoni 4 em am Kapitelanfang.
- **Bildunterschriften:** Inter 500, 10 px, Versalien, Sperrung 0,3 em, Ink 50 %.
- **Seitenzahlen und Kapitelnummern:** Bodoni Moda, Kapitelfarbe.

### Farbverteilung
Creme 65 % · Ink 25 % · Pink 6 % · Kapitelfarben 4 %. Jedes Kapitel hat eine Farbe aus dem Guide als Nummer und Hairline: 01 Pink, 02 Koralle, 03 Gelb, 04 Teal, 05 Rosé, 06 Pink. Eine einzige Strecke pro Ausgabe ist vollflächig farbig (Beweisstücke auf Ink, Kontakt auf Pink). Papier bleibt Papier.

### Raster und Layout
Magazin-Raster: 12 Spalten, aber die Bilder springen über den Falz: 7 + 5, 8 + 4, nie 6 + 6. Außenrand 48 px wie ein Beschnitt. Weißraum als Luxus: Doppelseiten, auf denen nur ein Satz steht. Bildunterschriften unter jedem Bild, Seitenzahlen unten außen. Keine Karten; Bilder haben Papierkante (1 px Ink 10 %), keinen Radius, keinen Schatten.

### Material und Licht
- **Papier:** Creme mit Korn (4 %), eine kaum sichtbare Vignette an den Rändern wie bei einer aufgeschlagenen Seite. Beim Blättern wirft die Seite einen weichen Schatten auf die nächste.
- **Das Band:** die Seidenbahn in Pink als einziges 3D-Objekt, lose zwischen den Seiten, wie ein Lesezeichen. Seide, Sheen Rosé, kein Glas.
- **Licht:** flach, Tageslicht, Atelierfenster. Keine Spots. In der Ink-Strecke (Beweisstücke) kippt es zu Galerielicht.

### Fotografie-Richtung
Editorial: Schwarzweiß mit Korn für Set und Leute, Farbe nur für die Cocktail-Strecke und ein Titelbild. Menschen in Bewegung, am Set, bei der Arbeit, nie posierend. Bildunterschriften nennen, was man sieht, nichts anderes. Neue Produktion: eine Titelstrecke (ein Motiv, fünf Varianten) und eine Set-Strecke (Dreh, Schnitt, Studio), zwölf Bilder.

### 3D-Artdirektion
- Die Seiten selbst: beim Kapitelwechsel blättert eine Seite in 3D um (Plane mit Biegung, Schatten), 600 ms, scrollgetrieben; danach flach.
- Das Band als Lesezeichen durch alle Seiten, reagiert auf den Zeiger.
- Die Banditin zeichnet sich: auf dem Cover, Linie für Linie, in Pink auf Creme, zwei Sekunden, dann steht sie neben dem Masthead.
- Dein Name in Bodoni: wird als Cover-Titel gesetzt, mit Masthead und Datum, wie die Ausgabe, die Bandita über dich machen würde.
- Handy: Blättern als vertikaler Seitenwurf (CSS), Band als 2D-Pfad; alte Geräte: ohne Blättern, mit Fades.

### Bewegungsprinzipien
- Scroll-Choreografie: Lesen. Die Kamera bleibt vor der Seite, die Seite bewegt sich. Parallaxe zwischen Bild und Bildunterschrift, 20 bis 60 px.
- Überschriften setzen sich aus Partikeln (Druckstaub) zusammen, einmal pro Kapitel.
- Übergänge: Blättern. Jeder Kapitelwechsel ist eine Seite, die sich umlegt, mit Schatten.
- Easing: Papier. Kurz und bestimmt, 500 bis 700 ms, Expo-out.
- Hover auf Bildern: ein Lichtwechsel von Schwarzweiß zu Farbe, kein Zoom.
- Reduced motion: keine Blätter-Animation, Partikel entfallen, Fades bleiben.

### Desktop-Startseite (Komposition)
Masthead oben, Hairlines, BANDITA in 9 vw. Darunter die Cover-Komposition: links das Titelbild über den Falz (Spalten 1 bis 7, bis zum unteren Rand), rechts auf Creme der Titel „Brav war gestern." in 11 vw, drei Zeilen, dazu „Nr. 01 · Wien · 2026" in Versalien, und die Rockerin-Zeile als Untertitel. Die Banditin zeichnet sich rechts unten neben dem Titel. Der Link „Drei Fragen →" als Zeile unter dem Untertitel.

### Handy-Interpretation
Masthead kleiner, Titelbild Vollbreite oben (55 % Höhe), Titel darunter in 16 vw, drei Zeilen, Banditin klein neben der Ausgabennummer. Blättern wird zum vertikalen Seitenwurf. Zweispaltiger Text wird einspaltig mit Initial.

---

## Vergleich und Empfehlung

| | A Sculptural Couture | B The Art of Desire | C The Living Magazine |
|---|---|---|---|
| Gefühl | Atelier, Skulptur, Weiß | Galerie um Mitternacht, Glas, Verlangen | Modemagazin, Papier, Lesen |
| Grundton | Creme | Ink | Creme |
| 3D-Objekt | Seidenskulptur, Formwechsel | rosa Glas, Annäherung | Seiten blättern, Band als Lesezeichen |
| Nähe zu euren Postern | mittel | sehr hoch | mittel |
| Nähe zur Strategie „Gräfin + Rockerin" | Gräfin stark | beide stark | Rockerin stark |
| Stufe 1 in acht Wochen machbar | ja, mit vorgerenderten Formen | ja, Glas ohne Spiegel | ja, Blättern als CSS |
| Materialbedarf neu | Stoffstrecke | Makro-Strecke, Film 16:9 | Titelstrecke, Set-Strecke |
| Risiko | Skulptur wirkt ohne perfekte Seide billig | Dunkel durchgehend kann schwer werden | zu nah an der v2-Erkundung |

**Empfehlung, nicht Entscheidung:** B. Es ist das Konzept, das aus euren eigenen Bildern kommt (die Cocktail-Poster sind B), das Gräfin und Rockerin gleich stark trägt, und das mit einem einzigen Objekt auskommt. Sein Risiko, die Schwere der Dunkelheit, löst die Kontakt-Explosion in Pink und die Körnung, die aus Schwarz Film macht. A ist das eleganteste und das teuerste in der Produktion. C ist das sicherste und das, was ihr schon fast hattet.

---

## Entscheidung und verbundene Richtung (10. Dezember 2026)

Pia-Alice: A und B verbinden; mutig, aber nicht weit über die Kante; Guide für die Illustration auf der Startseite erweitert (D-017).

### Arbeitstitel: **Seide und Glas**

**Ein Satz.** Zwei Welten, ein Band: helle Kapitel aus Creme, in denen eine Seidenskulptur in Pink die Form wechselt; dunkle Kapitel aus Ink, in denen rosa Glas das Licht bricht. Das Band aus Seide läuft durch beide und hält die Seite zusammen.

**Rhythmus der Startseite.** 01 Titel: Ink, Glas und Band (B führt). 02 Am Set / Beweisstücke: Creme, Seide (A). 03 Serie: Ink. 04 Haltung: Creme. 05 Das Haus: Ink, Glas. 06 Der erste Tag: Creme. 07 Drei Fragen: Ink, dein Name hinter Glas. Kontakt: Pink.

**Was von A kommt:** Creme-Kapitel, Seidenskulptur mit Formwechsel, asymmetrisches 12-Spalten-Raster, Schwarzweiß-Fotografie mit einem Objekt in Pink, lange Easings, Schrift durch Maske.

**Was von B kommt:** Ink-Kapitel, rosa Glas mit Brechung, Körnung und Vignette, Kerzenlicht in Koralle, Annäherung als Kamera-Prinzip, Hover als Lichtwechsel, Kontakt als Explosion in Pink.

**Kante, moderat:** Headlines dürfen groß sein (bis 18 vw) und an den Rand stoßen, werden aber nicht zerschnitten. Bilder dürfen angeschnitten sein, nie Gesichter. Ein Element pro Bildschirm darf den Rahmen verlassen: die Skulptur, das Glas oder das Band, nicht die Schrift.

**Signatur-Momente:** Die Banditin zeichnet sich auf der Startseite (Guide erweitert), als Seidenlinie im hellen Kapitel. Dein Name in Bodoni hinter dem Glas im dunklen Kapitel Drei Fragen.

**Typografie, Farben, Raster:** wie A für helle Kapitel, wie B für dunkle Kapitel; eine Schriftgrößenleiter für beide (Display 18/12/8/5 vw, Zeile 1,8 vw, Text 17 px, Label 10 px).

Vorschau: `previews/AB-desktop.png`, `previews/AB-mobile.png` (Titel) und `previews/AB2-desktop.png` (helles Kapitel).

### Neues Objekt: das Medaillon (10. Dezember 2026)

Pia-Alice hat die Illustration als 3D-Relief geliefert (Tripo). Es ist ein Medaillon: die Zeichnung erhaben, Linien in Pink, Fläche hell, Haar läuft unten über den Rand. Das ändert den Signatur-Moment „Die Banditin zeichnet sich“ zum Besseren: Statt einer 2D-Linie, die sich zeichnet, dreht sich auf der Startseite ein Medaillon aus Seide und Licht in den Raum, die Linien leuchten nacheinander in Pink auf (Zeichnen als Licht), und es bleibt als Objekt, das auf den Zeiger reagiert. In dunklen Kapiteln kann das Medaillon aus rosa Glas sein (B), in hellen aus mattem Porzellan mit pinken Linien (A). Guide erweitert (D-017), also auf der Startseite erlaubt. Material-Vorschlag: Fläche Creme-Porzellan mit Clearcoat, Linien Pink emissiv; Rückseite nie sichtbar (Kamera begrenzt), Kante poliert.

**Zweite Fassung** (`public/models/banditin-relief-2.glb`, Render `previews/banditin-2-render.png`): gleiches Motiv, Fläche silbergrau, Linien schmaler, Relief flacher. In der Datei steckt kein Hologramm; Tripo liefert nur Farbe, Normal und Rauheit. Der Hologramm-Look wird im Web gebaut: Glas-Material (Transmission, Brechung, chromatische Aberration), dazu Scanlinien und Flackern in Pink, die Linien emissiv. Dafür ist Fassung 2 besser geeignet als Fassung 1, weil die flache, glatte Fläche sauber bricht. Vorschlag: Fassung 1 (creme, Linien pink) für helle Kapitel als Porzellan, Fassung 2 für dunkle Kapitel als Glas-Hologramm. Beide Rückseiten nie zeigen.

## Referenz-Effekte der Kundin (10. Dezember 2026)

Pia-Alice hat drei Bildschirmaufnahmen von Pinterest geschickt: „Das sind Effekte, die ich will.“ Fremdarbeiten, nur als Bewegungsreferenz; Kontaktbögen in `references/`. Bild für Bild angesehen (2 bis 8 Bilder pro Sekunde). Was zu sehen ist, und was daraus für Bandita wird:

| Referenz | Was der Effekt ist | Bandita-Übersetzung |
|---|---|---|
| **Honey Lab** (`IMG_0587`, Website auf einem Laptop, 7 s) | Drei Titelszenen (Honigglas und Löffel, Biene auf der Blüte, Honiggläser) **schieben sich waagrecht** nacheinander herein. Die Biene ist das einzige, was bleibt: Sie fliegt durchgehend von links nach rechts über alle drei Szenen und **landet am Ende auf dem Honigglas**. Die Szenen sind fotografisch, die Biene ist ein 3D-Objekt davor. Die Kamera dreht leicht um den Laptop. | **Kapitel 01 Titel:** Das Medaillon ist die Biene. Beim Scrollen schieben sich hinter ihm die Kapitel waagrecht herein (Ink, Creme, Ink), es bleibt im Bild, kippt mit dem Zeiger und **landet** am Ende des Kapitels auf dem Wort „gestern“. Prinzip für die ganze Startseite: ein Objekt bleibt, die Welt dahinter wechselt. |
| **Sculpture Gallery** (`IMG_0588`, 4 s) | Fünf Karten aus mattem Glas stehen im Bogen in einem unscharfen Museumssaal mit warmem Licht. Die mittlere Karte ist größer und frontal, die seitlichen kleiner und in die Tiefe gedreht. Beim Klick auf den Pfeil **rücken alle Karten eine Position im Bogen weiter**, die neue Mitte wächst, der Titel darunter wechselt (Studio Studies, Bronze Forms, Carved Stories), die Punkte darunter zeigen die Position. Das Glas ist gekörnt, die Skulptur schimmert durch. | **Kapitel 05 Das Haus / Beweisstücke:** Beweisstücke als Bogen aus fünf rosa Glaskarten im Ink-Kapitel, dahinter der Saal aus unserer früheren Erkundung, unscharf. Mittlere Karte: Film oder Foto, scharf, größer; seitliche kleiner, in der Tiefe, gekörnt. Pfeile, Tastatur, Wischen am Handy, Punkte als Position. Jede Karte trägt Nummer und Titel wie im Archiv (Phase 3). |
| **Kiwiously** (`IMG_0590`, 1 s) | Ein **Geschmackswechsel**, bei dem **die ganze Seite die Farbe wechselt**: von Traube (violett) zu Kiwi (grün). Die Headline läuft dabei waagrecht wie ein Laufband weiter („Graptastical“ wird zu „Kiwiliciously“), Hintergrund, Spritzer und Becher färben sich um, und Kiwischeiben fliegen als 3D-Objekte um und durch die Buchstaben herein. Alles in einer Sekunde. | **Kapitel 03 Leistungen:** Jede der vier Leistungen hat eine Brand-Farbe (Marke Pink, Web Teal, Film und Bild Koralle, Social Gelb). Beim Wechsel der Leistung **färbt sich das ganze Kapitel um**, die Headline läuft waagrecht zur nächsten Leistung weiter, und das Objekt der Leistung fliegt herein (Medaillon, Glas, Klappe, Telefon). Wechsel per Scroll, Pfeil oder Wischen. So bekommen die fünf Brand-Farben endlich einen Grund. |

Gemeinsamer Nenner der drei Referenzen: **ein echtes 3D-Objekt vor echter Typografie, in Bewegung, mit Tiefe; Übergänge waagrecht; ein Element bleibt, der Rest wechselt.** Das ist genau „Seide und Glas“. Nicht gewünscht sind laut Referenzen: flache Parallax-Bilder, Scroll-Snapping, Karten-Raster ohne Tiefe.

### Rückmeldung der Kundin zur Übersetzung (10. Dezember 2026, nach D-018)

Pia-Alice: Honey Lab „was anderes als das Logo vielleicht“; Sculpture Gallery „toll“; Kiwiously „wirklich für Leistungen, oder mit unseren Cocktails, um zu zeigen, wie Bar-Websites durchsehen“.

**Kiwiously wird zum Schaustück.** Die Kundin hat recht: Der Effekt zeigt am stärksten, was Bandita *kann*, nicht was Bandita *anbietet*. Kapitel 03 „Serie“ wird deshalb das Schaustück „Die Bar“: die vier Cocktails aus der Ombra-Serie (`public/cocktails/chai, onyx, pumpkin, truffle.webp`, KI-generiert, als solche gekennzeichnet) als fiktive Bar-Website im Kiwiously-Prinzip. Jeder Cocktail färbt die ganze Seite um (Chai Gold, Onyx Schwarz-Violett, Pumpkin Koralle, Truffle Braun-Rosé), die Headline läuft waagrecht zum nächsten Cocktail, Zutaten fliegen als 3D-Objekte herein. Überschrift des Kapitels in Bandita-Stimme: „So sieht eine Bar aus, wenn wir sie bauen.“ Kein erfundener Kunde, kein erfundener Name: Das Schaustück heißt, was es ist. Die Leistungen (Marke, Web, Film und Bild, Social) ziehen in Kapitel 02 „Am Set“ (Creme, Seide) und bekommen den Farbwechsel je Leistung nur leise: Das Seidenband wechselt die Farbe, nicht das ganze Kapitel.

**Honey Lab ohne Medaillon.** Die Biene funktioniert, weil sie lebt, einen Weg hat und landet. Ein Medaillon fliegt nicht, es hängt. Drei Kandidaten für das Objekt, das im Titel bleibt, während die Welt dahinter wechselt:

| Kandidat | Dafür | Dagegen |
|---|---|---|
| **Das Seidenband** (Empfehlung) | Ist ohnehin das Element, das alle Kapitel verbindet; kann fliegen, sich winden, um ein Wort legen und *landen* (es bindet sich am Ende um „gestern“). Gehört nur Bandita, kein Klischee. Als 3D-Objekt aus Grundformen baubar, kein Tripo nötig. | Abstrakt; weniger „Figur“ als die Biene. |
| Die Kinokamera (`kinokamera.glb`) | Vorhanden, erzählt Film und Bild, dreht sich schön. | Sagt „Filmproduktion“, nicht „Agentur für alles“; schwer, am Ende sinnvoll zu landen. |
| Ein Cocktailglas aus Glas | Passt zu den dunklen Glaskapiteln, landet natürlich (auf einem Tisch). | Riecht nach Gastro, und die Kundin will nicht nur Hotel und Gastro (S-Workshop M04). Besser im Schaustück aufgehoben. |

Das Medaillon bleibt in Kapitel 01 als Signatur-Moment (zeichnet sich in Licht), aber es fliegt nicht.

**Nachtrag:** Pia-Alice findet das Band „langweilig“. Stimmt, es ist sicher, nicht frech. Drei Kandidaten, die aus dem Versprechen kommen („Bandita stiehlt Aufmerksamkeit“), nicht aus der Dekoration:

| Kandidat | Was passiert | Warum es Bandita ist |
|---|---|---|
| **Die Hand der Banditin** (Empfehlung) | Eine Hand aus rosa Glas kommt von rechts ins Bild, greift sich einen Buchstaben aus „Brav“, zieht ihn weg und lässt ihn am Ende auf „gestern“ fallen. Wo der Buchstabe war, bleibt ein Umriss. Die Hand kann aus einem Foto von Pia-Alices eigener Hand entstehen (Tripo), also echt, nicht generisch. | Der Diebstahl ist live. Das Versprechen wird zur Handlung, in der ersten Sekunde. Frech, aber nicht gemein. Die Hand kehrt in anderen Kapiteln wieder: Sie schiebt die Glaskarten weiter, sie stellt den Cocktail ab, sie tippt den Namen in Drei Fragen. |
| **Der rosa Diamant** | Ein großer Diamant aus Glas fliegt durch die Headline, bricht das Licht, dreht sich, und landet in der Hand des Medaillons (die Banditin hat ihn gestohlen). | Beute statt Deko. Gräfin (Juwel) und Rockerin (Raub) in einem Objekt; bestes Objekt für Brechung und Funkeln; kein Gastro, kein Film, allgemein. |
| **Die Maske** | Eine schmale schwarze Banditenmaske fliegt durchs Bild und legt sich am Ende dem Medaillon über die Augen. Erst jetzt ist die Banditin die Banditin. | Verbindet das fliegende Objekt mit dem Medaillon: Es fliegt, es landet, das Medaillon ist das Ziel. Augenzwinkern, Pop, sofort verständlich. |

Empfehlung: die Hand. Zweite Wahl: der Diamant. Die Maske ist die lustigste, aber am nächsten am Klischee. Alle drei lassen sich in Tripo erzeugen (Hand aus Foto, Diamant und Maske aus Prompt), und alle drei funktionieren ohne Logo.

Hinweis für Phase 5: Die Referenzen sind Videos (After Effects oder gerenderte Mockups), keine echten Websites. Im Web bauen wir dieselben Bewegungen in Echtzeit: das kostet Rechenleistung, also gibt es pro Kapitel eine volle Fassung (Desktop, starke Geräte) und eine reduzierte (Handy, schwache Geräte, reduzierte Bewegung).

### Was wir dafür brauchen (3D-Objekte)

Vorhanden: Medaillon (zwei Fassungen), Kinokamera-Rig. Erbeten von Pia-Alice (Tripo, aus Foto oder Prompt, je 1 Objekt, möglichst wenig Hintergrund):

1. **Ein Cocktailglas** (Coupe oder Martini, leer): für die Leistung Web und das Glas-Motiv der dunklen Kapitel.
2. **Eine Filmklappe** (geschlossen, schlicht): für Film und Bild.
3. **Ein Smartphone** (ohne Bildschirminhalt, rahmenlos): für Social. Optional, kann im Web auch aus Grundformen gebaut werden.
4. Optional: **der Blitz aus dem Logo** als dickes 3D-Objekt (Extrusion machen wir selbst aus dem SVG; nur falls Tripo etwas Skulpturales daraus macht).

Mehr brauchen wir nicht. Zu viele Objekte machen die Seite zum Spielzeugladen; drei bis fünf, die wiederkehren, machen sie zur Marke.

### Scroll- und Interaktionskarte (Startseite)

| Kapitel | Scroll (passiert von allein) | Interaktion (passiert durch den Besucher) |
|---|---|---|
| 01 Titel (Ink) | Medaillon dreht sich aus dem Dunkel in den Raum, Linien leuchten nacheinander in Pink auf („zeichnet sich“); Headline steht als echter Text dahinter. Beim Scrollen bleibt das Band (oder das von der Kundin gewählte Objekt, siehe Rückmeldung) im Bild, die Welt dahinter schiebt sich waagrecht weiter, am Ende legt sich das Band um das Wort „gestern“ (Honey-Lab-Prinzip). | Zeiger kippt das Medaillon (max. 12°), Licht wandert; am Handy per Gyroskop oder Berührung. |
| 02 Am Set / Leistungen (Creme) | Pinnt für vier Bildschirme, eine Leistung je Bildschirm. Das Seidenband wechselt je Leistung die Farbe (Pink, Teal, Koralle, Gelb), Fotos schieben sich asymmetrisch ein, Headline durch Maske. | Pfeile, Wischen, Tastatur; Hover auf Foto: Pink-Objekt im Foto färbt sich. Klick öffnet die Leistung. |
| 03 Schaustück „Die Bar“ (Farbe je Cocktail) | Kiwiously-Prinzip mit den vier Ombra-Cocktails: Die ganze Seite färbt sich je Cocktail um, die Headline läuft waagrecht weiter, Zutaten fliegen als 3D-Objekte herein. Gekennzeichnet als Schaustück mit KI-Bildern. | Pfeile, Wischen, Tastatur wechseln den Cocktail; Hover auf das Glas kippt es. Klick führt zu Leistung Web. |
| 04 Haltung / Manifest (Creme) | Zeilen erscheinen im Takt des Scrollens, Motto am Ende groß. | Keine; Lesen ist die Interaktion. |
| 05 Das Haus / Beweisstücke (Ink) | Bogen aus fünf Glaskarten (Sculpture-Gallery-Prinzip) fährt beim Scrollen hinein, Kamera nähert sich, der Saal dahinter bleibt unscharf. | Pfeile, Tastatur, Wischen rücken den Bogen weiter, die Mitte wächst, Titel und Punkte wechseln; Klick öffnet das Beweisstück (Archivseite). |
| 06 Der erste Tag (Creme) | Preis und Ablauf in drei Schritten, Seidenband bindet sie. | Buchen-Button; Formular, nie Mail-Fenster. |
| 07 Drei Fragen (Ink) | Glaswand kommt näher. | Besucher tippt den Namen: er erscheint in Bodoni hinter dem Glas, gebrochen und in Pink beleuchtet (Signatur-Moment 2). |
| Kontakt (Pink) | Explosion in Pink beim Erreichen. | Formular; E-Mail als Text mit Kopieren-Knopf. |

Reduzierte Bewegung (System-Einstellung) und schwache Geräte: alle Objekte als Standbild mit Überblendung, Karussell als Zeile, kein Fliegen. Headlines bleiben immer echter Text.

