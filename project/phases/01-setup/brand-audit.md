# Markenanalyse · BANDITA

Grundlage: die Dateien im Projekt (Logo, Wortmarke, Illustration, Farbwerte, Schriften, Teamtexte), das Briefing vom 10. Dezember 2026 und das, was im bisherigen Gespräch über die Marke gesagt wurde. Der Brand Guide selbst liegt mir in dieser Sitzung nicht als Datei vor; wo ich ihn brauche, ist es markiert.

## 1. Logo und Wortmarke

**Primärlogo** (`public/brand/bandita_logo_primary.svg`, 1254 × 1634): Die Linien-Illustration einer Frau mit erhobenen Armen in einem Kreis, darunter der Schriftzug BANDITA in Bodoni Moda 500 und darunter „MARKETING AGENCY" gesperrt in einer Grotesk. Alles in Pink (#FB003F) auf Creme (#FCF6EC). Das Lockup ist eine feste Komposition; die Proportionen sind in `components/Wordmark.tsx` exakt nachgebaut (Buchstabenabstand 0,064 em, Untertitel 0,136 em bei 1,18 em Sperrung, Untertitelfarbe #9E3050).

**Wortmarke** (`public/brand/bandita_wordmark.svg`, 1600 × 620): BANDITA in Bodoni, 250 px, Sperrung 16, darunter MARKETING AGENCY in 34 px mit Sperrung 40, Farbe des Untertitels #9E3050, ein dunkles Rosé.

**Bewertung:** Die Wortmarke ist stark: hohe Kontraste der Bodoni, großzügige Sperrung, eine Farbe. Sie trägt eine ganze Seite. Der Untertitel „Marketing Agency" ist Teil des Lockups laut Guide, obwohl sich die Agentur inzwischen als Kreativ- und Marketingagentur versteht; das ist eine Entscheidung für Phase 2 (Positionierung), nicht für das Logo.

**Beachten:** Beide SVGs laden Bodoni Moda per Google-Fonts-Import. Für das Web muss das Logo ohne externe Schriftabhängigkeit vorliegen (Pfade statt Text), sonst fällt es auf Fallback-Schriften zurück. Das ist Aufgabe in Phase 6.

## 2. Die Sekundär-Illustration

`public/about/illustration.webp`: Die Linien-Illustration aus dem Logo, allein, mit Wortmarke darunter. Eine Frau mit langem Haar, Hand im Haar, Blick zur Betrachterin, Armband am Handgelenk, in einem Kreis. Eine durchgehende feine Linie in Pink auf Creme, keine Flächen.

**Bewertung:** Das ist das wertvollste Bildzeichen der Marke. Es ist unverwechselbar, es ist handgezeichnet, es ist weiblich und selbstbewusst, ohne Klischee. Es erklärt den Namen: Bandita, die Banditin. In der aktuellen Website taucht es nur auf der Über-uns-Seite auf. Für V2 gehört es in die erste Reihe: als Zeichen, als Muster, als animierte Linie, als Wasserzeichen, als Intro.

**Lücke:** Für die Weiterverwendung brauchen wir die Illustration als Vektor (SVG oder AI) mit der Linie als Pfad. Das WebP ist ein Pixelbild und hält keine Vergrößerung und keine Linienanimation aus.

## 3. Farben

Aus der bestehenden Implementierung (`tailwind.config`), die laut früherem Gespräch aus dem Brand Guide übernommen wurde:

| Name | Wert | Rolle (bisher) |
|---|---|---|
| Creme | #FCF6EC | Grundfläche, Papier |
| Pink | #FB003F | Hauptfarbe, Logo, Akzent |
| Ink | #1A1216 | Schrift, dunkle Flächen |
| Koralle | #FF8A5B | Sekundär |
| Gelb | #FFC23D | Sekundär |
| Teal | #5FC9BC | Sekundär |
| Rosé | #FF5C9E | Sekundär |
| Dunkles Rosé | #9E3050 | Untertitel im Logo |

**Bewertung:** Pink auf Creme ist die Identität; das ist unverkennbar und darf nicht verwässert werden. Die vier Sekundärfarben sind laut, sie waren auf der alten Seite fast ungenutzt und in der v2-Erkundung als Kapitelfarben und Cocktail-Flächen im Einsatz. Für „Digital Couture" empfehle ich: Pink, Creme und Ink tragen 90 Prozent der Seite; Koralle, Gelb, Teal und Rosé kommen als Licht, Material und Akzent vor, nie als Flächen. Das ist in Phase 4 zu entscheiden.

**Lücke:** Der Guide regelt vermutlich Kontrastpaare, verbotene Kombinationen und Mindestflächen. Ohne den Guide kann ich das nicht prüfen.

## 4. Typografie

**Bodoni Moda** (Display): hohe Strichstärkenkontraste, optische Größen 6 bis 96. Im Logo in 500. Die Schrift ist das Editorial-Versprechen: Vogue, Modestrecke, Luxus.

**Inter** (Text): neutral, gut lesbar, in gesperrten Versalien als Beschriftung (so bisher genutzt: 10 bis 11 px, Sperrung 0,3 bis 0,42 em).

