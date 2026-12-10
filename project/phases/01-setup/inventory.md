# Material-Inventar

Stand 10. Dezember 2026. Nur Material, das der Agentur gehört oder das sie als eigenes gekennzeichnet hat.

## Marke

| Was | Datei | Format | Stand |
|---|---|---|---|
| Primärlogo | `public/brand/bandita_logo_primary.svg` | SVG mit eingebettetem PNG und Google-Fonts-Text | braucht Pfadversion |
| Wortmarke | `public/brand/bandita_wordmark.svg` | SVG, Text mit Google-Fonts-Import | braucht Pfadversion |
| Sekundär-Illustration | `public/about/illustration.webp` | WebP 1254 × 1634 | braucht Vektor |
| Farbwerte | `tailwind.config.*` | Tokens | aus Brand Guide übernommen, Guide selbst fehlt |
| Bodoni Moda, Inter | next/font (Google) | variabel | vorhanden |
| Bodoni als 3D-Typeface | `public/fonts/bodoni-500*.typeface.json` | JSON | vorhanden |

## Fotos (eigene Produktion)

| Was | Datei | Größe |
|---|---|---|
| Dreh, Kinokamera | `public/editorial/set-dreh.jpg` | 3:2 |
| Rig, Blackmagic 6K | `public/editorial/set-rig.jpg` | 3:2 |
| ROWA-Messe, Pia-Alice | `public/editorial/set-messe-rowa.jpg` | 768 × 1024 |
| Reel-Still „My Happy Place" | `public/editorial/reel-happy-place.jpg` | 4:5 |
| Porträt Büro | `public/about/team/pia-alice.jpg` | 900 × 1125 |
| Teamporträts | `public/about/team/{dino,niddl,michael-lehner,noemi-santo}.jpg` | 720 bis 1400 px |
| Weinberg | `public/about/pia-vineyard.jpg` | 1500 × 1000 |
| Portfolio | `public/portfolio/**` | 17 Stationen, 34 Bilder unter 1200 px |

## Bewegtbild

| Was | Datei | Größe |
|---|---|---|
| Reels Food, Ice, Mojito | `public/video/reel-*.mp4` | 540 × 960, 720 × 536 |
| Cocktail | `public/video/cocktail.mp4` | 640 × 866 (zu klein für Vollbild) |
| Deutschland Travel-Film | `public/portfolio/video/deutschland-gta.mp4` | 1280 × 720 |
| Portugal Reels | `public/portfolio/video/portugal-reel-0{1,2}.mp4` | 720 × 1280 |

## KI-generiert (gekennzeichnet)

| Was | Datei |
|---|---|
| Neun Cocktail-Poster (Ombra-Serie und frühere) | Freisteller in `public/cocktails/*.webp`, Originale nicht im Repo |

## 3D

| Was | Datei |
|---|---|
| Kamera-Rig (Tripo) | `public/models/kinokamera.glb`, 122k Dreiecke, Draco, 0,8 MB; Original 26 MB nicht im Repo |

## Texte

| Was | Datei |
|---|---|
| Alle Website-Texte DE/EN | `i18n/dictionaries/{de,en}.ts` |
| Portfolio-Daten | `components/portfolio/portfolio-data.ts` |
| Verzeichnis-Texte | `docs/verzeichnis-texte.md` |

## Fehlt

- Brand Guide (PDF oder Link)
- Illustration als Vektor
- Film 16:9 in 1080p oder besser
- Facebook-Bewertungen (Text oder Screenshots)
- Kundenfreigaben für Logos und Namen
- Ein ausgearbeiteter Fall (Kunde, Aufgabe, Weg, Ergebnis)

## Im Google Drive (Ordner „Logo", Shared Drive)

Gefunden am 10. Dezember 2026, noch nicht ins Repo übernommen:

| Datei | Bemerkung |
|---|---|
| `bandita_logo_primary.svg` / `.png` | identisch mit dem Repo-Logo |
| `bandita_wordmark.svg` | identisch mit der Repo-Wortmarke |
| `mark_primary.png`, `mark_pink_transparent.png`, `mark_ink_transparent.png`, `mark_cream_on_pink.png` | die Illustrations-Marke allein, in vier Farbvarianten, PNG mit Transparenz |
| `bandita_icon_square.png` | quadratisches Icon (App, Social) |

Kein Brand Guide (PDF, Dokument) im Drive auffindbar unter Brand, Guide, Kit, Style, Manual, Farben, Corporate, CI.

## 3D, Nachtrag 10. Dezember 2026

| Was | Datei | Bemerkung |
|---|---|---|
| Die Banditin als Relief (Tripo, aus der Illustration) | `public/models/banditin.glb`, 150k Dreiecke, Draco, 1,25 MB; Texturen 1024 | Original 149 MB / 5 Mio. Dreiecke, nicht im Repo. Ein flaches Medaillon (0,88 × 1 × 0,14): die Linien der Zeichnung erhaben, in Pink, auf heller Fläche, Haar fließt unten über den Rand. Rückseite flach mit Artefakten (nie zeigen). Zweimal identisch hochgeladen. Render: `project/phases/04-creative-direction/previews/banditin-render.png`. |
| Die Banditin als Relief, zweite Fassung (Tripo, „(2).glb“) | `public/models/banditin-relief-2.glb`, 150k Dreiecke, Draco, 1,25 MB; Texturen 1024 (Basisfarbe JPEG, Normal PNG, Rauheit JPEG) | Original 149 MB, nicht im Repo. Gleiches Motiv, andere Fassung: Fläche grau-silbern statt creme, Linien schmaler in Pink, Relief flacher (0,13 × 0,97 × 0,86, Achse anders als Fassung 1), Haar läuft rechts über den Rand. Keine Hologramm-Materialien in der Datei (Tripo liefert nur Farbe, Normal, Rauheit); der Hologramm-Look entsteht im Web durch unser Material, nicht durch die Datei. Render: `project/phases/04-creative-direction/previews/banditin-2-render.png`. |

## Referenzen der Kundin, 10. Dezember 2026

Drei Bildschirmaufnahmen von Pinterest-Pins (Fremdarbeiten, nur als Effekt-Referenz, nie als Bildmaterial): `project/phases/04-creative-direction/references/IMG_0587-kontakt.jpg` (Honey Lab), `IMG_0588-kontakt.jpg` (Sculpture Gallery), `IMG_0590-kontakt.jpg` (Kiwiously). Auswertung in `concepts.md`, Abschnitt „Referenz-Effekte“.