**Bewertung:** Das Paar ist richtig und reicht. Keine dritte Schrift. Für V2 wird Bodoni größer und seltener eingesetzt (wenige, riesige Zeilen), Inter kleiner und präziser. Eine Besonderheit: Die kursive Bodoni ist auf der alten Seite kaum vorhanden; sie ist für Fashion-Editorial die wichtigste Stimme und sollte in Phase 4 eine eigene Rolle bekommen.

**Technisch:** Bodoni Moda ist eine variable Schrift (Achsen opsz und wght); das erlaubt feine Abstufungen ohne zusätzliche Dateien. Für 3D-Typografie liegen bereits Typeface-Konvertierungen vor (`public/fonts/bodoni-500*.typeface.json`), aus Phase-4-Erkundungen.

## 5. Persönlichkeit und Stimme

Aus den bestehenden Texten und dem Gespräch:

- Claim: **„Brav war gestern."**
- Sätze: „Wir stehlen Aufmerksamkeit." „Deine Konkurrenz wird uns nicht weiterempfehlen." „Verrückt. Hip. Aus Wien."
- Selbstbild: unabhängig, rebellisch, wienerisch; Kino-Qualität; Psychologie statt Magie.
- Team: Pia-Alice Stelzl (CEO, Marketing, Wirtschaftspsychologie), Dino Stelzl (Film), Anita „N!DDL" Stelzl (Musik, Starmania), Michael Lehner (Fotografie). Eine Familie plus ein Fotograf. Das ist eine Geschichte, die die alte Seite nicht erzählt.

**Bewertung:** Die Stimme ist vorhanden und gut, aber sie schwankt zwischen frech und werblich („Hip", „Verrückt"). Für Digital Couture muss sie ruhiger, sicherer und teurer werden: frech im Gedanken, nicht im Ton. Das ist Aufgabe von Phase 2 und 3.

## 6. Bildmaterial

Vorhanden und freigegeben (eigene Produktion): vier Set-Fotos (Kinokamera, Rig, ROWA-Messe, Reel-Still), Porträt im Büro, Teamporträts (fünf), Weinberg-Foto, Reels (Food, Ice, Mojito, hochkant), Cocktail-Film (640 px, zu klein), Travel-Film Deutschland (16:9), Portfolio-Bilder (17 Stationen, teils niedrig aufgelöst), neun KI-generierte Cocktail-Poster (als Konzeptbilder gekennzeichnet), ein Tripo-3D-Modell des Kamera-Rigs.

**Bewertung:** Für Luxus-Editorial ist das Material der Engpass. Es gibt keine einzige Fashion-Fotostrecke, keinen Film in 1080p 16:9, keine Produktfotos der Agentur selbst. Was existiert, ist gut im Dokumentarischen (Set) und stark im Generierten (Cocktails). Phase 6 muss eine eigene Produktion planen, sonst bleibt „Digital Couture" eine Behauptung.

## 7. Was die Marke stark macht, in drei Sätzen

1. Ein Name, der eine Figur ist: die Banditin. Mit eigener Zeichnung.
2. Eine Farbe, die niemand sonst in Wien so trägt: dieses Pink auf Creme.
3. Eine Haltung, die man zitieren kann: Brav war gestern.

## 8. Was fehlt, in drei Sätzen

1. Der Brand Guide als Datei, um die Regeln zu prüfen.
2. Die Illustration als Vektor.
3. Bildmaterial auf dem Niveau der Positionierung.

## Nachtrag 10. Dezember 2026 · Brand Guide erhalten (als Bild)

Der Brand Guide ist eine Seite mit fünf Abschnitten. Bestätigt:
- **01 Hauptlogo:** die Wortmarke mit „MARKETING AGENCY“. „Steht überall, wo Vertrauen zählt: Angebote, Website, Pitches, an Hotels.“
- **02 Logo-Varianten:** Pink (Standard), Schwarz (neutral/Druck), Creme auf Pink (dunkle Flächen).
- **03 Sekundär-Asset, die Illustration:** „Dein Persönlichkeits-Zeichen, NICHT das Hauptlogo. Einsetzen für: Instagram-Profil & Stories, Über uns, Sticker, Merch, persönliche Notes. Nicht einsetzen für: Angebote, Rechnungen, seriöse B2B-Pitches. Da führt die Wortmarke.“
- **04 Farben:** Creme #FCF6EC, Pink #FB003F, Ink #1A1216, Coral #FF8A5B, Gelb #FFC23D, Teal #5FC9BC, Rosé #FF5C9E. Identisch mit den Werten im Repo; keine Abweichung.
- **05 Typografie:** Bodoni Moda für Display, Headlines, Wortmarke, große Titel. Inter/Sans für Fließtext, Labels, Web.
- Fußzeile des Guides: „Verrückt. Hip. Aus Wien.“ (in der Strategie durch „Aus Wien. Für überall.“ ersetzt, S-016).

**Folge für die Website (zu entscheiden):** Laut Guide gehört die Illustration auf „Über uns“, nicht auf die Startseite. Der Signatur-Moment „Die Banditin zeichnet sich“ (S-041) stünde auf der Startseite im Widerspruch zum Guide. Entweder der Moment wandert auf die Über-uns-Seite, oder Pia-Alice erweitert die Guide-Regel ausdrücklich für die Startseite. F-001 ist damit geklärt.

